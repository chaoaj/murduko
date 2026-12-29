/*
 * version.js - the version number and release notes shown on the title page.
 * When you release, add a new entry at the TOP and copy it to README.md.
 * tools/test-levels.js checks that the two match.
 */
const RELEASES = [
  {
    version: '1.0.1', date: '2026-12-29', title: 'Charles King',
    notes: ['Replaced Jonathan (Alger) with Charles, named for Charles King of King Hall.', 'Where a case already had a C name, James takes the part instead.']
  },
  {
    version: '1.0.0', date: '2026-12-29', title: 'All 100 cases',
    notes: [
      'Added cases 21 to 100, floor by floor, in all 35 campus locations.',
      'Added seven new puzzle ideas, from head counts to a lying murderer.',
      'You can start at any case. Solving one marks every earlier case finished, so moving to another device is easy.',
      'Added this version number and release info. Removed the development page.'
    ]
  },
  {
    version: '0.2.0', date: '2026-12-29', title: 'Floor by floor',
    notes: ['Added cases 11 to 20 in King Hall, Hillside Hall, E-Hall, and Festival.', 'Added clues about where people were not.']
  },
  {
    version: '0.1.0', date: '2026-12-29', title: 'First cases',
    notes: ['Cases 1 to 10, with hints, undo, saved progress, and full keyboard and screen reader play.']
  }
];
if (typeof module !== 'undefined') module.exports = { RELEASES };
