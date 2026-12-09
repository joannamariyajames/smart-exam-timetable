# Presentation script — Smart Exam Timetable Generator (≈7–8 min)

*Italic = what to do on screen. Plain = what to say. Click **Load sample** first; numbers below match it. Everything covered is from the syllabus (Units II–V).*

---

## 1. Opening (30 sec)
*Top of the page.*

"Our project is the **Smart Exam Timetable Generator**. The problem: many students take more than one subject, and if two subjects with a common student are in the same slot, that student has a clash. We solve it with topics from our DMS syllabus. The coloured tags at the top show which unit each part comes from: **Unit III** inclusion–exclusion, **Unit IV** graph theory and colouring, **Unit II** relations and zero-one matrices, and **Unit V** timetable scheduling."

## 2. Input and sets — Unit III (1.5 min)
*Section 1, then section 2 (Mathematics and Physics selected).*

"Each line is a subject with its enrolled students, so every subject is a **set**. Mathematics is {S01…S06} and Physics is {S01, S02, S07, S08, S09}.

The **intersection** of the two is {S01, S02}. It's not empty, so the subjects **clash**. That is our rule: *A ∩ B ≠ ∅ means conflict.*

Now the **Principle of Inclusion and Exclusion** from Unit III: |A ∪ B| = |A| + |B| − |A ∩ B|. Here 6 + 5 − 2 = **9** students affected, and the app checks it against the actual union. We also show the **differences** A − B and B − A: students in only one of the two."

*Change B to Biology.* "Maths ∩ Biology is the empty set, so no clash — they can share a slot."

## 3. Graph theory — Unit IV (1.5 min)
*Section 3.*

"From Unit IV: we build a **graph**. Each subject is a **vertex**, and we join two vertices by an **edge** if their intersection is non-empty."

*Hover an edge.* "Hovering shows the students causing that clash. This graph has **11 vertices and 27 edges**."

## 4. Graph colouring — Units IV & V (1.5 min)
*Drag the Step slider slowly.*

"**Graph colouring**: give every vertex a colour so that adjacent vertices never share one. Here a **colour is an exam slot**, so clashing subjects are always in different slots.

*Switch the algorithm.* We use two colouring techniques: **greedy** in input order, and **Welsh–Powell**, which colours the highest-degree vertices first. Each vertex gets the smallest colour not used by its neighbours. The result is the **timetable scheduling via graph colouring** from Unit V."

## 5. Relations and zero-one matrix — Unit II (1 min)
*Section 4.*

"From Unit II: 'two subjects clash' is a **relation R** on the set of subjects, and a relation can be written as a **zero-one matrix**. Entry (i, j) is 1 if subjects i and j clash. The orange cells are 1s.

The app checks the properties of R: it is **not reflexive** (a subject doesn't clash with itself, zero diagonal), it **is symmetric** (the matrix equals its transpose), and it is **not transitive**; the app even shows a counter-example. So R is not an equivalence relation."

## 6. Cliques, pigeonhole, degree — Units III & V (1 min)
*Section 5.*

"From Unit V's social-network analysis: **degree centrality** — the subject with the most clashes is the hardest to schedule. And a **clique** is a set of subjects that all clash with each other. Our largest clique has **5 subjects**.

By the **pigeonhole principle** from Unit III, 5 subjects that all clash can't fit into fewer than 5 slots, so at least 5 slots are needed. We also show the **complement graph**: 55 − 27 = 28 edges, the pairs with no common student."

## 7. Timetable and partition (1 min)
*Section 6.*

"Each colour class becomes one slot, with dates and sessions. We used **5 slots**, which equals the clique size, so it's **optimal**. The program verifies all 27 edges join different slots.

And back to Unit II: define 'A ~ B if they're in the same slot'. That is **reflexive, symmetric and transitive**, so an **equivalence relation**, and its equivalence classes are a **partition** of the subjects, shown at the bottom."

## 8. Close (30 sec)
*Click Random data.* "It works on any data. In summary: **relations and zero-one matrices, inclusion–exclusion and pigeonhole, graph theory and colouring, and timetable scheduling with cliques and degree centrality** — all from our syllabus. Thank you."

---

## Likely questions

| Question | Answer |
|---|---|
| Is the answer always minimum? | Not guaranteed by greedy methods; but when #colours = clique size (as here) it is provably optimal by pigeonhole. |
| Why is "clash" not an equivalence relation? | Not reflexive and not transitive. "Same slot" is. |
| What is a clique? | A set of vertices where every pair is adjacent. |
| What is the complement graph? | Same vertices, edges exactly where the original has none. |
| Degree of a vertex? | Number of edges at it = number of subjects it clashes with. |
