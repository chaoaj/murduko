/*
 * build-levels.js - turns the floor plans into js/levels.js.
 *   node tools/build-levels.js            build any level that is missing
 *   node tools/build-levels.js 4 35       rebuild only these levels
 *   node tools/build-levels.js --text     refresh stories and names, keep the clues
 *
 * Levels 1 to 20 have hand-drawn plans in floorplans.js. Levels 21 to 100 are
 * described in scenes.js and drawn by draw-floorplans.js.
 *
 * For each floor it hides everybody, gives every suspect more true clues than they
 * need, then takes clues away until removing any one more would leave the case
 * unsolvable. It keeps a set only if the step solver can finish it without guessing
 * and it lands in the difficulty range the recipe asks for.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFile } = require('child_process');
const { Logic } = require('../js/logic.js');
const { CATALOG } = require('../js/objects.js');
const { FLOORPLANS } = require('./floorplans.js');
const { SCENES } = require('./scenes.js');
const { drawAll } = require('./draw-floorplans.js');
const { recipeFor } = require('./recipes.js');
const { random, shuffle } = require('./random.js');
const OUT = path.join(__dirname, '..', 'js', 'levels.js');
const PLANS = FLOORPLANS.concat(drawAll(SCENES, recipeFor));

// Suspects who are never cast as the murderer, out of respect for the people
// their JMU buildings honor. They still appear as innocent suspects.
const ALWAYS_INNOCENT = ['Doris', 'Paul', 'Robert', 'Sheary'];

function parse(plan) {
  return {
    id: plan.id, building: plan.building, scene: plan.scene, kind: plan.kind,
    difficulty: plan.difficulty, story: plan.story, size: plan.map.length,
    rooms: Object.entries(plan.rooms).map(([id, [name, floor, prep]]) =>
      (prep ? { id, name, floor, prep } : { id, name, floor })),
    map: plan.map,
    ...(plan.floor ? { floor: plan.floor } : {}),
    empty: plan.empty || [],
    objects: plan.objects.split(';').map((line) => {
      const [t, at, size = '1x1'] = line.trim().split(' ');
      if (!CATALOG[t]) throw new Error(`Level ${plan.id}: unknown object "${t}"`);
      const [r, c] = at.split(',').map(Number), [h, w] = size.split('x').map(Number);
      return { t, r: r - 1, c: c - 1, h, w };
    }),
    people: plan.suspects.map((name) => ({ name, clues: [] })),
    victim: plan.victim
  };
}

/** A random legal hiding place for everyone, or null if this try fails. */
function hide(b, rnd, murderer, every) {
  const usable = (i) => b.open[i] && !b.level.empty.includes(b.room[i]);
  const squares = [], cols = new Set();
  const rows = [...Array(b.n).keys()]
    .map((r) => [...Array(b.n).keys()].map((c) => r * b.n + c).filter(usable))
    .sort((x, y) => x.length - y.length);
  for (const row of rows) { // most crowded rows first
    const free = row.filter((i) => !cols.has(b.colOf(i)));
    if (!free.length) return null;
    const i = free[Math.floor(rnd() * free.length)];
    squares.push(i);
    cols.add(b.colOf(i));
  }
  const inRoom = {};
  squares.forEach((i) => { (inRoom[b.room[i]] = inRoom[b.room[i]] || []).push(i); });
  if (every && Object.keys(inRoom).length < b.level.rooms.length) return null;
  const pairs = Object.values(inRoom).filter((x) => x.length === 2);
  if (!pairs.length) return null;
  // The victim and the murderer get an area to themselves.
  const scene = shuffle(pairs[Math.floor(rnd() * pairs.length)], rnd);
  const others = shuffle(squares.filter((i) => !scene.includes(i)), rnd);
  return b.names.map((name, k) => (k === b.victim ? scene[0] : name === murderer ? scene[1] : others.pop()));
}

/** Add this level's special rules, made true for where people are hiding. */
function addRules(b, at, rnd, rules, only) {
  const l = b.level, inRoom = (id) => at.filter((i) => b.room[i] === id).length;
  delete l.every; delete l.counts; delete l.only; delete l.liars; delete l.victimRole;
  l.people.forEach((p) => { delete p.role; });
  if (rules.every) l.every = true;
  if (rules.counts) {
    const some = shuffle(l.rooms.filter((r) => !l.empty.includes(r.id) && (inRoom(r.id) || !rules.every)), rnd).slice(0, rules.counts);
    l.counts = Object.fromEntries(some.map((r) => [r.id, inRoom(r.id)]));
  }
  if (rules.roles && Object.keys(only || {}).length) {
    l.only = only;
    const role = (k) => only[b.room[at[k]]] || ['student', 'student', 'professor', 'staff'][Math.floor(rnd() * 4)];
    l.people.forEach((p, k) => { p.role = role(k); });
    l.victimRole = role(b.victim);
  }
  if (rules.liars) {
    const killer = Logic.murderer(b, at);
    l.liars = shuffle(l.people.map((p) => p.name).filter((n) => n !== killer), rnd)
      .slice(0, rules.liars - 1).concat(killer).sort();
  }
}

/** Every true clue person k could give, grouped by kind. */
function trueClues(b, at, k, rnd) {
  const i = at[k], out = {};
  const add = (c) => { (out[c.k] = out[c.k] || []).push(c); };
  const types = [...new Set(b.level.objects.map((o) => o.t))];
  add({ k: 'room', room: b.room[i] });
  if (b.obj[i]) add({ k: 'on', t: b.obj[i] }); else add({ k: 'bare' });
  types.forEach((t) => add({ k: Logic.besideType(b, i, t) ? 'beside' : 'notbeside', t }));
  b.level.rooms.forEach((r) => { if (r.id !== b.room[i] && !b.level.empty.includes(r.id)) add({ k: 'notroom', room: r.id }); });
  add({ k: 'row', n: b.rowOf(i) });
  add({ k: 'col', n: b.colOf(i) });
  if (b.corner[i]) add({ k: 'corner' });
  if (at.filter((j) => b.room[j] === b.room[i]).length === 1) add({ k: 'alone' });
  // Either-or: one true half, one false half, never two that overlap.
  const half = (list) => list[Math.floor(rnd() * list.length)];
  for (let t = 0; t < 3; t++) {
    const yes = [{ k: 'room', room: b.room[i] }, ...(out.beside || []), ...(out.on || [])];
    const no = b.level.rooms.filter((r) => r.id !== b.room[i] && !(b.level.empty || []).includes(r.id)).map((r) => ({ k: 'room', room: r.id }))
      .concat(out.notbeside.map((c) => ({ k: 'beside', t: c.t })), types.filter((x) => CATALOG[x].occupiable && x !== b.obj[i]).map((x) => ({ k: 'on', t: x })));
    const pair = shuffle([half(yes), half(no)], rnd);
    add({ k: 'or', a: pair[0], b: pair[1] });
  }
  at.forEach((j, q) => {
    if (q === k || q === b.victim) return;
    const p = b.names[q], dr = b.rowOf(i) - b.rowOf(j), dc = b.colOf(i) - b.colOf(j);
    add({ k: 'rows', p, d: dr });
    add({ k: 'cols', p, d: dc });
    add({ k: dr < 0 ? 'north' : 'south', p });
    add({ k: dc < 0 ? 'west' : 'east', p });
    add({ k: b.room[i] === b.room[j] ? 'same' : 'notsame', p });
    if (b.obj[i] && b.obj[i] === b.obj[j]) add({ k: 'sameobj', p });
    if (Math.abs(dr) === 1 && Math.abs(dc) === 1) add({ k: 'diag', p });
  });
  return out;
}

function pick(clues, mix, rnd) {
  const kinds = Object.keys(clues).filter((k) => mix[k]);
  let x = rnd() * kinds.reduce((s, k) => s + mix[k], 0);
  const kind = kinds.find((k) => (x -= mix[k]) <= 0) || kinds[0];
  return clues[kind][Math.floor(rnd() * clues[kind].length)];
}
// Kinds in the same family say nearly the same thing, so nobody gives two of them.
const FAMILY = { on: 'spot', bare: 'spot', sameobj: 'spot', room: 'room', notroom: 'room', same: 'room', notsame: 'room', alone: 'room', or: 'room',
  row: 'row', rows: 'row', north: 'row', south: 'row', col: 'col', cols: 'col', east: 'col', west: 'col' };
const family = (c) => FAMILY[c.k] || c.k;
const LIAR_KINDS = { room: 5, on: 4, beside: 6, rows: 3, cols: 3, same: 3 };

/** A believable clue that is false, for the liar. */
function lie(b, at, k, rnd) {
  for (;;) {
    const j = Math.floor(rnd() * b.total);
    if (!b.open[j] || j === at[k] || b.level.empty.includes(b.room[j])) continue;
    const moved = at.slice();
    moved[k] = j; // what they could truly say if they had been over there
    const c = pick(trueClues(b, moved, k, rnd), LIAR_KINDS, rnd);
    if (c.p && at[b.names.indexOf(c.p)] === j) continue;
    const real = c.p ? Logic.binary(b, c, at[k], at[b.names.indexOf(c.p)]) : Logic.unary(b, c, at[k]);
    if (c.d !== 0 && !real) return c;
  }
}

function build(plan, murderer) {
  const rnd = random(1908 + plan.id * 7919); // JMU was founded in 1908
  const level = parse(plan), people = level.people;
  const { mix, tier = 5, minTier = 1, score, need = [], needs = 1, rules = {}, sets: maxSets = 260, enough = 14 } = plan.recipe;
  const b = Logic.compile(level);
  const solve = () => { b.supposed = null; return Logic.solve(b, { maxTier: tier }); };
  const seen = []; // scores of every solvable set, for the error message
  let best = null, good = 0;
  for (let sets = 0, t = 0; sets < maxSets && good < enough && t < 3e7; t++) {
    const at = hide(b, rnd, murderer, rules.every);
    if (!at) continue;
    sets++;
    addRules(b, at, rnd, rules, plan.only);
    people.forEach((p, k) => {
      p.clues = [];
      if (level.liars && level.liars.includes(p.name)) {
        p.clues = [p.name === murderer ? lie(b, at, k, rnd) : pick(trueClues(b, at, k, rnd), LIAR_KINDS, rnd)];
        return;
      }
      const pool = trueClues(b, at, k, rnd);
      for (let x = 0; x < 12 && p.clues.length < 3; x++) {
        const c = pick(pool, mix, rnd);
        if (!p.clues.some((y) => family(y) === family(c))) p.clues.push(c);
      }
    });
    let res = solve();
    if (!res.solved) continue;
    // Take clues away, plain ones first so this term's new idea survives.
    const order = shuffle(people.flatMap((p) => p.clues.map((c) => [p, c])), rnd)
      .sort((x, y) => (y[0].clues.length - x[0].clues.length) || (need.includes(x[1].k) - need.includes(y[1].k)));
    for (const [p, c] of order) {
      if (p.clues.length < 2) continue;
      const keep = p.clues;
      p.clues = keep.filter((x) => x !== c);
      const again = solve();
      if (again.solved) res = again; else p.clues = keep;
    }
    if (people.some((p) => p.clues.length > 2)) continue;
    const rate = Logic.rate(res.steps);
    seen.push(rate.score);
    if (rate.tier < minTier || rate.score < score[0] || rate.score > score[1]) continue;
    const all = people.flatMap((p) => p.clues);
    if (need.length && all.filter((c) => need.includes(c.k)).length < needs) continue;
    good++;
    // Prefer levels with varied clues that are short and not repeated.
    const variety = new Set(all.map((c) => c.k)).size;
    const repeats = all.length - new Set(all.map((c) => c.k + (c.t || c.room || c.n || ''))).size;
    const things = all.filter((c) => ['on', 'beside', 'room', 'corner', 'or'].includes(c.k)).length;
    const lines = all.filter((c) => c.k === 'row' || c.k === 'col').length;
    const links = all.filter(Logic.isBinary).length;
    const merit = variety * 1.5 - repeats * 2 - all.length * 0.5 + things * 1.5 -
      Math.max(0, lines - 1) * 2 - Math.max(0, links - people.length / 2) * 2;
    if (!best || merit > best.merit) {
      best = { merit, rate, level: JSON.parse(JSON.stringify(level)) };
    }
  }
  seen.sort((x, y) => x - y);
  if (process.env.SCORES || !best) {
    const q = (f) => seen[Math.floor((seen.length - 1) * f)];
    const about = `Level ${plan.id}: ${seen.length} sets were solvable. Scores: lowest ${q(0)}, middle ${q(0.5)}, top tenth ${q(0.9)}, highest ${q(1)}; ${good} fit the recipe.`;
    if (!best) throw new Error(`${about} Nothing fits the recipe.`);
    process.stderr.write(about + '\n');
  }
  return { ...best.level, par: best.rate };
}

/** Decide who did it in every level, avoiding anyone guilty in the last few. */
function castMurderers(plans) {
  const rnd = random(1908), recent = [];
  return plans.map((plan) => {
    const fair = plan.suspects.filter((n) => !ALWAYS_INNOCENT.includes(n));
    const fresh = fair.filter((n) => !recent.includes(n));
    const from = fresh.length ? fresh : fair;
    recent.push(from[Math.floor(rnd() * from.length)]);
    if (recent.length > 9) recent.shift();
    return recent[recent.length - 1];
  });
}

/** Build one level in its own Node process so several can run at once. */
const inWorker = (id) => new Promise((ok, fail) => {
  execFile(process.execPath, [__filename, '--one', String(id)], { maxBuffer: 1e7 },
    (err, out, log) => (process.env.SCORES && log && console.error(log.trim()), err ? fail(new Error(log || err.message)) : ok(JSON.parse(out))));
});

async function main() {
  const args = process.argv.slice(2);
  const murderers = castMurderers(PLANS);
  if (args[0] === '--one') {
    const x = PLANS.findIndex((p) => p.id === Number(args[1]));
    process.stdout.write(JSON.stringify(build(PLANS[x], murderers[x])));
    return;
  }
  const levels = fs.existsSync(OUT) ? require(OUT).LEVELS : [];
  const only = args.map(Number);
  const queue = PLANS.filter((p) => only.includes(p.id) || !levels.some((l) => l.id === p.id));
  const save = () => {
    levels.sort((x, y) => x.id - y.id);
    // Keeping each clue and object on one line makes git diffs easy to read.
    const text = JSON.stringify(levels, null, 1)
      .replace(/\{([^{}[\]]*)\}/g, (m, x) => `{ ${x.trim().replace(/\s*\n\s*/g, ' ')} }`);
    fs.writeFileSync(OUT, '// Made by tools/build-levels.js from tools/floorplans.js. Do not edit by hand.\n' +
      `const LEVELS = ${text};\nif (typeof module !== 'undefined') module.exports = { LEVELS };\n`);
  };
  if (args[0] === '--text') {
    for (const l of levels) {
      const { story, building, scene, rooms } = parse(PLANS.find((p) => p.id === l.id));
      Object.assign(l, { story, building, scene, rooms });
    }
    save();
    console.log('Stories and names are up to date. Clues did not change.');
    return;
  }
  const worker = async () => {
    for (let plan; (plan = queue.shift());) {
      const level = await inWorker(plan.id).catch((err) => { console.error(err.message); process.exitCode = 1; });
      if (!level) continue;
      const old = levels.findIndex((l) => l.id === plan.id);
      if (old >= 0) levels[old] = level; else levels.push(level);
      save();
      const b = Logic.compile(level);
      console.log(`\nLevel ${plan.id} ${plan.building}: hardest idea ${level.par.tier}, score ${level.par.score}`);
      level.people.forEach((p) => console.log('  ' + Logic.clueText(b, p)));
    }
  };
  await Promise.all(os.cpus().map(worker));
  console.log(`\njs/levels.js now has ${levels.length} levels.`);
}

module.exports = { parse, PLANS };
if (require.main === module) {
  main().catch((err) => { console.error(err.message); process.exit(1); });
}
