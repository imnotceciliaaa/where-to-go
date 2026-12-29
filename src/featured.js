import continents from './continents.json';

const regions = ['Asia','Europe','Africa','North America','South America','Oceania'];
const rank = p => {
  const n = Number(p.fame_rank);
  return Number.isFinite(n) && n > 0 ? n : Infinity;
};

// Select in rank order, reserving places for China and each other region.
export function featuredPlaces(places, limit = 500) {
  const seen = new Set();
  const ranked = places.filter(p => p && p.qid && p.lat != null && p.lon != null &&
    Number.isFinite(+p.lat) && Number.isFinite(+p.lon))
    .sort((a,b) => rank(a)-rank(b) || String(a.qid).localeCompare(String(b.qid)));
  const buckets = Object.fromEntries(['China', ...regions].map(r => [r, []]));
  for (const p of ranked) {
    if (seen.has(p.qid)) continue;
    seen.add(p.qid);
    const region = p.iso === 'CN' || p.country === 'China' ? 'China' : continents[p.iso];
    if (buckets[region]) buckets[region].push(p);
  }
  const result = [];
  const used = new Set();
  const countryCounts = {};
  function take(p) {
    result.push(p);
    used.add(p.qid);
    countryCounts[p.iso] = (countryCounts[p.iso] || 0) + 1;
  }
  for (const region of ['China', ...regions]) {
    const quota = region === 'China' ? Math.round(limit * .4) : Math.floor((limit-Math.round(limit*.4))/regions.length);
    const list = buckets[region];
    let count = 0;
    for (const cap of region === 'China' ? [Infinity] : [2, 8, Infinity]) {
      for (const p of list) {
        if (count >= quota) break;
        if (used.has(p.qid) || (region !== 'China' && (countryCounts[p.iso] || 0) >= cap)) continue;
        take(p); count++;
      }
    }
  }
  // Refill unused regional slots from the best remaining ranked places.
  for (const cap of [2, 8, Infinity]) {
    for (const p of ranked) {
      if (result.length >= limit) break;
      if (!used.has(p.qid) && p.iso !== 'CN' && p.country !== 'China' && continents[p.iso]) {
        if (p.iso !== 'CN' && p.country !== 'China' && (countryCounts[p.iso] || 0) >= cap) continue;
        take(p);
      }
    }
  }
  // A narrowly focused journey may have too few places outside China.
  for (const p of ranked) {
    if (result.length >= limit) break;
    if (!used.has(p.qid) && (p.iso === 'CN' || p.country === 'China')) take(p);
  }
  return result;
}
