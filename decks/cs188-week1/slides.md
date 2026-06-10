layout: slide-1
title: CS 188
subtitle: Introduction to AI & Uninformed Search
title-pill: UC Berkeley · Spring 2026

---

layout: slide-2
subtitle: Rationality in AI
body: In CS188, AI is centered around the concept of **Rational Agents**. An agent is rational if it selects the action that maximizes its expected performance measure given its percept sequence and prior knowledge. <br/><br/><details><summary>Why is rationality not omniscience?</summary><p>Omniscience requires knowing the actual outcome of actions in advance. In stochastic or partially observable environments, this is impossible. A rational agent maximizes <b>expected success</b> given what it has perceived, not actual success. Rationality is about making optimal decisions under uncertainty.</p></details>
orbit1_orbit-pill: Rationality
orbit2_orbit-pill: Percepts
orbit3_orbit-pill: Actions
orbit4_orbit-pill: Agents
orbit5_orbit-pill: Expected
orbit6_orbit-pill: Utility

---

layout: slide-3
subtitle: Agent Environments
card1_title: PEAS Framework
card1_desc: Designing an agent requires defining its <b>P</b>erformance measure, <b>E</b>nvironment, <b>A</b>ctuators, and <b>S</b>ensors.<br/><br/><details><summary>See Self-Driving Car Example</summary><p><b>P</b>: Safety, speed, passenger comfort, legal driving. <b>E</b>: Roads, traffic, pedestrians, weather, lane markings. <b>A</b>: Steering wheel, accelerator, brakes, headlights, signals. <b>S</b>: Cameras, LIDAR, radar, speedometer, GPS, odometer.</p></details>
card2_title: Observability & Determinism
card2_desc: Environments can be <b>Fully</b> vs. <b>Partially</b> Observable, and <b>Deterministic</b> vs. <b>Stochastic</b>.<br/><br/><details><summary>Why observability changes agent design</summary><p>In fully observable environments, the agent's sensors detect the entire state, so it doesn't need to maintain internal memory. In partially observable environments (e.g. driving in fog), the agent must track hidden aspects of the state over time using memory.</p></details>
card3_title: Episodicity & Dynamism
card3_desc: Environments can be <b>Episodic</b> vs. <b>Sequential</b>, and <b>Static</b> vs. <b>Dynamic</b>.<br/><br/><details><summary>Chess vs. Image Classification</summary><p>Image classification is episodic (each image decision is independent). Chess is sequential (current moves affect future states). Sequential environments require planning ahead, maintaining state, and search algorithms.</p></details>

---

layout: slide-4
subtitle: Search Space Complexity <details><summary>Takeaway Summary: Why is Space the Bottleneck?</summary><p><b>DFS</b>: Space O(b*m). Linear space is its strength, but incomplete.<br/><b>BFS</b>: Space O(b^d). Complete and optimal but runs out of memory.<br/><b>UCS</b>: Space O(b^(1 + C*/e)). Priority Queue. Optimal.<br/><b>IDS</b>: Space O(b*d). Best of both worlds (BFS optimality + DFS space).</p></details>
row1_chart-label: DFS (Depth-First)
row1_chart-bar-fill: Space: O(b * m) (Linear)
row1_chart-value: Low Space
row2_chart-label: BFS (Breadth-First)
row2_chart-bar-fill: Space: O(b^d) (Exponential)
row2_chart-value: High Space
row3_chart-label: UCS (Uniform Cost)
row3_chart-bar-fill: Space: O(b^(1 + C*/e))
row3_chart-value: High Space
row4_chart-label: IDS (Iterative Deepening)
row4_chart-bar-fill: Space: O(b * d) (Linear)
row4_chart-value: Low Space
row5_chart-label: A* Search
row5_chart-bar-fill: Space: Heuristic (Exponential)
row5_chart-value: Medium/High

---

layout: slide-5
blockquote: Search is the process of navigating a state space graph from a start state to a goal state by expanding nodes and maintaining a frontier.
attribution: Uninformed search algorithms have no prior knowledge of the goal distance.

---

layout: slide-6
subtitle: Search Algorithm Execution Flow
step1_step-node: 1
step1_step-label: Initialize
step1_step-desc: Add start state to frontier. <details><summary>What is the frontier?</summary><p>A queue data structure (FIFO, LIFO, or Priority Queue) storing paths to states generated but not yet expanded.</p></details>
step2_step-node: 2
step2_step-label: Goal Test
step2_step-desc: Pop node, check if goal. <details><summary>Goal Test Timing Rule</summary><p><b>Crucial Rule</b>: Always test for goal when a node is <b>popped</b> from the frontier, not when it is generated. Testing on generation violates optimality for UCS.</p></details>
step3_step-node: 3
step3_step-label: Expand
step3_step-desc: Generate successors. <details><summary>What is expansion?</summary><p>Applying transition rules to the current state to generate all neighboring states, actions, and step costs.</p></details>
step4_step-node: 4
step4_step-label: Filter
step4_step-desc: Check explored set. <details><summary>Why filter expanded states?</summary><p>Graph search keeps an explored set of visited states. Discarding duplicates prevents infinite cycle loops.</p></details>
step5_step-node: 5
step5_step-label: Queue
step5_step-desc: Insert new paths. <details><summary>Queueing Strategy</summary><p>The sorting order of this insert determines the algorithm: FIFO = BFS, LIFO = DFS, Priority Queue = UCS.</p></details>

---

layout: slide-7
subtitle: Week 1 Course Workload
stat1_stat-number: 2
stat1_stat-label: Lectures to complete <details><summary>Lecture Topics</summary><p>1. Intro, Agents & Environments<br/>2. Uninformed Search (DFS, BFS, UCS, IDS)</p></details>
stat2_stat-number: 4
stat2_stat-label: AIMA chapters to read <details><summary>Readings</summary><p>AIMA Chapters 1, 2 (Agents) and 3.1-3.4 (Uninformed Search)</p></details>
stat3_stat-number: 1
stat3_stat-label: Python Autograder Project <details><summary>Project 0</summary><p>Project 0 (optional Python tutorial) to set up and check your interpreter, autograder script, and class files.</p></details>
stat4_stat-number: 0
stat4_stat-label: Required Homeworks <details><summary>Grading</summary><p>Homework 0 is optional, but highly recommended to test submission portals and autograders.</p></details>

---

layout: slide-8
subtitle: Graph Search Frontier Expansion <style>.slide-8 div[style*=margin-top] { display: none !important; }</style> <details><summary>Tree Search vs. Graph Search</summary><p>Tree search goes down paths blindly. If the state space graph has a cycle (e.g., A ⇄ B), tree search will go back and forth infinitely, generating infinite nodes. Graph search stores all expanded states in an <b>explored set</b>, preventing cycles.</p></details>
node1_title: Start State
node2_title: Frontier
node3_title: Goal Test
node4_title: Solved!

---

layout: slide-9
h2: Study Tips for Success
body: **1. Connect Lectures to Readings**: AIMA Chapter 3 is the bible for search. Read the pseudocode for Graph Search carefully—the details of when a node is added to the explored set are highly tested.<br/><br/>**2. Python Autograder**: Pacman projects are autograded. Start Project 0 early to make sure your Python version and editor environment are fully configured.<br/><br/>**3. Search Terminology**: Make sure you understand the difference between a state (a physical configuration) and a node (a bookkeeping data structure in the search tree). <br/><br/><details><summary>State vs. Node Bookkeeping</summary><p>A <b>state</b> is a representation of a physical configuration of the world (e.g., Pacman at coordinates x,y). A <b>search node</b> is a bookkeeping data structure in the search tree that contains the state, the parent node, the action that led to it, the path cost g(n), and the depth. Multiple nodes can contain the same state.</p></details>
mini1_mini-pill: Read AIMA
mini2_mini-pill: Setup Python
mini3_mini-pill: Understand PEAS
mini4_mini-pill: Test Autograder
mini5_mini-pill: Practice DFS/BFS

---

layout: slide-10
h2: Ready for CS188?
closing-pill: Let the Search Begin
closing-sub: Berkeley CS188 · Spring 2026