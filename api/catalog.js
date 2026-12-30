const { entries } = require('../catalog/catalog.json');

module.exports = function catalog(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Use GET.' });
  }
  const params = new URL(req.url, 'https://localhost').searchParams;
  const words = (params.get('q') || '').toLowerCase().trim().split(/\s+/);
  const results = entries.filter(entry => {
    for (const key of ['difficulty', 'kind', 'category']) {
      if (params.has(key) && params.get(key).toLowerCase() !== entry[key].toLowerCase()) return false;
    }
    const text = [entry.name, entry.category, entry.problem, entry.organization].join(' ').toLowerCase();
    return words.every(word => text.includes(word));
  });
  res.setHeader('Cache-Control', 'public, s-maxage=3600');
  return res.json({ count: results.length, results });
};
