/*
 * sketch.js - the p5.js part: draws the building, the objects, and the people.
 * It only draws. The rules are in js/logic.js and the game is in js/app.js.
 */

// Turn p5's friendly errors back on (false) while you are changing the drawing code.
p5.disableFriendlyErrors = true;

/** Token colors. White letters on all of these pass 4.5:1 contrast. */
const TOKEN_COLORS = [
  '#B3261E', '#0B57A4', '#1B6E3A', '#8A4B00', '#7A1FA2', '#006A6A',
  '#A3195B', '#3F4A5A', '#5A5F00', '#283593', '#A33B00', '#5D4037'
];
const STONES = ['#4E5A6B', '#5B6778', '#434E5D', '#66728A', '#556173'];

const Board = {
  s: 0,        // size of one square in pixels
  gutter: 0,   // room for the row and column numbers
  streamers: [],
  ready: false,

  /** Fit the canvas to its column, and line the clickable grid up with it. */
  layout() {
    const holder = document.getElementById('board');
    if (!Game.b || !holder.clientWidth) return;
    const wide = holder.clientWidth;
    const tall = windowWidth >= 992 ? Math.max(420, windowHeight - 200) : wide;
    const w = Math.floor(Math.min(wide, tall, 720));
    this.gutter = constrain(w * 0.05, 16, 30);
    this.s = (w - this.gutter - w * 0.012) / Game.b.n;
    resizeCanvas(w, w, true);
    const grid = document.getElementById('grid');
    grid.style.left = grid.style.top = `${this.gutter}px`;
    grid.style.width = grid.style.height = `${this.s * Game.b.n}px`;
    this.refresh();
  },

  refresh() { if (this.ready && Game.b) redraw(); },

  /** JMU fans throw streamers when the Dukes score. Here they fall for a solved case. */
  celebrate() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.streamers = Array.from({ length: 46 }, (_, i) => ({
      x: random(width), y: random(-height, 0), v: random(3, 6), len: random(40, 110),
      wave: random(TWO_PI), color: i % 2 ? '#CBB677' : '#450084'
    }));
    this.until = millis() + 4000;
    loop();
  },

  drawStreamers() {
    if (!this.streamers.length) return;
    noFill();
    strokeCap(ROUND);
    for (const t of this.streamers) {
      t.y += t.v;
      stroke(255); strokeWeight(9); this.ribbon(t);
      stroke(t.color); strokeWeight(6); this.ribbon(t);
    }
    if (millis() > this.until) { this.streamers = []; noLoop(); redraw(); }
  },
  ribbon(t) {
    beginShape();
    for (let k = 0; k <= t.len; k += 8) vertex(t.x + sin(t.wave + (t.y + k) * 0.05) * 9, t.y - k);
    endShape();
  }
};

/** Draw the empty building. Also used for the pictures on the case list. */
function drawBuilding(g, b, x0, y0, s) {
  const n = b.n;
  const at = (i) => [x0 + b.colOf(i) * s, y0 + b.rowOf(i) * s];
  const floorOf = {};
  b.level.rooms.forEach((r) => { floorOf[r.id] = FLOORS[r.floor]; });

  // Floors
  for (let i = 0; i < b.total; i++) {
    const [x, y] = at(i), f = floorOf[b.room[i]];
    g.noStroke(); g.fill(f.color); g.rect(x, y, s + 0.5, s + 0.5);
    drawPattern(g, f.pattern, x, y, s, i);
    if (!b.open[i]) drawBlocked(g, x, y, s);
  }
  // Thin lines between squares
  g.stroke('#767084'); g.strokeWeight(Math.max(1, s * 0.012));
  for (let k = 1; k < n; k++) {
    g.line(x0 + k * s, y0, x0 + k * s, y0 + n * s);
    g.line(x0, y0 + k * s, x0 + n * s, y0 + k * s);
  }
  for (const o of b.level.objects) drawObject(g, o.t, x0 + o.c * s, y0 + o.r * s, o.w, o.h, s);

  // Bluestone walls wherever two areas meet, and all around the outside
  for (let r = 0; r <= n; r++) {
    for (let c = 0; c <= n; c++) {
      const here = r * n + c;
      if (c < n && (r === 0 || r === n || b.room[here] !== b.room[here - n])) drawWall(g, x0 + c * s, y0 + r * s, s, false, here);
      if (r < n && (c === 0 || c === n || b.room[here] !== b.room[here - 1])) drawWall(g, x0 + c * s, y0 + r * s, s, true, here + 500);
    }
  }
}

function drawPattern(g, kind, x, y, s, i) {
  g.noFill(); g.stroke(36, 26, 58, 26); g.strokeWeight(Math.max(0.6, s * 0.012));
  if (kind === 'planks') {
    for (let k = 1; k < 4; k++) g.line(x, y + (k * s) / 4, x + s, y + (k * s) / 4);
  } else if (kind === 'tiles') {
    g.line(x + s / 2, y, x + s / 2, y + s); g.line(x, y + s / 2, x + s, y + s / 2);
  } else if (kind === 'yards') {
    g.stroke(255, 255, 255, 200); g.strokeWeight(s * 0.03); g.line(x + s / 2, y, x + s / 2, y + s);
  } else if (kind === 'grass' || kind === 'dots' || kind === 'stars') {
    for (let k = 0; k < 5; k++) {
      const px = x + s * (0.12 + ((i * 37 + k * 53) % 76) / 100), py = y + s * (0.12 + ((i * 61 + k * 29) % 76) / 100);
      if (kind === 'grass') { g.line(px, py, px - s * 0.02, py - s * 0.06); g.line(px, py, px + s * 0.02, py - s * 0.06); }
      else { g.noStroke(); g.fill(kind === 'stars' ? 255 : '#D8C69C'); g.circle(px, py, s * 0.035); g.noFill(); g.stroke(36, 26, 58, 26); }
    }
  }
}

/** Diagonal stripes mean "blocked", so it never depends on color. */
function drawBlocked(g, x, y, s) {
  g.stroke('#6B6480'); g.strokeWeight(Math.max(0.8, s * 0.014));
  const step = s / 5;
  for (let d = step; d < 2 * s; d += step) {
    const a = Math.min(d, s), e = Math.max(0, d - s);
    g.line(x + a, y + e, x + e, y + a);
  }
}

/** One square's length of stone wall, made of three uneven blocks. */
function drawWall(g, x, y, s, upright, seed) {
  const t = Math.max(4, s * 0.1);
  const cuts = [0, 0.26 + ((seed * 7) % 13) / 100, 0.6 + ((seed * 11) % 15) / 100, 1];
  g.stroke(INK); g.strokeWeight(Math.max(0.8, t * 0.12));
  for (let k = 0; k < 3; k++) {
    g.fill(STONES[(seed * 3 + k * 2) % STONES.length]);
    const from = cuts[k] * s, len = (cuts[k + 1] - cuts[k]) * s;
    if (upright) g.rect(x - t / 2, y + from, t, len); else g.rect(x + from, y - t / 2, len, t);
  }
}

/** Area letters, plus the full name where there is room for it. */
function drawAreaLabels(b, x0, y0, s) {
  textFont('Atkinson Hyperlegible, Verdana, sans-serif');
  textStyle(BOLD);
  for (const r of b.level.rooms) {
    const first = b.room.indexOf(r.id);
    let run = 1;
    while (b.colOf(first) + run < b.n && b.room[first + run] === r.id) run++;
    const fs = constrain(s * 0.17, 11, 15), pad = fs * 0.35, wall = Math.max(2, s * 0.05);
    textSize(fs);
    const full = `${r.id} ${r.name}`;
    // On small screens a full name would hide the furniture, so show the letter only.
    const label = s >= 58 && textWidth(full) + pad * 2 < run * s - wall * 2 ? full : r.id;
    const x = x0 + b.colOf(first) * s + wall, y = y0 + b.rowOf(first) * s + wall;
    noStroke(); fill('#FFFFFF');
    rect(x, y, textWidth(label) + pad * 2, fs * 1.3);
    fill(INK); textAlign(LEFT, CENTER);
    text(label, x + pad, y + fs * 0.7);
  }
}

function drawToken(letter, color, x, y, d, { victim = false, wrong = false } = {}) {
  push();
  rectMode(CENTER); textAlign(CENTER, CENTER); textStyle(BOLD);
  stroke('#FFFFFF'); strokeWeight(d * 0.17); fill(color);
  if (victim) rect(x, y, d * 0.92, d * 0.92, d * 0.1); else circle(x, y, d);
  stroke(INK); strokeWeight(victim ? d * 0.1 : d * 0.055);
  fill(victim ? '#FFFFFF' : color);
  if (victim) rect(x, y, d * 0.92, d * 0.92, d * 0.1); else circle(x, y, d);
  noStroke(); fill(victim ? INK : '#FFFFFF'); textSize(d * 0.62);
  text(letter, x, y + d * 0.03);
  if (wrong) {
    const e = d * 0.46;
    stroke(INK); strokeWeight(d * 0.05); fill('#FFFFFF');
    triangle(x + d * 0.38, y - d * 0.72, x + d * 0.38 - e / 1.6, y - d * 0.72 + e, x + d * 0.38 + e / 1.6, y - d * 0.72 + e);
    noStroke(); fill(INK); textSize(e * 0.8); text('!', x + d * 0.38, y - d * 0.72 + e * 0.62);
  }
  pop();
}

function drawMarks(b, x0, y0, s) {
  const m = Game.marks;
  const taken = Object.values(m.placed);
  for (let i = 0; i < b.total; i++) {
    if (taken.includes(i)) continue;
    const x = x0 + b.colOf(i) * s, y = y0 + b.rowOf(i) * s;
    const lineTaken = taken.some((j) => b.rowOf(j) === b.rowOf(i) || b.colOf(j) === b.colOf(i));
    if (m.crosses.includes(i)) {
      for (const [c, wt] of [['#FFFFFF', 0.15], [INK, 0.07]]) {
        stroke(c); strokeWeight(s * wt);
        line(x + s * 0.3, y + s * 0.34, x + s * 0.7, y + s * 0.74);
        line(x + s * 0.7, y + s * 0.34, x + s * 0.3, y + s * 0.74);
      }
    } else if (Game.saved.shade && lineTaken && b.open[i]) {
      stroke('#FFFFFF'); strokeWeight(s * 0.04); fill(INK); circle(x + s / 2, y + s / 2, s * 0.17);
    }
    const notes = m.notes[i] || [];
    if (notes.length) {
      const d = Math.min(s * 0.29, (s * 0.9) / 3);
      notes.forEach((name, k) => {
        const px = x + s * 0.2 + (k % 3) * d * 1.03, py = y + s * 0.83 - Math.floor(k / 3) * d * 1.05;
        noStroke(); fill('#FFFFFF'); rect(px - d / 2, py - d / 2, d, d, d * 0.2);
        noFill(); stroke(INK); strokeWeight(Math.max(0.75, d * 0.06)); rect(px - d / 2, py - d / 2, d, d, d * 0.2);
        noStroke(); fill(INK); textAlign(CENTER, CENTER); textStyle(BOLD); textSize(d * 0.86);
        text(name[0], px, py + d * 0.05);
      });
    }
  }
  for (const [name, i] of Object.entries(m.placed)) {
    drawToken(name[0], Game.colorOf(name), x0 + (b.colOf(i) + 0.5) * s, y0 + (b.rowOf(i) + 0.54) * s, s * 0.64,
      { victim: name === b.level.victim, wrong: Game.flagged.includes(name) });
  }
}

/** A picture of one object, for the key beside the board. */
function objectPicture(type) {
  const g = createGraphics(96, 96);
  g.pixelDensity(1);
  g.background(255);
  if (!CATALOG[type].occupiable) drawBlocked(g, 0, 0, 96);
  const long = type === 'pond' || type === 'pool' ? 2 : 1;
  drawObject(g, type, 4, 4, long, type === 'bed' ? 1.6 : long, (type === 'bed' ? 55 : 88) / long);
  const url = g.elt.toDataURL();
  g.remove();
  return url;
}

/** A picture of a whole building, for the case list. */
function buildingPicture(b) {
  const size = 480, pad = 14;
  const g = createGraphics(size, size);
  g.pixelDensity(1);
  drawBuilding(g, b, pad, pad, (size - pad * 2) / b.n);
  const url = g.elt.toDataURL();
  g.remove();
  return url;
}

// ------------------------------------------------------------------ p5 itself
function setup() {
  const canvas = createCanvas(400, 400);
  canvas.parent('board');
  noLoop();
  Board.ready = true;
  Game.start();
  // Text on the canvas needs the web font, so draw again once it arrives.
  document.fonts.ready.then(() => Board.refresh());
  document.fonts.load('700 16px "Atkinson Hyperlegible"').then(() => Board.refresh());
}

function draw() {
  const b = Game.b;
  if (!b) return;
  const { s, gutter } = Board;
  background('#E9ECF0');
  textFont('Atkinson Hyperlegible, Verdana, sans-serif');
  textStyle(BOLD); textSize(constrain(gutter * 0.6, 12, 17)); textAlign(CENTER, CENTER);
  noStroke(); fill(INK);
  for (let k = 0; k < b.n; k++) {
    text(k + 1, gutter + (k + 0.5) * s, gutter * 0.42);
    text(k + 1, gutter * 0.42, gutter + (k + 0.5) * s);
  }
  drawBuilding(window, b, gutter, gutter, s);
  drawAreaLabels(b, gutter, gutter, s);
  drawMarks(b, gutter, gutter, s);
  Board.drawStreamers();
}

function windowResized() { Board.layout(); }
