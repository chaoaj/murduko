/* write-plan.js - writes docs/LEVEL_PLAN.md, the list of all 100 cases.   node tools/write-plan.js */
const fs = require('fs');
const path = require('path');
const { TERMS } = require('../js/level-plan.js');
const { LEVELS } = require('../js/levels.js');
let out = '# The 100 cases\n\nTen terms of ten cases. Each term starts harder than the last one started and adds one\n' +
  'new idea. Boards stop at 12 by 12 so squares stay at least 24 pixels wide on a phone.\n' +
  'Made by `tools/write-plan.js`.\n';
TERMS.forEach((term, t) => {
  out += `\n## ${term.name} (cases ${t * 10 + 1} to ${t * 10 + 10})\n\nNew idea: ${term.idea}.\n\n` +
    '| Case | Place | Floor or scene | Size | Difficulty | Score |\n| --- | --- | --- | --- | --- | --- |\n' +
    LEVELS.slice(t * 10, t * 10 + 10).map((l) => `| ${l.id} | ${l.building} | ${l.scene} | ${l.size} x ${l.size} | ${l.difficulty} | ${l.par.score} |`).join('\n') + '\n';
});
fs.writeFileSync(path.join(__dirname, '..', 'docs', 'LEVEL_PLAN.md'), out);
