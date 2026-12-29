# JMU Murduko

**Version 1.0.1** ([release info](#release-info))

A campus murder mystery logic puzzle made in p5.js. Place every suspect on the
floor plan using their clues, then name the person who was alone with the victim.

[Play it here](https://chaoaj.github.io/murduko/)

## The 100 cases

Ten terms of ten cases, each with one new idea. The full list is in
[docs/LEVEL_PLAN.md](docs/LEVEL_PLAN.md).

| Cases | Term | New idea | Boards |
| --- | --- | --- | --- |
| 1 to 10 | First Year, Fall | Areas, objects, and who was near whom | 5x5 to 9x9 |
| 11 to 20 | First Year, Spring | Clues about where people were *not* | 6x6 to 9x9 |
| 21 to 30 | Sophomore, Fall | Every area has somebody in it | 7x7 to 10x10 |
| 31 to 40 | Sophomore, Spring | Two people on the same kind of object | 8x8 to 10x10 |
| 41 to 50 | Junior, Fall | Students, professors, staff, and restricted areas | 8x8 to 11x11 |
| 51 to 60 | Junior, Spring | Head counts | 9x9 to 11x11 |
| 61 to 70 | Senior, Fall | Either-or clues | 9x9 to 12x12 |
| 71 to 80 | Senior, Spring | Diagonally next to someone | 10x10 to 12x12 |
| 81 to 90 | Graduate, Fall | The murderer is lying | 10x10 to 12x12 |
| 91 to 100 | Graduate, Spring | Everything at once | 11x11 to 12x12 |

From case 11 on, buildings are told floor by floor. Rooms are numbered for their floor:
100s on the first, 200s on the second, 300s on the third. Buildings with more than three
floors use three of them. Cases 21 to 100 visit all 35 places on the campus list. Floors,
and many room names and numbers, follow what JMU publishes. The furniture and the shapes
of the rooms are made up.

## Playing on more than one device

Progress is saved in the browser, so it does not follow you to another device. Every case
is open from the start, though. Type a number in "Start at case" on the title page. When
you solve that case, all the cases before it are marked finished too.

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Files

| File | What it does |
| --- | --- |
| `index.html`, `style.css` | The page |
| `sketch.js` | p5.js drawing: floors, bluestone walls, people, pencil marks |
| `js/objects.js` | Every object: its clue wording, whether people can be there, and its p5 drawing |
| `js/logic.js` | The rules, two solvers, and hints. No drawing |
| `js/app.js` | The game: state, undo, saving, keyboard, dialogs |
| `js/levels.js` | The finished levels. **Made by a tool, do not edit** |
| `js/level-plan.js` | The ten terms: names, new ideas, and board sizes |
| `js/names.js` | Which JMU building each suspect's name comes from |
| `js/version.js` | The version number and release notes |
| `tools/floorplans.js` | Floor plans for cases 1 to 20, drawn by hand |
| `tools/scenes.js` | Rooms and stories for cases 21 to 100 |
| `tools/draw-floorplans.js` | Lays out and furnishes the floors in `scenes.js` |
| `tools/recipes.js` | Which clues each term uses and how hard to aim for |
| `tools/build-levels.js` | Hides everyone and writes the clues |

## Change a level

1. Edit its lines in `tools/scenes.js`, or its plan in `tools/floorplans.js`.
2. If you only changed a story or a room's name, run `node tools/build-levels.js --text`.
   Otherwise run `node tools/build-levels.js 42` with the level's number. That writes new
   clues and can take a few minutes for a big board.
3. Run `node tools/test-levels.js`, then `node tools/write-plan.js`.

To add an object, add it to `CATALOG` and `ART` in `js/objects.js`, then to a room type in
`KITS` in `tools/draw-floorplans.js`.

You need [Node.js](https://nodejs.org) for the tools, but not to play.

## Make a release

Add an entry at the top of `js/version.js`, then copy it to the top of this page and to
Release info below. The tests check that they match.

## How levels are kept fair

* A brute-force search proves each level has exactly one solution.
* A second solver that thinks in steps, like a person, proves no guessing is needed.
  Its steps are also the in-game hints.
* Difficulty is the weighted number of steps:

| Idea | Weight |
| --- | --- |
| 1. Only one square is left for someone | 0 |
| 2. Only one person can be in a row or column | 1 |
| 3. Linking two people, being alone, head counts, the victim's area | 2 |
| 4. Two people who must share two rows or columns | 5 |
| 5. Three people who must share three, or ruling out a suspected liar | 8 |

## Accessibility

Built for WCAG 2.1 AA and Section 508.

* The board is a p5 canvas with a real HTML grid on top. Every square is announced
  with its row, column, area, object, and marks.
* Everything works with a keyboard, touch, mouse, or screen reader.
* Color is never the only signal. Blocked squares are striped, areas have letters and
  thick walls, people have initials, and the victim is a square.
* No timer. Animation is off when the device asks for reduced motion.
* `python3 tools/test-a11y.py` plays every case by keyboard and runs axe-core.

## Credits

Inspired by [Murdoku](https://murdoku.com) by Manuel Garand. The floor plans, clues,
art, and code here are original. Not affiliated with or endorsed by Murdoku or James
Madison University. Suspects borrow first names from people honored on JMU buildings,
but the characters are invented. Doris, Paul, Robert, and Sheary are never the murderer
(see `ALWAYS_INNOCENT` in `tools/build-levels.js`).

Fonts: Atkinson Hyperlegible (Braille Institute) and Zilla Slab (Mozilla), both under
the SIL Open Font License. Licenses are in `libraries/fonts`.

## Release info

### 1.0.1: Charles King (December 29, 2026)

* Replaced Jonathan (Alger) with Charles, named for Charles King of King Hall.
* Where a case already had a C name, James takes the part instead.

### 1.0.0: All 100 cases (December 29, 2026)

* Added cases 21 to 100, floor by floor, in all 35 campus locations.
* Added seven new puzzle ideas, from head counts to a lying murderer.
* You can start at any case. Solving one marks every earlier case finished, so moving to another device is easy.
* Added this version number and release info. Removed the development page.

### 0.2.0: Floor by floor (December 29, 2026)

* Added cases 11 to 20 in King Hall, Hillside Hall, E-Hall, and Festival.
* Added clues about where people were not.

### 0.1.0: First cases (December 29, 2026)

* Cases 1 to 10, with hints, undo, saved progress, and full keyboard and screen reader play.
