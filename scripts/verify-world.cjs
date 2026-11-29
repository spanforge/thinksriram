const assert = require('node:assert/strict');
const { tools } = require('../lib/world-tools.ts');
const { lessons, questions, worldRoutes } = require('../lib/world.ts');

const check = (id, inputs, expected) => {
  const results = tools['SIM-' + id].calculate(inputs).map(result => result.value);
  assert.equal(results.length, expected.length, id);
  results.forEach((value, index) => {
    const target = expected[index];
    if (target === null) assert.equal(value, null, id);
    else assert.ok(value !== null && Math.abs(value - target) < 0.01, id + ': ' + value);
  });
};

check('001', [100000, 6, 10], [55839.48, -44160.52]);
check('001', [100, -50, 0], [100, 0]);
check('002', [10000, 5, 2], [11025, 1025]);
check('003', [1200, 0, 12], [100, 0, 1200]);
check('003', [1000, 12, 1], [1010, 10, 1010]);
check('004', [600000, 6, 6, 1], [636000, 600000]);
check('005', [4000, 100, 60], [100, 40]);
check('005', [1, 0.6, 0.5], [10, 0.1]);
check('005', [200, 50, 50], [null, 0]);
check('005', [0, 10, 20], [0, -10]);
check('006', [1000, 80, 84], [84000, 4000, 5]);
check('007', [100, 2, 3], [20, 60]);
check('008', [8, 450, 550], [4400, -800]);
check('009', [10000, 7500], [2500, 25]);
check('009', [0, 8], [-8, null]);
check('010', [1000, 10, 75], [100, 75, 25]);
for (const [id, tool] of Object.entries(tools)) {
  for (const bound of ['min', 'max']) {
    const results = tool.calculate(tool.inputs.map(input => input[bound]));
    assert.ok(results.every(result => result.value === null || Number.isFinite(result.value)), id);
  }
}
const content = lessons();
const ids = new Set(content.map(lesson => lesson.id));
assert.ok(content.length >= 50);
assert.equal(new Set(worldRoutes()).size, worldRoutes().length);
assert.ok(questions().length);
for (const item of content) {
  assert.ok(item.sources.length, 'Missing sources: ' + item.id);
  assert.ok(item.related.every(id => ids.has(id)), 'Invalid related lesson: ' + item.id);
  assert.ok(!item.simulator || tools[item.simulator], 'Invalid simulator: ' + item.id);
}
console.log('World calculations, input boundaries and lesson metadata passed.');

