/*
 * objects.js - every object that can appear in a building, and how p5 draws it.
 *
 * CATALOG  name, wording for clues, and whether a person can be on that square.
 * ART      one small drawing function per object. Units are squares, so 0.5 is
 *          half a square. w and h are how many squares the object covers.
 *
 * To add an object: add a line to CATALOG and a function with the same key to ART.
 */
const CATALOG = {
  // ---- a person CAN be here ----
  bed:         { name: 'Bed', a: 'a bed', on: 'on a bed', occupiable: true },
  chair:       { name: 'Chair', a: 'a chair', on: 'in a chair', occupiable: true },
  sofa:        { name: 'Sofa', a: 'a sofa', on: 'on a sofa', occupiable: true },
  carpet:      { name: 'Carpet', a: 'a carpet', on: 'on a carpet', occupiable: true },
  bench:       { name: 'Bench', a: 'a bench', on: 'on a bench', occupiable: true },
  workstation: { name: 'Computer workstation', a: 'a computer workstation', on: 'at a computer workstation', occupiable: true },
  treadmill:   { name: 'Treadmill', a: 'a treadmill', on: 'on a treadmill', occupiable: true },
  pool:        { name: 'Swimming pool', a: 'the swimming pool', on: 'in the swimming pool', occupiable: true },
  bleachers:   { name: 'Bleachers', a: 'a row of bleachers', on: 'on the bleachers', occupiable: true },
  turnstile:   { name: 'Turnstile', a: 'a turnstile', on: 'in a turnstile', occupiable: true },
  seat:        { name: 'Theater seat', a: 'a theater seat', on: 'in a theater seat', occupiable: true },
  bridge:      { name: 'Footbridge', a: 'a footbridge', on: 'on a footbridge', occupiable: true },
  // ---- a person can NOT be here ----
  desk:        { name: 'Desk', a: 'a desk', occupiable: false },
  table:       { name: 'Table', a: 'a table', occupiable: false },
  plant:       { name: 'Potted plant', a: 'a potted plant', occupiable: false },
  bookshelf:   { name: 'Bookshelf', a: 'a bookshelf', occupiable: false },
  sculpture:   { name: 'Sculpture', a: 'a sculpture', occupiable: false },
  statue:      { name: 'Statue', a: 'a statue', occupiable: false },
  dresser:     { name: 'Dresser', a: 'a dresser', occupiable: false },
  vending:     { name: 'Vending machine', a: 'a vending machine', occupiable: false },
  printer:     { name: 'Printer', a: 'a printer', occupiable: false },
  counter:     { name: 'Serving counter', a: 'a serving counter', occupiable: false },
  stove:       { name: 'Stove', a: 'a stove', occupiable: false },
  fridge:      { name: 'Refrigerator', a: 'a refrigerator', occupiable: false },
  register:    { name: 'Cash register', a: 'a cash register', occupiable: false },
  weights:     { name: 'Weight rack', a: 'a weight rack', occupiable: false },
  hoop:        { name: 'Basketball hoop', a: 'a basketball hoop', occupiable: false },
  lockers:     { name: 'Lockers', a: 'a row of lockers', occupiable: false },
  projector:   { name: 'Star projector', a: 'the star projector', occupiable: false },
  telescope:   { name: 'Telescope', a: 'a telescope', occupiable: false },
  labtable:    { name: 'Lab table', a: 'a lab table', occupiable: false },
  pooltable:   { name: 'Pool table', a: 'a pool table', occupiable: false },
  arcade:      { name: 'Arcade cabinet', a: 'an arcade cabinet', occupiable: false },
  tree:        { name: 'Tree', a: 'a tree', occupiable: false },
  flowers:     { name: 'Flower bed', a: 'a flower bed', occupiable: false },
  pond:        { name: 'Pond', a: 'the pond', occupiable: false },
  piano:       { name: 'Grand piano', a: 'a grand piano', occupiable: false },
  spotlight:   { name: 'Spotlight', a: 'a spotlight', occupiable: false },
  costumes:    { name: 'Costume rack', a: 'a costume rack', occupiable: false },
  goalpost:    { name: 'Goalpost', a: 'a goalpost', occupiable: false },
  cooler:      { name: 'Water cooler', a: 'a water cooler', occupiable: false },
  lectern:     { name: 'Lectern', a: 'a lectern', occupiable: false },
  whiteboard:  { name: 'Whiteboard', a: 'a whiteboard', occupiable: false },
  server:      { name: 'Server rack', a: 'a server rack', occupiable: false },
  washer:      { name: 'Washing machine', a: 'a washing machine', occupiable: false },
  wardrobe:    { name: 'Wardrobe', a: 'a wardrobe', occupiable: false },
  oven:        { name: 'Pizza oven', a: 'a pizza oven', occupiable: false },
  icecream:    { name: 'Ice cream machine', a: 'an ice cream machine', occupiable: false },
  fireplace:   { name: 'Fireplace', a: 'the fireplace', occupiable: false },
  display:     { name: 'Museum case', a: 'a museum case', occupiable: false },
  mat:         { name: 'Exercise mat', a: 'an exercise mat', on: 'on an exercise mat', occupiable: true },
  base:        { name: 'Base', a: 'a base', on: 'on a base', occupiable: true },
  goal:        { name: 'Soccer goal', a: 'a soccer goal', occupiable: false },
  climbwall:   { name: 'Climbing wall', a: 'a climbing wall', occupiable: false },
  crate:       { name: 'Stack of boxes', a: 'a stack of boxes', occupiable: false },
  easel:       { name: 'Easel', a: 'an easel', occupiable: false },
  tv:          { name: 'Big screen', a: 'a big screen', occupiable: false },
  grill:       { name: 'Grill', a: 'a grill', occupiable: false }
};

/** Floor colors. All are pale so ink outlines and labels always stand out. */
const FLOORS = {
  wood:     { color: '#EAD9BC', pattern: 'planks' },
  tile:     { color: '#E3E8EC', pattern: 'tiles' },
  lilac:    { color: '#E4DAF0', pattern: 'none' },
  sky:      { color: '#D0E3F0', pattern: 'tiles' },
  rose:     { color: '#F3DCDD', pattern: 'none' },
  mint:     { color: '#D5EADF', pattern: 'none' },
  court:    { color: '#F2D3A2', pattern: 'planks' },
  concrete: { color: '#DEDBD5', pattern: 'none' },
  grass:    { color: '#CFE5BD', pattern: 'grass' },
  turf:     { color: '#BFDFB0', pattern: 'yards' },
  meadow:   { color: '#E3ECB4', pattern: 'grass' },
  moss:     { color: '#C3E6DC', pattern: 'grass' },
  path:     { color: '#EFE3C8', pattern: 'dots' },
  night:    { color: '#CDD0EC', pattern: 'stars' }
};

const INK = '#241A3A';

/** A tiny drawing kit that works in squares instead of pixels. */
function artKit(g, x0, y0, s, flip) {
  const pen = (fill, line = 0.03) => {
    if (fill) g.fill(fill); else g.noFill();
    if (line) { g.stroke(INK); g.strokeWeight(Math.max(1, s * line)); } else g.noStroke();
  };
  const X = (x, y) => x0 + (flip ? y : x) * s;
  const Y = (x, y) => y0 + (flip ? x : y) * s;
  return {
    box(x, y, w, h, fill, r = 0.04, line) {
      pen(fill, line);
      g.rect(X(x, y), Y(x, y), (flip ? h : w) * s, (flip ? w : h) * s, r * s);
    },
    oval(x, y, w, h, fill, line) {
      pen(fill, line);
      g.ellipse(X(x, y), Y(x, y), (flip ? h : w) * s, (flip ? w : h) * s);
    },
    line(x1, y1, x2, y2, color = INK, wt = 0.03) {
      g.stroke(color); g.strokeWeight(Math.max(1, wt * s));
      g.line(X(x1, y1), Y(x1, y1), X(x2, y2), Y(x2, y2));
    },
    poly(pts, fill, line) {
      pen(fill, line);
      g.beginShape();
      pts.forEach(([x, y]) => g.vertex(X(x, y), Y(x, y)));
      g.endShape(CLOSE);
    }
  };
}

const ART = {
  // Beds are drawn head-up; artKit flips them when they lie sideways.
  bed(k, w, h) {
    k.box(0.1, 0.07, 0.8, h - 0.14, '#8A5A33', 0.06);
    k.box(0.16, 0.13, 0.68, h - 0.26, '#FFFFFF', 0.05);
    k.box(0.25, 0.19, 0.5, 0.24, '#D9E4F2', 0.08);
    k.box(0.16, 0.55, 0.68, h - 0.68, '#6A3FA0', 0.05);
    k.box(0.16, 0.62, 0.68, 0.12, '#CBB677', 0, 0);
  },
  chair(k) {
    k.box(0.2, 0.14, 0.6, 0.2, '#8A5A33', 0.08);
    k.box(0.22, 0.32, 0.56, 0.5, '#C98B4B', 0.1);
    k.box(0.3, 0.4, 0.4, 0.33, '#E8BE86', 0.07, 0.015);
  },
  sofa(k, w) {
    k.box(0.06, 0.12, w - 0.12, 0.76, '#2F6F73', 0.12);
    for (let i = 0; i < w; i++) k.box(i + 0.17, 0.34, 0.66, 0.46, '#5FA8A6', 0.08);
  },
  carpet(k, w, h) {
    k.box(0.05, 0.05, w - 0.1, h - 0.1, '#B5475A', 0.05);
    k.box(0.14, 0.14, w - 0.28, h - 0.28, '#E9C9A0', 0.03, 0.015);
    k.box(0.22, 0.22, w - 0.44, h - 0.44, '#CF7382', 0.03, 0.015);
  },
  bench(k, w) {
    k.box(0.12, 0.2, 0.1, 0.6, '#5B5566', 0.02);
    k.box(w - 0.22, 0.2, 0.1, 0.6, '#5B5566', 0.02);
    for (let i = 0; i < 3; i++) k.box(0.05, 0.27 + i * 0.17, w - 0.1, 0.13, '#C49A5E', 0.03);
  },
  workstation(k) {
    k.box(0.06, 0.08, 0.88, 0.42, '#D6B98C', 0.04);
    k.box(0.24, 0.13, 0.52, 0.14, '#33415C', 0.03);
    k.box(0.29, 0.155, 0.42, 0.07, '#8FD3F4', 0.01, 0);
    k.box(0.28, 0.35, 0.36, 0.09, '#F4F4F6', 0.02, 0.015);
    k.oval(0.73, 0.39, 0.07, 0.09, '#F4F4F6', 0.015);
    k.box(0.27, 0.56, 0.46, 0.36, '#5C6B8A', 0.12);
  },
  treadmill(k) {
    k.box(0.22, 0.08, 0.56, 0.84, '#8D93A3', 0.08);
    k.box(0.3, 0.3, 0.4, 0.56, '#3B3F4C', 0.03);
    for (let i = 0; i < 4; i++) k.line(0.32, 0.4 + i * 0.12, 0.68, 0.4 + i * 0.12, '#A9AFBE', 0.02);
    k.box(0.3, 0.13, 0.4, 0.12, '#8FD3F4', 0.03);
  },
  pool(k, w, h) {
    k.box(0.05, 0.05, w - 0.1, h - 0.1, '#F7F7F7', 0.1);
    k.box(0.13, 0.13, w - 0.26, h - 0.26, '#5BB8E0', 0.07);
    for (let i = 0; i < w * 2 - 1; i++) {
      for (let j = 0; j < h * 2 - 1; j++) {
        k.line(0.35 + i * 0.5, 0.5 + j * 0.5, 0.65 + i * 0.5, 0.5 + j * 0.5, '#FFFFFF', 0.025);
      }
    }
  },
  bleachers(k, w) {
    for (let i = 0; i < 4; i++) {
      k.box(0.05, 0.07 + i * 0.22, w - 0.1, 0.19, i % 2 ? '#CBB677' : '#A9B1BD', 0.02);
    }
  },
  turnstile(k) {
    k.box(0.07, 0.12, 0.18, 0.76, '#A9B1BD', 0.05);
    k.box(0.75, 0.12, 0.18, 0.76, '#A9B1BD', 0.05);
    k.line(0.25, 0.5, 0.72, 0.5, INK, 0.07);
    k.line(0.27, 0.5, 0.5, 0.24, INK, 0.05);
    k.line(0.27, 0.5, 0.5, 0.76, INK, 0.05);
    k.oval(0.16, 0.5, 0.13, 0.13, '#CBB677');
  },
  seat(k) {
    k.box(0.14, 0.32, 0.14, 0.52, '#5E1224', 0.05);
    k.box(0.72, 0.32, 0.14, 0.52, '#5E1224', 0.05);
    k.box(0.22, 0.12, 0.56, 0.26, '#8E1F38', 0.1);
    k.box(0.27, 0.36, 0.46, 0.46, '#C04A62', 0.08);
  },
  bridge(k, w) {
    for (let i = 0; i < w * 5; i++) k.box(0.02 + i * 0.196, 0.18, 0.18, 0.64, '#C49A5E', 0.01, 0.02);
    k.box(0, 0.1, w, 0.09, '#8A5A33', 0.02);
    k.box(0, 0.81, w, 0.09, '#8A5A33', 0.02);
  },
  desk(k, w) {
    k.box(0.06, 0.18, w - 0.12, 0.64, '#A8713A', 0.04);
    k.box(0.16, 0.28, 0.26, 0.34, '#FFFFFF', 0.01, 0.02);
    k.line(0.21, 0.37, 0.37, 0.37, INK, 0.015);
    k.line(0.21, 0.45, 0.37, 0.45, INK, 0.015);
    k.box(w - 0.42, 0.3, 0.22, 0.3, '#6A3FA0', 0.02, 0.02);
    k.line(w - 0.38, 0.7, w - 0.2, 0.7, '#F2D3A2', 0.04);
  },
  table(k, w, h) {
    k.box(0.08, 0.12, w - 0.16, h - 0.24, '#B9824A', 0.14);
    k.box(0.18, 0.22, w - 0.36, h - 0.44, '#DDB27C', 0.1, 0.015);
  },
  plant(k) {
    k.poly([[0.3, 0.6], [0.7, 0.6], [0.63, 0.93], [0.37, 0.93]], '#C4683C');
    k.oval(0.3, 0.42, 0.34, 0.24, '#3E8E50');
    k.oval(0.7, 0.42, 0.34, 0.24, '#3E8E50');
    k.oval(0.5, 0.26, 0.26, 0.38, '#5CB36F');
    k.oval(0.5, 0.5, 0.36, 0.24, '#5CB36F');
  },
  bookshelf(k, w) {
    k.box(0.05, 0.1, w - 0.1, 0.8, '#7A4B26', 0.03);
    const spine = ['#B3261E', '#CBB677', '#2F6F9F', '#6A3FA0', '#3E8E50', '#E8E2D2'];
    for (let y = 0; y < 2; y++) {
      for (let i = 0; i < Math.floor((w - 0.24) / 0.125); i++) {
        k.box(0.13 + i * 0.125, 0.17 + y * 0.36, 0.105, 0.29, spine[(i * 5 + y * 3) % 6], 0.01, 0.012);
      }
    }
  },
  sculpture(k) {
    k.box(0.24, 0.76, 0.52, 0.16, '#8D93A3', 0.02);
    k.poly([[0.36, 0.76], [0.28, 0.42], [0.5, 0.1], [0.74, 0.36], [0.6, 0.76]], '#CBB677');
    k.oval(0.5, 0.42, 0.18, 0.24, '#FFFFFF');
  },
  statue(k) {
    k.box(0.22, 0.74, 0.56, 0.19, '#8D93A3', 0.02);
    k.poly([[0.32, 0.74], [0.3, 0.4], [0.42, 0.32], [0.58, 0.32], [0.7, 0.4], [0.68, 0.74]], '#8FB5A0');
    k.oval(0.5, 0.21, 0.23, 0.25, '#8FB5A0');
  },
  dresser(k) {
    k.box(0.1, 0.12, 0.8, 0.76, '#A8713A', 0.04);
    for (let i = 0; i < 3; i++) {
      k.box(0.17, 0.18 + i * 0.23, 0.66, 0.18, '#D3A067', 0.02, 0.02);
      k.oval(0.5, 0.27 + i * 0.23, 0.07, 0.07, '#CBB677', 0.015);
    }
  },
  vending(k) {
    k.box(0.16, 0.07, 0.68, 0.86, '#B3261E', 0.05);
    k.box(0.23, 0.15, 0.38, 0.54, '#D9F0FA', 0.02);
    const c = ['#CBB677', '#3E8E50', '#6A3FA0'];
    for (let i = 0; i < 6; i++) k.box(0.27 + (i % 2) * 0.16, 0.2 + Math.floor(i / 2) * 0.16, 0.11, 0.11, c[i % 3], 0.02, 0.012);
    k.box(0.67, 0.2, 0.1, 0.18, '#FFFFFF', 0.01, 0.015);
    k.box(0.27, 0.75, 0.32, 0.1, '#33202A', 0.02, 0.015);
  },
  printer(k) {
    k.box(0.27, 0.1, 0.46, 0.3, '#FFFFFF', 0.01);
    k.box(0.12, 0.34, 0.76, 0.42, '#8D93A3', 0.06);
    k.box(0.25, 0.6, 0.5, 0.28, '#FFFFFF', 0.01);
    k.oval(0.77, 0.44, 0.07, 0.07, '#5CB36F', 0.012);
  },
  counter(k, w) {
    k.box(0.05, 0.15, w - 0.1, 0.7, '#B9C1CC', 0.05);
    for (let i = 0; i < w; i++) {
      k.oval(i + 0.32, 0.5, 0.32, 0.36, ['#E09A3E', '#5CB36F', '#C04A62'][i % 3]);
      k.oval(i + 0.7, 0.5, 0.32, 0.36, ['#F1DDA0', '#B3261E', '#8A5A33'][i % 3]);
    }
  },
  stove(k, w) {
    k.box(0.07, 0.1, w - 0.14, 0.8, '#E6E8EC', 0.04);
    for (let i = 0; i < w * 2; i++) {
      for (let j = 0; j < 2; j++) {
        k.oval(0.27 + i * ((w - 0.54) / (w * 2 - 1)), 0.32 + j * 0.36, 0.26, 0.26, '#4A4456');
        k.oval(0.27 + i * ((w - 0.54) / (w * 2 - 1)), 0.32 + j * 0.36, 0.1, 0.1, '#D8572A', 0.01);
      }
    }
  },
  fridge(k) {
    k.box(0.17, 0.06, 0.66, 0.88, '#DDE6EE', 0.06);
    k.line(0.17, 0.38, 0.83, 0.38);
    k.line(0.7, 0.17, 0.7, 0.31, INK, 0.05);
    k.line(0.7, 0.46, 0.7, 0.68, INK, 0.05);
  },
  register(k) {
    k.box(0.12, 0.5, 0.76, 0.38, '#5C6B8A', 0.04);
    k.box(0.24, 0.32, 0.52, 0.24, '#8D93A3', 0.03);
    k.box(0.32, 0.1, 0.36, 0.2, '#8FD3F4', 0.03);
    for (let i = 0; i < 4; i++) k.box(0.28 + i * 0.115, 0.39, 0.08, 0.09, '#FFFFFF', 0.01, 0.012);
    k.line(0.42, 0.7, 0.58, 0.7, '#CBB677', 0.06);
  },
  weights(k, w) {
    k.line(0.08, 0.3, w - 0.08, 0.3, '#5B5566', 0.07);
    k.line(0.08, 0.7, w - 0.08, 0.7, '#5B5566', 0.07);
    for (let i = 0; i < w * 2; i++) {
      for (let j = 0; j < 2; j++) {
        k.box(0.1 + i * 0.47, 0.14 + j * 0.4, 0.11, 0.32, '#4A4456', 0.03);
        k.box(0.3 + i * 0.47, 0.14 + j * 0.4, 0.11, 0.32, '#4A4456', 0.03);
        k.box(0.2 + i * 0.47, 0.26 + j * 0.4, 0.11, 0.08, '#C9CED8', 0.01, 0.015);
      }
    }
  },
  hoop(k) {
    k.box(0.14, 0.08, 0.72, 0.46, '#FFFFFF', 0.04);
    k.box(0.36, 0.22, 0.28, 0.22, '#FFFFFF', 0.01);
    k.poly([[0.33, 0.52], [0.67, 0.52], [0.6, 0.86], [0.4, 0.86]], '#F4F4F6', 0.02);
    k.line(0.45, 0.52, 0.47, 0.86, INK, 0.015);
    k.line(0.55, 0.52, 0.53, 0.86, INK, 0.015);
    k.oval(0.5, 0.52, 0.4, 0.1, '#D8572A');
  },
  lockers(k, w) {
    for (let i = 0; i < w * 3; i++) {
      const x = 0.06 + i * ((w - 0.12) / (w * 3)), ww = (w - 0.12) / (w * 3);
      k.box(x, 0.08, ww, 0.84, '#7C5AA8', 0.01);
      k.line(x + ww * 0.3, 0.2, x + ww * 0.7, 0.2, '#FFFFFF', 0.02);
      k.line(x + ww * 0.3, 0.27, x + ww * 0.7, 0.27, '#FFFFFF', 0.02);
      k.oval(x + ww * 0.75, 0.55, 0.05, 0.08, '#CBB677', 0.01);
    }
  },
  projector(k) {
    k.poly([[0.28, 0.93], [0.42, 0.6], [0.58, 0.6], [0.72, 0.93]], '#5B5566');
    k.oval(0.36, 0.38, 0.46, 0.48, '#33415C');
    k.oval(0.66, 0.38, 0.46, 0.48, '#33415C');
    [[0.28, 0.3], [0.38, 0.45], [0.42, 0.27], [0.6, 0.45], [0.7, 0.28], [0.77, 0.42]]
      .forEach(([x, y]) => k.oval(x, y, 0.06, 0.06, '#FFE9A6', 0));
  },
  telescope(k) {
    k.line(0.5, 0.52, 0.26, 0.92, INK, 0.06);
    k.line(0.5, 0.52, 0.74, 0.92, INK, 0.06);
    k.line(0.5, 0.52, 0.5, 0.92, INK, 0.06);
    k.poly([[0.14, 0.58], [0.76, 0.12], [0.89, 0.29], [0.24, 0.72]], '#E6E8EC');
    k.poly([[0.68, 0.18], [0.76, 0.12], [0.89, 0.29], [0.8, 0.35]], '#6A3FA0');
  },
  labtable(k, w) {
    k.box(0.05, 0.12, w - 0.1, 0.76, '#4F5B6B', 0.04);
    k.poly([[0.28, 0.24], [0.4, 0.24], [0.4, 0.42], [0.54, 0.74], [0.14, 0.74], [0.28, 0.42]], '#BFE9E0');
    for (let i = 0; i < 2; i++) k.box(w - 0.38 + i * 0.13, 0.3, 0.08, 0.4, ['#E09A3E', '#C04A62'][i], 0.04, 0.02);
  },
  pooltable(k, w) {
    k.box(0.05, 0.1, w - 0.1, 0.8, '#7A4B26', 0.08);
    k.box(0.14, 0.19, w - 0.28, 0.62, '#2F8F5B', 0.03);
    [[0.14, 0.19], [w - 0.14, 0.19], [0.14, 0.81], [w - 0.14, 0.81]]
      .forEach(([x, y]) => k.oval(x, y, 0.12, 0.12, INK, 0));
    k.oval(w * 0.32, 0.5, 0.12, 0.12, '#FFFFFF', 0.015);
    k.oval(w * 0.6, 0.4, 0.12, 0.12, '#CBB677', 0.015);
    k.oval(w * 0.66, 0.6, 0.12, 0.12, '#B3261E', 0.015);
  },
  arcade(k) {
    k.poly([[0.22, 0.07], [0.78, 0.07], [0.78, 0.5], [0.86, 0.64], [0.86, 0.93], [0.14, 0.93], [0.14, 0.64], [0.22, 0.5]], '#6A3FA0');
    k.box(0.28, 0.1, 0.44, 0.1, '#CBB677', 0.02, 0.02);
    k.box(0.28, 0.24, 0.44, 0.26, '#1D2B44', 0.02);
    k.box(0.45, 0.3, 0.1, 0.12, '#7CF0A8', 0, 0);
    k.line(0.35, 0.72, 0.35, 0.6, INK, 0.04);
    k.oval(0.35, 0.59, 0.09, 0.09, '#B3261E', 0.015);
    k.oval(0.56, 0.66, 0.09, 0.09, '#8FD3F4', 0.015);
    k.oval(0.69, 0.66, 0.09, 0.09, '#E09A3E', 0.015);
  },
  tree(k) {
    k.box(0.43, 0.62, 0.14, 0.32, '#7A4B26', 0.02);
    k.oval(0.32, 0.5, 0.42, 0.4, '#3E8E50');
    k.oval(0.68, 0.5, 0.42, 0.4, '#3E8E50');
    k.oval(0.5, 0.31, 0.5, 0.46, '#5CB36F');
  },
  flowers(k, w) {
    k.box(0.06, 0.18, w - 0.12, 0.66, '#8C5F3C', 0.16);
    const c = ['#E2557A', '#F2C94C', '#9B6BD3', '#FFFFFF'];
    for (let i = 0; i < w * 3; i++) {
      for (let j = 0; j < 2; j++) {
        k.oval(0.24 + i * ((w - 0.48) / (w * 3 - 1)), 0.37 + j * 0.28, 0.2, 0.2, c[(i + j * 2) % 4], 0.018);
        k.oval(0.24 + i * ((w - 0.48) / (w * 3 - 1)), 0.37 + j * 0.28, 0.07, 0.07, '#5A3A12', 0);
      }
    }
  },
  pond(k, w, h) {
    k.oval(w / 2, h / 2, w - 0.08, h - 0.08, '#A9A08E');
    k.oval(w / 2, h / 2, w - 0.32, h - 0.32, '#5BB8E0');
    k.oval(w * 0.36, h * 0.4, 0.3, 0.2, '#3E8E50');
    k.oval(w * 0.62, h * 0.62, 0.34, 0.22, '#3E8E50');
    k.oval(w * 0.62, h * 0.6, 0.12, 0.1, '#F6B3C6', 0.015);
  },
  piano(k, w) {
    k.box(0.06, 0.08, w - 0.12, 0.6, '#2B2B38', 0.12);
    k.box(0.1, 0.62, w - 0.2, 0.26, '#FFFFFF', 0.01);
    for (let i = 1; i < w * 7; i++) k.line(0.1 + i * ((w - 0.2) / (w * 7)), 0.7, 0.1 + i * ((w - 0.2) / (w * 7)), 0.88, INK, 0.015);
    for (let i = 1; i < w * 7; i += 2) k.box(0.07 + i * ((w - 0.2) / (w * 7)), 0.62, 0.06, 0.14, INK, 0, 0);
    k.line(0.2, 0.22, w - 0.25, 0.22, '#CBB677', 0.03);
  },
  spotlight(k) {
    k.poly([[0.5, 0.42], [0.96, 0.62], [0.72, 0.96]], '#FFE9A6', 0.015);
    k.line(0.36, 0.4, 0.3, 0.92, INK, 0.06);
    k.line(0.16, 0.92, 0.46, 0.92, INK, 0.06);
    k.poly([[0.12, 0.24], [0.36, 0.08], [0.66, 0.44], [0.42, 0.62]], '#5B5566');
    k.oval(0.55, 0.54, 0.2, 0.2, '#FFE9A6');
  },
  costumes(k, w) {
    k.line(0.1, 0.14, w - 0.1, 0.14, INK, 0.05);
    k.line(0.12, 0.14, 0.12, 0.93, INK, 0.04);
    k.line(w - 0.12, 0.14, w - 0.12, 0.93, INK, 0.04);
    const c = ['#B3261E', '#2F6F9F', '#CBB677', '#6A3FA0', '#3E8E50'];
    const n = w * 3, step = (w - 0.32) / n;
    for (let i = 0; i < n; i++) {
      const x = 0.16 + i * step;
      k.poly([[x + step / 2, 0.16], [x + step * 0.86, 0.3], [x + step, 0.8], [x, 0.8], [x + step * 0.14, 0.3]], c[i % 5], 0.02);
    }
  },
  goalpost(k) {
    k.line(0.5, 0.94, 0.5, 0.56, INK, 0.13);
    k.line(0.16, 0.56, 0.84, 0.56, INK, 0.13);
    k.line(0.16, 0.56, 0.16, 0.08, INK, 0.13);
    k.line(0.84, 0.56, 0.84, 0.08, INK, 0.13);
    k.line(0.5, 0.94, 0.5, 0.56, '#F2C94C', 0.07);
    k.line(0.16, 0.56, 0.84, 0.56, '#F2C94C', 0.07);
    k.line(0.16, 0.56, 0.16, 0.08, '#F2C94C', 0.07);
    k.line(0.84, 0.56, 0.84, 0.08, '#F2C94C', 0.07);
  },
  cooler(k) {
    k.box(0.22, 0.24, 0.56, 0.66, '#E09A3E', 0.08);
    k.box(0.18, 0.12, 0.64, 0.17, '#FFFFFF', 0.06);
    k.box(0.22, 0.44, 0.56, 0.14, '#FFFFFF', 0, 0.02);
    k.box(0.44, 0.68, 0.12, 0.14, '#33415C', 0.02, 0.015);
  },
  lectern(k) {
    k.box(0.4, 0.42, 0.2, 0.4, '#8A5A33', 0.01);
    k.box(0.28, 0.8, 0.44, 0.12, '#7A4B26', 0.03);
    k.poly([[0.2, 0.28], [0.8, 0.28], [0.74, 0.5], [0.26, 0.5]], '#C98B4B');
    k.poly([[0.34, 0.31], [0.66, 0.31], [0.63, 0.45], [0.37, 0.45]], '#FFFFFF', 0.015);
    k.line(0.7, 0.3, 0.62, 0.12, INK, 0.035);
    k.oval(0.6, 0.11, 0.1, 0.1, '#5B5566', 0.015);
  },
  whiteboard(k) {
    k.line(0.24, 0.66, 0.17, 0.93, INK, 0.05);
    k.line(0.76, 0.66, 0.83, 0.93, INK, 0.05);
    k.box(0.09, 0.12, 0.82, 0.56, '#FFFFFF', 0.03);
    k.line(0.19, 0.27, 0.52, 0.27, '#0B57A4', 0.04);
    k.line(0.19, 0.4, 0.42, 0.4, '#B3261E', 0.04);
    k.line(0.19, 0.53, 0.48, 0.53, '#1B6E3A', 0.04);
    k.oval(0.7, 0.37, 0.22, 0.22, '#FFFFFF', 0.03);
    k.box(0.3, 0.66, 0.4, 0.07, '#8D93A3', 0.01, 0.02);
  },
  server(k) {
    k.box(0.2, 0.06, 0.6, 0.88, '#33415C', 0.03);
    for (let i = 0; i < 5; i++) {
      k.box(0.27, 0.12 + i * 0.155, 0.46, 0.115, '#C9CED8', 0.01, 0.015);
      k.oval(0.34, 0.178 + i * 0.155, 0.05, 0.05, i % 2 ? '#E09A3E' : '#3E8E50', 0);
      k.line(0.45, 0.178 + i * 0.155, 0.67, 0.178 + i * 0.155, INK, 0.02);
    }
  },
  washer(k) {
    k.box(0.14, 0.08, 0.72, 0.84, '#F4F4F6', 0.05);
    k.line(0.14, 0.27, 0.86, 0.27);
    k.oval(0.27, 0.175, 0.1, 0.1, '#6A3FA0', 0.015);
    k.box(0.5, 0.14, 0.26, 0.07, '#8FD3F4', 0.01, 0.015);
    k.oval(0.5, 0.59, 0.5, 0.5, '#8D93A3');
    k.oval(0.5, 0.59, 0.35, 0.35, '#5BB8E0', 0.02);
  },
  wardrobe(k) {
    k.box(0.12, 0.06, 0.76, 0.84, '#8A5A33', 0.03);
    k.box(0.18, 0.13, 0.3, 0.7, '#C98B4B', 0.02, 0.02);
    k.box(0.52, 0.13, 0.3, 0.7, '#C98B4B', 0.02, 0.02);
    k.oval(0.43, 0.49, 0.06, 0.09, '#CBB677', 0.012);
    k.oval(0.57, 0.49, 0.06, 0.09, '#CBB677', 0.012);
  },
  oven(k) {
    k.box(0.4, 0.04, 0.2, 0.2, '#8D93A3', 0.01);
    k.poly([[0.08, 0.92], [0.08, 0.5], [0.2, 0.26], [0.5, 0.16], [0.8, 0.26], [0.92, 0.5], [0.92, 0.92]], '#C4683C');
    k.poly([[0.26, 0.82], [0.26, 0.58], [0.36, 0.45], [0.64, 0.45], [0.74, 0.58], [0.74, 0.82]], '#33202A');
    k.poly([[0.36, 0.82], [0.42, 0.62], [0.5, 0.72], [0.57, 0.57], [0.65, 0.82]], '#F2B33D', 0.015);
    k.line(0.08, 0.82, 0.92, 0.82);
  },
  icecream(k) {
    k.box(0.2, 0.08, 0.6, 0.36, '#E6E8EC', 0.05);
    k.box(0.28, 0.14, 0.44, 0.12, '#E2557A', 0.02, 0.02);
    k.box(0.44, 0.42, 0.12, 0.09, '#8D93A3', 0.01, 0.02);
    k.box(0.16, 0.84, 0.68, 0.1, '#8D93A3', 0.02);
    k.poly([[0.38, 0.65], [0.62, 0.65], [0.5, 0.86]], '#E0A860', 0.02);
    k.oval(0.5, 0.59, 0.27, 0.19, '#FFFFFF', 0.025);
  },
  fireplace(k) {
    k.box(0.04, 0.1, 0.92, 0.14, '#E6E8EC', 0.02);
    k.box(0.1, 0.24, 0.8, 0.68, '#A9543A', 0.02);
    k.box(0.25, 0.38, 0.5, 0.54, '#33202A', 0.02);
    k.poly([[0.32, 0.86], [0.38, 0.6], [0.45, 0.7], [0.52, 0.46], [0.6, 0.68], [0.65, 0.6], [0.68, 0.86]], '#E0762B', 0.015);
    k.poly([[0.42, 0.86], [0.5, 0.65], [0.58, 0.86]], '#FFE08A', 0);
    k.line(0.3, 0.88, 0.7, 0.88, '#8A5A33', 0.07);
  },
  display(k) {
    k.box(0.14, 0.6, 0.72, 0.33, '#7A4B26', 0.02);
    k.box(0.18, 0.1, 0.64, 0.5, '#DDF1F8', 0.02);
    k.poly([[0.42, 0.56], [0.36, 0.38], [0.44, 0.28], [0.44, 0.2], [0.56, 0.2], [0.56, 0.28], [0.64, 0.38], [0.58, 0.56]], '#CBB677', 0.02);
    k.line(0.25, 0.32, 0.32, 0.18, '#FFFFFF', 0.03);
    k.box(0.36, 0.7, 0.28, 0.1, '#FFFFFF', 0.01, 0.015);
  },
  mat(k) {
    k.box(0.12, 0.2, 0.76, 0.62, '#5C7FC4', 0.06);
    k.box(0.12, 0.2, 0.2, 0.62, '#8FAEE6', 0.06);
    k.line(0.5, 0.24, 0.5, 0.78, '#FFFFFF', 0.02);
    k.line(0.69, 0.24, 0.69, 0.78, '#FFFFFF', 0.02);
  },
  base(k) {
    k.oval(0.5, 0.5, 0.88, 0.84, '#C99A66');
    k.poly([[0.5, 0.22], [0.78, 0.5], [0.5, 0.78], [0.22, 0.5]], '#FFFFFF');
  },
  goal(k) {
    k.poly([[0.1, 0.86], [0.1, 0.2], [0.9, 0.2], [0.9, 0.86], [0.76, 0.7], [0.24, 0.7]], '#EDF1F5', 0.02);
    for (let i = 1; i < 6; i++) k.line(0.1 + i * 0.133, 0.22, 0.17 + i * 0.11, 0.7, '#5B5566', 0.014);
    for (let i = 1; i < 4; i++) k.line(0.12, 0.2 + i * 0.125, 0.88, 0.2 + i * 0.125, '#5B5566', 0.014);
    k.line(0.1, 0.88, 0.1, 0.18, INK, 0.07);
    k.line(0.9, 0.88, 0.9, 0.18, INK, 0.07);
    k.line(0.1, 0.18, 0.9, 0.18, INK, 0.07);
  },
  climbwall(k) {
    k.poly([[0.12, 0.93], [0.2, 0.1], [0.62, 0.05], [0.88, 0.3], [0.86, 0.93]], '#A9A39A');
    k.poly([[0.62, 0.05], [0.88, 0.3], [0.86, 0.93], [0.6, 0.93]], '#857E75', 0.02);
    [['#B3261E', 0.32, 0.24], ['#F2C94C', 0.48, 0.38], ['#2F6F9F', 0.3, 0.52], ['#3E8E50', 0.46, 0.66], ['#6A3FA0', 0.29, 0.79], ['#F2C94C', 0.73, 0.42], ['#B3261E', 0.72, 0.7]]
      .forEach(([c, x, y]) => k.oval(x, y, 0.11, 0.09, c, 0.018));
  },
  crate(k) {
    k.box(0.08, 0.48, 0.42, 0.44, '#C99A66', 0.02);
    k.box(0.5, 0.48, 0.42, 0.44, '#D8B07E', 0.02);
    k.box(0.27, 0.08, 0.44, 0.4, '#C99A66', 0.02);
    k.box(0.25, 0.48, 0.08, 0.44, '#F0E2C4', 0, 0.01);
    k.box(0.67, 0.48, 0.08, 0.44, '#F0E2C4', 0, 0.01);
    k.box(0.45, 0.08, 0.08, 0.4, '#F0E2C4', 0, 0.01);
  },
  easel(k) {
    k.line(0.5, 0.06, 0.2, 0.94, '#7A4B26', 0.06);
    k.line(0.5, 0.06, 0.8, 0.94, '#7A4B26', 0.06);
    k.box(0.2, 0.17, 0.6, 0.5, '#FFFFFF', 0.01);
    k.poly([[0.24, 0.62], [0.42, 0.35], [0.54, 0.52], [0.63, 0.42], [0.76, 0.62]], '#3E8E50', 0.012);
    k.oval(0.66, 0.29, 0.11, 0.11, '#F2B33D', 0.012);
    k.box(0.17, 0.67, 0.66, 0.06, '#7A4B26', 0.01, 0.02);
  },
  tv(k) {
    k.box(0.06, 0.18, 0.88, 0.54, '#2B2B38', 0.03);
    k.box(0.11, 0.23, 0.78, 0.43, '#8FD3F4', 0.01, 0.015);
    k.poly([[0.42, 0.33], [0.42, 0.56], [0.62, 0.445]], '#FFFFFF', 0.02);
    k.box(0.44, 0.72, 0.12, 0.1, '#5B5566', 0, 0.02);
    k.box(0.28, 0.82, 0.44, 0.07, '#5B5566', 0.02, 0.02);
  },
  grill(k) {
    k.line(0.32, 0.6, 0.24, 0.93, INK, 0.05);
    k.line(0.68, 0.6, 0.76, 0.93, INK, 0.05);
    k.oval(0.5, 0.5, 0.74, 0.46, '#B3261E');
    k.box(0.12, 0.4, 0.76, 0.08, '#C9CED8', 0.02, 0.02);
    for (let i = 0; i < 3; i++) k.oval(0.31 + i * 0.19, 0.38, 0.15, 0.08, '#7A4B26', 0.015);
    k.line(0.36, 0.26, 0.4, 0.12, '#8D93A3', 0.03);
    k.line(0.58, 0.26, 0.62, 0.12, '#8D93A3', 0.03);
  }
};

/** Draw one object covering w by h squares with its top-left corner at x, y. */
function drawObject(g, type, x, y, w, h, s) {
  // Long objects are written lying flat. Beds are written standing up.
  const flip = type === 'bed' ? w > h
    : h > w && !['carpet', 'pool', 'pond', 'table'].includes(type);
  g.push();
  g.strokeJoin(ROUND);
  ART[type](artKit(g, x, y, s, flip), flip ? h : w, flip ? w : h);
  g.pop();
}

if (typeof module !== 'undefined') module.exports = { CATALOG, FLOORS, INK };
