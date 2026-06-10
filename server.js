import express from 'express';
import path from 'path';
import fs from 'fs/promises';
import { fileURLToPath } from 'url';
import { compileDeck } from './compiler.js';
import * as cheerio from 'cheerio';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8000;

// Upstream template paths
const TEMPLATES_ROOT = '/Users/fatihkarahan/.opensrc/repos/github.com/zarazhangrui/beautiful-html-templates/main';
const TEMPLATE_INDEX_PATH = path.join(TEMPLATES_ROOT, 'index.json');
const TEMPLATES_DIR = path.join(TEMPLATES_ROOT, 'templates');

app.use(express.json());

// Serve static compiled presentations from the decks folder
app.use('/decks', express.static(path.join(__dirname, 'decks')));

// Serve template screenshot previews from the beautiful-html-templates repo
app.use('/screenshots', express.static(path.join(TEMPLATES_ROOT, 'screenshots')));

// Serve the dashboard frontend
app.get('/', async (req, res) => {
  try {
    const dashboardHtml = await fs.readFile(path.join(__dirname, 'dashboard.html'), 'utf8');
    res.send(dashboardHtml);
  } catch (err) {
    res.status(500).send('Error loading dashboard.html. Please ensure it exists in the workspace root.');
  }
});

// API: List available templates from beautiful-html-templates repo
app.get('/api/templates', async (req, res) => {
  try {
    const data = await fs.readFile(TEMPLATE_INDEX_PATH, 'utf8');
    const screenshotsPath = path.join(TEMPLATES_ROOT, 'screenshots');
    const screenshotFiles = await fs.readdir(screenshotsPath);
    
    const indexData = JSON.parse(data);
    indexData.templates = indexData.templates.map(tpl => {
      // Find screenshots matching the template slug
      const matches = screenshotFiles.filter(file => file.startsWith(`${tpl.slug}-`));
      return {
        ...tpl,
        screenshots: matches.sort() // Sort to ensure index 1 is first
      };
    });
    
    res.json(indexData);
  } catch (err) {
    console.error('Failed to read template index:', err);
    res.status(500).json({ error: 'Could not load upstream template index.json.' });
  }
});

// API: List generated decks
app.get('/api/decks', async (req, res) => {
  try {
    const decksPath = path.join(__dirname, 'decks');
    await fs.mkdir(decksPath, { recursive: true });
    const entries = await fs.readdir(decksPath, { withFileTypes: true });
    
    const decks = [];
    for (const entry of entries) {
      if (entry.isDirectory()) {
        const deckDir = path.join(decksPath, entry.name);
        try {
          const configRaw = await fs.readFile(path.join(deckDir, 'meta.json'), 'utf8');
          const meta = JSON.parse(configRaw);
          decks.push({ slug: entry.name, ...meta });
        } catch (e) {
          // Fallback if no meta.json is present
          decks.push({ slug: entry.name, name: entry.name.replace(/-/g, ' ') });
        }
      }
    }
    res.json(decks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to read decks directory.' });
  }
});

// API: Create new deck folder by cloning template assets
app.post('/api/decks/create', async (req, res) => {
  const { topicSlug, templateSlug, topicName } = req.body;
  if (!topicSlug || !templateSlug) {
    return res.status(400).json({ error: 'Missing topicSlug or templateSlug.' });
  }

  const deckSlug = topicSlug.toLowerCase().replace(/[^a-z0-9_-]/g, '-');
  const deckDir = path.join(__dirname, 'decks', deckSlug);
  const sourceTplDir = path.join(TEMPLATES_DIR, templateSlug);

  try {
    // 1. Create deck directory
    await fs.mkdir(deckDir, { recursive: true });

    // 2. Read template directory and copy files
    const files = await fs.readdir(sourceTplDir);
    let templateHtml = '';
    
    for (const file of files) {
      const srcFile = path.join(sourceTplDir, file);
      const destFile = path.join(deckDir, file);
      const stat = await fs.stat(srcFile);

      if (stat.isFile()) {
        if (file === 'template.html') {
          templateHtml = await fs.readFile(srcFile, 'utf8');
        } else if (file !== 'template.json') {
          // Copy assets like deck-stage.js, styles.css, etc.
          await fs.copyFile(srcFile, destFile);
        }
      }
    }

    if (!templateHtml) {
      return res.status(500).json({ error: 'template.html not found in the source template folder.' });
    }

    // 3. Write metadata file
    const meta = {
      name: topicName || topicSlug.replace(/-/g, ' '),
      template: templateSlug,
      createdAt: new Date().toISOString()
    };
    await fs.writeFile(path.join(deckDir, 'meta.json'), JSON.stringify(meta, null, 2), 'utf8');

    // 4. Generate default slides.md
    const defaultSlidesMd = generateDefaultSlidesMd(templateHtml);
    await fs.writeFile(path.join(deckDir, 'slides.md'), defaultSlidesMd, 'utf8');

    // 5. Compile slides.md into index.html
    const compiledHtml = compileDeck(templateHtml, defaultSlidesMd);
    await fs.writeFile(path.join(deckDir, 'index.html'), compiledHtml, 'utf8');

    res.json({ success: true, deckSlug });
  } catch (err) {
    console.error('Error creating presentation folder:', err);
    res.status(500).json({ error: `Failed to create presentation: ${err.message}` });
  }
});

// API: Get slides markdown
app.get('/api/decks/:slug/slides', async (req, res) => {
  const { slug } = req.params;
  const slidesPath = path.join(__dirname, 'decks', slug, 'slides.md');
  try {
    const md = await fs.readFile(slidesPath, 'utf8');
    res.json({ markdown: md });
  } catch (err) {
    res.status(404).json({ error: 'slides.md not found for this deck.' });
  }
});

// API: Save slides markdown and re-compile deck
app.post('/api/decks/:slug/slides', async (req, res) => {
  const { slug } = req.params;
  const { markdown } = req.body;
  if (markdown === undefined) {
    return res.status(400).json({ error: 'Missing markdown payload.' });
  }

  const deckDir = path.join(__dirname, 'decks', slug);
  const slidesPath = path.join(deckDir, 'slides.md');
  const indexHtmlPath = path.join(deckDir, 'index.html');

  try {
    // 1. Read metadata to find original template
    const configRaw = await fs.readFile(path.join(deckDir, 'meta.json'), 'utf8');
    const meta = JSON.parse(configRaw);
    
    // 2. Read original template template.html
    const srcTemplatePath = path.join(TEMPLATES_DIR, meta.template, 'template.html');
    const templateHtml = await fs.readFile(srcTemplatePath, 'utf8');

    // 3. Write updated markdown
    await fs.writeFile(slidesPath, markdown, 'utf8');

    // 4. Compile updated deck
    const compiledHtml = compileDeck(templateHtml, markdown);
    await fs.writeFile(indexHtmlPath, compiledHtml, 'utf8');

    res.json({ success: true });
  } catch (err) {
    console.error('Compilation failed:', err);
    res.status(500).json({ error: `Compilation failed: ${err.message}` });
  }
});

// Server helper to parse template html and build slide fields
function generateDefaultSlidesMd(templateHtml) {
  const $ = cheerio.load(templateHtml);
  const blocks = [];

  $('.slide').each((idx, el) => {
    const slide = $(el);
    
    // Find layout class (the first class that isn't 'slide')
    const classes = slide.attr('class').split(/\s+/).filter(c => c && c !== 'slide' && c !== 'active' && c !== 'visible');
    const layout = classes[0] || `slide-${idx + 1}`;
    
    const fields = [`layout: ${layout}`];

    // Read values from demo slide
    if (slide.find('.kicker, .eyebrow, .marker').length > 0) {
      const txt = slide.find('.kicker, .eyebrow, .marker').first().text().trim();
      fields.push(`kicker: ${txt || 'Section Label'}`);
    }
    if (slide.find('h1, .title, .pixel-hero-text').length > 0) {
      const txt = slide.find('h1, .title, .pixel-hero-text').first().text().trim();
      fields.push(`title: ${txt || 'Slide Title'}`);
    }
    if (slide.find('.subtitle, h2, .sub').length > 0) {
      const txt = slide.find('.subtitle, h2, .sub').first().text().trim();
      fields.push(`subtitle: ${txt || 'Sub-heading details'}`);
    }
    if (slide.find('.lede, .body, p').length > 0 && slide.find('.card, .step, .node, .item, .col, .cell').length === 0) {
      const txt = slide.find('.lede, .body, p').first().text().trim();
      fields.push(`body: ${txt || 'Provide descriptive slide copy here.'}`);
    }
    if (slide.find('.signoff').length > 0) {
      const txt = slide.find('.signoff').first().text().trim();
      fields.push(`signoff: ${txt || 'Author / Signoff'}`);
    }

    // Component grids (cards, columns, list steps, timeline items)
    const prefixes = ['card', 'step', 'node', 'item', 'col', 'cell', 'stat'];
    prefixes.forEach(prefix => {
      const containers = slide.find(`.${prefix}, [class*="${prefix}"]`);
      containers.each((cIdx, cEl) => {
        const container = $(cEl);
        const itemNum = cIdx + 1;
        
        // Find title/value/number
        const titleEl = container.find('h3, h4, .n, .v, .title, .val, .num').first();
        if (titleEl.length > 0) {
          const val = titleEl.text().trim();
          fields.push(`${prefix}${itemNum}_title: ${val || ('Item ' + itemNum)}`);
        }
        
        // Find description
        const descEl = container.find('p, .desc, .sub, .body').first();
        if (descEl.length > 0) {
          const val = descEl.text().trim();
          fields.push(`${prefix}${itemNum}_desc: ${val || 'Description text.'}`);
        }
      });
    });

    blocks.push(fields.join('\n'));
  });

  return blocks.join('\n\n---\n\n');
}

// Start Server
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`Slide Creation Hub running locally!`);
  console.log(`Dashboard URL: http://localhost:${PORT}`);
  console.log(`======================================================\n`);
});
