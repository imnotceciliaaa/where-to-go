import {balloonLandmarkIds} from './balloons';

// Positions are percentages of the viewport. Widths are percentages of its width.
export const photoLayout = [
  [13,34,12,-3], [87,38,12,3], [10.5,56,10,-2], [89.5,60,10,2],
  [13,78,11,-3], [87,82,11,3], [19,46,7,2], [81,50,7,-2],
  [11,68,6,2], [89,72,6,-2]
];

export function photoPlaces(places, failed) {
  const ids = new Set(balloonLandmarkIds);
  const seen = new Set();
  const ranked = places.slice().sort((a,b)=>
    Number(ids.has(b.qid))-Number(ids.has(a.qid)) ||
    (a.fame_rank||Infinity)-(b.fame_rank||Infinity)
  ).filter(p=>{
    if (!p.image_url || failed.has(p.qid) || seen.has(p.qid)) return false;
    seen.add(p.qid); return true;
  });
  const china = ['Q80290','Q47672','Q71229','Q125445','Q43286','Q223207']
    .map(id=>ranked.find(p=>p.qid===id)).filter(Boolean).slice(0,3);
  const chosen = new Set(china.map(p=>p.qid));
  const others = ranked.filter(p=>!chosen.has(p.qid));
  // Put Chinese landmarks in the first three visible slots on every screen.
  return [...china, ...others].slice(0,photoLayout.length);
}
export const cardImageUrl = p => p.image_url.replace('Special:FilePath/','Special:Redirect/file/');
