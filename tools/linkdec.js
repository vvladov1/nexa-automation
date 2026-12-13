// Usage: node linkdec.js <doc.md> <DECISIONS.md> <appendix section number>
// Idempotent: rebuilds the decision appendix and links every D-xx / DEC header / DEC footer reference.
const fs = require('fs');
const [planPath, decPath, num = '10'] = process.argv.slice(2);
let plan = fs.readFileSync(planPath, 'utf8').replace(/\r/g, '');
const dec = fs.readFileSync(decPath, 'utf8').replace(/\r/g, '').split('\n');

const APPX = `## ${num}. Appendix: Product Owner decisions`;
const slug = t => t.toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-');

// 1. Drop an existing appendix, then rebuild it from DECISIONS.md.
const cut = plan.indexOf('\n---\n\n' + APPX);
if (cut >= 0) plan = plan.slice(0, cut);
plan = plan.replace(/\n+$/, '\n');

const header = dec.find(l => l.startsWith('Product Owner:'));
const rows = dec.filter(l => /^\| D-\d\d \|/.test(l));
const after = dec.slice(dec.lastIndexOf(rows[rows.length - 1]) + 1).filter(l => l.trim());
const footer = after.find(l => l.startsWith('If the application'));
const notes = after.filter(l => l !== footer);

const appendix = [
  '', '---', '', APPX, '',
  'Copied from [requirements/DECISIONS.md](../../requirements/DECISIONS.md) on 2026-12-13 so that decision references in this document can link to them. DECISIONS.md stays the authoritative version.',
  '',
  `<a id="dec-header"></a>${header}`,
  '',
  '| ID | Topic | Decision |', '|---|---|---|',
  ...rows.map(r => r.replace(/^\| (D-(\d\d)) \|/, (m, id, n) => `| <a id="d-${n}"></a>${id} |`)),
  '',
  `<a id="dec-footer"></a>${footer}`,
  ...notes.flatMap(n => ['', n]),
  ''
].join('\n');

// 2. Link references in the body (not in headings, not already linked).
const body = plan.split('\n').map(l => {
  if (/^#/.test(l)) return l;
  return l
    .replace(/(?<![\[#-])\bD-(\d\d)\b(?!\]\()/g, (m, n) => `[D-${n}](#d-${n})`)
    .replace(/DEC header(?!\]\()/g, 'DEC [header](#dec-header)')
    .replace(/DEC footer(?!\]\()/g, 'DEC [footer](#dec-footer)');
}).join('\n');

// 3. Contents entry for the appendix.
let out = body + appendix;
const tocLine = `- [${APPX.slice(3)}](#${slug(APPX.slice(3))})`;
if (!out.includes(tocLine)) out = out.replace(/(- \[9\. Open questions\]\([^)]*\))/, `$1\n${tocLine}`);

// Link the appendix rows' own cross-references too (e.g. "per D-10"), but not the ID cell.
out = out.replace(/^(\| <a id="d-\d\d"><\/a>D-\d\d \|)(.*)$/gm, (m, idCell, rest) =>
  idCell + rest.replace(/(?<![\[#-])\bD-(\d\d)\b(?!\]\()/g, (x, n) => `[D-${n}](#d-${n})`));

fs.writeFileSync(planPath, out);
const links = (out.match(/\]\(#d-\d\d\)/g) || []).length;
console.log('decision rows:', rows.length, 'D-xx links:', links);
