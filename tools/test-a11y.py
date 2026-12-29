"""Plays every case in a real browser using only the keyboard, and checks accessibility.

Setup:  pip install playwright && playwright install chromium && npm install --no-save axe-core
Run:    python3 tools/test-a11y.py [path to axe.min.js]
"""
import functools, http.server, json, pathlib, sys, threading
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
AXE = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'node_modules/axe-core/axe.min.js'
problems = []

def check(ok, what):
    print(('ok    ' if ok else 'FAIL  ') + what)
    if not ok:
        problems.append(what)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{server.server_port}/index.html'

def axe(page, name):
    page.evaluate(AXE.read_text())
    bad = page.evaluate("""async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'section508', 'best-practice'] }))
        .violations.map(v => v.id + ': ' + v.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | '))""")
    check(not bad, f'axe: {name} ' + '; '.join(bad))

def lum(h):
    v = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
    v = [x / 12.92 if x <= .04045 else ((x + .055) / 1.055) ** 2.4 for x in v]
    return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]

def contrast(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + .05) / (y + .05)

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page(viewport={'width': 1280, 'height': 900})
    noise = []
    page.on('console', lambda m: noise.append(m.text) if m.type in ('error', 'warning')
            and not m.location['url'].endswith(('en-US.json', 'extracted.json')) else None)  # p5 looks for its own translations
    page.on('pageerror', lambda e: noise.append(str(e)))
    page.goto(URL)
    page.wait_for_selector('#level-list li')

    # ---- canvas colors, which axe cannot see
    c = page.evaluate("({ floors: Object.values(FLOORS).map(f => f.color), tokens: TOKEN_COLORS, ink: INK, stones: STONES })")
    check(min(contrast('#FFFFFF', t) for t in c['tokens']) >= 4.5, 'white letters on every token are at least 4.5:1')
    check(min(contrast(c['ink'], f) for f in c['floors']) >= 7, 'ink on every floor is at least 7:1')
    check(min(contrast(s, f) for s in c['stones'] for f in c['floors']) >= 3, 'walls against every floor are at least 3:1')
    check(min(contrast('#6B6480', f) for f in c['floors']) >= 3, 'blocked stripes against every floor are at least 3:1')
    check(min(contrast('#767084', f) for f in c['floors']) >= 3, 'grid lines against every floor are at least 3:1')

    axe(page, 'case list')
    check(page.inner_text('#version-top') == 'Version ' + page.evaluate('RELEASES[0].version'), 'the title page shows the version')
    for opener, dialog in (('#open-help', '#dlg-help'), ('#open-names', '#dlg-names'), ('#open-reset', '#dlg-reset')):
        page.click(opener); axe(page, dialog)
        page.keyboard.press('Escape')
        check(page.evaluate('document.activeElement.id') == opener[1:], f'{dialog} gives focus back to {opener}')

    # ---- play every case with the keyboard only
    for level in page.evaluate('LEVELS.map(l => l.id)'):
        page.goto(f'{URL}#case-{level}')
        page.wait_for_function(f'Game.level && Game.level.id === {level}')
        answer = page.evaluate('Object.fromEntries(Game.b.names.map((n, k) => [n, Game.answer[k]]))')
        killer = page.evaluate('Logic.murderer(Game.b, Game.answer)')
        n = page.evaluate('Game.b.n')
        page.focus('#grid [tabindex="0"]')
        for name, square in answer.items():
            page.keyboard.press(name[0])
            page.keyboard.press('Home')
            now = page.evaluate('Game.focus') // n
            for _ in range(abs(square // n - now)):
                page.keyboard.press('ArrowDown' if square // n > now else 'ArrowUp')
            for _ in range(square % n):
                page.keyboard.press('ArrowRight')
            page.keyboard.press('Enter')
        if level in (1, 10, 20, 25, 35, 45, 55, 65, 75, 85, 100):
            axe(page, f'case {level} with everyone placed')
        page.focus('#accuse'); page.keyboard.press('Enter')
        if level == 1: axe(page, 'accusation dialog')
        for _ in range(list(answer).index(killer)):
            page.keyboard.press('ArrowDown')
        page.keyboard.press('Space')
        page.keyboard.press('Enter')
        page.wait_for_timeout(50)
        title = page.inner_text('#result-title')
        check(killer in title and page.evaluate('document.activeElement.id') == 'result-title', f'case {level} solved by keyboard: {title}')
    axe(page, 'solved case')

    # ---- progress is saved
    page.goto(URL); page.reload(); page.wait_for_selector('#level-list li')
    check(page.locator('#level-list .solved').count() == page.evaluate('LEVELS.length'), 'solved cases are remembered')

    # ---- start anywhere: solving case 42 on a fresh device finishes 1 to 41
    page.click('#open-reset'); page.click('#reset-yes')
    page.fill('#start-at', '101'); page.keyboard.press('Enter')
    check('1 to 100' in page.inner_text('#start-error'), 'the start box explains a number that is out of range')
    page.fill('#start-at', '42'); page.keyboard.press('Enter')
    page.wait_for_function('Game.level && Game.level.id === 42')
    page.evaluate("Game.change(m => Game.b.names.forEach((n, k) => { m.placed[n] = Game.answer[k]; }))")
    page.click('#accuse'); page.check(f"#accuse-list input[value=\"{page.evaluate('Logic.murderer(Game.b, Game.answer)')}\"]")
    page.click('#accuse-form [type=submit]')
    check('41 earlier cases' in page.inner_text('#result-text'), 'solving case 42 says the 41 earlier cases are finished')
    page.goto(URL); page.reload(); page.wait_for_selector('#level-list li')
    check(page.locator('#level-list .solved').count() == 42 and page.input_value('#start-at') == '43', 'cases 1 to 42 are finished and 43 is next')
    page.goto(URL + '#case-7'); page.wait_for_function('Game.level && Game.level.id === 7')
    check(page.is_hidden('#result'), 'a case finished by skipping ahead does not give away its answer')
    page.goto(URL)

    # ---- every hint button leads to the solution, and undo works
    page.click('#open-reset'); page.click('#reset-yes')
    page.goto(URL + '#case-7'); page.wait_for_function('Game.level && Game.level.id === 7')
    for _ in range(7):
        page.click('#hint'); page.click('#hint-action button')
    check(page.evaluate('Game.wrongPeople().length === 0 && Object.keys(Game.marks.placed).length === 7'), 'case 7 can be finished on hints')
    page.keyboard.press('Control+z')
    check(page.evaluate('Object.keys(Game.marks.placed).length') == 6, 'Ctrl+Z takes the last person off')

    # ---- phones, tablets, and zoom
    for w, h in ((320, 568), (375, 812), (768, 1024), (1024, 768), (1440, 900)):
        page.set_viewport_size({'width': w, 'height': h})
        page.goto(URL + '#case-100'); page.wait_for_function('Game.level && Game.level.id === 100')
        page.wait_for_timeout(200)
        r = page.evaluate("""() => {
            const g = document.querySelector('#grid').getBoundingClientRect(), c = document.querySelector('#board canvas').getBoundingClientRect();
            return { over: document.documentElement.scrollWidth - innerWidth, cell: Board.s, fits: g.right <= c.right && g.bottom <= c.bottom };
        }""")
        check(r['over'] <= 0 and r['fits'] and r['cell'] >= 24, f"{w} x {h}: no sideways scrolling, squares are {r['cell']:.0f} px")
    axe(page, 'wide screen')
    page.set_viewport_size({'width': 320, 'height': 568}); page.wait_for_timeout(200); axe(page, 'smallest phone')

    check(not noise, 'no errors in the console ' + '; '.join(noise[:3]))
    browser.close()
print(f'\n{len(problems)} problems' if problems else '\nAll passed')
sys.exit(bool(problems))
