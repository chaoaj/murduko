/*
 * app.js - the game itself: state, saving, and everything on the page that is
 * ordinary HTML. The board is a p5 canvas with a real HTML grid lying on top,
 * so mouse, touch, keyboard, and screen readers all use the same squares.
 */
const $ = (id) => document.getElementById(id);

/** Make an element: el('p', { class: 'x' }, 'text', child) */
function el(tag, attrs = {}, ...kids) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (v !== null && v !== false) node.setAttribute(k, v === true ? '' : v);
  }
  node.append(...kids);
  return node;
}

const Game = {
  KEY: 'jmu-murduko-1',
  saved: { solved: {}, marks: {}, hints: {}, shade: true },
  level: null, b: null, answer: null,
  marks: null,          // { placed: {name: square}, notes: {square: [names]}, crosses: [squares] }
  past: [], future: [], // for undo and redo
  person: null, tool: 'place',
  flagged: [],          // people Check marked as wrong
  focus: 0,             // the square the keyboard is on

  // ------------------------------------------------------------ starting up
  start() {
    this.load();
    this.buildNames();
    this.buildVersion();
    this.wire();
    window.addEventListener('hashchange', () => this.route(true));
    new ResizeObserver(() => Board.layout()).observe($('board'));
    this.route(false);
  },

  load() {
    try {
      const data = JSON.parse(localStorage.getItem(this.KEY));
      if (data && data.solved && data.marks) this.saved = { shade: true, hints: {}, ...data };
    } catch { /* No saved progress, or storage is off. The game still works. */ }
  },
  save() {
    if (this.level) this.saved.marks[this.level.id] = this.marks;
    try { localStorage.setItem(this.KEY, JSON.stringify(this.saved)); } catch { /* storage is off */ }
  },

  /** #case-4 opens case 4 and #term-3 jumps to a term. Anything else shows the list. */
  route(moveFocus) {
    const m = /^#case-(\d+)$/.exec(location.hash);
    const level = m && LEVELS.find((l) => l.id === Number(m[1]));
    $('view-levels').hidden = !!level;
    $('view-case').hidden = !level;
    if (level) this.open(level);
    else {
      this.level = this.b = null;
      document.title = 'JMU Murduko';
      this.buildLevelList();
    }
    if (moveFocus) {
      const term = !level && document.querySelector(/^#term-\d+$/.test(location.hash) ? location.hash : null);
      if (term) { term.focus({ preventScroll: true }); term.scrollIntoView(); return; }
      window.scrollTo(0, 0);
      $(level ? 'case-title' : 'levels-title').focus({ preventScroll: true });
    }
  },

  // ------------------------------------------------------------ the case list
  buildLevelList() {
    const done = this.saved.solved;
    const count = LEVELS.filter((l) => done[l.id]).length;
    const next = LEVELS.find((l) => !done[l.id]);
    $('progress').replaceChildren(`${count} of ${LEVELS.length} cases finished. `,
      next && count ? el('a', { href: `#case-${next.id}` }, `Go on to case ${next.id}, ${next.building}`) : '');
    $('start-at').max = LEVELS.length;
    $('start-at').value = next ? next.id : 1;

    // Floor plan pictures are drawn only when they come into view.
    this.pictures = this.pictures || {};
    if (this.watcher) this.watcher.disconnect();
    this.watcher = new IntersectionObserver((seen) => seen.forEach((x) => {
      if (!x.isIntersecting) return;
      const id = x.target.dataset.pic;
      this.pictures[id] = this.pictures[id] || buildingPicture(Logic.compile(LEVELS.find((l) => l.id === Number(id))));
      x.target.src = this.pictures[id];
      this.watcher.unobserve(x.target);
    }), { rootMargin: '300px' });

    const card = (level) => {
      const won = done[level.id];
      const begun = Object.keys((this.saved.marks[level.id] || {}).placed || {}).length;
      const pic = el('img', { alt: '', width: 480, height: 480, 'data-pic': level.id });
      this.watcher.observe(pic);
      return el('li', {}, el('a', { href: `#case-${level.id}` }, pic,
        el('strong', {}, `${level.id}. ${level.building}`),
        el('span', {}, `${level.scene}, ${level.size} by ${level.size}, ${level.difficulty.toLowerCase()}`),
        won ? el('span', { class: 'solved' }, won.skipped ? '✓ Finished'
          : won.hints ? `✓ Solved with ${won.hints} hint${won.hints > 1 ? 's' : ''}` : '✓ Solved without hints')
          : begun ? el('span', { class: 'solved' }, 'In progress') : ''));
    };
    const terms = TERMS.map((term, t) => ({ ...term, n: t + 1, mine: LEVELS.filter((l) => Math.ceil(l.id / 10) === t + 1) }))
      .filter((x) => x.mine.length);
    const range = (x) => `cases ${x.mine[0].id} to ${x.mine[x.mine.length - 1].id}`;
    $('term-links').replaceChildren(...terms.map((x) => el('li', {}, el('a', { href: `#term-${x.n}` }, `${x.name}, ${range(x)}`))));
    $('level-list').replaceChildren(...terms.flatMap((x) => [
      el('h3', { id: `term-${x.n}`, tabindex: -1 }, `${x.name}: ${range(x)}`),
      el('p', { class: 'idea' }, `New idea: ${x.idea}.`),
      el('ol', { class: 'plans' }, ...x.mine.map(card))
    ]));
  },

  buildVersion() {
    const now = RELEASES[0];
    const day = (d) => new Date(`${d}T12:00:00`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    $('version-top').textContent = `Version ${now.version}`;
    $('version-foot').textContent = `Version ${now.version}, released ${day(now.date)}.`;
    $('releases').replaceChildren(...RELEASES.flatMap((x) => [
      el('h4', {}, `Version ${x.version}: ${x.title}`),
      el('p', {}, `Released ${day(x.date)}.`),
      el('ul', {}, ...x.notes.map((n) => el('li', {}, n)))
    ]));
  },

  buildNames() {
    const used = [...new Set(LEVELS.flatMap((l) => l.people.map((p) => p.name)))].sort();
    $('names-list').append(...used.map((n) =>
      el('div', {}, el('dt', {}, n), el('dd', {}, JMU_NAMES[n]))));
  },

  // ------------------------------------------------------------ opening a case
  open(level) {
    this.level = level;
    this.b = Logic.compile(level);
    this.answer = Logic.solve(this.b).at; // tools/test-levels.js proves this is the only answer
    this.marks = this.saved.marks[level.id] || { placed: {}, notes: {}, crosses: [] };
    // Forget anyone saved from an older version of this level.
    for (const n of Object.keys(this.marks.placed)) if (!this.b.names.includes(n)) delete this.marks.placed[n];
    for (const i of Object.keys(this.marks.notes)) this.marks.notes[i] = this.marks.notes[i].filter((n) => this.b.names.includes(n));
    this.past = []; this.future = []; this.flagged = [];
    this.person = this.b.names.find((n) => this.marks.placed[n] === undefined) || this.b.names[0];
    this.setTool('place');
    this.hints = this.saved.hints[level.id] || 0;
    this.focus = 0;

    document.title = `Case ${level.id}: ${level.building} | JMU Murduko`;
    $('case-title').textContent = `${level.building}: ${level.scene}`;
    $('case-meta').textContent = `Case ${level.id}. ${level.floor ? `Part ${level.floor[0]} of ${level.floor[1]} in this building. ` : ''}${level.difficulty}. ${level.size} rows, ${level.size} columns, ${level.people.length} suspects.`;
    $('case-story').textContent = level.story;
    $('result').hidden = true;
    this.say('');
    this.buildClues();
    this.buildKeys();
    this.buildGrid();
    describe(this.describeBuilding());
    Board.streamers = [];
    Board.layout();
    this.show();
    const won = this.saved.solved[level.id];
    if (won && !won.skipped) this.showResult(false);
  },

  colorOf(name) { return TOKEN_COLORS[this.b.names.indexOf(name) % TOKEN_COLORS.length]; },

  token(name) {
    const victim = name === this.level.victim;
    return el('span', {
      class: victim ? 'token victim' : 'token', 'aria-hidden': 'true',
      style: victim ? null : `background:${this.colorOf(name)}`
    }, name[0]);
  },
  clueFor(name) {
    const p = this.level.people.find((x) => x.name === name);
    return p ? Logic.clueText(this.b, p) : Logic.victimText(this.b);
  },

  buildClues() {
    const button = (name, kids) => el('button', {
      type: 'button', 'data-name': name, 'aria-pressed': 'false', onclick: () => this.pick(name)
    }, this.token(name), ...kids);
    $('clues').replaceChildren(...this.b.names.map((name) => {
      const rest = this.clueFor(name).slice(name.length);
      return el('li', {}, button(name, [el('span', {},
        el('b', { class: 'who' }, name), rest, el('span', { class: 'sr place-note' }))]));
    }));
    $('tray').replaceChildren(...this.b.names.map((name) =>
      button(name, [el('span', { class: 'who' }, name), el('span', { class: 'sr place-note' })])));
    const rules = Logic.ruleTexts(this.b);
    $('general').replaceChildren(...(rules.length ? [
      el('h3', {}, rules.length > 1 ? 'Special rules' : 'Special rule'),
      el('ul', {}, ...rules.map((t) => el('li', {}, t)))
    ] : []));
  },

  buildKeys() {
    $('areas').replaceChildren(...this.level.rooms.map((r) => el('li', {},
      el('b', { style: `background:${FLOORS[r.floor].color}` }, r.id), r.name)));
    const types = [...new Set(this.level.objects.map((o) => o.t))]
      .sort((x, y) => CATALOG[x].name.localeCompare(CATALOG[y].name));
    this.icons = this.icons || {};
    const item = (t) => el('li', {}, el('img', {
      src: this.icons[t] || (this.icons[t] = objectPicture(t)), alt: '', width: 96, height: 96
    }), CATALOG[t].name);
    $('key-open').replaceChildren(...types.filter((t) => CATALOG[t].occupiable).map(item));
    $('key-blocked').replaceChildren(...types.filter((t) => !CATALOG[t].occupiable).map(item));
  },

  buildGrid() {
    const b = this.b, grid = $('grid');
    grid.setAttribute('aria-rowcount', b.n);
    grid.setAttribute('aria-colcount', b.n);
    grid.style.gridTemplate = `repeat(${b.n}, 1fr) / repeat(${b.n}, 1fr)`;
    this.cells = [];
    const rows = [];
    for (let r = 0; r < b.n; r++) {
      const row = el('div', { role: 'row', 'aria-rowindex': r + 1 });
      for (let c = 0; c < b.n; c++) {
        const i = r * b.n + c;
        const cell = el('div', {
          role: 'gridcell', tabindex: i === 0 ? 0 : -1, 'aria-colindex': c + 1, 'data-i': i
        });
        this.cells.push(cell);
        row.append(cell);
      }
      rows.push(row);
    }
    grid.replaceChildren(...rows);
  },

  describeBuilding() {
    const b = this.b;
    return `Floor plan of ${this.level.building}, ${b.n} rows by ${b.n} columns. Areas: ` +
      Logic.join(this.level.rooms.map((r) => r.name)) + '. The grid that follows describes every square.';
  },

  // ------------------------------------------------------------ playing
  /** What is on square i, in words. */
  describeSquare(i) {
    const b = this.b, m = this.marks, bits = [`Row ${b.rowOf(i) + 1}, column ${b.colOf(i) + 1}`, b.roomName(b.room[i])];
    if (b.obj[i]) bits.push(CATALOG[b.obj[i]].name.toLowerCase() + (b.open[i] ? '' : ', blocked'));
    const who = Object.keys(m.placed).find((n) => m.placed[n] === i);
    if (who) bits.push(`${who} placed here${this.flagged.includes(who) ? ', wrong square' : ''}`);
    if (m.crosses.includes(i)) bits.push('crossed out');
    if ((m.notes[i] || []).length) bits.push(`maybe ${Logic.join(m.notes[i])}`);
    return bits.join(', ');
  },

  /** Update everything that depends on the current state. */
  show() {
    const b = this.b, m = this.marks;
    const taken = Object.values(m.placed);
    this.cells.forEach((cell, i) => {
      let label = this.describeSquare(i);
      if (this.saved.shade && !taken.includes(i) && b.open[i]) {
        if (taken.some((j) => b.rowOf(j) === b.rowOf(i))) label += ', row taken';
        if (taken.some((j) => b.colOf(j) === b.colOf(i))) label += ', column taken';
      }
      cell.setAttribute('aria-label', label);
    });
    document.querySelectorAll('[data-name]').forEach((btn) => {
      const at = m.placed[btn.dataset.name];
      btn.setAttribute('aria-pressed', btn.dataset.name === this.person);
      btn.classList.toggle('placed', at !== undefined);
      btn.querySelector('.place-note').textContent = at === undefined ? '' :
        ` Placed at row ${b.rowOf(at) + 1}, column ${b.colOf(at) + 1}.`;
    });
    $('current').textContent = this.clueFor(this.person);
    this.enable('undo', this.past.length > 0);
    this.enable('redo', this.future.length > 0);
    this.enable('accuse', taken.length === b.count);
    Board.refresh();
  },
  enable(id, on) { $(id).setAttribute('aria-disabled', !on); },
  isOff(id) { return $(id).getAttribute('aria-disabled') === 'true'; },

  say(...parts) {
    $('hint-action').replaceChildren();
    $('status').replaceChildren(...parts.filter(Boolean).map((p) => (typeof p === 'string' ? el('p', {}, p) : p)));
  },

  pick(name, quiet) {
    this.person = name;
    if (this.tool === 'cross') this.setTool('place');
    if (!quiet) this.show();
  },
  setTool(tool) {
    this.tool = tool;
    document.querySelector(`input[name="tool"][value="${tool}"]`).checked = true;
  },

  /** Make a change that Undo can take back. */
  change(fn, message) {
    this.past.push(JSON.stringify(this.marks));
    this.future = [];
    fn(this.marks);
    this.flagged = [];
    this.save();
    this.say(message);
    this.show();
  },
  travel(from, to, word) {
    if (!from.length) { this.say(`There is nothing to ${word}.`); return; }
    to.push(JSON.stringify(this.marks));
    this.marks = JSON.parse(from.pop());
    this.flagged = [];
    this.save();
    this.say(word === 'undo' ? 'Undone.' : 'Redone.');
    this.show();
  },
  undo() { this.travel(this.past, this.future, 'undo'); },
  redo() { this.travel(this.future, this.past, 'redo'); },

  useTool(i, tool = this.tool) {
    const b = this.b, m = this.marks, name = this.person;
    const where = `row ${b.rowOf(i) + 1}, column ${b.colOf(i) + 1}`;
    if (!b.open[i]) { this.say(`Nobody can be there. ${CATALOG[b.obj[i]].name} squares are blocked.`); return; }

    if (tool === 'cross') {
      const on = m.crosses.includes(i);
      this.change((x) => {
        x.crosses = on ? x.crosses.filter((j) => j !== i) : x.crosses.concat(i);
      }, on ? `Cross removed from ${where}.` : `Crossed out ${where}.`);
      return;
    }
    if (tool === 'pencil') {
      const on = (m.notes[i] || []).includes(name);
      this.change((x) => {
        const list = x.notes[i] || [];
        x.notes[i] = on ? list.filter((n) => n !== name) : list.concat(name).sort();
        if (!x.notes[i].length) delete x.notes[i];
      }, on ? `${name} is no longer a maybe at ${where}.` : `${name} is a maybe at ${where}.`);
      return;
    }
    if (m.placed[name] === i) {
      this.change((x) => { delete x.placed[name]; }, `${name} removed from ${where}.`);
      return;
    }
    const others = Object.keys(m.placed).filter((n) => n !== name);
    const bumped = others.find((n) => m.placed[n] === i);
    const clash = others.filter((n) => n !== bumped &&
      (b.rowOf(m.placed[n]) === b.rowOf(i) || b.colOf(m.placed[n]) === b.colOf(i)));
    const full = Object.keys(m.placed).length - (bumped ? 1 : 0) + (m.placed[name] === undefined ? 1 : 0) === b.count;
    this.change((x) => {
      if (bumped) delete x.placed[bumped];
      x.placed[name] = i;
      x.crosses = x.crosses.filter((j) => j !== i);
      // A placed person is no longer a maybe anywhere.
      for (const j of Object.keys(x.notes)) {
        x.notes[j] = x.notes[j].filter((n) => n !== name);
        if (!x.notes[j].length) delete x.notes[j];
      }
    }, `${name} placed at ${where}.` + (bumped ? ` ${bumped} was taken off.` : '') +
      (clash.length ? ` That shares a row or column with ${Logic.join(clash)}, and only one person can be in each.` : '') +
      (full && !clash.length ? ' Everyone is placed. When you are ready, name the murderer.' : ''));
  },

  clearSquare(i) {
    const m = this.marks, who = Object.keys(m.placed).find((n) => m.placed[n] === i);
    if (!who && !m.crosses.includes(i) && !m.notes[i]) { this.say('That square has no marks.'); return; }
    this.change((x) => {
      if (who) delete x.placed[who];
      delete x.notes[i];
      x.crosses = x.crosses.filter((j) => j !== i);
    }, 'Square cleared.');
  },

  wrongPeople() {
    return this.b.names.filter((n, k) => this.marks.placed[n] !== undefined && this.marks.placed[n] !== this.answer[k]);
  },

  check() {
    const n = Object.keys(this.marks.placed).length;
    if (!n) { this.say('Nobody is placed yet. Pick a person, then choose a square.'); return; }
    this.flagged = this.wrongPeople();
    const f = this.flagged;
    this.say(f.length ? `${Logic.join(f)} ${f.length > 1 ? 'are' : 'is'} in the wrong square.`
      : `So far so good. ${n === 1 ? 'The person' : `All ${n} people`} you placed ${n === 1 ? 'is' : 'are'} in the right square.`);
    this.show();
  },

  hint() {
    const wrong = this.wrongPeople();
    if (wrong.length) {
      this.flagged = wrong.slice(0, 1);
      this.say(`Look at ${wrong[0]} again. That square does not fit the clues.`);
      this.show();
      return;
    }
    const h = Logic.hint(this.b, this.marks.placed);
    if (!h) { this.say('Everyone is placed. Look at who shares an area with the victim.'); return; }
    this.saved.hints[this.level.id] = ++this.hints;
    this.save();
    this.pick(h.name);
    this.say(`You can work out ${h.name} next.`, el('ul', {}, ...h.reasons.map((t) => el('li', {}, t))));
    $('hint-action').replaceChildren(el('button', {
      class: 'btn', type: 'button',
      onclick: () => {
        this.person = h.name;
        this.useTool(h.cell, 'place');
        $('hint').focus();
      }
    }, `Place ${h.name} for me`));
  },

  restart() {
    this.change((x) => { x.placed = {}; x.notes = {}; x.crosses = []; }, 'The case is cleared. Undo brings your marks back.');
    this.person = this.b.names[0];
    this.hints = this.saved.hints[this.level.id] = 0;
    this.save();
    $('result').hidden = true;
    this.show();
  },

  // ------------------------------------------------------------ the accusation
  openAccuse() {
    if (this.isOff('accuse')) {
      const left = this.b.names.filter((n) => this.marks.placed[n] === undefined);
      this.say(`Place everyone first. Still to place: ${Logic.join(left)}.`);
      return;
    }
    $('accuse-legend').textContent = `Who was alone with ${this.level.victim}?`;
    $('accuse-error').textContent = '';
    $('accuse-list').replaceChildren(...this.level.people.map((p) => el('label', {},
      el('input', { type: 'radio', name: 'suspect', value: p.name }), this.token(p.name), p.name)));
    $('dlg-accuse').showModal();
    $('accuse-list').querySelector('input').focus();
  },
  accuse(event) {
    event.preventDefault();
    const picked = $('accuse-list').querySelector('input:checked');
    const error = $('accuse-error');
    if (!picked) { error.textContent = 'Choose a suspect first.'; return; }
    if (this.wrongPeople().length) {
      error.textContent = 'Somebody is in the wrong square, so the case will not hold up. Keep investigating, then use Check my work.';
      return;
    }
    const killer = Logic.murderer(this.b, this.answer);
    if (picked.value !== killer) {
      error.textContent = `${picked.value} has an alibi. Look at the area where you placed ${this.level.victim}, and who else is there.`;
      return;
    }
    const done = this.saved.solved, best = done[this.level.id];
    if (!best || best.skipped || this.hints < best.hints) done[this.level.id] = { hints: this.hints };
    // Whoever solves this case has shown they can do the earlier ones. Marking them
    // finished lets people carry on from the same place on another device.
    this.caughtUp = LEVELS.filter((l) => l.id < this.level.id && !done[l.id]);
    this.caughtUp.forEach((l) => { done[l.id] = { skipped: true }; });
    this.save();
    $('dlg-accuse').close();
    this.say('');
    this.showResult(true);
  },
  showResult(fresh) {
    const killer = Logic.murderer(this.b, this.answer), v = this.level.victim;
    const room = this.b.inRoom(this.b.room[this.answer[this.b.victim]]);
    const next = LEVELS.find((l) => l.id === this.level.id + 1);
    $('result-title').textContent = fresh ? `Case closed. It was ${killer}.` : 'You have solved this case.';
    $('result-text').textContent = fresh
      ? `${killer} was alone with ${v} ${room}. ` + (this.hints ? `You used ${this.hints} hint${this.hints > 1 ? 's' : ''}.` : 'You solved it without a hint.') +
        (this.caughtUp.length ? ` ${this.caughtUp.length === 1 ? `Case ${this.caughtUp[0].id} is` : `The ${this.caughtUp.length} earlier cases you had not solved are`} now marked finished too.` : '')
      : `${killer} was alone with ${v} ${room}. Start over to solve it again.`;
    $('result-actions').replaceChildren(
      next ? el('a', { class: 'btn', href: `#case-${next.id}` }, `Next case: ${next.building}`)
        : el('a', { class: 'btn', href: '#levels' }, 'Back to all cases'));
    $('result').hidden = false;
    if (fresh) { $('result-title').focus(); Board.celebrate(); }
  },

  // ------------------------------------------------------------ input
  moveFocus(i) {
    this.cells[this.focus].tabIndex = -1;
    this.focus = i;
    this.cells[i].tabIndex = 0;
    this.cells[i].focus();
  },
  gridKey(e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const n = this.b.n, i = this.focus, r = Math.floor(i / n), c = i % n;
    const go = {
      ArrowUp: r > 0 && i - n, ArrowDown: r < n - 1 && i + n,
      ArrowLeft: c > 0 && i - 1, ArrowRight: c < n - 1 && i + 1,
      Home: r * n, End: r * n + n - 1
    };
    if (e.key in go) {
      e.preventDefault();
      if (go[e.key] !== false) this.moveFocus(go[e.key]);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.useTool(i);
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      this.clearSquare(i);
    } else if (/^[a-z]$/i.test(e.key)) {
      const letter = e.key.toUpperCase();
      const name = this.b.names.find((x) => x[0] === letter);
      if (name) { this.pick(name); this.say(`${name} picked. ${this.clueFor(name)}`); }
      else if (letter === 'X') this.useTool(i, 'cross');
    }
  },

  wire() {
    const grid = $('grid');
    const square = (e) => { const c = e.target.closest('[data-i]'); return c ? Number(c.dataset.i) : -1; };
    grid.addEventListener('click', (e) => {
      const i = square(e);
      if (i >= 0) { this.moveFocus(i); this.useTool(i); }
    });
    grid.addEventListener('keydown', (e) => this.gridKey(e));
    const inspect = (e) => { const i = square(e); if (i >= 0) $('inspect').textContent = this.describeSquare(i) + '.'; };
    grid.addEventListener('pointerover', inspect);
    grid.addEventListener('focusin', inspect);

    document.querySelectorAll('input[name="tool"]').forEach((x) =>
      x.addEventListener('change', () => { this.tool = x.value; }));
    const on = (id, fn) => $(id).addEventListener('click', fn);
    on('undo', () => this.undo());
    on('redo', () => this.redo());
    on('check', () => this.check());
    on('hint', () => this.hint());
    on('restart', () => this.restart());
    on('accuse', () => this.openAccuse());
    $('accuse-form').addEventListener('submit', (e) => this.accuse(e));
    $('shade').checked = this.saved.shade;
    $('shade').addEventListener('change', (e) => { this.saved.shade = e.target.checked; this.save(); this.show(); });
    document.addEventListener('keydown', (e) => {
      if (!this.level || document.querySelector('dialog[open]')) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) this.redo(); else this.undo();
      }
    });

    $('start-form').noValidate = true;
    $('start-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const n = Number($('start-at').value);
      const ok = LEVELS.some((l) => l.id === n);
      $('start-error').textContent = ok ? '' : `Enter a whole number from 1 to ${LEVELS.length}.`;
      $('start-at').setAttribute('aria-invalid', !ok);
      if (ok) location.hash = `#case-${n}`; else $('start-at').focus();
    });
    on('open-help', () => $('dlg-help').showModal());
    on('open-names', () => $('dlg-names').showModal());
    on('open-reset', () => $('dlg-reset').showModal());
    on('reset-yes', () => {
      this.saved = { solved: {}, marks: {}, hints: {}, shade: this.saved.shade };
      this.save();
      this.buildLevelList();
      $('dlg-reset').close();
    });
    document.querySelectorAll('[data-close]').forEach((x) =>
      x.addEventListener('click', () => x.closest('dialog').close()));
  }
};
