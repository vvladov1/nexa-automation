// Rebuild the "## Contents" list from numbered h2/h3 headings (GitHub-style anchors).
const fs = require('fs'); const p = process.argv[2];
let s = fs.readFileSync(p, 'utf8').replace(/\r/g, '');
const slug = t => t.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');
const toc = [...s.matchAll(/^(#{2,3}) (\d.*)$/gm)].map(m =>
  (m[1].length === 3 ? '  ' : '') + `- [${m[2].replace(/\s*\[[^\]]*\]/g, '')}](#${slug(m[2])})`);
s = s.replace(/## Contents\n[\s\S]*?(?=\n## )/, `## Contents\n\n${toc.join('\n')}\n`);
fs.writeFileSync(p, s); console.log('toc entries', toc.length);
