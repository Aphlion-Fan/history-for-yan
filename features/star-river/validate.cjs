// Run with Node.js. No dependencies or network needed.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, file), 'utf8');
const { people, groups, volumes } = vm.runInNewContext(read('stories.js') + '\n({ people, groups, volumes })');
const atlas = {window: {}};
vm.runInNewContext(read('../jiangshan-map/js/lore_core.js'), atlas);
const profiles = new Map(atlas.window.ATLAS_LORE_DATA.PERSON_PROFILES.map(p => [p.key, p.zh]));

assert.equal(groups.length, volumes.length * 3);
assert.equal(people.length, groups.length * 3);
assert.equal(new Set(people.map(p => p.id)).size, people.length, 'Duplicate progress keys');
for (const [i, g] of groups.entries()) {
  const cast = people.slice(i * 3, i * 3 + 3);
  assert(cast.some(p => p.id === g.featured), g.title);
  assert.equal(g.links.length, 3, g.title);
  assert(g.source && g.links.every(([label, text]) => label && text), g.title);
}
for (const p of people) {
  assert(fs.existsSync(path.join(__dirname, 'assets', p.id + '.webp')), p.name);
  assert.equal(p.scenes.length, 3, p.name);
  const [question, options, answer, reason] = p.quiz;
  assert(question && reason && Number.isInteger(answer) && options[answer], p.name);
  assert.equal(new Set(options).size, 3, p.name);
  if (p.eraOnly) assert(Number.isInteger(p.year) && p.year && p.year >= -403 && p.year <= 2026, p.name);
  else assert.equal(profiles.get(p.id), p.name, 'Map profile mismatch: ' + p.name);
}
console.log('已检查 ' + volumes.length + ' 卷、' + groups.length + ' 个星座和 ' + people.length + ' 位人物。');
