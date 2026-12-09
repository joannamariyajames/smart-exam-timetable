# Presentation script — Smart Exam Timetable Generator (≈7–8 min)

*Italic lines = what to do on screen. Plain text = what to say. Numbers below match the default sample data.*

---

## 1. Opening (30 sec)
*Show the top of the page.*

"Hi everyone. Our project is the **Smart Exam Timetable Generator**. The problem is simple: a college has many subjects, and many students take more than one of them. If two subjects with a common student are placed in the same time slot, that student has a clash. Doing this by hand is slow and error-prone, so we solve it with **Discrete Mathematical Structures**, specifically **graph theory, graph colouring, set theory and graph representation**. You can see these four concepts as the coloured tags at the top."

## 2. The input and Set Theory (1.5 min)
*Scroll to "1 · Enter the data".*

"This is the input. Each line is a subject followed by the students enrolled in it. Mathematically, **each subject is a set** of students. For example, Mathematics is the set {S01 … S06} and Physics is {S01, S02, S07, S08, S09}."

*Scroll to "2 · Set theory". Mathematics and Physics should already be selected.*

"Here we use the three set operations from our syllabus.
- **Intersection, A ∩ B** = students in both subjects. Maths ∩ Physics = {S01, S02}. It is **not empty**, so these two subjects **clash** and must be in different slots. This is the core rule of the whole project: *A ∩ B ≠ ∅ means conflict.*
- **Union, A ∪ B** = students affected by either exam. Here 9 students (6 + 5 − 2). That is the inclusion–exclusion principle.
- **Difference, A − B** = students in Maths but not Physics, 4 students. And B − A, 3 students."

*Change B to a subject with no overlap, e.g. Biology.*

"If I pick Maths and Biology, the intersection is the empty set, so there is no clash and they can share a slot."

## 3. Graph theory (1.5 min)
*Scroll to "3 · Conflict graph".*

"Now we convert this into a **graph** G = (V, E). Every **subject is a vertex**. We draw an **edge** between two subjects whenever their intersection is non-empty."

*Hover over an edge.*

"Hovering an edge shows the exact students causing that conflict, which is the intersection set we just computed. The summary cards show our graph has **11 vertices and 27 edges**. The **maximum degree is 6**, meaning the busiest subject clashes with 6 others."

## 4. Graph colouring (1.5 min)
*Drag the Step slider from 0 up to the end slowly.*

"Now the main idea: **graph colouring**. A proper colouring gives adjacent vertices different colours. We treat **each colour as an exam time slot**, so two clashing subjects can never get the same colour, and no student ever has two exams at once.

I'll replay the algorithm step by step. At each step we pick a subject and give it the **smallest colour not used by its neighbours**. The default algorithm is **DSATUR**, which always picks the vertex whose neighbours already use the most different colours. We also have **Welsh–Powell**, which goes in order of highest degree first, and plain greedy."

*Switch the algorithm dropdown and point at the 'time slots used' card.*

"Finding the absolute minimum number of colours, the **chromatic number χ(G)**, is NP-hard, so these are heuristics. But we can prove optimality: the card says **clique lower bound ω = 5**, because there are 5 subjects that all clash with each other, and they need 5 different colours. Our result uses **5 slots**, so χ(G) = ω(G) = 5 and this is **provably optimal** for this data."

## 5. Adjacency matrix and list (1 min)
*Scroll to "4 · Graph representation".*

"To store the graph in a computer we use two standard representations.
- The **adjacency matrix** is an n × n table. Entry (i, j) is 1 if subjects i and j share a student. It is **symmetric** because the graph is undirected, and the **diagonal is 0** because a subject doesn't clash with itself. The orange cells are the edges.
- The **adjacency list** gives, for each vertex, the list of its neighbours and its degree. It uses less memory when the graph is sparse. Adding up all the degrees gives 54, which is exactly 2 × the 27 edges (the handshaking lemma)."

## 6. The timetable and verification (1 min)
*Scroll to "5 · Generated timetable".*

"Finally, the output. Each **colour class becomes one slot**: slot 1 has Mathematics and Statistics, slot 2 has Computer Science, Electronics and Biology, and so on. In graph terms each slot is an **independent set**, a set of vertices with no edges between them. The app assigns dates and sessions, skipping weekends if you tick that box.

The green bar shows the **verification**: the program checks every one of the 27 edges and confirms its two ends have different slots. You can download the timetable as CSV or print it."

## 7. Live demo and close (30 sec)
*Click "Random data".*

"It works on any data. With new random enrolments the graph, matrix, colouring and timetable all regenerate instantly, and the verification still passes."

"To summarise, we used **set theory** to find clashes, **graph theory** to model them, **adjacency matrix and list** to represent the graph, and **graph colouring** to generate an optimal, clash-free timetable. Thank you — happy to take questions."

---

## Likely questions (quick answers)

| Question | Answer |
|---|---|
| Why not just try all assignments? | That is exponential. Colouring is NP-hard, so we use DSATUR / Welsh–Powell, which are fast and usually near-optimal. |
| Is the result always the minimum? | Not guaranteed. We compare against the clique lower bound; when they match (as here) it is optimal. |
| What is an independent set? | A set of vertices with no edges between them; each time slot is one. |
| Difference between matrix and list? | Matrix: O(n²) space, O(1) edge lookup. List: O(n + e) space, better for sparse graphs. |
| What is the chromatic number? | The fewest colours that properly colour the graph = fewest slots needed. |
| Real-world use? | University exam scheduling, also register allocation in compilers, frequency assignment, map colouring. |
