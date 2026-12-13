const fs = require('fs');
const [src, out] = process.argv.slice(2);
const lines = fs.readFileSync(src, 'utf8').replace(/\r/g, '').split('\n');
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/~~([^~]+)~~/g, '<del>$1</del>')
  .replace(/\[([^\[\]]+)\]\(([^)\s]+)\)/g, '<a href="$2">$1</a>')
  .replace(/&lt;a id="([\w-]+)"&gt;&lt;\/a&gt;/g, '<a id="$1" class="anchor"></a>')
  .replace(/\[(Proposed[^\]]*)\]/g, '<span class="tag prop">[$1]</span>')
  .replace(/\[(Assumption[^\]]*)\]/g, '<span class="tag asm">[$1]</span>')
  .replace(/\[((?:DEC|PRD|TEC|TTD|Derived)[^\]]*)\]/g, '<span class="tag">[$1]</span>');
const cells = l => l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
let html = [], i = 0, title = 'Master Test Plan';
while (i < lines.length) {
  const l = lines[i];
  if (!l.trim()) { i++; continue; }
  const h = l.match(/^(#{1,4}) (.*)$/);
  if (h) { if (h[1].length === 1) title = h[2]; const id = h[2].toLowerCase().replace(/[^\p{L}\p{N} _-]/gu, '').replace(/ /g, '-'); html.push(`<h${h[1].length} id="${id}">${inline(h[2])}</h${h[1].length}>`); i++; continue; }
  if (/^---+$/.test(l.trim())) { html.push('<hr>'); i++; continue; }
  if (l.trim().startsWith('|')) {
    const rows = []; while (i < lines.length && lines[i].trim().startsWith('|')) rows.push(lines[i++]);
    const head = cells(rows[0]), body = rows.slice(2).map(cells);
    const empty = head.every(c => !c);
    html.push('<table>' + (empty ? '' : '<thead><tr>' + head.map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead>') +
      '<tbody>' + body.map(r => '<tr>' + r.map(c => `<td>${inline(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>');
    continue;
  }
  if (/^\s*(- |\d+\. )/.test(l)) {
    const ordered = /^\s*\d+\. /.test(l), items = [];
    while (i < lines.length && /^\s*(- |\d+\. )/.test(lines[i])) { const sub = /^\s{2,}/.test(lines[i]); items.push([sub, lines[i++].replace(/^\s*(- |\d+\. )/, '')]); }
    const t = ordered ? 'ol' : 'ul';
    html.push(`<${t}>` + items.map(([sub, x]) => `<li${sub ? ' class="sub"' : ''}>${inline(x)}</li>`).join('') + `</${t}>`); continue;
  }
  const para = []; while (i < lines.length && lines[i].trim() && !/^(#|\||- |\d+\. |---)/.test(lines[i].trim())) para.push(lines[i++]);
  html.push(`<p>${inline(para.join(' '))}</p>`);
}
let aside=[];for(const k of ["contents","legend"]){const li=html.findIndex(x=>x.startsWith(`<h2 id="${k}"`));if(li>=0){let e=li+1;while(e<html.length&&!/^<h[12]/.test(html[e]))e++;aside.push(...html.splice(li,e-li));}}
const doc = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<style>
:root{--ink:#1d2430;--muted:#5b6574;--line:#d9dee5;--bg:#fff;--soft:#f4f6f9;--accent:#1f5fa8}
body{font:15px/1.55 system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:var(--bg);max-width:1400px;margin:0 auto;padding:32px 24px 64px}
h1{font-size:28px;margin:0 0 16px}h2{font-size:21px;margin:36px 0 12px;padding-bottom:6px;border-bottom:2px solid var(--line)}
h3{font-size:17px;margin:24px 0 8px}hr{border:0;border-top:1px solid var(--line);margin:32px 0}
table{border-collapse:collapse;width:100%;margin:8px 0 16px;font-size:14px}
th,td{border:1px solid var(--line);padding:7px 10px;text-align:left;vertical-align:top}
th{background:var(--soft);font-weight:600}tbody tr:nth-child(even) td{background:#fafbfc}
code{font:13px ui-monospace,Consolas,monospace;background:var(--soft);padding:1px 4px;border-radius:3px}
.tag{color:var(--accent);font-size:12.5px;white-space:nowrap}.tag.prop{color:#8a5a00}.tag.asm{color:#a12d2d}

.layout{display:grid;grid-template-columns:260px minmax(0,1fr);gap:32px;align-items:start}
aside{position:sticky;top:16px;max-height:calc(100vh - 32px);overflow:auto;background:var(--soft);border:1px solid var(--line);border-radius:8px;padding:4px 16px 12px;font-size:13px}
aside h2{font-size:16px;margin:12px 0 8px;border:0;padding:0}aside table{font-size:12.5px}aside td{background:#fff!important}aside p{margin:6px 0}aside ul{list-style:none;padding:0;margin:0 0 8px}aside li{margin:3px 0}aside li.sub{padding-left:14px;font-size:12.5px}aside a{color:var(--accent);text-decoration:none}aside a:hover{text-decoration:underline}html{scroll-behavior:smooth}a.anchor{scroll-margin-top:40px}tr:has(a.anchor:target) td,p:has(a.anchor:target){background:#fff3c4!important;transition:background .3s}main a{color:var(--accent)}h2,h3{scroll-margin-top:12px}li.sub{margin-left:18px}
@media (max-width:900px){.layout{grid-template-columns:1fr}aside{position:static;max-height:none;order:-1}}
@media print{body{max-width:none;padding:0}h2{break-after:avoid}tr{break-inside:avoid}}
</style></head><body>
<div class="layout"><aside>
${aside.join('\n')}
</aside><main>
${html.join('\n')}
</main></div>
<p style="color:var(--muted);font-size:13px;margin-top:40px">Generated from ${src.split(/[\\/]/).pop()}. Tag colours: <span class="tag">source file</span> · <span class="tag prop">Proposed</span> · <span class="tag asm">Assumption</span></p>
</body></html>
`;
const path=require('path');const fixed=doc.replace(/href="([\w.-]+)\.md(#[^"]*)?"/g,(m,b,h)=>fs.existsSync(path.join(path.dirname(out),b+'.html'))?`href="${b}.html${h||''}"`:m);
fs.writeFileSync(out, fixed);
console.log('wrote', out, doc.length, 'bytes');
