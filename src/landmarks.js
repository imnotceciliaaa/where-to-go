import * as THREE from 'three';

const types = {
  Q243:'eiffel', Q9141:'taj', Q9202:'liberty', Q12506:'hagia',
  Q10285:'colosseum', Q43473:'angkor', Q10288:'temple', Q39671:'stone',
  Q12512:'basilica', Q37200:'pyramid', Q2981:'notre', Q39054:'pisa',
  Q44440:'bridge', Q5859:'chichen', Q48435:'sagrada', Q5788:'petra',
  Q80290:'palace', Q6373:'museum', Q2946:'versailles', Q42798:'borobudur',
  Q83497:'rushmore', Q131013:'temple', Q133274:'kremlin',
  Q676203:'machu', Q47672:'terracotta', Q71229:'potala', Q125445:'heaven', Q43286:'mogao', Q205131:'leshan', Q168400:'canton', Q223207:'pearl', Q502371:'lake', Q1048381:'pass', Q4132:'summer', Q232771:'shaolin', Q12514:'dam'
};
export const isLandmark = p => !!types[p.qid];

// Angular footprint in degrees, shared by the model placement and point filter.
export function nearLandmark(p, landmarks, radius = 1.45) {
  const rad = Math.PI / 180;
  return landmarks.some(l => {
    const a = Math.sin((p.lat-l.lat)*rad/2)**2 +
      Math.cos(p.lat*rad)*Math.cos(l.lat*rad)*Math.sin((p.lon-l.lon)*rad/2)**2;
    return 2*Math.asin(Math.min(1,Math.sqrt(a)))/rad < radius;
  });
}

export function makeLandmark(place) {
  const root = new THREE.Group(), model = new THREE.Group();
  root.add(model);
  root.scale.setScalar(1.5);
  model.rotation.x = Math.PI/2;
  const materials = new Map();
  function mesh(geometry, color, x,y,z) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshStandardMaterial({color, emissive:color, emissiveIntensity:.32, roughness:.82}));
    const m = new THREE.Mesh(geometry, materials.get(color));
    m.position.set(x,y,z); model.add(m); return m;
  }
  const box = (x,y,z,a,b,c,col) => mesh(new THREE.BoxGeometry(a,b,c),col,x,y,z);
  const cone = (x,y,z,top,bot,h,col,n=12) => mesh(new THREE.CylinderGeometry(top,bot,h,n),col,x,y,z);
  const ball = (x,y,z,a,b,c,col) => {
    const m=mesh(new THREE.SphereGeometry(1,12,8),col,x,y,z); m.scale.set(a,b,c); return m;
  };
  function beam(a,b,r,col) {
    const v=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));
    const m=mesh(new THREE.CylinderGeometry(r,r,v.length(),6),col,
      (a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),v.normalize());
  }
  const stone='#d5b48a', cream='#f0dfbd', roof='#517b72', brick='#ae7258',
    iron='#81583d', gold='#d8a64d', green='#64a699', red='#bc5141', slate='#68798c';
  const type=types[place.qid];
  // Low plinth gives each miniature a consistent footprint.
  cone(0,.035,0,1.03,1.09,.07,'#b3a38b',24);
  function temple(x=0,y=.1,z=0,scale=1) {
    box(x,y+.08,z,1.8*scale,.16,1.3*scale,stone);
    for(let i=0;i<5;i++) for(const side of [-1,1])
      cone(x+(i-2)*.34*scale,y+.63,z+side*.46*scale,.09*scale,.11*scale,.98,cream,10);
    box(x,y+1.15,z,1.85*scale,.16,1.28*scale,cream);
    const r=mesh(new THREE.CylinderGeometry(0,.95*scale,.42,3),stone,x,y+1.42,z);
    r.scale.z=.8;
  }
  function dome(x,y,z,r,col) {
    cone(x,y+.12,z,r,r,.24,cream);
    ball(x,y+.24,z,r,r*1.08,r,col);
    cone(x,y+1.25*r+.24,z,0,.08,.23,gold);
  }
  function pagoda(x,y,z,s) {
    for(let i=0;i<3;i++){
      box(x,y+.24*s,z,1.2*s,.42*s,1.05*s, i%2?stone:red);
      const r=cone(x,y+.51*s,z,.48*s,.98*s,.26*s,roof,4);
      r.rotation.y=Math.PI/4;
      y+=.57*s; s*=.82;
    }
  }
  switch(type) {
    case 'eiffel': {
      const levels=[[.7,.1],[.43,.85],[.22,1.65],[.09,2.35]];
      for(let i=0;i<levels.length-1;i++){
        const [a,y]=levels[i],[b,h]=levels[i+1];
        for(const x of [-1,1]) for(const z of [-1,1]) beam([x*a,y,z*a],[x*b,h,z*b],.065,iron);
        for(const z of [-1,1]) {
          beam([-a,y,z*a],[b,h,z*b],.025,iron);
          beam([a,y,z*a],[-b,h,z*b],.025,iron);
          beam([z*a,y,-a],[z*b,h,b],.025,iron);
          beam([z*a,y,a],[z*b,h,-b],.025,iron);
        }
      }
      for(const [w,y] of [[.55,.82],[.31,1.55]]) box(0,y,0,w*2,.09,w*2,iron);
      beam([0,2.3,0],[0,2.75,0],.055,iron); break;
    }
    case 'taj':
      box(0,.18,0,1.62,.22,1.45,cream); box(0,.71,0,.94,.9,.94,cream);
      dome(0,1.12,0,.48,'#eee2c8');
      for(const x of [-.79,.79]) for(const z of [-.66,.66]){
        cone(x,.92,z,.08,.12,1.5,cream); ball(x,1.7,z,.12,.15,.12,cream);
      } break;
    case 'liberty':
      box(0,.27,0,1,.4,1,stone); box(0,.7,0,.72,.55,.72,brick);
      cone(0,1.3,0,.2,.43,.85,green); ball(0,1.86,0,.2,.23,.2,green);
      cone(0,2.04,0,.05,.25,.19,green,8);
      beam([.17,1.65,0],[.48,2.24,0],.1,green);
      cone(.48,2.3,0,.13,.08,.15,green); ball(.48,2.48,0,.1,.17,.1,gold); break;
    case 'pyramid':
      cone(0,.94,0,0,1.25,1.75,stone,4).rotation.y=Math.PI/4; break;
    case 'colosseum': {
      const outer=cone(0,.58,0,.94,.98,.95,brick,24); outer.scale.z=.72;
      const rim=cone(0,1.07,0,.91,.94,.13,stone,24); rim.scale.z=.72;
      const court=cone(0,1.15,0,.67,.67,.06,'#b69972',24); court.scale.z=.7;
      for(let i=0;i<20;i++){const a=i*Math.PI/10;
        for(const y of [.4,.75]) ball(Math.sin(a)*.94,y,Math.cos(a)*.68,.08,.13,.07,'#795b47');
      } break;
    }
    case 'temple': temple(); break;
    case 'museum': temple(0,.08,0,1); break;
    case 'stone':
      for(let i=0;i<7;i++){const a=i*.82; box(Math.cos(a)*.72,.63,Math.sin(a)*.65,.2,1.1,.22,stone);}
      box(.48,1.2,.35,.75,.2,.25,stone); break;
    case 'hagia': case 'basilica':
      box(0,.55,0,1.5,.9,1.25,stone); dome(0,1,0,.55,roof);
      for(const x of [-.65,.65]) for(const z of [-.5,.5]){
        if(type==='hagia'){cone(x,1,z,.065,.1,1.8,cream); cone(x,1.99,z,0,.12,.22,slate);}
        else dome(x,.87,z,.23,slate);
      } break;
    case 'notre':
      box(0,.58,0,1.2,1,1.5,stone); box(0,1.13,0,.95,.25,1.35,slate);
      for(const x of [-.43,.43]) {box(x,1.35,.53,.4,.85,.4,cream); box(x,1.8,.53,.42,.08,.42,stone);}
      ball(0,.89,.77,.15,.15,.035,slate); break;
    case 'pisa':
      for(let i=0;i<7;i++){
        const x=i*.045,y=.2+i*.25;
        cone(x,y,0,.35,.36,.19,cream);
        cone(x,y+.11,0,.39,.39,.05,stone);
      } break;
    case 'bridge':
      for(const x of [-.62,.62]) {
        for(const z of [-.22,.22]) box(x,.88,z,.13,1.6,.13,red);
        box(x,1.42,0,.14,.14,.57,red); box(x,1,0,.14,.12,.57,red);
      }
      box(0,.45,0,2,.12,.43,red);
      for(const z of [-.23,.23]) for(let i=0;i<12;i++){
        const x=-1+i/6, f=t=>.65+.8*Math.pow(Math.abs(t)/.85,2);
        beam([x,Math.min(1.55,f(x)),z],[x+1/6,Math.min(1.55,f(x+1/6)),z],.025,red);
      } break;
    case 'chichen': case 'borobudur':
      for(let i=0;i<6;i++) box(0,.17+i*.22,0,1.8-i*.23,.22,1.8-i*.23,stone);
      box(0,1.5,0,.5,.4,.5,cream);
      if(type==='chichen') box(0,.75,.66,.32,1,.14,cream).rotation.x=-.35;
      break;
    case 'sagrada':
      box(0,.4,0,1.5,.65,1.25,stone);
      for(const x of [-.52,0,.52]) for(const z of [-.4,.4]){
        cone(x,1,z,.13,.21,1,stone); cone(x,1.8+(x===0?.22:0),z,0,.14,.7,cream);
      } break;
    case 'petra':
      box(0,.75,0,1.65,1.35,.75,'#c78568');
      for(const x of [-.58,-.2,.2,.58]) cone(x,.81,.42,.09,.11,1.2,stone);
      box(0,1.46,.2,1.6,.17,.8,stone); cone(0,1.72,.1,.14,.42,.42,stone); break;
    case 'palace': case 'kremlin':
      pagoda(0,.08,0,.92); pagoda(-.69,.08,-.22,.47); pagoda(.69,.08,-.22,.47); break;
    case 'versailles':
      box(0,.55,0,1.9,.9,.85,cream); box(0,1.04,0,1.95,.16,.9,slate);
      for(let i=-4;i<=4;i++) box(i*.2,.6,.44,.09,.31,.03,slate);
      break;
    case 'rushmore':
      box(0,.53,0,1.8,.9,.85,'#a29b8d');
      for(let i=0;i<4;i++) ball((i-1.5)*.42,1.08,.15,.22,.36,.26,'#c1b8a5');
      break;
    case 'dam':
      box(0,.28,0,1.9,.4,1.5,'#6b9eb8'); box(0,.75,0,1.9,.7,.35,'#b8b5a8');
      for(let i=-4;i<=4;i++) box(i*.2,.8,.2,.07,.55,.12,stone);
      break;
  }
  return root;
}

export function displayPlaces(places, candidates, refill) {
  const landmarks = [];
  for (const p of places.filter(isLandmark).sort((a,b)=>(a.fame_rank || Infinity)-(b.fame_rank || Infinity))) {
    if (!nearLandmark(p, landmarks, .005)) landmarks.push(p);
  }
  const landmarkIds = new Set(landmarks.map(p => p.qid));
  const visible = places.filter(p => !landmarkIds.has(p.qid) && !nearLandmark(p, landmarks));
  if (refill) {
    const used = new Set([...landmarkIds, ...visible.map(p => p.qid)]);
    const ranked = candidates.slice().sort((a,b) => (a.fame_rank || Infinity) - (b.fame_rank || Infinity) || String(a.qid).localeCompare(String(b.qid)));
    for (const p of ranked) {
      if (visible.length + landmarks.length >= places.length) break;
      if (!p.qid || used.has(p.qid) || !Number.isFinite(+p.lat) || !Number.isFinite(+p.lon) ||
          isLandmark(p) || nearLandmark(p, landmarks)) continue;
      used.add(p.qid); visible.push(p);
    }
  }
  return {landmarks, visible};
}
