/*
 * draw-floorplans.js - lays out and furnishes the floors listed in scenes.js.
 *
 * 1. Split the floor into rooms. A hallway, if there is one, is drawn first.
 * 2. Give the bigger spaces to the bigger kinds of room.
 * 3. Furnish each room from its KIT: beds go against walls, chairs go beside tables.
 * It tries many layouts per floor and keeps the best one. The same level number
 * always gives the same floor.
 */
const { FLOORS, CATALOG } = require('../js/objects.js');
const { JMU_NAMES } = require('../js/names.js');
const { TERMS } = require('../js/level-plan.js');
const { random, shuffle } = require('./random.js');

/*
 * KITS   type: [share of the floor, 'floor colors', 'furniture']
 * Furniture: name  size  where  how many per 10 squares.   "!" means at least one.
 *   wall = against a wall, mid = away from walls, any = anywhere,
 *   by:x = beside an x (falls back to anywhere)
 */
const KITS = {
  bedroom:   [3, 'wood lilac mint rose sky court', 'bed 1x2 wall 1.4!; desk 1x1 wall .9!; wardrobe 1x1 wall .7; chair 1x1 by:desk .9; dresser 1x1 wall .5; carpet 1x2 mid .4'],
  suite:     [3.4, 'wood rose mint lilac court', 'bed 1x2 wall .9!; sofa 1x2 wall .6; tv 1x1 wall .5!; dresser 1x1 wall .5; carpet 1x2 mid .5; plant 1x1 wall .4; chair 1x1 any .5'],
  hall:      [0, 'tile concrete', 'bench 1x2 wall .8!; plant 1x1 wall .8!; vending 1x1 wall .5; cooler 1x1 wall .5'],
  lobby:     [3.4, 'tile concrete path', 'plant 1x1 wall .8!; sculpture 1x1 any .5!; bench 1x2 wall .8; turnstile 1x1 any .5; carpet 1x2 mid .5; sofa 1x2 wall .4'],
  lounge:    [3, 'lilac rose mint wood', 'sofa 1x2 wall 1!; carpet 1x2 mid .7!; table 1x1 any .5; plant 1x1 wall .6; chair 1x1 by:table .8; tv 1x1 wall .5'],
  study:     [2.4, 'lilac mint sky wood', 'table 1x1 any .9!; chair 1x1 by:table 1.4!; whiteboard 1x1 wall .6!; bookshelf 1x1 wall .5; plant 1x1 wall .4'],
  lecture:   [3.6, 'wood court mint lilac', 'lectern 1x1 wall .5!; whiteboard 1x1 wall .5!; desk 1x1 any .9; chair 1x1 by:desk 1.7!; plant 1x1 wall .4'],
  complab:   [3.2, 'sky lilac mint concrete', 'workstation 1x1 wall 2.2!; printer 1x1 wall .5!; server 1x1 wall .4; whiteboard 1x1 wall .4; plant 1x1 wall .4'],
  lab:       [3, 'mint sky concrete', 'labtable 1x2 any .8!; chair 1x1 by:labtable 1!; workstation 1x1 wall .8; whiteboard 1x1 wall .4; plant 1x1 wall .4'],
  office:    [2.6, 'rose lilac wood mint', 'desk 1x1 any 1!; chair 1x1 by:desk 1.2!; bookshelf 1x1 wall .8!; plant 1x1 wall .5; printer 1x1 wall .4; carpet 1x2 mid .4'],
  boardroom: [2.8, 'rose wood lilac sky', 'table 1x2 mid .7!; chair 1x1 by:table 2!; whiteboard 1x1 wall .5!; plant 1x1 wall .4; tv 1x1 wall .4'],
  stacks:    [3.4, 'wood path lilac', 'bookshelf 1x2 any 1.3!; bookshelf 1x1 wall .5; chair 1x1 any .8!; table 1x1 any .4; workstation 1x1 wall .4'],
  reading:   [3.8, 'rose wood mint lilac', 'table 1x2 mid .7!; chair 1x1 by:table 1.5!; bookshelf 1x1 wall .6!; sculpture 1x1 wall .4; carpet 1x2 any .5; plant 1x1 wall .4'],
  makery:    [3.2, 'concrete sky mint', 'table 1x1 any .8!; workstation 1x1 wall .9!; printer 1x1 wall .6!; crate 1x1 wall .6; chair 1x1 by:table .8; easel 1x1 any .4'],
  studio:    [3, 'path concrete sky', 'easel 1x1 any 1.1!; table 1x1 any .7!; chair 1x1 by:easel 1; sculpture 1x1 wall .5; crate 1x1 wall .4'],
  gallery:   [3, 'rose lilac tile path', 'display 1x1 any 1!; sculpture 1x1 any .5; statue 1x1 wall .5; bench 1x2 mid .7!; plant 1x1 wall .3'],
  dining:    [5, 'wood court path', 'table 1x2 mid .6!; table 1x1 any .6; chair 1x1 by:table 2.1!; plant 1x1 wall .4; register 1x1 wall .2'],
  cafe:      [3, 'wood rose path court', 'table 1x1 any 1!; chair 1x1 by:table 1.6!; counter 1x1 wall .5!; register 1x1 wall .4; plant 1x1 wall .4'],
  kitchen:   [2.6, 'sky tile mint', 'stove 1x1 wall .8!; fridge 1x1 wall .6!; table 1x1 any .7; counter 1x2 wall .5; chair 1x1 by:table .7'],
  serving:   [2.4, 'tile rose court sky', 'counter 1x2 wall .9!; register 1x1 any .5!; oven 1x1 wall .5; icecream 1x1 wall .4; chair 1x1 any .8'],
  store:     [3, 'wood court mint', 'bookshelf 1x1 any 1!; bookshelf 1x2 wall .5; register 1x1 wall .5!; fridge 1x1 wall .5; crate 1x1 any .5; carpet 1x2 any .3'],
  checkout:  [2.4, 'tile concrete', 'register 1x1 any 1.1!; turnstile 1x1 any 1!; plant 1x1 wall .4; bench 1x1 wall .5'],
  storage:   [2, 'concrete path tile', 'crate 1x1 any 1.7!; bookshelf 1x1 wall .6; chair 1x1 any .5; cooler 1x1 wall .3'],
  serverroom:[2, 'concrete sky', 'server 1x1 any 1.5!; workstation 1x1 wall .8!; chair 1x1 any .5; crate 1x1 wall .3'],
  frontdesk: [2.4, 'tile lilac court rose', 'desk 1x1 any .9!; chair 1x1 by:desk .9; register 1x1 any .5!; plant 1x1 wall .5; bench 1x2 wall .6; printer 1x1 wall .3'],
  concourse: [2.4, 'concrete tile', 'vending 1x1 wall .8!; bench 1x2 wall .8!; plant 1x1 wall .6; turnstile 1x1 any .8; crate 1x1 wall .4'],
  laundry:   [2.6, 'sky tile concrete', 'washer 1x1 wall 1.5!; table 1x1 any .6!; chair 1x1 by:table .8!; vending 1x1 wall .4'],
  games:     [3.2, 'concrete lilac rose', 'pooltable 1x2 mid .6!; arcade 1x1 wall .9!; sofa 1x2 wall .6; chair 1x1 any .8; tv 1x1 wall .4'],
  gym:       [6.5, 'court', 'hoop 1x1 wall .4!; bleachers 1x2 wall .5!; bench 1x2 wall .4; cooler 1x1 wall .3; carpet 1x2 mid .15'],
  court:     [3.4, 'court mint', 'hoop 1x1 wall .6!; bench 1x2 wall .6!; cooler 1x1 wall .4; mat 1x1 any .4'],
  weights:   [3, 'concrete sky', 'weights 1x2 wall .7!; treadmill 1x1 wall 1!; mat 1x1 any .8; cooler 1x1 wall .4'],
  cardio:    [2.8, 'concrete lilac', 'treadmill 1x1 any 1.8!; tv 1x1 wall .6!; mat 1x1 any .5; cooler 1x1 wall .4'],
  dance:     [3.2, 'wood lilac court', 'mat 1x1 any 1.7!; piano 1x2 wall .3; tv 1x1 wall .4; cooler 1x1 wall .5!; bench 1x2 wall .5'],
  pool:      [4, 'sky', 'pool 2x2 any .4!; bench 1x2 wall .7!; lockers 1x2 wall .4; plant 1x1 wall .4'],
  locker:    [2.6, 'lilac tile concrete', 'lockers 1x2 wall 1.1!; bench 1x2 mid .8!; carpet 1x1 any .4; cooler 1x1 wall .4'],
  climb:     [3.6, 'mint concrete', 'climbwall 1x1 any 1!; mat 1x1 by:climbwall 1.3!; crate 1x1 wall .4; bench 1x2 wall .4'],
  theater:   [4.4, 'rose night', 'seat 1x1 any 3.2!; plant 1x1 wall .3; spotlight 1x1 wall .4'],
  stage:     [3.2, 'wood', 'piano 1x2 wall .5!; spotlight 1x1 wall .8!; carpet 2x2 mid .3; lectern 1x1 any .4; chair 1x1 any .6'],
  music:     [2.8, 'court wood', 'piano 1x2 wall .9!; chair 1x1 by:piano 1!; whiteboard 1x1 wall .4; bookshelf 1x1 wall .4'],
  backstage: [2.6, 'concrete lilac', 'costumes 1x2 wall .8!; dresser 1x1 wall .5; chair 1x1 by:dresser .9!; crate 1x1 any .6; spotlight 1x1 any .4'],
  ballroom:  [5, 'wood', 'table 1x1 any .8!; chair 1x1 by:table 1.4!; piano 1x2 wall .3; carpet 2x2 mid .3; lectern 1x1 wall .3; plant 1x1 wall .3'],
  planetarium:[4.6, 'night', 'projector 1x1 mid .3!; seat 1x1 any 2.6!; desk 1x1 wall .3'],
  observatory:[3, 'night concrete', 'telescope 1x1 any 1!; chair 1x1 by:telescope 1!; workstation 1x1 wall .5; crate 1x1 wall .4'],
  stands:    [2.8, 'concrete', 'bleachers 1x2 any 1.9!; cooler 1x1 wall .4; bench 1x1 any .4'],
  field:     [7, 'turf', 'goalpost 1x1 wall .3!; bench 1x2 wall .4!; cooler 1x1 wall .3; crate 1x1 wall .15'],
  soccer:    [6.5, 'turf grass', 'goal 1x1 wall .4!; bench 1x2 wall .4!; cooler 1x1 wall .3'],
  diamond:   [5.4, 'grass meadow', 'base 1x1 any 1.3!; bench 1x2 wall .4; cooler 1x1 wall .3'],
  tailgate:  [3.4, 'path concrete', 'grill 1x1 any .8!; table 1x1 any .7!; chair 1x1 by:table 1.1; cooler 1x1 any .5'],
  plaza:     [2.8, 'path tile concrete', 'statue 1x1 any .5!; bench 1x2 any 1!; flowers 1x1 any .6; plant 1x1 wall .5'],
  patio:     [2.6, 'path court tile', 'table 1x1 any .8!; chair 1x1 by:table 1.3!; flowers 1x1 wall .5; grill 1x1 wall .3; plant 1x1 wall .4'],
  lawn:      [4.4, 'grass meadow moss', 'tree 1x1 any .8!; bench 1x2 any .7!; flowers 1x1 any .4; statue 1x1 any .2; table 1x1 any .3'],
  garden:    [3, 'meadow mint rose moss', 'flowers 1x2 any .7!; flowers 1x1 any .5; bench 1x1 any .8!; tree 1x1 any .4; bridge 1x2 any .4; sculpture 1x1 any .3'],
  pond:      [3.8, 'mint moss', 'pond 2x2 any .3!; bridge 1x2 any .6!; bench 1x1 any .7!; flowers 1x1 any .5'],
  woods:     [3.6, 'moss grass meadow', 'tree 1x1 any 1.9!; bench 1x1 any .8!; flowers 1x1 any .4; bridge 1x1 any .4'],
  greenhouse:[2.8, 'court path sky', 'flowers 1x2 any .7!; plant 1x1 any 1.2!; table 1x1 any .4; chair 1x1 any .9!']
};

/** Split a rectangle into k rooms, always cutting across the longer side. */
function split(rect, k, rnd) {
  if (k === 1) return [rect];
  const { r, c, h, w } = rect;
  const k1 = k === 2 ? 1 : Math.max(1, Math.min(k - 1, Math.round(k / 2 + (rnd() - 0.5) * 1.6)));
  const share = k1 / k + (rnd() - 0.5) * 0.22;
  for (const across of h > w || (h === w && rnd() < 0.5) ? [true, false] : [false, true]) {
    const len = across ? h : w, other = across ? w : h;
    if (len < 4 || other < 2) continue;
    const cut = Math.max(2, Math.min(len - 2, Math.round(len * share)));
    const a = across ? { r, c, h: cut, w } : { r, c, h, w: cut };
    const b = across ? { r: r + cut, c, h: h - cut, w } : { r, c: c + cut, h, w: w - cut };
    const left = split(a, k1, rnd), right = left && split(b, k - k1, rnd);
    if (left && right) return left.concat(right);
  }
  return null;
}

/** One attempt at the walls. Returns the list of squares for every room. */
function layOut(scene, n, rnd) {
  const hall = scene.rooms.findIndex((x) => x.type === 'hall');
  const others = scene.rooms.map((x, i) => i).filter((i) => i !== hall);
  const cells = (q) => {
    const out = [];
    for (let r = q.r; r < q.r + q.h; r++) for (let c = q.c; c < q.c + q.w; c++) out.push(r * n + c);
    return out;
  };
  const spaces = [], hallCells = [];
  if (hall < 0) spaces.push({ r: 0, c: 0, h: n, w: n });
  else {
    const at = Math.round(n * (0.36 + rnd() * 0.24)), turn = rnd() < 0.6;
    const side = turn ? Math.round(n * (0.35 + rnd() * 0.28)) : -1;
    hallCells.push(...cells({ r: at, c: 0, h: 1, w: n }));
    spaces.push({ r: 0, c: 0, h: at, w: n });
    if (turn && side >= 2 && n - side - 1 >= 2) {
      hallCells.push(...cells({ r: at + 1, c: side, h: n - at - 1, w: 1 }));
      spaces.push({ r: at + 1, c: 0, h: n - at - 1, w: side }, { r: at + 1, c: side + 1, h: n - at - 1, w: n - side - 1 });
    } else spaces.push({ r: at + 1, c: 0, h: n - at - 1, w: n });
  }
  // Share the rooms out by area, then split each space.
  const area = (q) => q.h * q.w;
  const count = spaces.map(() => 1);
  if (count.length > others.length) return null;
  while (count.reduce((x, y) => x + y) < others.length) {
    const x = spaces.map((q, i) => area(q) / count[i] * (0.85 + rnd() * 0.3));
    count[x.indexOf(Math.max(...x))]++;
  }
  const rects = [];
  for (let i = 0; i < spaces.length; i++) {
    const got = split(spaces[i], count[i], rnd);
    if (!got) return null;
    rects.push(...got);
  }
  if (rnd() < 0.5) { // mirror or turn the whole floor so hallways are not all alike
    const flip = (i) => (i % n) * n + Math.floor(i / n);
    rects.forEach((q) => { [q.r, q.c, q.h, q.w] = [q.c, q.r, q.w, q.h]; });
    hallCells.forEach((x, i) => { hallCells[i] = flip(x); });
  }
  const bySize = others.slice().sort((x, y) => KITS[scene.rooms[y].type][0] - KITS[scene.rooms[x].type][0]);
  rects.sort((x, y) => area(y) - area(x));
  const rooms = scene.rooms.map(() => null);
  bySize.forEach((room, i) => { rooms[room] = cells(rects[i]); });
  if (hall >= 0) rooms[hall] = hallCells;
  // Want: big rooms big, nothing tiny.
  const want = others.map((i) => KITS[scene.rooms[i].type][0]);
  const sum = want.reduce((x, y) => x + y), total = n * n - hallCells.length;
  let cost = 0;
  others.forEach((i, x) => {
    const ideal = want[x] / sum * total;
    cost += ((rooms[i].length - ideal) / ideal) ** 2 + (rooms[i].length < 5 ? 1.5 : 0);
  });
  return { rooms, cost };
}

/** Put furniture in every room. Returns the objects, or null if it is too crowded. */
function furnish(scene, rooms, n, rnd) {
  const roomOf = new Array(n * n).fill(-1);
  rooms.forEach((list, i) => list.forEach((x) => { roomOf[x] = i; }));
  const used = new Array(n * n).fill(null), out = [];
  const near = (i) => [[-1, 0], [1, 0], [0, -1], [0, 1]].map(([dr, dc]) => {
    const r = Math.floor(i / n) + dr, c = i % n + dc;
    return r < 0 || c < 0 || r >= n || c >= n ? -1 : r * n + c;
  });
  const openIn = (list) => list.filter((i) => !used[i] || CATALOG[used[i]].occupiable).length;
  const lineOpen = (cells) => cells.every((i) => {
    const r = Math.floor(i / n), c = i % n;
    let row = 0, col = 0;
    for (let k = 0; k < n; k++) {
      const a = r * n + k, b = k * n + c;
      if (!cells.includes(a) && (!used[a] || CATALOG[used[a]].occupiable)) row++;
      if (!cells.includes(b) && (!used[b] || CATALOG[used[b]].occupiable)) col++;
    }
    return row >= n * 0.45 && col >= n * 0.45;
  });
  const order = rooms.map((_, i) => i).sort((x, y) => rooms[x].length - rooms[y].length);
  for (const room of order) {
    const list = rooms[room], type = scene.rooms[room].type;
    const specs = KITS[type][2].split(';').map((x) => {
      const [, name, h, w, where, rate, must] = /^(\w+) (\d)x(\d) (\S+) ([\d.]+)(!?)$/.exec(x.trim());
      return { name, h: +h, w: +w, where, must: !!must, count: Math.max(must ? 1 : 0, Math.round(+rate * list.length / 10 * (0.85 + rnd() * 0.3))) };
    });
    const place = (o) => {
      const shapes = o.h === o.w ? [[o.h, o.w]] : [[o.h, o.w], [o.w, o.h]];
      const spots = [];
      for (const [h, w] of shapes) {
        for (const i of list) {
          const r = Math.floor(i / n), c = i % n, cells = [];
          for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) cells.push(r + y < n && c + x < n ? (r + y) * n + c + x : -1);
          if (cells.some((x) => x < 0 || roomOf[x] !== room || used[x])) continue;
          const edges = cells.filter((x) => near(x).some((y) => y < 0 || roomOf[y] !== room)).length;
          const touching = (t) => cells.some((x) => near(x).some((y) => y >= 0 && roomOf[y] === room && used[y] === t));
          let score = rnd();
          if (o.where === 'wall') score += edges === cells.length ? 2 : -2;
          if (o.where === 'mid') score += edges ? -edges / cells.length : 2;
          if (o.where.startsWith('by:')) score += touching(o.where.slice(3)) ? 3 : 0;
          // Spread the same thing out, except chairs, seats, and shelves.
          if (!['chair', 'seat', 'workstation', 'washer', 'bookshelf', 'bleachers'].includes(o.name) && touching(o.name)) score -= 1.5;
          spots.push({ cells, h, w, r, c, score });
        }
      }
      spots.sort((x, y) => y.score - x.score);
      const blocks = !CATALOG[o.name].occupiable;
      for (const s of spots.slice(0, 12)) {
        if (blocks && (openIn(list) - s.cells.length < Math.max(2, list.length * 0.52) || !lineOpen(s.cells))) continue;
        s.cells.forEach((x) => { used[x] = o.name; });
        out.push(`${o.name} ${s.r + 1},${s.c + 1} ${s.h}x${s.w}`);
        return true;
      }
      return false;
    };
    // One of each needed thing first, then the rest.
    for (const o of specs) if (o.must && !place(o) && !(o.h * o.w > 1 && place({ ...o, h: 1, w: 1 }))) o.missing = true;
    if (specs.filter((o) => o.missing).length > 1) return null;
    for (const o of specs) {
      for (let k = o.must ? 1 : 0; k < o.count; k++) {
        const filled = list.filter((i) => used[i]).length;
        if (filled < list.length * 0.62) place(o);
      }
    }
  }
  return out;
}

/** Every room gets its own floor color, taken from the ones that suit it. */
function paint(scene, rnd) {
  const all = shuffle(Object.keys(FLOORS), rnd), taken = [];
  const order = scene.rooms.map((x, i) => i)
    .sort((x, y) => KITS[scene.rooms[x].type][1].split(' ').length - KITS[scene.rooms[y].type][1].split(' ').length);
  const out = [];
  for (const i of order) {
    const nice = KITS[scene.rooms[i].type][1].split(' ');
    const color = nice.find((x) => !taken.includes(x)) || all.find((x) => !taken.includes(x) && !['turf', 'grass', 'night', 'meadow', 'moss'].includes(x)) || all.find((x) => !taken.includes(x));
    taken.push(color);
    out[i] = color;
  }
  return out;
}

const VICTIMS = ('Vada Vadim Valentina Valentine Vandy Vashti Vasily Veda Vega Venetia Venus Verena Verity Vernie Verne Veronica ' +
  'Vickie Viggo Vilma Vincent Vincenzo Viola Violeta Vita Vitale Vittoria Vivek Viveca Vivienne Vladimir Vonda Vonetta Vivica Valeria ' +
  'Vinay Vianne Vikram Valencia Vaida Virginie').split(' ');

// Names taken out of the game. They still take part in the draw, so that every other
// floor and cast stays the same, and then the first stand-in whose letter is free
// takes their place.
const RETIRED = ['Jonathan'];
const STAND_INS = ['Charles', 'James'];
const recast = (cast) => cast.map((name) => (!RETIRED.includes(name) ? name
  : STAND_INS.find((x) => !cast.some((y) => y !== name && y[0] === x[0])))).sort();

/** Turn scenes into the same kind of floor plan that floorplans.js has. */
function drawAll(scenes, mixFor) {
  const uses = {};
  const byLetter = {};
  Object.keys(JMU_NAMES).concat(RETIRED).sort().forEach((x) => { (byLetter[x[0]] = byLetter[x[0]] || []).push(x); });
  return scenes.map((scene, order) => {
    const rnd = random(8000 + scene.id * 101);
    const term = Math.ceil(scene.id / 10) - 1, place = (scene.id - 1) % 10, n = TERMS[term].sizes[place];
    // Suspects: different first letters, sharing the work fairly. J, A, and D come up often.
    const letters = ['J', ...shuffle(Object.keys(byLetter).filter((x) => x !== 'J'), rnd)
      .sort((x, y) => (rnd() < 0.5 ? 0 : 'AD'.includes(y) - 'AD'.includes(x)))].slice(0, n - 1);
    const suspects = recast(letters.map((x) => {
      const pick = shuffle(byLetter[x], rnd).sort((p, q) => (uses[p] || 0) - (uses[q] || 0))[0];
      uses[pick] = (uses[pick] || 0) + 1;
      return pick;
    }));
    let best = null;
    for (let t = 0; t < 400; t++) {
      const plan = layOut(scene, n, rnd);
      if (!plan || (best && plan.cost >= best.cost)) continue;
      for (let f = 0; f < 4; f++) {
        const objects = furnish(scene, plan.rooms, n, rnd);
        if (objects) { best = { ...plan, objects }; break; }
      }
    }
    if (!best) throw new Error(`Level ${scene.id}: the rooms do not fit`);
    // Letter the rooms from the top left.
    const read = scene.rooms.map((_, i) => i).sort((x, y) => Math.min(...best.rooms[x]) - Math.min(...best.rooms[y]));
    const letter = [], map = new Array(n * n), colors = paint(scene, rnd), rooms = {}, only = {};
    read.forEach((i, k) => {
      letter[i] = String.fromCharCode(65 + k);
      best.rooms[i].forEach((x) => { map[x] = letter[i]; });
      const { name, prep, only: role } = scene.rooms[i];
      rooms[letter[i]] = prep ? [name, colors[i], prep] : [name, colors[i]];
      if (role) only[letter[i]] = role;
    });
    const victim = VICTIMS[order % VICTIMS.length];
    const steps = ['Very easy', 'Easy', 'Medium', 'Hard', 'Expert'];
    return {
      id: scene.id, building: scene.building, scene: scene.scene, floor: scene.floor, kind: scene.kind,
      difficulty: steps[Math.min(4, Math.round(term * 0.36 + place * 0.24 + 0.3))],
      story: scene.story.replace(/\{V\}/g, victim), rooms,
      map: Array.from({ length: n }, (_, r) => map.slice(r * n, r * n + n).join('')),
      objects: best.objects.join('; '), suspects, victim, only, recipe: mixFor(scene.id, term, place)
    };
  });
}
module.exports = { drawAll, KITS };
