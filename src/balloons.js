// Illustrated miniature landmarks, drawn with consistent light from the upper left.
const P=(d,fill,stroke='none',w=.7)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const E=(x,y,rx,ry,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`;
const line=(d,c='#987b60',w=.7)=>P(d,'none',c,w);
const sand='#d9b787', light='#f0d8ac', shade='#b28d69', roof='#678d91', red='#b55f49', jade='#76a297';
const xy=(u,v,z)=>[24+(u-v)*.88,33+(u+v)*.32-z];
const pt=(u,v,z)=>xy(u,v,z).map(n=>n.toFixed(1)).join(',');
const poly=(a,c)=>`<polygon points="${a.join(' ')}" fill="${c}" stroke="${c}" stroke-width=".35" stroke-linejoin="round"/>`;
function block(u,v,z,w,d,h,colors=[light,sand,shade]){
  return poly([pt(u,v,z+h),pt(u+w,v,z+h),pt(u+w,v+d,z+h),pt(u,v+d,z+h)],colors[0])+
    poly([pt(u,v+d,z),pt(u+w,v+d,z),pt(u+w,v+d,z+h),pt(u,v+d,z+h)],colors[1])+
    poly([pt(u+w,v,z),pt(u+w,v+d,z),pt(u+w,v+d,z+h),pt(u+w,v,z+h)],colors[2]);
}
function tier(u,v,z,w,d,h,roofColors=['#97aaa0','#718d87','#58766f']){
  return block(u,v,z,w,d,h)+block(u-1,v-1,z+h,w+2,d+2,1,roofColors);
}
const base=E(24,38,15,3,'#b6a48c55')+block(-11,-11,0,22,22,1.4,['#e8d5b0','#c7ac84','#ad9272']);
function pagoda(){
  let s=base+block(-9,-9,2,18,18,3,['#e6c18c',red,'#954a3d']);
  for(let i=0;i<3;i++){
    const w=16-i*4,z=5+i*5;
    s+=block(-w/2,-w/2,z,w,w,3,['#e4b281',red,'#974d3e']);
    s+=block(-w/2-1,-w/2-1,z+3,w+2,w+2,1,['#e0b65e','#b88c45','#967039']);
  }
  return s;
}
function pyramid(){
  return base+P('M7 34 L23 11 L40 34 L23 39Z','#d6af76')+
    P('M23 11 L40 34 L23 39Z','#b78d59')+
    P('M7 34 L23 11 L23 39Z','#e2be87')+
    line('M13 30 L23 33 M16 25 L23 28 M19 20 L23 22 M26 31 L35 28 M25 25 L31 23','#c29c69',.6);
}
function arches(){
  let s=base+P('M9 23 Q22 17 38 23 V34 Q24 41 9 34Z',sand)+
    P('M9 23 Q22 17 38 23 L38 26 Q22 32 9 26Z',light);
  for(let i=0;i<7;i++){
    let x=11+i*3.8,y=27+Math.sin(i/6*Math.PI)*3;
    s+=P(`M${x} ${y+4} v-3 q1.1 -2.5 2.2 0 v3Z`,'#916c50');
    s+=P(`M${x} ${y+9} v-2.5 q1.1 -2.3 2.2 0 v2.5Z`,'#9c785b');
  }
  return s+line('M10 33 Q23 39 38 33',light,1);
}
const illustrations={
 Q243:base+
   P('M13 36 Q21 24 23 9 L25 9 Q27 24 35 36 L31 36 Q25 27 24 16 Q23 27 17 36Z','#a77951')+
   P('M24 9 L26 22 L35 36 L31 36 L24 21Z','#795539')+
   line('M18 29 H30 M20 24 H28 M22 19 H26 M18 33 L29 27 M30 33 L20 27 M21 23 L26 19 M27 23 L22 19','#805c3e',1)+
   line('M24 10 V5 M16 35 Q24 28 32 35','#a77951',1.2),
 Q9141:base+block(-9,-9,2,18,18,3)+
   P('M17 26 V20 H31 V26Z','#ebd9b7')+
   P('M17 20 Q14 15 24 10 Q34 15 31 20Z','#f5e5c8','#bba382')+
   P('M24 10 Q34 15 31 20 H24Z','#d4bf9d')+
   line('M24 10 V7','#b59456',1)+
   P('M10 33 V19 H13 V34 M35 34 V19 H38 V33','#ddc8a5','#ac9676')+
   P('M9 19 L11.5 15 L14 19 M34 19 L36.5 15 L39 19','#e8d7b6')+
   P('M20 36 V28 Q24 23 28 28 V36Z','#a88d72')+line('M18 24 H31 M15 29 V33 M32 29 V34','#bda786'),
 Q37200:pyramid(),
 Q9202:base+block(-5,-5,2,10,10,4)+
   P('M19 30 L21 20 L27 20 L30 31Z',jade)+P('M25 20 L27 20 L30 31 L25 30Z','#527e74')+
   P('M21 22 L18 26 L16 24 L19 20 M26 21 L30 12 L32 13 L29 24Z','#69988a')+
   E(24,17,3,3,'#88b6a6')+P('M20 16 L19 12 L23 14 L25 11 L28 15Z','#629489')+
   P('M29 12 H34 V10 H29Z','#ad8b4e')+E(31.5,8.5,1.8,2.3,'#e0b760')+
   line('M22 22 L20 29 M24 23 L23 30','#aac7b2',.8),
 Q676203:base+P('M7 32 L18 17 L24 25 L30 12 L41 34 L26 38Z','#739989')+
   P('M30 12 L41 34 L29 29 L24 25Z','#527f71')+
   P('M9 33 L20 25 L29 29 L38 35 L24 39Z','#baa47d')+
   line('M13 33 L25 37 M16 30 L29 35 M20 28 L33 33 M25 26 L34 29','#e1cba2',1),
 Q80290:pagoda(),
 Q10285:arches(),
 Q12506:base+block(-9,-9,2,18,18,8)+
   P('M15 22 Q14 14 24 12 Q34 14 33 22Z','#829b9a')+
   P('M24 12 Q34 14 33 22 H25Z','#5f7d7c')+
   P('M10 32 V17 H12 V33 M36 32 V17 H38 V32','#d1b58c')+
   P('M9 17 L11 12 L13 17 M35 17 L37 12 L39 17',roof)+
   P('M20 34 V28 Q24 23 28 28 V35Z','#98765b'),
 Q43473:base+block(-10,-10,2,20,20,3)+
   P('M12 32 L14 21 L17 15 L20 22 L21 32Z',sand)+
   P('M19 31 L20 17 L24 8 L28 17 L29 32Z',light)+
   P('M24 8 L28 17 L29 32 L25 31Z',shade)+
   P('M29 32 L30 22 L33 16 L36 22 L38 33Z',sand)+
   line('M20 20 H28 M20 23 H28 M20 26 H28 M14 26 H19 M30 26 H36',shade,1),
 Q2981:base+block(-9,-9,2,18,18,8)+
   P('M15 23 L21 15 L34 22 L28 27Z','#778b97')+
   P('M12 32 V18 H19 V33Z',light)+P('M28 35 V21 H35 V35Z',sand)+
   P('M11 18 L15 16 L20 18 L17 20Z',shade)+P('M27 21 L31 19 L36 21 L32 23Z',shade)+
   line('M14 21 V25 M17 21 V25 M30 24 V28 M33 24 V28',shade,1.2),
 Q39054:base+ `<g transform="rotate(9 24 34)">`+
   P('M18 33 V13 Q24 10 30 13 V33 Q24 37 18 33Z',sand)+
   P('M25 13 Q28 13 30 13 V33 L25 35Z',shade)+
   [15,19,23,27,31].map(y=>line(`M18 ${y} Q24 ${y+3} 30 ${y}`,light,1.5)).join('')+
   E(24,13,6,2,light)+'</g>',
 Q48435:base+block(-9,-8,2,18,16,5)+
   [ [14,21],[19,15],[25,12],[31,18],[35,24] ].map(([x,y])=>
     P(`M${x-2} 32 L${x-1.5} ${y} L${x} ${y-4} L${x+2} ${y} L${x+2.5} 32Z`,sand)+
     E(x,y-2,1.4,1.5,light)).join(''),
 Q5788:base+P('M8 35 V18 L13 13 L18 15 L25 10 L34 13 L40 19 V35Z','#bb8065')+
   P('M14 34 V23 L24 17 L34 23 V34Z','#d6a080')+
   P('M20 35 V26 Q24 22 28 26 V35Z','#906349')+
   line('M14 23 L24 17 L34 23 M16 25 V34 M32 25 V34','#e5b38e',1.5),
 Q39671:base+
   [ [13,25],[22,20],[32,24] ].map(([x,y])=>
     P(`M${x-3} 34 L${x-2} ${y} L${x+2} ${y-1} L${x+3} 34Z`,shade)+
     P(`M${x-4} ${y} l1 -3 8 -1 2 4 -8 2Z`,sand)).join(''),
 Q5859:base+
   [0,1,2,3,4].map(i=>block(-11+i*1.7,-11+i*1.7,2+i*3.1,22-i*3.4,22-i*3.4,3.1)).join('')+
   block(-3,-3,18,6,6,4)+line('M26 36 L27 22','#a98b65',1.2),
 Q44440:base+P('M7 30 Q23 34 41 30 L41 33 Q23 37 7 33Z','#a85844')+
   [14,32].map(x=>P(`M${x} 32 V15 h3 V32 h-1 V20 h-1 V32Z`,red)).join('')+
   line('M8 26 Q12 24 15 17 Q23 34 33 17 Q37 25 41 26',red,1),
 Q2946:base+block(-11,-6,2,22,12,8)+
   P('M11 24 L15 20 L34 20 L38 24Z','#75818a')+
   line('M14 28 V32 M18 28 V33 M22 28 V34 M26 28 V34 M30 28 V33 M34 27 V32',shade,1.3),
 Q6373:base+block(-10,-8,2,20,16,7)+
   P('M11 25 L23 17 L37 25Z',light)+
   [14,18,22,26,30,34].map(x=>P(`M${x} 26 v8 h1.7 v-8Z`,light)).join(''),
 Q133274:base+block(-10,-8,2,20,16,5,['#c99b7d','#a94f3b','#853c32'])+
   P('M19 30 V17 H29 V30Z','#b85d43')+P('M25 17 H29 V30 H25Z','#863e32')+
   P('M17 17 L24 8 L31 17Z','#668775')+P('M24 8 L31 17 H25Z','#486b60')+
   line('M24 8 V5 M21 21 H27 M13 29 V24 M35 29 V24','#d4a67c',1.2),
 Q47672:base+block(-4,-4,2,8,8,2)+
   P('M17 34 L18 25 L21 22 H27 L30 25 L32 34Z','#b47d56')+
   P('M24 23 L28 25 L30 34 H25Z','#8f5f43')+
   P('M20 20 L19 14 Q24 10 29 14 L28 21 L24 24Z','#c7946b')+
   P('M19 14 L21 11 L28 11 L30 14 L27 16Z','#91664b')+
   E(25,10,3,2,'#a87550')+line('M20 27 H28 M20 30 H29 M22 25 V33 M26 25 V33 M21 18 H23 M25 18 H27','#79563e',.8),
 Q71229:base+P('M7 35 L12 24 L35 24 L41 35Z','#ded1b5')+
   P('M11 27 V21 L34 21 V27Z','#eadcc0')+P('M16 22 V15 H30 V22Z','#a95843')+
   P('M19 16 V12 H28 V16Z','#b96d4e')+P('M18 12 L24 8 L30 12Z','#d9b467')+
   [13,17,21,25,29,33].map(x=>P(`M${x} 24 v2 h1.4 v-2Z`,'#9d8e78')).join('')+
   line('M13 30 H35 M15 32 H37','#c2ad8c',1),
 Q125445:base+block(-8,-8,2,16,16,2)+
   [ [32,7,5],[26,5.8,4.5],[20,4.6,4] ].map(([y,r,h])=>
     P(`M${24-r} ${y} v-${h} h${2*r} v${h}Z`,'#dfb987')+
     P(`M${23-r-1} ${y-h} Q24 ${y-h-9} ${25+r+1} ${y-h} Q24 ${y-h+2} ${23-r-1} ${y-h}Z`,'#658da4')+
     line(`M${23-r} ${y-h} Q24 ${y-h+2} ${25+r} ${y-h}`,'#416d87',.9)).join('')+
   E(24,9,1.8,1.8,'#d7ad58'),
 Q43286:base+P('M8 34 L10 18 L18 15 L28 18 L36 15 L40 34Z','#c69a70')+
   P('M10 18 L18 15 L28 18 L36 15 L37 19 L27 22 L17 19Z','#e0bb8b')+
   [13,20,28,34].map((x,i)=>P(`M${x} 32 v-5 q2 -5 4 0 v5Z`,'#896a52')).join('')+
   line('M11 23 L18 21 M19 24 L27 25 M29 22 L36 21','#aa805e'),
 Q205131:base+block(-6,-6,2,12,12,3)+
   P('M13 33 Q14 26 20 25 L20 18 H28 V25 Q35 26 35 33Z','#c18f60')+
   P('M20 24 L17 30 L23 34 L31 32 L29 24Z','#d3a573')+
   E(24,15,5,6,'#d6aa78')+P('M19 13 Q19 8 24 8 Q29 8 29 13Z','#9c7653')+
   line('M20 15 H22 M26 15 H28 M23 19 H26 M18 29 L24 31 L30 28','#a77b53',.9),
 Q168400:base+P('M18 36 Q24 25 21 17 L24 8 L27 17 Q24 25 30 36Z','#b3b9bc')+
   P('M24 8 L27 17 Q24 25 30 36 H25 L24 20Z','#848fa0')+
   line('M18 36 L26 17 M30 36 L22 17 M20 30 L27 25 M28 30 L21 25 M21 22 L26 18 M27 22 L22 18','#e1b48f',.85)+
   line('M24 8 V4','#a58a69',1.1),
 Q223207:base+P('M21 36 L23 10 H25 L27 36Z','#abb4bf')+
   line('M24 10 V5','#8c9aa7',1)+
   E(24,15,3.6,3.6,'#c3839c')+E(24,27,5.5,5.5,'#b77d9b')+
   E(22.5,13.6,1.3,1,'#e6b5c3')+E(22,25,2,1.4,'#e6b5c3'),
 Q502371:base+E(24,33,15,4,'#83acaa')+
   P('M9 31 Q20 22 39 29 L39 31 Q24 26 9 34Z','#d3b58b')+
   P('M19 26 V20 H29 V26Z','#c27a52')+P('M16 20 L24 15 L32 20Z','#70958d')+
   line('M20 22 V25 M27 22 V25 M12 35 H21 M29 35 H35','#e1c9a4',.8),
 Q12512:base+block(-9,-9,2,18,18,7)+
   P('M17 24 V19 Q16 14 24 11 Q32 14 31 19 V24Z','#a5aba3')+
   P('M24 11 Q32 14 31 19 V24 H25Z','#78867e')+
   line('M24 11 V7 M22 8 H26',shade,1),
 Q1048381:base+P('M7 31 L15 24 L31 21 L40 27 L30 35 L17 37Z','#90a287')+
   P('M8 30 L17 26 L24 26 L36 20 L39 23 L27 31 L17 30 L10 34Z','#c7a37a')+
   P('M10 34 L17 30 L27 31 L39 23 V27 L28 35 L17 34 L10 37Z','#a18464')+
   block(-4,-4,9,8,8,5)+P('M16 23 L24 17 L33 22 L24 26Z','#a87553')+
   P('M17 22 V18 L24 14 L31 18 V22 L24 25Z','#bd8760')+
   P('M15 18 L24 11 L33 18 L24 21Z','#806b55'),
 Q4132:base+E(24,34,15,4,'#81a7a8')+
   P('M10 33 Q19 26 38 29 L38 31 Q21 29 11 35Z','#d8bc8e')+
   P('M18 27 V20 L29 20 V27Z','#ad5d46')+
   P('M16 20 Q22 20 24 13 Q27 20 33 20 Q25 24 16 20Z','#708e88')+
   P('M21 16 V12 L27 12 V16Z','#cb8965')+
   P('M19 12 Q24 12 24 8 Q26 12 30 12 Q24 15 19 12Z','#819b91')+
   line('M13 36 H20 M28 34 H35 M20 23 V27 M26 23 V27','#d3c4a3',.9),
 Q232771:base+block(-9,-8,2,18,16,4)+
   P('M14 27 V19 H33 V27Z','#bb7250')+
   P('M11 19 L23 12 L36 19 L24 22Z','#8b7962')+
   P('M14 18 Q21 19 24 12 Q27 19 34 18 L24 21Z','#a99876')+
   P('M21 29 V23 Q24 19 27 23 V30Z','#805b47')+
   line('M16 22 V27 M31 22 V27 M13 31 H19 M28 32 H35','#e3bd8b',1.1),
 Q12514:base+P('M7 32 L20 26 L41 31 L28 38Z','#82a6b3')+
   P('M9 22 L29 16 L39 21 L19 28Z','#d2c8b6')+
   P('M19 28 L39 21 L39 28 L19 35Z','#9f9e94')+
   P('M9 22 L19 28 L19 35 L9 29Z','#b9ae9b')+
   [0,1,2,3,4,5].map(i=>line(`M${20+i*3} ${28-i*1.05} v5`,'#ddd0b8',1.2)).join(''),
 Q10288:base+P('M10 24 L24 17 L38 24Z',light)+
   [12,16,20,24,28,32,36].map(x=>P(`M${x} 25 v9 h1.8 v-9Z`,sand)).join('')+
   line('M10 35 H38',shade,1.3)
};
export const hasBalloon = p => !!illustrations[p.qid];
export function balloonArt(p) {
  return `<svg viewBox="0 0 48 76" aria-hidden="true" class="balloon-art">
    <defs><linearGradient id="glass-${p.qid}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".76"/><stop offset=".5" stop-color="#f6e8dc" stop-opacity=".22"/><stop offset="1" stop-color="#d9b8aa" stop-opacity=".42"/></linearGradient></defs>
    <path d="M24 50 Q22 58 24 65" fill="none" stroke="#c7a46b" stroke-width="1.1"/>
    <g class="balloon-body">
      <path d="M24 49 C17 45 5 35 5 23 A19 19 0 1 1 43 23 C43 35 31 45 24 49Z" fill="url(#glass-${p.qid})" stroke="#f9e9ce" stroke-width="1.3"/>
      <path d="M10 24 Q9 13 19 9" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" opacity=".85"/>
      <g>${illustrations[p.qid]}</g>
      <path d="M24 47 L21 51 H27Z" fill="#d2b07d"/>
    </g>
    <ellipse cx="24" cy="70" rx="5" ry="2.2" fill="#d9b777" opacity=".42"/>
    <path d="M24 69 C23 67 20.5 65.5 20.5 63.5 A3.5 3.5 0 1 1 27.5 63.5 C27.5 65.5 25 67 24 69Z" fill="#e8c88e" stroke="#bfa06b" stroke-width=".7"/><circle cx="24" cy="63.5" r="1.3" fill="#fff4d8"/>
  </svg>`;
}

export const balloonLandmarkIds = Object.keys(illustrations);
