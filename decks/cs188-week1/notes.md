# Study Notes: CS188 Week 1 (Berkeley)
## Introduction to AI, Rational Agents, and Uninformed Search

These notes serve as a detailed reference for Lectures 1 & 2 and the reading material in AIMA (Artificial Intelligence: A Modern Approach) Chapters 1-2 & 3.1-3.4.

---

## 1. Rational Agents (AIMA Chapters 1-2)

### What is an Agent?
An **agent** is anything that can be viewed as perceiving its **environment** through **sensors** and acting upon that environment through **actuators**.
* **Percept**: The agent's sensory inputs at any given instant.
* **Percept Sequence**: The complete history of everything the agent has perceived so far.
* **Agent Function**: An abstract mathematical description that maps any given percept sequence to an action: $f: P^* \to A$.
* **Agent Program**: The concrete implementation of the agent function running on the physical architecture.

### Rationality vs. Omniscience
A **rational agent** is one that selects an action that is expected to maximize its performance measure, given the evidence provided by the percept sequence and whatever built-in knowledge the agent has.
* **Rationality** is based on *expected* success, not *actual* success. It is not the same as omniscience.
* **Omniscience** requires knowing the actual outcome of an action in advance, which is impossible in stochastic or partially observable environments. Rationality is about making the best decision given what is currently known.

### The PEAS Framework
To design any rational agent, we must specify its **PEAS** description:
1. **Performance Measure**: The objective metric used to evaluate how successful the agent's behavior is (e.g., safety, speed, energy consumption).
2. **Environment**: The external context in which the agent operates (e.g., road network, weather conditions, pedestrian behaviors).
3. **Actuators**: The mechanisms through which the agent acts on the environment (e.g., steering wheel, brakes, display screens).
4. **Sensors**: The devices through which the agent receives percepts (e.g., cameras, LIDAR, speedometer).

*Example (Self-Driving Car)*:
* **P**: Safety, comfort, legal driving, speed.
* **E**: Roads, traffic, pedestrians, weather.
* **A**: Steering, accelerator, brake, horn.
* **S**: Cameras, LIDAR, radar, GPS, speedometer.

---

## 2. Environment Characteristics (AIMA Chapter 2)

The nature of the environment determines the complexity of the agent's design:

* **Fully Observable vs. Partially Observable**: 
  * *Fully*: Sensors detect all aspects relevant to the choice of action. No internal state tracking is required.
  * *Partially*: Sensors have noise or missing information (e.g., poker, driving in fog). Agent needs memory/state to track the world.
* **Deterministic vs. Stochastic**: 
  * *Deterministic*: The next state is completely determined by the current state and the agent's action.
  * *Stochastic*: Unpredictability exists (e.g., wind gusts, dice rolls).
* **Episodic vs. Sequential**: 
  * *Episodic*: The agent’s experience is divided into independent atomic episodes. Actions in one episode do not affect the next (e.g., classifying images).
  * *Sequential*: Current decisions affect future states (e.g., chess, search algorithms).
* **Static vs. Dynamic**: 
  * *Static*: The environment does not change while the agent is deliberating.
  * *Dynamic*: The environment changes during deliberation (e.g., taxi driving). *Semidynamic* means the environment doesn't change, but the agent's score decreases over time (e.g., chess with a clock).
* **Discrete vs. Continuous**: 
  * *Discrete*: Finite number of distinct states, actions, and time steps (e.g., chess).
  * *Continuous*: Infinite, smoothly varying states and actions (e.g., driving velocity, steering angles).
* **Single-Agent vs. Multi-Agent**: 
  * *Single*: Agent operates alone (e.g., crossword).
  * *Multi*: Environment has other agents acting competitively (e.g., chess) or cooperatively (e.g., driving).

---

## 3. State Space Graphs vs. Search Trees (AIMA Chapter 3)

Uninformed search solves problems by exploring paths in state spaces.

### State Space Graph
* A mathematical representation of the problem.
* **Nodes** represent world states.
* **Directed Edges** represent actions/transitions.
* Each state occurs exactly **once** in the graph.
* Graphs can contain cycles (e.g., going back and forth between two positions).

### Search Tree
* A tree structure representing potential paths starting from the start state (root).
* **Nodes** represent *paths* (bookkeeping structures containing parent pointers, action taken, path cost $g(n)$, and depth).
* The same physical state can appear **multiple times** in a search tree (along different paths).
* Search trees can be infinite even if the state space graph is finite (due to cycles).

### Tree Search vs. Graph Search
* **Tree Search**: Explores paths without checking for visited states. It is vulnerable to getting stuck in infinite loops/cycles.
* **Graph Search**: Maintains an **explored set** (closed list) containing all expanded states. Before expanding a node, it checks if the state is already in the explored set. If so, it discards the node. This guarantees cycle avoidance.

---

## 4. Uninformed Search Complexity Matrix (AIMA Chapter 3)

Uninformed search algorithms have no domain-specific knowledge about the distance to the goal.

Let:
* $b$: Branching factor (max number of successors for any node).
* $d$: Depth of the shallowest goal node.
* $m$: Maximum depth of the state space (can be $\infty$).

| Algorithm | Frontier | Complete? | Optimal? | Time Complexity | Space Complexity | Takeaway / Core Bottleneck |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **DFS** (Depth-First) | LIFO (Stack) | No (if $m=\infty$) | No | $O(b^m)$ | $O(b \cdot m)$ | **Linear space** is its superpower, but can get trapped in infinite paths. |
| **BFS** (Breadth-First) | FIFO (Queue) | Yes (if $b$ finite) | Yes (if step cost = 1) | $O(b^d)$ | $O(b^d)$ | **Space complexity** is its fatal bottleneck; runs out of memory. |
| **UCS** (Uniform Cost) | Priority Queue | Yes | Yes (if costs $\ge \epsilon$) | $O(b^{1 + \lfloor C^* / \epsilon \rfloor})$ | $O(b^{1 + \lfloor C^* / \epsilon \rfloor})$ | Expands in concentric circles of path cost. Equivalent to BFS if all costs equal. |
| **IDS** (Iterative Deepening)| Stack (Iterative) | Yes (if $b$ finite) | Yes (if step cost = 1) | $O(b^d)$ | $O(b \cdot d)$ | Combines DFS space efficiency ($O(bd)$) with BFS completeness. |

### Big-O Explanations
* **$O(b^d)$ (Exponential)**: grows extremely fast. For example, if $b = 10$ and $d = 10$, $b^d = 10,000,000,000$ nodes. In BFS, all these must be stored in memory, which occupies gigabytes.
* **$O(b \cdot m)$ (Linear)**: grows slowly. For $b = 10$ and $m = 100$, $b \cdot m = 1000$ nodes. DFS only needs to store the current path and its sibling options, which easily fits in a few kilobytes of RAM.
