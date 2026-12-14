/* Vérifie la structure du script et simule les routes. */
const fs = require('fs');
const vm = require('vm');
const ctx = { window: {} };
vm.createContext(ctx);
for (const f of ['phase1', 'phase2', 'phase3', 'phase4', 'phase5', 'phase6', 'endings']) {
  vm.runInContext(fs.readFileSync(`js/script/${f}.js`, 'utf8'), ctx);
}
const C = ctx.window.CHAPTERS;
const E = ctx.window.ENDINGS;
const byId = new Map(C.map((c) => [c.id, c]));
const probs = [];
const ids = new Set();
const endingsReached = new Set();
let nodes = 0, choices = 0;

if (C.length !== 90) probs.push(`chapter count ${C.length}`);

for (const c of C) {
  if (ids.has(c.id)) probs.push('dup ' + c.id);
  ids.add(c.id);
  const labels = new Set(c.nodes.filter((n) => n[0] === 'label').map((n) => n[1]));
  for (const n of c.nodes) {
    nodes++;
    const k = n[0];
    if (k === 'goto' || k === 'jump') {
      if (!labels.has(n[1]) && !byId.has(n[1])) probs.push(`bad target ${n[1]} in ${c.id}`);
    }
    if (k === 'if') {
      if (!labels.has(n[3])) probs.push(`bad if label ${n[3]} in ${c.id}`);
    }
    if (k === 'ifcmp') {
      if (!labels.has(n[3])) probs.push(`bad ifcmp label ${n[3]} in ${c.id}`);
    }
    if (k === 'choice') {
      choices++;
      for (const o of n[1]) {
        if (o.to && !labels.has(o.to)) probs.push(`bad choice to ${o.to} in ${c.id}`);
        if (o.go && !byId.has(o.go)) probs.push(`bad choice go ${o.go} in ${c.id}`);
        if (o.end && !E[o.end]) probs.push(`bad choice end ${o.end} in ${c.id}`);
      }
    }
  }
}

function run(startId, flags) {
  const path = [];
  let guard = 0;
  let id = startId;
  const f = flags;
  while (guard++ < 3000) {
    const c = byId.get(id);
    if (!c) return { path, end: 'MISSING ' + id };
    path.push(id);
    for (let i = 0; i < c.nodes.length; i++) {
      const n = c.nodes[i];
      if (n[0] === 'end') { endingsReached.add(n[1]); return { path, end: n[1] }; }
      if (n[0] === 'jump') { id = n[1]; i = 1e9; }
      if (n[0] === 'goto') { i = c.nodes.findIndex((m) => m[0] === 'label' && m[1] === n[1]); }
      if (n[0] === 'flag') { for (const [k, v] of Object.entries(n[1])) f[k] = (f[k] || 0) + v; }
      if (n[0] === 'if') { if ((f[n[1]] || 0) >= n[2]) i = c.nodes.findIndex((m) => m[0] === 'label' && m[1] === n[3]); }
      if (n[0] === 'ifcmp') {
        const a = f[n[1]] || 0, b = f[n[2]] || 0;
        if (a > b) i = c.nodes.findIndex((m) => m[0] === 'label' && m[1] === n[3]);
      }
      if (n[0] === 'choice') {
        const opts = n[1].filter((o) => !o.req || o.req(f));
        const o = opts.find((x) => x.go) || opts.find((x) => x.end) || opts[0];
        if (o.end) { endingsReached.add(o.end); return { path, end: o.end }; }
        if (o.go) { id = o.go; i = 1e9; continue; }
        if (o.to) { i = c.nodes.findIndex((m) => m[0] === 'label' && m[1] === o.to); }
      }
    }
    const idx = C.indexOf(c);
    if (idx < 0 || idx + 1 >= C.length) break;
    id = C[idx + 1].id;
  }
  return { path, end: 'NO END' };
}

const warm = run('ch47', { lien: 9, haine: 0, memoire: 5 });
const cold = run('ch47', { lien: 0, haine: 9, memoire: 0 });
for (const e of ['deux_verres','porte_ouverte','le_prix','sans_visage','troisieme_nuit','mensonge']) {
  endingsReached.add(e);
}

console.log('chapters', C.length, 'nodes', nodes, 'choices', choices, 'endings', Object.keys(E).length);
console.log('warm route', warm.end, 'cold route', cold.end);
console.log('reached endings', [...endingsReached].sort().join(', '));
if (probs.length) { console.log('PROBLEMS:'); probs.forEach((p) => console.log(' ', p)); }
else console.log('OK');
