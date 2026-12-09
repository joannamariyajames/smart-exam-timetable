# Smart Exam Timetable Generator (Graph Colouring)

A static website that builds a clash-free exam timetable. Every concept used comes from the course syllabus.

| Syllabus unit | Topic | Where it appears in the app |
|---|---|---|
| **Unit II** Relations | Zero-one matrices and directed graphs; equivalence relations and partitions | "Clash" relation shown as a zero-one matrix with its properties (reflexive / symmetric / transitive); "same slot" is an equivalence relation whose classes partition the subjects |
| **Unit III** Combinatorics | Principle of Inclusion and Exclusion; pigeonhole principle | \|A ∪ B\| = \|A\| + \|B\| − \|A ∩ B\| for any two subjects; a clique of k subjects needs ≥ k slots |
| **Unit IV** Graph Theory | Graph definitions, complements, graph colouring | Subjects = vertices, shared students = edges; complement graph; proper colouring |
| **Unit V** Applications | Timetable scheduling via graph colouring; cliques; degree centrality | Greedy graph colouring (input order, or highest degree first) gives the slots; largest clique; degree-centrality bars |

Sets (union, intersection, difference) are used to decide whether two subjects clash: `E(A) ∩ E(B) ≠ ∅`.

## Run
Open `index.html` in a browser (no build, no dependencies).

## Test
```bash
node tests/run.js
```

## Input format
```
Mathematics: S01, S02, S03
Physics: S01, S07
```
