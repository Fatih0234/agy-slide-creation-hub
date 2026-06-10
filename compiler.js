import * as cheerio from 'cheerio';
import { marked } from 'marked';

// Helper to render inline markdown safely
function renderText(text) {
  if (!text) return '';
  return marked.parseInline(text.trim());
}

/**
 * Compiles a markdown slides file and a template HTML into a finalized presentation HTML.
 * @param {string} templateHtml - The raw HTML of the selected template.
 * @param {string} slidesMarkdown - The content outline in markdown format.
 * @returns {string} Compiled HTML presentation page.
 */
export function compileDeck(templateHtml, slidesMarkdown) {
  const $ = cheerio.load(templateHtml);

  // Inject beautiful, unified styles for interactive components (details/summary/tooltips)
  $('head').append(`
    <style>
      details {
        border: 2px solid var(--outline);
        border-radius: 8px;
        background: #FFFFFF;
        margin-top: 0.5rem;
        padding: 0.5rem 0.75rem;
        font-size: 0.8rem;
        cursor: pointer;
        transition: all 0.2s ease;
        text-align: left;
        color: var(--fg);
      }
      details[open] {
        background: #FFFFFF;
        box-shadow: 4px 4px 0 var(--outline);
      }
      summary {
        font-weight: 600;
        outline: none;
        user-select: none;
        font-family: var(--font-body);
      }
      details p {
        margin-top: 0.5rem;
        line-height: 1.4;
        opacity: 0.85;
        font-size: 0.75rem;
        font-family: var(--font-body);
      }
      .info-btn {
        background: var(--outline);
        color: #FFFFFF;
        border: none;
        border-radius: 4px;
        padding: 0.25rem 0.5rem;
        font-size: 0.7rem;
        cursor: pointer;
        font-family: var(--font-body);
        margin-left: 0.5rem;
        display: inline-block;
        font-weight: 500;
        transition: opacity 0.2s ease;
      }
      .info-btn:hover {
        opacity: 0.9;
      }
    </style>
  `);

  // Extract all slides from the template
  const templateSlides = [];
  const slideElements = $('.slide');
  
  if (slideElements.length === 0) {
    throw new Error('No elements with class "slide" found in the template HTML.');
  }

  // Find the slide container parent
  const parent = slideElements.first().parent();
  
  slideElements.each((i, el) => {
    const clone = $(el).clone();
    clone.removeClass('active visible'); // Clean up active states for clone blueprint
    
    // Find layout class (the first class that is not 'slide')
    const classes = clone.attr('class').split(/\s+/).filter(c => c && c !== 'slide');
    const layout = classes[0] || `slide-${i + 1}`;
    
    templateSlides.push({
      layout,
      elementName: el.name,
      originalClasses: clone.attr('class'),
      attrs: el.attribs,
      html: clone.html()
    });
  });

  // Empty the parent container of original demo slides
  $('.slide').remove();

  // Parse markdown content into individual slides
  const parsedSlides = parseMarkdown(slidesMarkdown);

  // Build each slide from the parsed markdown contents
  parsedSlides.forEach((slideData, idx) => {
    const layoutName = slideData.layout || templateSlides[0].layout;
    
    // Find matching template slide
    let tpl = templateSlides.find(t => t.layout === layoutName);
    if (!tpl) {
      // Fallback: search inside class list or use the first layout
      tpl = templateSlides.find(t => t.layout.includes(layoutName)) || templateSlides[0];
    }

    // Scaffold new slide element
    const slideEl = $(`<${tpl.elementName}></${tpl.elementName}>`);
    
    // Copy template attributes
    for (const [key, attrVal] of Object.entries(tpl.attrs)) {
      slideEl.attr(key, attrVal);
    }
    
    slideEl.attr('class', tpl.originalClasses);
    slideEl.html(tpl.html);

    // Apply active class for initial load visibility of first slide
    if (idx === 0) {
      slideEl.addClass('active visible');
    } else {
      slideEl.removeClass('active visible');
    }

    // Populate fields
    for (const [key, value] of Object.entries(slideData)) {
      if (key === 'layout') continue;

      const formattedVal = renderText(value);

      // Handle lists (bullets)
      if (value.trim().startsWith('-') || value.trim().startsWith('*')) {
        const listContainer = slideEl.find('ul, ol');
        if (listContainer.length > 0) {
          listContainer.empty();
          const items = value.split('\n')
            .map(item => item.replace(/^[-*]\s*/, '').trim())
            .filter(Boolean);
          items.forEach(item => {
            listContainer.append(`<li>${renderText(item)}</li>`);
          });
          continue;
        }
      }

      // Handle component indexes: e.g. card2_title, step1_desc
      const componentMatch = key.match(/^([a-zA-Z]+)(\d+)_([a-zA-Z0-9_-]+)$/);
      if (componentMatch) {
        const prefix = componentMatch[1];
        const itemIdx = parseInt(componentMatch[2], 10) - 1;
        const subField = componentMatch[3];

        // Find all elements matching the prefix as a class word
        const matchedElements = [];
        slideEl.find('*').each((_, el) => {
          const classAttr = $(el).attr('class');
          if (!classAttr) return;
          const classes = classAttr.split(/\s+/);
          const hasMatch = classes.some(c => {
            return c === prefix || 
                   c.startsWith(prefix + '-') || 
                   c.startsWith(prefix + '_') || 
                   c.endsWith('-' + prefix) || 
                   c.endsWith('_' + prefix);
          });
          if (hasMatch) {
            matchedElements.push(el);
          }
        });

        // Filter out descendants (keep only the outermost matched elements)
        const containers = $(matchedElements).filter((_, el) => {
          let parent = $(el).parent();
          while (parent.length > 0 && parent[0] !== slideEl[0]) {
            if (matchedElements.includes(parent[0])) {
              return false; // Ancestor is already in the set
            }
            parent = parent.parent();
          }
          return true;
        }).not('.headrow, .header');
        if (containers.length > itemIdx) {
          const container = $(containers[itemIdx]);
          
          if (subField === 'title' || subField === 'val' || subField === 'num') {
            const el = container.find('h3, h4, .n, .v, .title, .val, .num').first();
            if (el.length > 0) { el.html(formattedVal); continue; }
          } else if (subField === 'desc' || subField === 'body' || subField === 'sub') {
            const el = container.find('p, .desc, .sub, .body').first();
            if (el.length > 0) { el.html(formattedVal); continue; }
          }
          
          // Fallback direct match class inside component
          const directEl = container.find(`.${subField}`);
          if (directEl.length > 0) {
            directEl.html(formattedVal);
            continue;
          }

          // If still not matched, directly replace the container's inner HTML
          container.html(formattedVal);
        }
      }

      // Global selector matching
      let selectors = [];
      if (key === 'title' || key === 'h1') {
        selectors = ['h1', '.title', '.pixel-hero-text'];
      } else if (key === 'subtitle' || key === 'h2') {
        selectors = ['.subtitle', 'h2', '.sub'];
      } else if (key === 'kicker' || key === 'eyebrow') {
        selectors = ['.kicker', '.eyebrow', '.marker'];
      } else if (key === 'description' || key === 'lede' || key === 'body' || key === 'p') {
        selectors = ['.lede', '.body', 'p'];
      } else {
        selectors = [`.${key}`, `#${key}`];
      }

      let matched = false;
      for (const sel of selectors) {
        const found = slideEl.find(sel);
        if (found.length > 0) {
          found.first().html(formattedVal);
          matched = true;
          break;
        }
      }
    }

    // Automatically recalculate slide numbering label
    const footerPage = slideEl.find('.pagedot, .slide-counter, .footer span:last-child');
    if (footerPage.length > 0) {
      const pageStr = `${String(idx + 1).padStart(2, '0')} / ${String(parsedSlides.length).padStart(2, '0')}`;
      const currentText = footerPage.text();
      if (/\d+\s*\/\s*\d+/.test(currentText) || footerPage.hasClass('pagedot')) {
        footerPage.text(pageStr);
      }
    }

    parent.append(slideEl);
  });

  return $.html();
}

/**
 * Parses markdown presentation text separated by '---' dividers.
 * @param {string} markdownContent 
 * @returns {Array<Object>} Array of slide objects containing metadata fields.
 */
function parseMarkdown(markdownContent) {
  // Split sections, support loose whitespace around dividers
  const blocks = markdownContent.split(/\n---\s*\n/);
  const slides = [];

  for (const block of blocks) {
    const trimmed = block.trim();
    if (!trimmed) continue;
    
    const slide = {};
    const lines = trimmed.split('\n');
    let currentKey = null;
    let currentValue = '';

    for (const line of lines) {
      const match = line.match(/^([a-zA-Z0-9_-]+)\s*:\s*(.*)$/);
      if (match) {
        if (currentKey) {
          slide[currentKey] = currentValue.trim();
        }
        currentKey = match[1];
        currentValue = match[2];
      } else {
        if (currentKey) {
          currentValue += '\n' + line;
        } else {
          currentKey = 'body';
          currentValue = line;
        }
      }
    }
    if (currentKey) {
      slide[currentKey] = currentValue.trim();
    }
    
    if (Object.keys(slide).length > 0) {
      slides.push(slide);
    }
  }
  return slides;
}
