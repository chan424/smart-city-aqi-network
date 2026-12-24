/** Finds broken sensors in a network by comparing each one with itself and with the others. */
import { ok, median, pearson } from './core/stats.js';
export function checkNetwork(nodes, times) {
  const med = times.map((_, i) => median(nodes.map((n) => n.values[i])));
  return nodes.map((n) => {
    const v = n.values, have = v.filter(ok).length, faults = []; let last = -1, run = 1, flat = 1, spikes = 0; v.forEach((x, i) => { if (!ok(x)) return; if (last >= 0) { run = x === v[last] ? run + 1 : 1; flat = Math.max(flat, run); } last = i; });
    for (let i = 1; i < v.length - 1; i++) if (ok(v[i - 1]) && ok(v[i]) && ok(v[i + 1])) { const side = Math.max(v[i - 1], v[i + 1]); if (v[i] > 3 * side && v[i] - side > 60) spikes++; }
    const ratio = median(v.map((x, i) => (ok(x) && med[i] >= 5 ? x / med[i] : null))), r = pearson(v, med);
    if (last < 0 || v.length - 1 - last >= 6) faults.push(`Offline for ${last < 0 ? 'the whole period' : `${v.length - 1 - last} hours`}`);
    if (have && have < v.length * 0.75 && !faults.length) faults.push(`Missing ${Math.round(100 * (1 - have / v.length))}% of readings`);
    if (flat >= 8) faults.push(`Stuck on one value for ${flat} readings`); if (spikes) faults.push(`${spikes} sudden spike${spikes > 1 ? 's' : ''}`);
    if (ok(ratio) && (ratio > 1.6 || ratio < 0.6)) faults.push(`Reads ${ratio > 1 ? 'high' : 'low'}: ${ratio.toFixed(1)} times the network`); if (ok(r) && r < 0.3 && flat < 8) faults.push('Does not follow the other sensors');
    return { ...n, have, ratio, r, faults, latest: last < 0 ? null : v[last] };
  });
}
