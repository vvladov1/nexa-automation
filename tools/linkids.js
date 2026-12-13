// Anchor table rows whose first cell is an ID with the given prefixes, and link every other mention.
const fs = require('fs'); const [p, ...prefixes] = process.argv.slice(2);
let lines = fs.readFileSync(p, 'utf8').replace(/\r/g, '').split('\n');
const re = new RegExp(`(?<![\\[#\\w-])\\b((?:${prefixes.join('|')})-\\d\\d)\\b(?!\\]\\()`, 'g');
let anchors = 0, links = 0;
lines = lines.map(l => {
  if (/^#/.test(l)) return l;
  let head = '', rest = l;
  const row = l.match(/^\| ((?:[A-Z]+)-\d\d) \|/);
  if (row && prefixes.some(x => row[1].startsWith(x + '-'))) {
    head = `| <a id="${row[1].toLowerCase()}"></a>${row[1]} |`; rest = l.slice(row[0].length); anchors++;
  } else if (/^\| <a id=/.test(l)) { const m = l.match(/^\| <a id="[^"]+"><\/a>[^|]*\|/); head = m[0]; rest = l.slice(m[0].length); }
  rest = rest.replace(re, id => { links++; return `[${id}](#${id.toLowerCase()})`; });
  return head + rest;
});
fs.writeFileSync(p, lines.join('\n')); console.log('anchors', anchors, 'links', links);
