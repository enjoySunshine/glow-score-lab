const test = require('node:test');
const assert = require('node:assert');
const moranIndex = require('../index.js').moranIndex;
test('three lamps have the expected baseline', () => {
  const fc = { type:'FeatureCollection', features:[
    { type:'Feature', properties:{glow:1}, geometry:{ type:'Point', coordinates:[0,0] } },
    { type:'Feature', properties:{glow:2}, geometry:{ type:'Point', coordinates:[1,0] } },
    { type:'Feature', properties:{glow:3}, geometry:{ type:'Point', coordinates:[0,1] } }
  ]};
  const out = moranIndex(fc, { inputField:'glow' });
  assert.strictEqual(out.expectedMoranIndex, -0.5);
});
