/**
 * GRAPH COLOURING MODULE
 * A proper colouring gives adjacent vertices different colours.
 * Colour = exam time slot. Fewer colours = shorter exam period.
 */
(function (root) {
  "use strict";

  /** Smallest colour not used by any already-coloured neighbour. */
  function smallestFree(g, v, color) {
    const used = new Set();
    for (const u of g.list[v]) if (color[u] !== -1) used.add(color[u]);
    let c = 0;
    while (used.has(c)) c++;
    return c;
  }

  function finish(g, color, steps) {
    const slots = color.length ? Math.max(...color) + 1 : 0;
    return { color, slots, steps };
  }

  /** Greedy in the given vertex order (input order). */
  function greedy(g) {
    const color = new Array(g.n).fill(-1);
    const steps = [];
    for (let v = 0; v < g.n; v++) {
      color[v] = smallestFree(g, v, color);
      steps.push({ v, c: color[v] });
    }
    return finish(g, color, steps);
  }

  /** Greedy colouring, highest-degree vertex first. */
  function greedyByDegree(g) {
    const order = [...Array(g.n).keys()].sort(
      (a, b) => g.degree[b] - g.degree[a] || a - b
    );
    const color = new Array(g.n).fill(-1);
    const steps = [];
    for (const v of order) {
      color[v] = smallestFree(g, v, color);
      steps.push({ v, c: color[v] });
    }
    return finish(g, color, steps);
  }

  const ALGORITHMS = {
    degree: { name: "Greedy colouring (highest degree first)", fn: greedyByDegree },
    greedy: { name: "Greedy colouring (input order)", fn: greedy },
  };

  /** Check no edge joins two same-coloured vertices. Returns list of violations. */
  function verify(g, color) {
    return g.edges.filter(([u, v]) => color[u] === color[v]);
  }

  /** Largest clique, found by exhaustive search. */
  function maxClique(g) {
    let best = [];
    (function bk(R, P, X) {
      if (!P.length && !X.length) { if (R.length > best.length) best = R.slice(); return; }
      for (const v of P.slice()) {
        const N = g.list[v];
        bk(R.concat(v), P.filter((u) => N.includes(u)), X.filter((u) => N.includes(u)));
        P.splice(P.indexOf(v), 1); X.push(v);
      }
    })([], [...Array(g.n).keys()], []);
    return best;
  }
  const cliqueLowerBound = (g) => maxClique(g).length;

  const api = { greedy, greedyByDegree, ALGORITHMS, verify, maxClique, cliqueLowerBound };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Coloring = api;
})(typeof window !== "undefined" ? window : globalThis);
