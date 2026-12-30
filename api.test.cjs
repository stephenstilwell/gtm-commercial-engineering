const test = require('node:test');
const assert = require('node:assert/strict');
const catalog = require('./api/catalog.js');
const entries = require('./catalog/catalog.json').entries;

test('catalog combines search terms and filters', () => {
  const get = url => catalog({method:'GET', url}, {setHeader(){}, json: data => data});
  assert.equal(get('/').count, entries.length);
  assert.equal(get('/?q=Clay+enrichment&kind=software').results[0].id, 'clay');
  assert.equal(get('/?difficulty=unknown').count, 0);
});
