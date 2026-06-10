layout: s-cover
b1: CS<br/>188
b2: UC BERKELEY
hero: AI
lockup: WEEK 1 STUDY GUIDE
made: Spring 2026 / Self-Study

---

layout: s-manifesto
kicker: LECTURE 1: RATIONAL AGENTS
stmt: The goal of AI is not to think like humans, but to *act rationally* in any environment.

---

layout: s-catalogue
ttl: Environment Types
lab: AIMA CHAPTER 2
card1_title: OBSERVABILITY
card1_desc: **Fully vs. Partially**: Does the agent's sensors give it access to the complete state of the environment at each point in time? (e.g., Chess vs. Poker)
card2_title: DETERMINISM
card2_desc: **Deterministic vs. Stochastic**: Is the next state of the environment completely determined by the current state and the agent's action? (e.g., Chess vs. Driving)
card3_title: PACING
card3_desc: **Episodic vs. Sequential**: Is the agent's experience divided into atomic episodes, or do current decisions affect all future states? (e.g., Image Classification vs. Maze Search)
card4_title: AGENTS
card4_desc: **Single vs. Multi-Agent**: Does the environment contain other agents that are operating either competitively or cooperatively? (e.g., Crossword vs. Pacman)

---

layout: s-stripe
qkicker: LECTURE 2: UNINFORMED SEARCH
qbody: A Search Problem consists of a state space, start state, goal test, successor function, and path cost.
qattr: AIMA Chapter 3.1-3.4

---

layout: s-data
ttl: Search Properties
lab: BFS vs. DFS vs. UCS complexity comparison
stat1_title: BFS
stat1_desc: **Breadth-First**: Complete & Optimal (if step cost = 1). Space complexity is **O(b^d)**, which is the biggest bottleneck.
stat2_title: DFS
stat2_desc: **Depth-First**: Not Optimal. Space complexity is **O(b * m)**, which is memory efficient, but can get stuck in loops.

---

layout: s-quote
qkicker: PROJECT 0 (OPTIONAL)
qbody: "Get comfortable with Python class systems, dictionaries, list comprehensions, and the Autograder script."
who-tag: CS188 STAFF
meta-tag: PYTHON TUTORIAL

---

layout: s-cal
ttl: Week 1 Schedule
lab: Lectures, Readings, & Tips
row1_date-tag: Jan 20
row1_ttl-row: Lecture 1: Agents & Environments
row1_ven: Read: AIMA 1-2
row1_chip: LECTURE
row2_date-tag: Jan 22
row2_ttl-row: Lecture 2: Uninformed Search
row2_ven: Read: AIMA 3.1-3.4
row2_chip: LECTURE
row3_date-tag: Jan 23
row3_ttl-row: Homework 0 (Optional)
row3_ven: Submission test
row3_chip: HW
row4_date-tag: Jan 23
row4_ttl-row: Project 0 (Optional)
row4_ven: Autograder & Python basics
row4_chip: PROJECT
row5_date-tag: TIP 1
row5_ttl-row: Read the book *before* the lecture
row5_ven: Focus on Chapter 3.3 for Graph Search
row5_chip: STUDY TIP
row6_date-tag: TIP 2
row6_ttl-row: Run Project 0 locally
row6_ven: Ensures python environment is set up
row6_chip: STUDY TIP
row7_date-tag: TIP 3
row7_ttl-row: Do the optional HW0
row7_ven: Tests probability & linear algebra basics
row7_chip: STUDY TIP

---

layout: s-colophon
subtitle: Let the search begin. Good luck with Week 1!