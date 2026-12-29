// Landscape photographs selected for clear, representative views.
const curated = {
 Q80290: {local:'forbidden.jpg', file:'Hall of Supreme Harmony 2018. Forbidden City.jpg',
   credit:'Peter K Burian · CC BY 4.0', license:'https://creativecommons.org/licenses/by/4.0/'},
 Q47672: {local:'terracotta.jpg', file:'Terracotta Army Pit 1 front rank detail.JPG',
   credit:'BrokenSphere · CC BY-SA 3.0', license:'https://creativecommons.org/licenses/by-sa/3.0/'},
 Q71229: {local:'potala.jpg', file:'Potala Palace Breeze Ng.jpg',
   credit:'Breeze Ng · CC0', license:'https://creativecommons.org/publicdomain/zero/1.0/'}
};
export function withCuratedImage(p) {
 const image=curated[p.qid];
 if (!image) return p;
 return {...p, image_url:import.meta.env.BASE_URL+'curated/'+image.local,
   image_credit:image.credit, image_license:image.license,
   image_source:'https://commons.wikimedia.org/wiki/File:'+encodeURIComponent(image.file.replaceAll(' ','_'))};
}
