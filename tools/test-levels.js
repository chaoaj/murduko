/*
 * test-levels.js - proves every level is fair.   node tools/test-levels.js
 * The brute-force check does not use the step solver, so each one checks the other.
 */
const assert = require('assert');
const { CATALOG, FLOORS } = require('../js/objects.js');
const { Logic } = require('../js/logic.js');
const { LEVELS } = require('../js/levels.js');
const { JMU_NAMES } = require('../js/names.js');
const { TERMS } = require('../js/level-plan.js');
const { RELEASES } = require('../js/version.js');
const { PLANS } = require('./build-levels.js');
const fs = require('fs');
const path = require('path');

let failed = 0;
const test = (name, fn) => {
  try { fn(); console.log(`ok    ${name}`); } catch (err) { failed++; console.log(`FAIL  ${name}\n      ${err.message}`); }
};

test('there are 100 levels, numbered 1 to 100', () =>
  assert.deepEqual(LEVELS.map((l) => l.id), [...Array(100).keys()].map((i) => i + 1)));
test('room numbers match their floor', () => LEVELS.filter((l) => l.floor).forEach((l) => {
  const want = { 'First Floor': 1, 'Second Floor': 2, 'Third Floor': 3 }[l.scene];
  l.rooms.forEach((x) => {
    const m = /^(?:Room|Suite|Apartment|Kitchen) 0?(\d)\d+$/.exec(x.name);
    if (m && want) assert.equal(Number(m[1]), want, `level ${l.id}: ${x.name}`);
  });
}));
test('all 35 places on the JMU list are used in cases 21 to 100', () =>
  assert.equal(new Set(LEVELS.slice(20).map((l) => l.building)).size, 35));
test('floors of a building come in order', () => LEVELS.forEach((l, i) => {
  if (l.floor && l.floor[0] > 1) assert.deepEqual([LEVELS[i - 1].building, LEVELS[i - 1].floor[0]], [l.building, l.floor[0] - 1], `level ${l.id}`);
}));
test('each term uses its new idea', () => {
  const kinds = (l) => l.people.flatMap((p) => p.clues.map((c) => c.k));
  const has = [null, (l) => kinds(l).some((k) => k.startsWith('not')), (l) => l.every, (l) => kinds(l).includes('sameobj'), (l) => l.only,
    (l) => l.counts, (l) => kinds(l).includes('or'), (l) => kinds(l).includes('diag'), (l) => l.liars, (l) => l.counts && l.only];
  LEVELS.forEach((l) => { const f = has[Math.ceil(l.id / 10) - 1]; if (f) assert(f(l), `level ${l.id}`); });
});
test('README has this version and its release notes', () => {
  const text = fs.readFileSync(path.join(__dirname, '..', 'README.md'), 'utf8').replace(/\s+/g, ' ');
  assert(text.includes(`Version ${RELEASES[0].version}`), 'version');
  RELEASES.forEach((x) => { assert(text.includes(`### ${x.version}`), x.version); x.notes.forEach((n) => assert(text.includes(n), n)); });
});
test('sizes match the plan', () => LEVELS.forEach((l) => assert.equal(l.size, TERMS[Math.ceil(l.id / 10) - 1].sizes[(l.id - 1) % 10], `level ${l.id}`)));
test('levels.js is up to date with the floor plans', () => PLANS.forEach((p) => {
  const l = LEVELS.find((x) => x.id === p.id);
  assert.deepEqual([l.map, l.story, l.people.map((x) => x.name), l.rooms.map((x) => [x.name, x.prep])],
    [p.map, p.story, p.suspects, Object.values(p.rooms).map((x) => [x[0], x[2]])], `level ${p.id}`);
  assert.equal(l.objects.length, p.objects.split(';').length, `level ${p.id} objects`);
}));

for (const level of LEVELS) {
  const b = Logic.compile(level);
  test(`${level.id} ${level.building}`, () => {
    // The floor plan
    assert(level.map.every((row) => row.length === level.size), 'the map is not square');
    const used = new Set();
    for (const o of level.objects) {
      const rooms = new Set();
      for (let r = o.r; r < o.r + o.h; r++) {
        for (let c = o.c; c < o.c + o.w; c++) {
          assert(r < b.n && c < b.n, `${o.t} is outside the building`);
          assert(!used.has(r * b.n + c), `${o.t} overlaps another object at row ${r + 1}, column ${c + 1}`);
          used.add(r * b.n + c);
          rooms.add(b.room[r * b.n + c]);
        }
      }
      assert.equal(rooms.size, 1, `${o.t} goes through a wall`);
    }
    for (const room of level.rooms) {
      assert(FLOORS[room.floor], `no floor called ${room.floor}`);
      const mine = [...b.room.keys()].filter((i) => b.room[i] === room.id);
      const seen = new Set([mine[0]]), todo = [mine[0]];
      while (todo.length) b.near[todo.pop()].forEach((j) => { if (!seen.has(j)) { seen.add(j); todo.push(j); } });
      assert.equal(seen.size, mine.length, `${room.name} is in two pieces`);
    }
    // The people
    assert.equal(b.count, b.n, 'one person is needed per row');
    assert.equal(new Set(b.names.map((n) => n[0])).size, b.count, 'two people share a first letter');
    assert(b.names.every((n) => n[0] !== 'X'), 'X is the cross-out key');
    level.people.forEach((p) => assert(JMU_NAMES[p.name], `${p.name} has no entry in names.js`));
    // The puzzle
    const all = Logic.bruteForce(b, 5);
    assert.equal(all.length, 1, `${all.length} solutions`);
    const res = Logic.solve(b);
    assert(res.solved, 'needs guessing');
    assert.deepEqual(res.at, all[0], 'the two solvers disagree');
    assert(level.people.some((p) => p.name === Logic.murderer(b, all[0])), 'no murderer');
    if (level.liars) assert(level.liars.includes(Logic.murderer(b, all[0])), 'the murderer is not one of the three');
    assert(level.people.every((p) => p.clues.length && p.clues.length < 3), 'one or two clues each');
    // Hints can finish the level from nothing
    const placed = {};
    for (let k = 0; k < b.count; k++) {
      const h = Logic.hint(b, placed);
      assert(h, `hints stop after ${k} people`);
      assert.equal(h.cell, all[0][b.names.indexOf(h.name)], 'a hint is wrong');
      placed[h.name] = h.cell;
    }
  });
}
test('difficulty climbs within each term, and each term starts harder than the last', () => {
  for (let t = 0; t * 10 < LEVELS.length; t++) {
    let top = 0;
    LEVELS.slice(t * 10, t * 10 + 10).forEach((l) => {
      assert(l.par.score >= top * 0.7, `level ${l.id} scores ${l.par.score} after ${top}`);
      top = Math.max(top, l.par.score);
    });
    if (t) assert(LEVELS[t * 10].par.score > LEVELS[t * 10 - 10].par.score, `term ${t + 1}`);
  }
});
test('at least 5 different murderers', () =>
  assert(new Set(LEVELS.map((l) => { const b = Logic.compile(l); return Logic.murderer(b, Logic.bruteForce(b, 1)[0]); })).size >= 5));

console.log('\nLevel  size  score  hardest idea');
LEVELS.forEach((l) => console.log(`${String(l.id).padStart(5)}  ${l.size}x${l.size}  ${String(l.par.score).padStart(5)}  ${l.par.tier}`));
console.log(failed ? `\n${failed} FAILED` : '\nAll passed');
process.exit(failed ? 1 : 0);
