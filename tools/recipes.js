/*
 * recipes.js - what clues and special rules each of levels 21 to 100 may use.
 * Every term adds one idea to the ones before it. See TERMS in js/level-plan.js.
 */
const BASE = {
  room: 2, on: 6, beside: 9, corner: 3, rows: 3, cols: 3, alone: 2, same: 2, notsame: 2,
  bare: 1, notbeside: 2, notroom: 2, north: 1, south: 1, east: 1, west: 1
};
const IDEAS = [
  null, null,
  { rules: { every: true } },
  { mix: { sameobj: 9 }, need: ['sameobj'], needs: 2 },
  { rules: { roles: true } },
  { rules: { counts: 2 } },
  { mix: { or: 12 }, need: ['or'], needs: 2 },
  { mix: { diag: 10 }, need: ['diag'], needs: 2 },
  { rules: { liars: 3 } },
  { mix: { or: 6, sameobj: 5, diag: 6 }, need: ['or', 'sameobj', 'diag'], needs: 2, rules: { counts: 1, roles: true } }
];

// Difficulty scores to aim for in the first and last case of each term.
const START = [0, 0, 14, 17, 20, 23, 26, 29, 38, 42];
const END = [0, 0, 42, 45, 48, 51, 52, 55, 74, 74];

// Floors where good clue sets are rare get a longer search.
const SEARCH = { 37: 2500, 83: 4000, 91: 1500 };
// First cases that needed a narrower range to keep the climb from term to term.
const EXACT = { 41: [23, 23], 91: [56, 66] };

function recipeFor(id, term, place) {
  const idea = IDEAS[term];
  const rules = { ...idea.rules };
  if (term === 9 && place === 9) Object.assign(rules, { liars: 3 }); // case 100 uses everything
  const low = START[term] + (END[term] - START[term]) * place / 9;
  return {
    mix: { ...BASE, ...idea.mix }, need: idea.need, needs: idea.needs, rules,
    minTier: term + place > 6 ? 4 : 3,
    score: EXACT[id] || [Math.round(low), Math.round(low * 1.25 + 6)],
    sets: SEARCH[id] || (place > 5 ? 500 : 300)
  };
}
module.exports = { recipeFor };
