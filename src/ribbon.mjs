/* Christmas Knot — pen, binding and paper memory.
   All motion is sampled analytically. No state is advanced by a render. */
import {hero,flake,star,glow,snow,rnd} from './art.mjs';

const tau=Math.PI*2, {sin,cos,abs}=Math;
const mix=(x,y,f)=>x+(y-x)*f;
function step(a,b,x) {x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
function grad(c,x,y,X,Y,...stops) {
  const g=c.createLinearGradient(x,y,X,Y);
  stops.forEach((color,i)=>g.addColorStop(i/(stops.length-1),color));return g;
}
function line(c,d,color,w=1) {
  c.lineWidth=w;c.strokeStyle=color;c.stroke(new Path2D(d));
}
function fill(c,d,color) { c.fillStyle=color;c.fill(new Path2D(d)) }
function poly(c,pts,color) {
  c.beginPath();for(let i=0;i<pts.length;i++)c.lineTo(...pts[i]);
  c.closePath();c.fillStyle=color;c.fill();
}
function spot(c,x,y,r,color) {
  c.beginPath();c.arc(x,y,r,0,tau);c.fillStyle=color;c.fill();
}
function glint(c,x,y,r,col) {
  c.save();c.translate(x,y);c.scale(r,r);
  fill(c,'M0 -1 Q.07 -.07 .67 0 Q.07 .07 0 1 Q-.07 .07 -.67 0 Q-.07 -.07 0 -1',col);c.restore()
}
function sprig(c,x,y,angle,s) {
  c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
  line(c,'M0 0 Q20 -50 4 -133','#85602c',1.7);
  for(let i=0;i<7;i++)for(const j of [-1,1]){
    c.save();c.translate(sin(i*.35)*9,-12-i*16+j*3);c.rotate(j*(1-i*.07));
    c.scale(1-i*.06,1-i*.06);
    fill(c,'M0 0 Q-11 -17 0 -33 Q13 -16 0 0',i%2?'#937037':'#ba914c');
    line(c,'M0 0 L0 -23','#eed59e',.8);c.restore();
  }
  for(let i=0;i<3;i++)spot(c,8+9*cos(tau*i/3),-56+9*sin(tau*i/3),7,'#a53633');
  c.restore();
}
function nib(c,x,y,a) {
  c.save();c.translate(x,y);c.rotate(a);
  const gold=grad(c,-36,0,36,0,'#9f6624','#fdcf79','#fff4c1','#d39c4f','#97662a','#ffe39a');
  const shape='M0 0 Q-8 -52 -40 -100 Q-31 -112 -30 -148 L30 -148 Q31 -112 40 -100 Q8 -52 0 0';
  c.save();c.translate(-11,14);
  fill(c,'M0 0 L-42 -100 L-40 -700 L40 -700 L40 -100Z','#55301930');c.restore();
  fill(c,shape,gold);line(c,shape,'#865429',1.4);
  line(c,'M0 0 V-63 M-32 -101 Q-8 -58 -7 -46 M32 -101 Q8 -58 7 -46 M-25 -122 Q-28 -101 0 -70 Q28 -101 25 -122','#7f472d',1.45);
  fill(c,'M0 -78 L-10 -98 L0 -117 L10 -98Z','#865429');
  glint(c,0,-98,11,'#ffe795');spot(c,0,-64,6,'#311b21');spot(c,0,0,4.1,'#9f202c');
  c.fillStyle=grad(c,-43,0,43,0,'#0a1320','#1e3344','#475662','#18283b','#070f20','#253343');
  c.fillRect(-42,-1150,84,1024);c.fillStyle=gold;
  for(const [Y,h] of [[-132,7],[-149,3],[-177,3],[-183,1],[-238,10],[-257,4]]) c.fillRect(-43,Y,86,h);
  for(let j=-2;j<=2;j++)glint(c,j*16,-160,9,'#e3ae6a');
  c.restore();
}
// Arc-length lookup keeps the ink moving steadily even across the small loop.
const heartInk=(()=>{
  const pts=[[4,697,0]];let dist=0;
  const commands=[
    [128,750,190,625,270,604],[240,543,56,474,75,348],
    [91,239,219,240,270,336],[315,237,452,239,470,347],
    [494,468,326,547,270,604],[271,646,358,628,347,572],
    [334,515,218,570,218,485],[218,420,323,418,323,485],
    [323,562,199,551,135,597],[44,657,62,770,-35,807]];
  for(const coords of commands){
    const start=pts.at(-1);
    for(let i=1;i<=50;i++) {
      const f=i/50,b=1-f;
      const point=[0,1].map(k=>b**3*start[k]+3*b*b*f*coords[k]+3*b*f*f*coords[k+2]+f**3*coords[k+4]);
      const prev=pts.at(-1);dist+=Math.hypot(point[0]-prev[0],point[1]-prev[1]);pts.push([...point,dist]);
    }
  }
  for(const p of pts)p[2]/=dist;
  return pts;
})();
function trace(c,pct,weight) {
  const path=new Path2D();path.moveTo(4,697);let tip;
  for(const p of heartInk){path.lineTo(p[0],p[1]);tip=p;if(p[2]>=pct)break}
  c.lineJoin='round';c.lineCap='round';
  const passes=[[5+weight*7,6+weight*11,10+weight*13,'#55241233'],[0,2,7+weight*14,'#78172c'],[0,0,5+weight*14,grad(c,25,220,445,600,'#a62239','#e64538','#ac1939','#dc3339','#971632')],[-1,-1,1+weight,'#ffb27c']];
  for(const [x,y,w,color] of passes) {
    c.save();c.translate(x,y);c.lineWidth=w;c.strokeStyle=color;c.stroke(path);c.restore();
  }
  return tip;
}
export function scene5(c,u,t) {
  c.save(); c.fillStyle='#1c2836';c.fillRect(0,0,540,960);
  c.translate(270,460);c.rotate(-.10*(1-step(0,.75,u)));
  let zoom=1+.5*(1-step(0,.67,u));c.scale(zoom,zoom);c.translate(-270,-460);
  c.fillStyle=grad(c,-80,10,540,880,'#dca569','#fff0ca','#f4dbaf','#e4bd82','#ab703f');c.fillRect(-110,-110,760,1200);
  // Pressed paper border with gilded foliate corners
  for(const x of [21,28,35,505,512,519])line(c,'M'+x+' -100V1100',x===28||x===512?'#a24a39':'#bd904d',x===28||x===512?3:.7);
  for(let i=0;i<20;i++)for(const x of [28,512])glint(c,x,55*i+15,9,'#ffeca7');
  c.save();c.globalAlpha*=.17;flake(c,258,422,204,'#b07a39',.14);flake(c,452,166,65,'#a16a33',.5);flake(c,60,762,66,'#a16a33',.45);c.restore();
  sprig(c,29,74,2.4,1.24);sprig(c,510,75,-2.4,1.24);
  sprig(c,30,872,.7,1.1);sprig(c,510,872,-.7,1.1);
  for(let i=0;i<3;i++){
    const x=270+(i-1)*55,y=i===1?168:119;
    line(c,'M'+x+' -65 V'+y,'#ba8a43');flake(c,x,y,i===1?39:18,'#ad7234',i*.14);
  }
  for(let i=0;i<45;i++)glint(c,52+rnd(i+911)*431,rnd(501+i)*740,3+5*rnd(i+66),'#ce9d56');
  const ink=.07+.93*step(-.09,.93,u), tip=trace(c,ink,step(.55,.90,u));
  const hx=99+176*step(.02,.84,u),hy=695-13*sin(u*3.8);
  fill(c,'M'+(hx-74)+' '+hy+'q 46 -8 102 0 q-56 9 -102 0','#673b2026');
  hero(c,hx,hy,.70,t,u<.79?'walk':'stand',1);
  const up=step(.67,.85,u);
  if(up<1)nib(c,tip[0]+up*420,tip[1]-up*710,.53+.16*sin(u*6));
  c.restore();
}

function grove(c,t) {
  c.fillStyle=grad(c,0,0,0,960,'#071427','#102644','#2e526a','#b08569','#15233a');c.fillRect(0,0,540,960);
  c.save();c.globalAlpha*=.32;glow(c,275,572,294,'#fdcc8a');c.restore();
  for(let i=0;i<150;i++){
    const x=rnd(i+733)*540,y=rnd(i+978)*628,r=rnd(i+449)*1.4;
    if(i%13===0)glint(c,x,y,4+3*sin(i+t*3),'#ffd995');else spot(c,x,y,r,'#f7e0b796');
  }
  for(let j=0;j<3;j++){
    const Y=596+j*52;
    let d='M-10 960';for(let i=0;i<26;i++) d+='L'+(i*23-10)+' '+(Y-60*rnd(553+j*31+i)+51*sin(i*.4+j*2));
    d+='L566 960Z';fill(c,d,['#75899a','#496177','#243c56'][j]);
  }
  for(let i=0;i<43;i++){
    const x=i*13+7*sin(i),h=(15+50*rnd(i+63))*(1+abs(x-270)/190),y=715+sin(i*.55)*21;
    c.save();c.translate(x,y);c.scale(h*.01,h*.01);
    fill(c,'M0 -100L-16 -61L-9 -63L-23 -38L-14 -40L-31 -9L-3 -11L-3 8H4V-11L31 -9L14 -40L23 -38L9 -63L16 -61Z',i%2?'#29425b':'#142940');c.restore();
  }
  fill(c,'M0 671 Q156 708 294 698 T540 713 V960 H0Z','#536b82');
  fill(c,'M0 749 Q279 670 540 746 V960 H0Z','#bec7bf');
  fill(c,'M0 764 Q169 707 283 720 Q434 737 540 776 V960H0Z','#728299');
  fill(c,'M0 714 Q286 817 540 718 V960H0Z','#152640');
  fill(c,'M0 803 Q163 736 344 804 T540 787V960H0Z','#0a192d');
  for(const x of [37,95,453,500]) {
    const y=x===37||x===500?188:111;
    line(c,'M'+x+' 0 V'+y,'#c5a574',.85);
    flake(c,x,y,x===37||x===500?23:15,'#c39b69',sin(t+x)*.18);
  }
}
// Project a rolling trefoil into overlapping cut-paper strips. Each strip has
// independently illuminated piping and a darker bevel along the cut edge.
function trefoil(c,u,t) {
  const tighten=step(0,.84,u),twist=1-tighten;
  const rotation=twist*3.70;
  const scale=73+twist*77+8*sin(u*12)*twist;
  const N=90;
  function sample(k) {
    const a=k*tau/N,XX=sin(a)+2*sin(2*a),YY=cos(a)-2*cos(2*a);
    const z=-sin(a*3);
    const tx=XX+.45*twist*z,ty=YY+.5*twist*cos(a*5+t);
    return [270+(tx*cos(rotation)-ty*sin(rotation))*scale,430+(tx*sin(rotation)+ty*cos(rotation))*scale,z];
  }
  function edge(k) {
    const [x,y,z]=sample(k),prev=sample(k-.02),next=sample(k+.02);
    const dx=next[0]-prev[0],dy=next[1]-prev[1],len=Math.hypot(dx,dy);
    const s=(30+z*5)*(1+twist*.35)*(1-.18*cos(k*tau*6/N));
    return [x,y,dy*s/len,-dx*s/len,z];
  }
  const patches=Array.from({length:N},(_,i)=>({depth:sample(i+.5)[2],i})).sort((a,b)=>a.depth-b.depth);
  const rgb=(n,offset)=>'rgb('+[Math.min(255,Math.floor(114+n*121+offset)),Math.max(5,Math.floor(11+n*45+offset)),Math.max(20,Math.floor(39+n*12+offset*.6))].join(',')+')';
  for(const layer of [-1,1]){
   const layerPatches=patches.filter(p=>Math.sign(p.depth+1e-6)===layer).map(p=>({...p,pts:[-.045,.25,.5,.75,1.045].map(k=>edge(p.i+k))}));
   for(const face of [false,true])for(const {i,depth,pts} of layerPatches){
    const xyz=pts[2],bright=.48+.30*depth-.16*xyz[3]/38+.05*cos(i*.45+t*2);
    const stripe=(from,to,color,dy=0,dx=0)=>{
      const coords=(p,s)=>[p[0]+p[2]*s+dx,p[1]+p[3]*s+dy];
      poly(c,[...pts.map(p=>coords(p,from)),...pts.map(p=>coords(p,to)).reverse()],color);
    };
    if(!face){
      if(layer===1&&(i%15<1||i%15===14))continue;
      stripe(-1.03,1.03,'#070e2460',8,5);
      stripe(-1,1,'#50152a',3,1);
      continue;
    }
    stripe(-1,1,rgb(bright,0));
    stripe(-1,-.94,rgb(bright,51));stripe(.52,1,rgb(bright,-13));
    stripe(-.84,-.80,'#fbb672');stripe(.80,.84,'#e7a562');
    stripe(.94,1,'#6a0e27');
    if(i%3===0){
      c.save();c.translate(xyz[0],xyz[1]);c.rotate(Math.atan2(xyz[3],xyz[2]));
      if(i%9===0)flake(c,0,0,10,'#ffcc8f');else glint(c,0,0,7,'#ffcc8f');
      c.restore();
    }
   }
  }
}
function streaming(c,sign,u,t) {
  c.save();c.translate(270,430);c.scale(sign,1);c.rotate(.18*sin(t*2+sign));
  const bend=68*sin(t*2.1+sign)+1;
  const d='M32 69 C193 217 160 '+(-122+bend)+' 336 '+(-29+bend);
  c.lineCap='butt';line(c,d,'#50132c',47);line(c,d,'#ce3335',41);line(c,d,'#ffb76c',35);line(c,d,'#aa1d31',32);c.restore();
}
export function scene6(c,u,t) {
  c.save();grove(c,t);snow(c,t,70,.72);
  for(const sign of [-1,1])streaming(c,sign,u,t);
  trefoil(c,u,t);hero(c,269,717,.54,t,'stand',1);snow(c,t,22,1.34);c.restore();
}
/* A deterministic Voronoi-like litter field coils into a heart, then tears. */
const pieces=Array.from({length:1056},(_,i)=>{
  let a,b,k=0;
  do {
    a=rnd(i*101+2+k)*2.3-1.15;b=rnd(i*101+3+k)*2.55-1.15;k+=2;
  } while((a*a+b*b-1)**3>a*a*b**3);
  const x=a*175,y=-b*157+Math.exp(-a*a*11)*Math.max(0,b)*39;
  const side=x>9*sin(y*.08)?1:-1;
  return {i,x,y,side,phase:tau*rnd(i+873),distance:rnd(2359+i),height:rnd(i+4405),speed:rnd(114+i),size:1+rnd(i+957),shade:rnd(i+3426)};
});
function scrap(c,x,y,angle,sx,sy,tone,ink) {
  const dx=cos(angle)*sx,dy=sin(angle)*sx,X=-sin(angle)*sy,Y=cos(angle)*sy;
  const pt=(i,j)=>[x+dx*i+X*j,y+dy*i+Y*j];
  poly(c,[pt(-1,-.45),pt(.76,-.71),pt(1,.61),pt(-.5,.5)],tone);
  if(ink)poly(c,[pt(-1,-.45),pt(-.2,.02),pt(-.5,.5)],ink);
}
function windingPaper(c,u,t){
  const red=['#7f1834','#ac1e33','#cc303b','#de4340','#f25949','#ac2030','#bd2333','#891932'];
  const white=['#f2d4a1','#dbb383','#fbefd4','#dda35d','#b8ced9','#edb47a','#e4d9c0','#ebdabc'];
  const gather=step(.085,.405,u),burst=step(.58,.85,u),rip=step(.495,.615,u);
  const amp=1+.040*sin(u*72)*gather;
  const q=Math.max(0,(u-.55)*4),loss=step(.54,.88,u);
  if(gather>.59 && rip<.98){
    c.save();c.globalAlpha*=step(.60,.985,gather)*(1-rip);
    c.translate(270,430);c.scale(amp,amp);
    fill(c,'M0 151 C-36 85 -245 0 -181 -133 C-151 -215 -42 -202 0 -99 C44 -202 161 -211 185 -115 C222 9 46 60 0 151Z','#8d172e');c.restore();
  }
  for(const {i,x,y,side,phase,distance,height,speed,size,shade} of pieces) {
    const a=phase+u*(17+speed*12),baseheight=(((height+u*.58)%1)*1.5-.25)*960;
    const R=70+distance*79+.45*abs(472-baseheight);
    const z=.5+.5*cos(a),beginX=270+R*sin(a),beginY=baseheight+45*cos(a);
    const px=mix(beginX,270+x*amp,gather)+side*(43*rip+q*(42+distance*314))+sin(a)*q*155;
    const py=mix(beginY,430+y*amp,gather)+rip*side*18+q*(-430*speed+55)+q*q*420+q*102*cos(a);
    if(px< -38||px>578||py< -38||py>990)continue;
    const locked=gather*(1-burst);
    const width=size*(2.1+z**2*4.5+locked*5.6),heightScale=locked+(1-locked)*(.10+.9*abs(cos(phase+t*4.6)));
    const tone=shade>.34*(1-gather)+.93*loss?red[i%8]:white[i%8];
    scrap(c,px,py,phase+(1-gather)*u*8+q*(speed*8+1),width,width*heightScale,tone,i%3===0?'#fee1b375':null);
  }
  if(rip>0&&rip<1) {
    c.save(); c.globalAlpha*=sin(rip*Math.PI);
    line(c,'M273 258 L259 320 L287 361 L261 406 L288 435 L256 483 L283 529 L267 587','#f2dbb2',2.8);c.restore();
  }
}
function keepsake(c,x,y,scale,a,index) {
  c.save();c.translate(x,y);c.rotate(a);c.scale(scale,scale);
  const d='M-52 -40L-26 -43L-12 -36L23 -40L41 -35L54 -40L59 -18L49 -3L56 35L44 33L15 42L-14 39L-49 42L-43 26L-58 18Z';
  c.save();c.translate(3,6);fill(c,d,'#0c1a34a6');c.restore();
  fill(c,d,'#ffe3ac');c.fillStyle=index%2?'#a23138':'#28536a';c.fillRect(-41,-30,82,60);
  if(index%3===0){
    fill(c,'M-34 26L-18 12L-27 14L-15 1L-21 3L-7 -20L10 3L3 2L18 15L9 13L25 26Z','#fcdda7');star(c,-7,-19,6,'#f2b44f');
    for(let i=0;i<7;i++)spot(c,-1+34*sin(i*13),-1+23*cos(i*29),1.6,'#fff4d8');
  }else if(index%3===1){
    flake(c,0,0,23,'#ffe3b9',-.4);
  }else{
    for(const j of [-1,1]){c.save();c.scale(j,1);spot(c,11,-14,7,'#fee5b1');fill(c,'M8 -8L16 -8L23 13L17 13L17 25L11 25L10 13L4 13L6 3L0 6V1Z','#fee5b1');c.restore()}
  }
  c.restore();
}
const missing='M-10 -35 C-34 -44 -19 -77 1 -71 Q23 -72 22 -53 Q22 -41 12 -34 L24 -25 L29 5 L19 8 L15 -11 L19 25 L15 27 L16 69 L4 69 L0 31 L-5 69 L-18 69 L-15 25 L-24 25 L-15 -13 L-37 4 L-43 -2 L-25 -26Z';
function emptySeat(c,u,t) {
  const f=step(.664,.85,u);
  if(f===0)return;
  c.save();c.translate(270+(1-f)*204,450-(1-f)*270);c.rotate((f-1)*4.1);c.scale(f,f);
  const frame='M-175 -112 L-136 -141 L-99 -134 L-61 -149 L-30 -137 L2 -138 L29 -147 L52 -140 L99 -147 L137 -131 L133 -98 L146 -75 L132 -43 L140 -26 L128 -8 L139 28 L129 54 L143 86 L129 98 L134 129 L97 144 L76 139 L44 149 L10 138 L-17 148 L-45 140 L-79 147 L-103 133 L-141 141 L-173 121 L-164 91 L-172 63 L-166 21 L-178 -13 L-162 -40 L-171 -72 L-162 -91Z';
  const cut=new Path2D(frame+missing);
  c.save();c.translate(4,8);c.fillStyle='#08122799';c.fill(cut,'evenodd');c.restore();
  c.fillStyle=grad(c,-134,-143,157,161,'#f5dfa3','#f9e8c7','#d3a674');c.fill(cut,'evenodd');
  line(c,missing,'#a27346',2.3);
  for(let i=0;i<2;i++)line(c,'M-142 '+(-112+i*5)+'H105V'+(111-i*5)+'H-142Z',i===0?'#aa473c':'#cb9a58',i===0?2:.7);
  for(const [x,y] of [[-138,-107],[101,-107],[-138,106],[101,106]]){
    spot(c,x,y,20,'#f2d29c');flake(c,x,y,16,'#ae4e35',.3);
  }
  c.save();c.globalAlpha*=.60;
  for(const [x,y,r] of [[-115,27,14],[71,19,16],[54,-47,12],[56,62,7],[-97,-35,7],[-44,64,7]])glint(c,x,y,r,'#b57136');
  c.restore();
  hero(c,-63,68,.88,t,'stand',1);
  line(c,'M-89 -24Q-123 -4 -139 -17T-165 -9','#a62537',2.6);
  c.restore();
}
export function scene9(c,u,t) {
  c.save();grove(c,t);c.fillStyle='#0b183358';c.fillRect(0,0,540,960);snow(c,t,105,.68);
  windingPaper(c,u,t);
  for(let i=0;i<8;i++) {
    const dir=i%2?1:-1,w=u*(1.65+rnd(i+133)*.7)-i*.08;
    if(w<-.1||w>1.1)continue;
    const x=270+dir*(w-.5)*880,y=540+252*cos(w*3.92+i*.73);
    keepsake(c,x,y,.50+.42*rnd(910+i),w*3.1+i*4.37,i);
  }
  snow(c,t,Math.round(29+153*step(.59,.90,u)),1.1);
  emptySeat(c,u,t);c.restore();
}
