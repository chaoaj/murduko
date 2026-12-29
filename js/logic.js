/*
 * logic.js - the rules of Murduko, with no drawing and no page code.
 * Used by the game in the browser (hints, checking) and by the Node tools
 * that build and test levels, so both always agree on the rules.
 *
 * THE RULES
 *  - One person in every row and one person in every column.
 *  - Nobody can stand on a blocked object (table, plant, bookshelf ...).
 *  - "Beside" means directly north, south, east or west, in the same area.
 *  - The victim is in an area with exactly one other person: the murderer.
 *
 * SPECIAL RULES a level can add
 *  - empty   ['B']            nobody was in these areas
 *  - every   true             every area had at least one person in it
 *  - counts  { B: 3 }         exactly this many people were in the area
 *  - only    { B: 'staff' }   only people with this role were in the area
 *  - liars   ['Ann', 'Bo']    one of these is the murderer, whose clue is false
 */
const Logic = (() => {
  const objects = () =>
    typeof CATALOG !== 'undefined' ? CATALOG : require('./objects.js').CATALOG;

  /** Turn a level from levels.js into fast lookup tables. */
  function compile(level) {
    const cat = objects();
    const n = level.size;
    const total = n * n;
    const room = new Array(total);      // room id of each square
    const obj = new Array(total).fill(null); // object type on each square
    const objId = new Array(total).fill(-1);
    for (let i = 0; i < total; i++) room[i] = level.map[Math.floor(i / n)][i % n];
    level.objects.forEach((o, id) => {
      for (let r = o.r; r < o.r + o.h; r++) {
        for (let c = o.c; c < o.c + o.w; c++) {
          obj[r * n + c] = o.t;
          objId[r * n + c] = id;
        }
      }
    });
    const open = obj.map((t) => t === null || cat[t].occupiable);
    const near = [];
    const corner = [];
    for (let i = 0; i < total; i++) {
      const r = Math.floor(i / n), c = i % n;
      const inRoom = (rr, cc) =>
        rr >= 0 && cc >= 0 && rr < n && cc < n && room[rr * n + cc] === room[i];
      const N = inRoom(r - 1, c), S = inRoom(r + 1, c);
      const W = inRoom(r, c - 1), E = inRoom(r, c + 1);
      near.push([[N, i - n], [S, i + n], [W, i - 1], [E, i + 1]]
        .filter((p) => p[0]).map((p) => p[1]));
      corner.push((!N || !S) && (!W || !E));
    }
    const names = level.people.map((p) => p.name).concat(level.victim);
    return {
      level, n, total, room, obj, objId, open, near, corner, names,
      count: names.length, victim: names.length - 1,
      rowOf: (i) => Math.floor(i / n), colOf: (i) => i % n,
      roomName: (id) => level.rooms.find((x) => x.id === id).name,
      // "in the Lounge", "on the Main Stage", "in Room 301"
      inRoom: (id) => {
        const r = level.rooms.find((x) => x.id === id);
        return `${r.prep || 'in the'} ${r.name}`;
      }
    };
  }

  // Beside a DIFFERENT object: two chairs side by side count, two squares of one carpet do not.
  const besideType = (b, i, t) => b.near[i].some((j) => b.obj[j] === t && b.objId[j] !== b.objId[i]);

  /** Clues about one person only. Returns true, false, or null if not that kind. */
  function unary(b, clue, i) {
    switch (clue.k) {
      case 'room': return b.room[i] === clue.room;
      case 'notroom': return b.room[i] !== clue.room;
      case 'on': return b.obj[i] === clue.t;
      case 'bare': return b.obj[i] === null;
      case 'beside': return besideType(b, i, clue.t);
      case 'notbeside': return !besideType(b, i, clue.t);
      case 'row': return b.rowOf(i) === clue.n;
      case 'col': return b.colOf(i) === clue.n;
      case 'corner': return b.corner[i];
      case 'or': return unary(b, clue.a, i) || unary(b, clue.b, i);
      case 'not': { const x = unary(b, clue.c, i); return x === null ? null : !x; }
      default: return null;
    }
  }

  /** Clues that link two people. i = the speaker's square, j = the other person's. */
  function binary(b, clue, i, j) {
    const dr = b.rowOf(i) - b.rowOf(j), dc = b.colOf(i) - b.colOf(j);
    switch (clue.k) {
      case 'rows': return dr === clue.d;
      case 'cols': return dc === clue.d;
      case 'north': return dr < 0;
      case 'south': return dr > 0;
      case 'west': return dc < 0;
      case 'east': return dc > 0;
      case 'same': return b.room[i] === b.room[j];
      case 'notsame': return b.room[i] !== b.room[j];
      case 'sameobj': return b.obj[i] !== null && b.obj[i] === b.obj[j];
      case 'diag': return Math.abs(dr) === 1 && Math.abs(dc) === 1;
      case 'not': return !binary(b, clue.c, i, j);
      default: return null;
    }
  }
  const isBinary = (clue) => clue.p !== undefined;

  /**
   * For a level with a liar: the same level, supposing `name` is the liar. Their
   * clue is turned around, and they are the one who was with the victim.
   */
  function suppose(b, name) {
    b.supposed = b.supposed || {};
    if (!b.supposed[name]) {
      const people = b.level.people.map((p) => (p.name !== name ? p : {
        ...p,
        clues: p.clues.map((c) => (isBinary(c) ? { k: 'not', c, p: c.p } : { k: 'not', c }))
          .concat({ k: 'same', p: b.level.victim })
      }));
      b.supposed[name] = { ...b, supposed: null, level: { ...b.level, people, liars: undefined } };
    }
    return b.supposed[name];
  }

  /** Is every rule and clue satisfied by this full list of squares? */
  function isSolution(b, at) {
    if (b.level.liars) return b.level.liars.some((n) => isSolution(suppose(b, n), at));
    const rows = new Set(at.map(b.rowOf)), cols = new Set(at.map(b.colOf));
    if (rows.size !== b.count || cols.size !== b.count) return false;
    if (at.some((i, k) => !allowed(b, k, i))) return false;
    const inRoom = (id) => at.filter((i) => b.room[i] === id).length;
    if (inRoom(b.room[at[b.victim]]) !== 2) return false;
    if (b.level.every && b.level.rooms.some((x) => !inRoom(x.id))) return false;
    if (Object.entries(b.level.counts || {}).some(([id, n]) => inRoom(id) !== n)) return false;
    return b.level.people.every((p, k) => p.clues.every((c) => {
      if (c.k === 'alone') return inRoom(b.room[at[k]]) === 1;
      if (isBinary(c)) return binary(b, c, at[k], at[b.names.indexOf(c.p)]);
      return unary(b, c, at[k]);
    }));
  }

  const roleOf = (b, k) => (k === b.victim ? b.level.victimRole : b.level.people[k].role);
  /** Can person k ever stand on square i, before looking at their clues? */
  function allowed(b, k, i) {
    const id = b.room[i], only = b.level.only || {};
    return b.open[i] && !(b.level.empty || []).includes(id) && (!only[id] || only[id] === roleOf(b, k));
  }

  /** Brute force: collect up to `limit` solutions. Independent of the step solver. */
  function bruteForce(b, limit = 2) {
    if (b.level.liars) {
      const all = b.level.liars.flatMap((n) => bruteForce(suppose(b, n), limit));
      return [...new Map(all.map((at) => [at.join(), at])).values()].slice(0, limit);
    }
    const links = b.names.map(() => []);
    b.level.people.forEach((p, k) => p.clues.forEach((c) => {
      if (!isBinary(c)) return;
      const q = b.names.indexOf(c.p);
      links[k].push([q, (i, j) => binary(b, c, i, j)]);
      links[q].push([k, (i, j) => binary(b, c, j, i)]);
    }));
    const at = new Array(b.count).fill(-1), found = [];
    (function go(left, lists) {
      if (found.length >= limit) return;
      if (!left) { if (isSolution(b, at)) found.push(at.slice()); return; }
      // Place whoever has the fewest squares left.
      let k = -1;
      lists.forEach((l, q) => { if (at[q] < 0 && (k < 0 || l.length < lists[k].length)) k = q; });
      for (const i of lists[k]) {
        at[k] = i;
        const next = lists.map((l, q) => {
          if (at[q] >= 0) return l;
          const mine = links[k].filter((x) => x[0] === q);
          return l.filter((j) => b.rowOf(j) !== b.rowOf(i) && b.colOf(j) !== b.colOf(i) &&
            mine.every((x) => x[1](i, j)));
        });
        if (next.every((l) => l.length)) go(left - 1, next);
        at[k] = -1;
      }
    })(b.count, initial(b).cand.map(listOf));
    return found;
  }

  // ---------------------------------------------------------------- step solver
  /** Starting candidates: every open square that fits each person's own clues. */
  function initial(b, placed = {}) {
    const cand = b.names.map((name, k) => {
      const set = new Uint8Array(b.total);
      const clues = k === b.victim ? [] : b.level.people[k].clues;
      for (let i = 0; i < b.total; i++) {
        set[i] = allowed(b, k, i) &&
          (placed[name] === undefined || placed[name] === i) &&
          clues.every((c) => unary(b, c, i) !== false) ? 1 : 0;
      }
      return set;
    });
    return { cand, done: new Array(b.count).fill(false) };
  }

  const listOf = (set) => {
    const out = [];
    for (let i = 0; i < set.length; i++) if (set[i]) out.push(i);
    return out;
  };

  /** Remove squares from one person. Returns how many were removed. */
  function drop(s, k, test) {
    let n = 0;
    for (let i = 0; i < s.cand[k].length; i++) {
      if (s.cand[k][i] && test(i)) { s.cand[k][i] = 0; n++; }
    }
    return n;
  }

  const dirWord = { row: 'row', col: 'column' };

  // Each technique makes one deduction and returns { tier, text, who } or null.
  const techniques = [
    function single(b, s) {
      for (let k = 0; k < b.count; k++) {
        if (s.done[k]) continue;
        const l = listOf(s.cand[k]);
        if (l.length !== 1) continue;
        s.done[k] = true;
        const i = l[0];
        for (let q = 0; q < b.count; q++) {
          if (q !== k) drop(s, q, (j) => b.rowOf(j) === b.rowOf(i) || b.colOf(j) === b.colOf(i));
        }
        return { tier: 1, who: k, cell: i, text: `Only one square is left that fits ${b.names[k]}.` };
      }
      return null;
    },
    function onlyPersonForLine(b, s) {
      for (const line of ['row', 'col']) {
        const of = line === 'row' ? b.rowOf : b.colOf;
        for (let x = 0; x < b.n; x++) {
          const who = [];
          for (let k = 0; k < b.count; k++) {
            if (s.cand[k].some((v, i) => v && of(i) === x)) who.push(k);
          }
          if (who.length === 0) return { tier: 0, dead: true };
          if (who.length === 1 && drop(s, who[0], (i) => of(i) !== x)) {
            return {
              tier: 2, who: who[0],
              text: `Somebody must be in ${dirWord[line]} ${x + 1}, and ${b.names[who[0]]} is the only person who can be.`
            };
          }
        }
      }
      return null;
    },
    function personFillsLine(b, s) {
      for (let k = 0; k < b.count; k++) {
        if (s.done[k]) continue;
        const l = listOf(s.cand[k]);
        for (const line of ['row', 'col']) {
          const of = line === 'row' ? b.rowOf : b.colOf;
          const x = of(l[0]);
          if (!l.every((i) => of(i) === x)) continue;
          let n = 0;
          for (let q = 0; q < b.count; q++) if (q !== k) n += drop(s, q, (i) => of(i) === x);
          if (n) {
            return {
              tier: 3, who: k,
              text: `${b.names[k]} must be somewhere in ${dirWord[line]} ${x + 1}, so nobody else can be.`
            };
          }
        }
      }
      return null;
    },
    function linkedPeople(b, s) {
      for (let k = 0; k < b.victim; k++) {
        for (const c of b.level.people[k].clues) {
          if (!isBinary(c)) continue;
          const q = b.names.indexOf(c.p);
          const fits = (i, j) => b.rowOf(i) !== b.rowOf(j) && b.colOf(i) !== b.colOf(j) &&
            binary(b, c, i, j);
          const lk = listOf(s.cand[k]), lq = listOf(s.cand[q]);
          const a = drop(s, k, (i) => !lq.some((j) => fits(i, j)));
          const z = drop(s, q, (j) => !lk.some((i) => fits(i, j)));
          if (a + z) {
            return {
              tier: 3, who: a ? k : q,
              text: `${b.names[k]}'s clue about ${b.names[q]} rules out some squares: check where both could be.`
            };
          }
        }
      }
      return null;
    },
    function aloneInRoom(b, s) {
      for (let k = 0; k < b.victim; k++) {
        if (!b.level.people[k].clues.some((c) => c.k === 'alone')) continue;
        const rooms = [...new Set(listOf(s.cand[k]).map((i) => b.room[i]))];
        for (let q = 0; q < b.count; q++) {
          if (q === k) continue;
          const rq = [...new Set(listOf(s.cand[q]).map((i) => b.room[i]))];
          if (rooms.length === 1 && drop(s, q, (i) => b.room[i] === rooms[0])) {
            return { tier: 3, who: k, text: `${b.names[k]} was alone ${b.inRoom(rooms[0])}, so nobody else was there.` };
          }
          if (rq.length === 1 && drop(s, k, (i) => b.room[i] === rq[0])) {
            return { tier: 3, who: k, text: `${b.names[q]} was ${b.inRoom(rq[0])}, so ${b.names[k]}, who was alone, was not.` };
          }
        }
      }
      return null;
    },
    function victimsRoom(b, s) {
      const v = b.victim, name = b.names[v];
      const rooms = [...new Set(listOf(s.cand[v]).map((i) => b.room[i]))];
      for (const id of rooms) {
        const must = [], may = [];
        for (let q = 0; q < v; q++) {
          const l = listOf(s.cand[q]);
          if (l.some((i) => b.room[i] === id)) may.push(q);
          if (l.length && l.every((i) => b.room[i] === id)) must.push(q);
        }
        if ((must.length > 1 || may.length === 0) && drop(s, v, (i) => b.room[i] === id)) {
          return {
            tier: 3, who: v,
            text: `${name} cannot be ${b.inRoom(id)}: ` +
              (may.length === 0 ? 'no suspect can be there.' : 'at least two suspects are there.')
          };
        }
        if (rooms.length === 1) {
          if (must.length === 1) {
            let n = 0;
            for (let q = 0; q < v; q++) if (q !== must[0]) n += drop(s, q, (i) => b.room[i] === id);
            if (n) {
              return { tier: 3, who: must[0], text: `${name} and ${b.names[must[0]]} are both ${b.inRoom(id)}, and the victim was with only one person. Everyone else was elsewhere.` };
            }
          } else if (must.length === 0 && may.length === 1 && drop(s, may[0], (i) => b.room[i] !== id)) {
            return { tier: 3, who: may[0], text: `${name} was ${b.inRoom(id)} with one other person, and only ${b.names[may[0]]} could have been there.` };
          }
        }
      }
      return null;
    },
    function headCount(b, s) {
      const counts = b.level.counts || {};
      if (!b.level.every && !b.level.counts) return null;
      for (const { id } of b.level.rooms) {
        const lo = counts[id] !== undefined ? counts[id] : b.level.every ? 1 : 0;
        const hi = counts[id] !== undefined ? counts[id] : Infinity;
        if (!lo && hi === Infinity) continue;
        const must = [], may = [];
        for (let k = 0; k < b.count; k++) {
          const l = listOf(s.cand[k]);
          if (l.some((i) => b.room[i] === id)) may.push(k);
          if (l.every((i) => b.room[i] === id)) must.push(k);
        }
        if (may.length < lo || must.length > hi) return { tier: 0, dead: true };
        let n = 0;
        if (must.length === hi) {
          for (const k of may) if (!must.includes(k)) n += drop(s, k, (i) => b.room[i] === id);
          if (n) return { tier: 3, who: may[0], text: `${hi === 1 ? 'The one person' : `All ${hi} people`} ${b.inRoom(id)} ${hi === 1 ? 'is' : 'are'} accounted for${hi ? ': ' + join(must.map((k) => b.names[k])) : ''}. Nobody else was there.` };
        }
        if (may.length === lo) {
          for (const k of may) n += drop(s, k, (i) => b.room[i] !== id);
          if (n) return { tier: 3, who: may[0], text: `Only ${join(may.map((k) => b.names[k]))} could have been ${b.inRoom(id)}, and ${lo === 1 ? 'somebody was' : `${lo} people were`}.` };
        }
      }
      return null;
    },
    (b, s) => groupLock(b, s, 2, 4),
    (b, s) => groupLock(b, s, 3, 5)
  ];

  /** Two (or three) people who share exactly two (or three) rows or columns. */
  function groupLock(b, s, size, tier) {
    const free = [...Array(b.count).keys()].filter((k) => !s.done[k]);
    if (free.length <= size) return null;
    for (const line of ['row', 'col']) {
      const of = line === 'row' ? b.rowOf : b.colOf;
      const mask = free.map((k) => listOf(s.cand[k]).reduce((m, i) => m | (1 << of(i)), 0));
      const pick = (from, chosen, m) => {
        if (chosen.length === size) {
          if (bits(m) !== size) return null;
          let n = 0;
          free.forEach((k, x) => {
            if (!chosen.includes(x)) n += drop(s, k, (i) => m & (1 << of(i)));
          });
          if (!n) return null;
          const lines = [...Array(b.n).keys()].filter((x) => m & (1 << x)).map((x) => x + 1);
          const who = chosen.map((x) => b.names[free[x]]);
          return {
            tier, who: free[chosen[0]],
            text: `${join(who)} must share ${dirWord[line]}s ${join(lines)}, so nobody else can use them.`
          };
        }
        for (let x = from; x < free.length; x++) {
          if (bits(m | mask[x]) > size) continue;
          const hit = pick(x + 1, chosen.concat(x), m | mask[x]);
          if (hit) return hit;
        }
        return null;
      };
      const hit = pick(0, [], 0);
      if (hit) return hit;
    }
    return null;
  }
  const bits = (m) => { let n = 0; while (m) { m &= m - 1; n++; } return n; };
  const join = (a) => a.length < 2 ? a.join('') :
    a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

  /**
   * Solve the way a person would, always trying the simplest idea first.
   * maxTier limits the ideas allowed. Returns { solved, at, steps, dead }.
   */
  function solve(b, { placed = {}, maxTier = 5, stop = null } = {}) {
    if (b.level.liars) return solveLiar(b, { placed, maxTier, stop });
    const s = initial(b, placed);
    const steps = [];
    for (;;) {
      if (s.cand.some((set) => !set.includes(1))) return { solved: false, dead: true, steps, s };
      let hit = null;
      for (const t of techniques) {
        hit = t(b, s);
        if (hit) break;
      }
      if (!hit || hit.tier > maxTier) break;
      if (hit.dead) return { solved: false, dead: true, steps, s };
      steps.push(hit);
      if (stop && stop(hit)) return { solved: false, steps, s };
    }
    const solved = s.done.every(Boolean);
    return { solved, at: solved ? s.cand.map((set) => set.indexOf(1)) : null, steps, s };
  }

  /** Suppose each possible liar in turn. All but one must lead to a contradiction. */
  function solveLiar(b, options) {
    const steps = [], alive = [];
    for (const name of b.level.liars) {
      const res = solve(suppose(b, name), { ...options, stop: null });
      if (!res.dead) { alive.push(name); continue; }
      steps.push({
        tier: 5, who: b.names.indexOf(name), aside: rate(res.steps).score,
        text: `Suppose ${name} is lying and was with ${b.level.victim}. The clues contradict each other, so ${name} told the truth.`
      });
    }
    if (alive.length !== 1) return { solved: false, dead: !alive.length, steps };
    const res = solve(suppose(b, alive[0]), options);
    steps.push({ tier: 2, who: b.names.indexOf(alive[0]), text: `That leaves ${alive[0]} as the liar and the murderer.` });
    return { ...res, steps: steps.concat(res.steps), liar: alive[0] };
  }

  /** How hard is it? The highest tier needed and a weighted count of the ideas used. */
  function rate(steps) {
    const weight = [0, 0, 1, 2, 5, 8];
    return {
      tier: Math.max(0, ...steps.map((x) => x.tier)),
      score: steps.reduce((sum, x) => sum + weight[x.tier] + Math.round((x.aside || 0) / 4), 0)
    };
  }

  /** The next person who can be worked out from correctly placed people. */
  function hint(b, placed) {
    const res = solve(b, { placed, stop: (h) => h.tier === 1 && placed[b.names[h.who]] === undefined });
    const last = res.steps[res.steps.length - 1];
    if (!last || last.tier !== 1 || placed[b.names[last.who]] !== undefined) return null;
    return {
      name: b.names[last.who], cell: last.cell,
      reasons: (res.liar ? [`Only ${res.liar} can be the liar. Suppose it is anyone else and the clues contradict each other.`] : [])
        .concat(res.steps.filter((x) => x.tier > 1 && x.aside === undefined).slice(-3).map((x) => x.text), last.text)
    };
  }

  /** The murderer: whoever shares a room with the victim. */
  function murderer(b, at) {
    const id = b.room[at[b.victim]];
    return b.names[at.findIndex((i, k) => k !== b.victim && b.room[i] === id)];
  }

  // ---------------------------------------------------------------- clue wording
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
  function phrase(b, c) {
    const cat = objects();
    const last = b.n - 1;
    switch (c.k) {
      case 'room': return b.inRoom(c.room);
      case 'notroom': return `not ${b.inRoom(c.room)}`;
      case 'on': return cat[c.t].on;
      case 'bare': return 'on a square with no object';
      case 'beside': return `beside ${cat[c.t].a}`;
      case 'notbeside': return `not beside ${cat[c.t].a}`;
      case 'row': return c.n === 0 ? 'in the northernmost row' : c.n === last ? 'in the southernmost row' : `in row ${c.n + 1}`;
      case 'col': return c.n === 0 ? 'in the westernmost column' : c.n === last ? 'in the easternmost column' : `in column ${c.n + 1}`;
      case 'corner': return 'in the corner of an area';
      case 'alone': return 'alone in an area';
      case 'rows': return `exactly ${plural(Math.abs(c.d), 'row')} ${c.d < 0 ? 'north' : 'south'} of ${c.p}`;
      case 'cols': return `exactly ${plural(Math.abs(c.d), 'column')} ${c.d < 0 ? 'west' : 'east'} of ${c.p}`;
      case 'north': case 'south': case 'east': case 'west': return `somewhere ${c.k} of ${c.p}`;
      case 'same': return `in the same area as ${c.p}`;
      case 'notsame': return `not in the same area as ${c.p}`;
      case 'sameobj': return `on the same kind of object as ${c.p}`;
      case 'diag': return `diagonally next to ${c.p}`;
      case 'or': return `either ${phrase(b, c.a)} or ${phrase(b, c.b)}`;
      default: throw new Error(`Unknown clue ${c.k}`);
    }
  }
  // Say where first, then what is nearby, then who.
  const ORDER = ['room', 'alone', 'corner', 'on', 'bare', 'beside', 'row', 'col'];
  const rank = (c) => (ORDER.includes(c.k) ? ORDER.indexOf(c.k) : 99);
  const ROLES = { student: 'a student', professor: 'a professor', staff: 'a staff member' };
  const PLURAL = { student: 'students', professor: 'professors', staff: 'staff members' };
  function clueText(b, person) {
    const words = [...person.clues].sort((x, y) => rank(x) - rank(y));
    const plain = words.filter((c) => c.k !== 'or').map((c) => phrase(b, c));
    const either = words.filter((c) => c.k === 'or').map((c) => phrase(b, c));
    // "either" gets its own part of the sentence so "and" and "or" never mix.
    const said = plain.length && either.length ? `${join(plain)}, and was ${either[0]}` : join(plain.concat(either));
    return `${person.name}${person.role ? `, ${ROLES[person.role]},` : ''} was ${said}.`;
  }
  const victimText = (b) => `${b.level.victim}, the victim${b.level.victimRole ? ` and ${ROLES[b.level.victimRole]}` : ''}, was alone with the murderer.`;

  /** The level's special rules, in words. */
  function ruleTexts(b) {
    const l = b.level, out = (l.empty || []).map((id) => `Nobody was ${b.inRoom(id)}.`);
    if (l.every) out.push('Every area had at least one person in it.');
    for (const [id, n] of Object.entries(l.counts || {})) {
      out.push(n === 0 ? `Nobody was ${b.inRoom(id)}.` : `Exactly ${n} ${n === 1 ? 'person was' : 'people were'} ${b.inRoom(id)}.`);
    }
    if (l.counts) out.push('Head counts include the victim.');
    for (const [id, role] of Object.entries(l.only || {})) out.push(`Only ${PLURAL[role]} were ${b.inRoom(id)}.`);
    if (l.liars) out.push(`One of ${l.liars.slice(0, -1).join(', ')}, and ${l.liars[l.liars.length - 1]} is the murderer, and the murderer's clue is false. Everyone else told the truth.`);
    return out;
  }

  return {
    compile, unary, binary, isBinary, isSolution, bruteForce, solve, rate, hint,
    murderer, phrase, clueText, victimText, ruleTexts, join, besideType
  };
})();
if (typeof module !== 'undefined') module.exports = { Logic };
