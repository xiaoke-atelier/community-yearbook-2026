// Style v3 "rule of three": 3 colors (ivory, ink, clay), 3 shape types (circle, rectangle, line), 3 elements (orb, landmark, event motif). Big and bold.
import { E } from "../events.js";
export const P = { ivory:"#F0EEE6", ink:"#1F1E1D", clay:"#C96442" };
export function cover({ time="day", city="taipei", hero="" }) {
  const day = time === "day";
  const bg = day ? P.ivory : P.ink, fg = day ? P.ink : P.ivory;
  const orb = `<circle cx="640" cy="150" r="82" fill="${day ? P.clay : P.ivory}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
<rect width="800" height="600" fill="${bg}"/>${orb}${landmark(city, fg, bg)}${hero}</svg>`;
}
export function landmark(city, fg, bg) {
  if (city === "taipei") { // 101: stacked rectangles + spire line
    let s = `<g fill="${fg}"><line x1="135" y1="70" x2="135" y2="130" stroke="${fg}" stroke-width="8"/>`;
    for (let i=0;i<8;i++) s += `<rect x="100" y="${130+i*46}" width="70" height="38"/>`;
    return s + `<rect x="88" y="498" width="94" height="102"/></g>`;
  }
  if (city === "taichung") { // three arches: rect + circle top
    let s = `<g fill="${fg}">`;
    for (let i=0;i<3;i++) { const x=60+i*82; s += `<rect x="${x}" y="300" width="64" height="300"/><circle cx="${x+32}" cy="300" r="32"/>`; }
    return s + `</g>`;
  }
  if (city === "kaohsiung") { // 85 Sky Tower: two legs joined at top + spire
    return `<g fill="${fg}"><line x1="155" y1="60" x2="155" y2="130" stroke="${fg}" stroke-width="8"/><rect x="110" y="130" width="90" height="170"/><rect x="70" y="300" width="70" height="300"/><rect x="170" y="300" width="70" height="300"/><rect x="70" y="300" width="170" height="40"/></g>`;
  }
  return "";
}

const I=P.ink, C=P.clay, V=P.ivory;
const L=(x1,y1,x2,y2,c,w=12)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;
const R=(x,y,w,h,f,extra="")=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${extra}/>`;
const O=(cx,cy,r,f,extra="")=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${extra}/>`;
const ring=(cx,cy,r,c,w=10)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const box=(x,y,w,h,c,sw=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;
const half=(id,cx,cy,r,f,clip)=>`<defs><clipPath id="${id}">${clip}</clipPath></defs><circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" clip-path="url(#${id})"/>`;

const M = {
"claude-taipei-2": ["day","taipei", L(330,600,500,330,I)+L(500,600,500,330,I)+L(670,600,500,330,I)+O(500,330,26,C)],
"2ux70uqz": ["night","taipei", box(330,300,300,190,V)+L(370,360,400,385,V)+L(400,385,370,410,V)+R(430,395,60,18,C)+O(470,240,16,C)+L(470,240,530,215,C,6)],
"claude-taipei-3": ["day","taipei", L(500,280,500,560,I)+L(380,300,620,300,I)+L(380,300,380,400,I,6)+L(620,300,620,400,I,6)+O(380,430,38,C)+O(620,430,38,I)+R(440,550,120,14,I)],
"purwya66": ["day","taipei", R(330,300,240,170,I)+R(430,370,240,170,C)+L(460,410,620,410,V,10)+L(460,450,580,450,V,10)],
"claude-taipei-4": ["day","taipei", box(350,270,280,240,I,16)+O(490,390,70,C)+L(440,510,410,590,I)+L(540,510,570,590,I)],
"m7jb98oi": ["day","taipei", `<rect x="420" y="230" width="170" height="320" rx="24" fill="${I}"/>`+L(455,290,555,290,V,10)+L(455,330,530,330,V,10)+L(455,370,510,370,V,10)+O(505,480,28,C)],
"claude-taipei-5": ["day","taipei", R(320,420,90,90,I)+R(450,360,90,90,I)+R(580,300,90,90,C)+L(410,465,450,405,I,6)+L(540,405,580,345,I,6)],
"claude-taipei-6": ["night","taipei", O(510,430,100,V)+[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return O(510+Math.cos(a)*145,430+Math.sin(a)*145,20,C)}).join("")],
"claude-u8gm": ["day","taipei", L(420,320,330,410,I,18)+L(330,410,420,500,I,18)+L(600,320,690,410,I,18)+L(690,410,600,500,I,18)+L(545,300,475,520,C,18)],
"claude-taipei-7": ["day","taipei", O(490,410,150,I)+O(490,410,48,C)+O(490,410,8,V)+ring(490,410,100,"#34322f",4)+L(670,240,600,380,I,14)+O(670,240,16,I)],
"claude-lbtz": ["night","taipei", [0,1,2].map(i=>R(360,300+i*80,44,44,i<2?C:"none",i<2?"":`stroke="${C}" stroke-width="8"`)+L(440,322+i*80,640-i*40,322+i*80,V,12)).join("")],
"claude-taipei-8": ["day","taipei", half("um",500,390,150,C,`<rect x="340" y="230" width="320" height="160"/>`)+L(500,390,500,540,I)+L(500,540,470,560,I)+[[370,170],[430,130],[490,110],[510,150],[400,240]].map(([x,y])=>L(x,y,x-20,y+50,I,6)).join("")],
"claude-kaohsiung": ["night","kaohsiung", R(380,420,60,140,V)+R(470,340,60,220,V)+R(560,260,60,300,C)],
"claude-taichung": ["day","taichung", R(340,300,250,170,I)+L(375,345,540,345,V,10)+L(375,385,500,385,V,10)+L(375,425,450,425,V,10)+`<defs><clipPath id="half"><rect x="560" y="400" width="65" height="130"/></clipPath></defs>`+O(625,465,62,V,`stroke="${I}" stroke-width="10"`)+O(625,465,57,C,`clip-path="url(#half)"`)],
"claude-taipei-9": ["day","taipei", L(320,500,700,500,I)+O(390,440,48,I)+O(510,410,70,C)+O(630,440,48,I)],
"claude-chk0": ["night","taipei", R(380,470,120,90,V)+R(510,470,120,90,V)+R(445,370,120,90,C)+R(470,270,70,90,V)],
"claude-taipei-10": ["night","taipei", R(380,440,260,60,C)+L(400,430,620,430,V,8)+L(420,500,400,590,C)+L(600,500,620,590,C)+L(420,340,610,300,V,6)+O(470,330,20,V)+O(520,319,20,C)+O(570,308,20,V)],
"claude-taipei-11": ["day","taipei", R(360,380,150,50,I)+R(410,330,50,150,I)+O(580,370,30,C)+O(640,430,30,C)],
"claude-taipei-12": ["day","taipei", L(340,540,430,460,I)+L(430,460,510,490,I)+L(510,490,640,330,I)+O(640,330,28,C)+L(340,560,700,560,I,6)],
"claude-9gpx": ["night","taipei", R(340,320,200,200,V)+R(560,370,100,100,C)+L(540,420,560,420,C,16)],
};

// 主視覺的點陣：每場活動一個點，依日期排序；HERO_CLAY 裡的日期畫成陶土色（今年是高雄、台中和 9/26 烤肉）。
const dates=E.map(e=>e[0].slice(5)).sort();
const HERO_CLAY=["08-21","08-29","09-26"];
const x=d=>{const [m,dd]=d.split("-").map(Number);return 260+((m-3)*30.4+dd-14)/(257)*470};
const hero = dates.map((d,i)=>{const special=HERO_CLAY.includes(d);return O(330+(i%5)*85,295+Math.floor(i/5)*85,30,special?C:I)}).join("");

export function coverSvg(slug){
  if(slug==="_hero") return cover({time:"day",city:"taipei",hero});
  const m=M[slug]; if(!m) throw new Error("no cover for "+slug);
  return cover({time:m[0],city:m[1],hero:m[2]});
}
export const NIGHT = Object.keys(M).filter(k=>M[k][0]==="night");
