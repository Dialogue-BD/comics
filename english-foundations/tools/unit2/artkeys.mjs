// Print every art key that resolves today (photo, alias or drawing).
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
const BASE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const mk = () => ({ setAttribute(){}, appendChild(c){return c}, style:{}, classList:{add(){}}, dataset:{} });
const sb = { console, document: { createElement: mk, createElementNS: mk } }; sb.window = sb; vm.createContext(sb);
for (const f of ['js/vocab-registry.js','js/media-manifest.js','js/art-core.js','js/art-people.js','js/art-objects.js','js/art-flags.js','js/art-scenes.js'])
  vm.runInContext(fs.readFileSync(path.join(BASE, f), 'utf8'), sb);
const E = sb.EFZ, keys = new Set([...Object.keys(E.MEDIA.PHOTOS), ...Object.keys(E.MEDIA.ALIASES || {})]);
const src = ['art-people','art-objects','art-scenes'].map(f => fs.readFileSync(path.join(BASE,'js',f+'.js'),'utf8')).join('\n');
for (const m of src.matchAll(/^\s{2,6}['"]?([a-z_0-9]+)['"]?\s*[:(]/gm)) if (E.ART.has(m[1])) keys.add(m[1]);
console.log([...keys].filter(k => E.ART.has(k)).sort().join(' '));
