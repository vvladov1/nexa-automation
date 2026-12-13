// Link IDs with the given prefixes to anchors in another document: node xlink.js file.md target.md C B
const fs = require('fs'); const [p, target, ...prefixes] = process.argv.slice(2);
const re = new RegExp(`(?<![\\[#\\w-])\\b((?:${prefixes.join('|')})-\\d\\d)\\b(?!\\]\\()`, 'g');
let n = 0;
const out = fs.readFileSync(p, 'utf8').replace(/\r/g, '').split('\n')
  .map(l => /^#/.test(l) ? l : l.replace(re, id => { n++; return `[${id}](${target}#${id.toLowerCase()})`; })).join('\n');
fs.writeFileSync(p, out); console.log('external links', n);
