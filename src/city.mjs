/* Midnight, cut from stained papers. All geometry is local to the 540 x 960 stage. */
import {hero,flake,star,glow,snow,rnd,ease,clamp} from './art.mjs';
const TAU=Math.PI*2, {sin,cos,PI}=Math;
const ink='#0b1931', night='#10243d', gilt='#eab769', ivory='#ffedc3', ice='#c9dfdb', red='#ba3040';
const S=(a,b,u)=>ease(clamp((u-a)/(b-a)));
const cache=new Map();
function group(c,x,y,s=1,r=0){c.save();c.translate(x,y);if(s!==1)c.scale(s,s);if(r)c.rotate(r)}
function f(c,a){c.fillStyle=a;c.fill()}
function k(c,a,w=1){c.strokeStyle=a;c.lineWidth=w;c.stroke()}
function d(c,p,a,b,w){
 let path=cache.get(p);if(!path){path=new Path2D(p);if(cache.size<500)cache.set(p,path)}
 if(a){c.fillStyle=a;c.fill(path)} if(b){c.lineWidth=w||1;c.strokeStyle=b;c.stroke(path)}
}
function rect(c,x,y,w,h,a){c.fillStyle=a;c.fillRect(x,y,w,h)}
function circ(c,x,y,r,a,b,w){c.beginPath();c.arc(x,y,r,0,TAU);if(a)f(c,a);if(b)k(c,b,w)}
function poly(c,a,...xy){c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);c.closePath();f(c,a)}
function line(c,a,w,...xy){c.beginPath();c.moveTo(xy[0],xy[1]);for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1]);k(c,a,w)}
function grad(c,b,t,...cols){const v=c.createLinearGradient(0,b,0,t);cols.forEach((a,i)=>v.addColorStop(i/(cols.length-1),a));return v}
function glint(c,x,y,r,a){poly(c,a,x-r*.72,y,x-.15*r,y-.15*r,x,y-r,x+.15*r,y-.15*r,x+.72*r,y,x+.15*r,y+.15*r,x,y+r,x-.15*r,y+.15*r)}
function sky(c,t,h=0,hot=0) {
 rect(c,-700,-500,2000,1900,grad(c,0,684+h,'#081628','#163754','#48728b',hot?'#ef9c69':'#9eb6ba'));
 group(c,0,h);
 for(let i=0;i<104;i++){
  const x=600*rnd(i+185)-30,y=754*rnd(i*11+102)-145,r=rnd(i+131);
  c.globalAlpha=.6+.34*sin(i*i+2.5*t);
  if(i%5===0)glint(c,x,y,2.6+6*r,ivory);else circ(c,x,y,.45+r*1.1,'#ffefc9');
 }
 c.globalAlpha=1;
 group(c,386,213,1,-.38);
 glow(c,0,0,155,'#f6b561');
 circ(c,0,0,70,'#f6be73');
 circ(c,0,-1.8,69,grad(c,-70,69,'#fff7ce','#f8d48d'));
 for(let i=0;i<4;i++)circ(c,0,0,73+i*9,null,'#ffd69446',i===1?1.7:.6);
 for(let i=0;i<38;i++){const a=i/38*TAU;line(c,'#ffd69488',.9,83*cos(a),83*sin(a),(i%2?93:106)*cos(a),(i%2?93:106)*sin(a))}
 c.restore();
 for(let i=0;i<3;i++){
  group(c,[250,13,-106][i]+sin(t*.43+i)*12,[278,179,352][i],[1,.62,.88][i]);
  d(c,'M-70 20 Q-20 19 5 14 Q13 0 58 6 Q80 -9 118 1 C130 -7 157 -51 197 -23 Q210 -14 218 -9 Q253 -14 267 5 L392 18 Z','#43617c');
  d(c,'M-32 19 Q56 13 100 15 Q134 -9 185 5 Q211 -1 229 10 L365 20Z','#314d68');
  d(c,'M60 6 Q83 -8 118 1 C130 -7 157 -51 197 -23 Q210 -14 218 -9 Q253 -14 267 5',null,'#a5b3b1',.75);
  c.restore();
 }
 c.restore();
}
function pane(c,x,y,w,h,color){
 rect(c,x-1.5,y-1.5,w+3,h+4,'#08193080');
 rect(c,x,y,w,h,color);
 rect(c,x+w*.42,y,Math.max(.87,w*.13),h,'#322c3a');
 rect(c,x,y+h*.4,w,1,'#322c3a');
 rect(c,x-1.9,y+h,w+3.8,1.9,'#9db5be');
}
export function house(c,x,y,s,idx,far=false) {
 group(c,x,y,s);const roof=far?'#233f58':ink, wall=(far?['#395573','#426079','#344b67']:['#8b4350','#274864','#3b5f73','#243850','#9b574b'])[idx%(far?3:5)];
 rect(c,-33,-71,66,114,wall);
 poly(c,wall,-33,-71,0,-112,33,-71);
 poly(c,'#091e3655',-33,-71,0,-110,0,25,-33,25);
 rect(c,13,-112,10,33,wall);rect(c,11,-113,14,4,ice);
 d(c,'M-40 -68 L0 -120 40 -68 34 -67 0 -105 -34 -67Z',roof);
 d(c,'M-41 -69 Q-25 -88 -4 -118 Q0 -124 6 -116 L40 -68 Q27 -76 24 -82 Q19 -81 16 -91 L0 -111 L-25 -78 Q-28 -71 -32 -73 Q-36 -66 -41 -69',far?'#96b8c8':'#d0e4e0');
 for(let row=0;row<2;row++)for(let col=0;col<3;col++){
  const a=rnd(idx*79+row*12+col*26),lit=a>.32;
  const color=lit?(a>.72?'#ffe4a2':'#e5a05f'):'#132b44',wx=-25+20*col,wy=-60+29*row;
  if(far)rect(c,wx,wy,9,14,color);else pane(c,wx,wy,10,17,color);
 }
 if(!far){
  rect(c,-33,-68,66,2,'#e9c994');rect(c,-33,-38,66,1,'#a8abaf');
  circ(c,0,-85,6,ivory,ink,2);line(c,ink,1.6,-5,-85,5,-85);line(c,ink,1.6,0,-90,0,-80);
  for(let j=0;j<8;j++)rect(c,-29+j*8,-71,3,5,'#d19769');
  for(let j=0;j<6;j++)rect(c,-33,-65+j*10,4,3,'#e2c0a885');
  d(c,'M-28 1Q-12 -3 -4 0Q14 -5 33 -3 L33 15 -33 15Z','#aeccd7');
 }
 c.restore()
}
export function tower(c,x,y,s) {
 group(c,x,y,s);
 d(c,'M-25 20L-25 -180L25 -180L25 20Z','#233e56');
 rect(c,-25,-176,10,185,'#152e49');
 for(const a of [-21,15])rect(c,a,-187,6,188,'#617b8b');
 for(const a of [-12,0,12]){rect(c,a-3,-128,6,46,ink);rect(c,a-1,-126,2,46,gilt);rect(c,a-3,-71,6,36,'#172635')}
 rect(c,-30,-190,60,56,'#16314b');rect(c,-32,-139,64,4,'#c4d0c8');
 circ(c,0,-164,21,ivory,ink,4);circ(c,0,-164,18,null,'#a46837',1);
 for(let i=0;i<12;i++){let a=i*TAU/12;line(c,ink,1.2,14*cos(a),-164+14*sin(a),17*cos(a),-164+17*sin(a))}
 line(c,ink,2,-9,-174,0,-164,0,-178);circ(c,0,-164,2,red);
 d(c,'M-38 -187L-12 -218L0 -289L12 -218L38 -187Z','#12283f');
 d(c,'M0 -289L12 -218L38 -187L19 -187L5 -216Z','#668895');
 d(c,'M-38 -187L-12 -218L0 -289L-6 -214L-29 -187Z','#d1e0d7');
 rect(c,-33,-190,66,3,'#f5dfb5');
 for(let i=-1;i<=1;i++){const a=i*24;poly(c,ice,a-5,-190,a,-206,a+5,-190)}
 line(c,gilt,1,0,-287,0,-304);star(c,0,-304,6,gilt);c.restore()
}
function smallFir(c,x,y,size,a,b){
 group(c,x,y,size);
 d(c,'M0 -97L-12 -63L-7 -65L-21 -43L-13 -45L-29 -21L-20 -24L-33 -6Q0 3 33 -6L20 -24L29 -21L13 -45L21 -43L7 -65L12 -63Z',a);
 d(c,'M0 -97L12 -63L5 -67L1 -64L-4 -68L-11 -66ZM-20 -43L-11 -55Q0 -51 13 -54L20 -43L7 -47Q0 -39 -6 -45ZM-26 -22L-18 -33Q0 -29 20 -32L26 -22L19 -25L14 -19L7 -23L1 -19L-5 -24L-9 -20L-15 -24Z',b);c.restore()
}
function city(c,t,h=0,festival=false){
 sky(c,t,h*.28,festival);
 group(c,0,h*.66);
 d(c,'M-300 700L0 371L66 418L139 370L237 450L353 365L383 381L490 315L754 442L792 860L-216 863Z','#466783');
 d(c,'M0 371L66 418L16 395L3 400L-25 397ZM296 406L353 365L383 381L339 377ZM389 378L490 315L586 364L489 339L464 367L466 350L441 370L443 358Z','#849fb0');
 d(c,'M-300 650L45 481L135 427L249 505L426 400L491 432L670 401V879H-300Z','#2a4a64');
 for(let i=0;i<16;i++)house(c,-20+i*40,547+30*sin(i*1.93),.66,10+i,true);
 c.restore();
 group(c,0,h*.84);
 tower(c,festival?58:114,584,festival?.82:.98);
 tower(c,471,536,.62);
 for(let i=0;i<6;i++)smallFir(c,132*i-42,605+sin(i)*29,1.8+.5*cos(i),night,'#789bac');
 for(let i=0;i<10;i++)house(c,-39+i*68,634+31*sin(i*2.6),1.08,22+i);
 d(c,'M-296 639C-66 516 154 655 316 605Q480 556 879 624V1146H-296Z','#cddfdc');
 d(c,'M-296 644C-66 527 154 664 316 617Q480 567 879 636V1146H-296Z','#779abb');
 c.restore();
 group(c,0,h);
 d(c,'M-180 707 C90 698 190 598 348 642 Q490 680 714 530L740 1040H-180Z','#cbdedc');
 d(c,'M-180 712 C90 708 190 605 348 649 Q490 688 714 540L740 1040H-180Z',grad(c,633,920,'#759bad','#304f6a','#162d4a'));
 d(c,'M-100 682Q23 622 248 707T741 682V978H-100Z','#a6bfc9');
 d(c,'M-100 690Q23 631 248 716T741 694V978H-100Z',grad(c,678,940,'#59768b','#0c2540'));
 for(let i=0;i<4;i++){const x=[48,12,503,543][i];smallFir(c,x,692+47*(i%2),2+i%2*.95,'#12334a','#90adbd')}
 c.restore();
}
function festoon(c,x,y,w,dy,bow,t,scale=1){
 group(c,x,y);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w/2,dy/2+2*bow,w,dy);k(c,ink,2.5*scale);
 const n=Math.round(w/(25*scale));
 for(let i=0;i<n;i++){const a=(i+.5)/n,b=a*dy+4*bow*a*(1-a),r=scale*(3.6+.48*sin(t*3+i));
  rect(c,a*w-1.45*scale,b-1,2.9*scale,6*scale,ink);
  circ(c,a*w,b+6*scale,r*2.2,'#fdb76235');circ(c,a*w,b+6*scale,r,i%3===2?'#eca258':'#ffe2a3')
 }c.restore();
}
function lamp(c,x,y,s){
 group(c,x,y,s);
 d(c,'M-12 0V-8L-6 -11L-3 -112H3L6 -11L12 -8V0ZM-9 -110L-17 -150H17L9 -110Z',ink);
 d(c,'M-6 -115L-13 -147H13L6 -115Z',ivory);rect(c,-2,-148,4,36,'#392e30');
 d(c,'M-24 -148L-8 -164Q0 -184 8 -164L24 -148Z',ink);circ(c,0,-171,3,gilt);
 d(c,'M-25 -149Q-8 -170 -2 -168Q8 -163 25 -149L10 -153Q3 -147 -7 -154Z',ice);
 rect(c,-7,-107,14,4,gilt);rect(c,-8,-20,16,4,'#385069');glow(c,0,-132,63,'#ffbb5c');
 c.restore();
}
export function town(c,t){
 c.save();city(c,t);festoon(c,-20,335,314,-50,74,t,.67);festoon(c,294,285,263,32,79,t,.67);
 lamp(c,94,734,.84);lamp(c,465,789,1.18);
 d(c,'M-5 788Q126 764 276 827T548 800V990H-5Z','#213e5a');
 smallFir(c,-7,854,3.8,ink,'#536b82');smallFir(c,555,880,3.5,ink,'#536b82');
 snow(c,t,44,.65);c.restore()
}
function bauble(c,x,y,r,kind,rot=0){
 group(c,x,y,r/24,rot);
 rect(c,-5,-29,10,8,gilt);circ(c,0,-30,4,null,gilt,1.5);
 circ(c,1,3,24,'#08152d9b');circ(c,0,0,24,kind%2?'#943044':'#c08a50',ivory,1.1);
 d(c,'M0 -24A24 24 0 0 0 0 24 Q-19 2 0 -24',kind%2?'#df5050':'#ffe4a5');
 d(c,'M0 -24Q24 -4 0 24Q-13 -3 0 -24',kind%2?'#be3a43':'#e8b367');
 d(c,'M-23 -7Q0 -1 23 -7M-23 7Q0 13 23 7',null,ivory,.8);
 for(let i=-2;i<3;i++)glint(c,9*i,3-i*i*.69,5,ivory);
 c.restore();
}
function parcel(c,x,y,s,a,b){
 group(c,x,y,s);
 d(c,'M-18 -29L17 -26L24 -30L24 -4L17 0L-18 -3Z',a);
 d(c,'M17 -26L24 -30L24 -4L17 0Z','#06182f65');
 d(c,'M-20 -29L17 -26L25 -30L-12 -34Z','#ffe3a6');
 d(c,'M-20 -29L17 -26L25 -30V-24L17 -20L-20 -23Z',a);
 d(c,'M-20 -23L17 -20L25 -24M-20 -29L17 -26L25 -30',null,b,1.3);
 d(c,'M-4 -2L-4 -28L6 -32L11 -32L2 -27L2 -1Z',b);
 d(c,'M4 -30C-20 -39 -8 -45 4 -30C16 -47 26 -37 4 -30',null,b,2.7);
 c.restore()
}
export function fir(c,x,y,s,t,growth=1) {
 group(c,x,y,s);
 c.beginPath();c.ellipse(0,345,127,11,0,0,TAU);f(c,'#0716375a');
 rect(c,-12,228,24,120,'#3e2534');rect(c,-10,225,6,118,'#794635');
 parcel(c,-49,344,1.3,'#9a3140',gilt);parcel(c,-22,349,.86,'#284559',ivory);
 parcel(c,43,343,1.1,'#d59957',night);parcel(c,20,349,.69,'#b5363b',ivory);
 for(let i=5;i>=0;i--) {
  const a=23+i*39,b=46+i*20,open=.04+.96*S(.035*(5-i),.71+.033*(5-i),growth);
  group(c,0,a);c.scale(open*b/100,1);
  d(c,'M0 -36Q37 17 105 65L81 66L86 72L48 73Q22 87 0 86Q-27 86 -45 77L-86 75L-80 69L-106 67Q-48 36 0 -36Z','#061329b5');
  d(c,'M0 -41Q34 12 106 62L82 61L87 68L60 68L60 71L38 71Q24 80 0 80Q-38 78 -55 67L-88 68L-83 61L-106 62Q-41 16 0 -41Z',i%2?'#16525b':'#1f6667');
  d(c,'M0 -41Q39 15 106 62L82 61L87 68L60 68L60 71L38 71L0 80Z','#103847');
  d(c,'M0 -40L-15 37L-58 68L-38 34Z','#316d71');
  d(c,'M-103 60Q-62 51 -41 40Q0 74 57 45Q91 61 103 60Q92 67 75 60Q61 66 56 60Q45 73 33 66Q0 86 -27 68Q-53 72 -53 58Q-77 69 -103 60Z',i%2?'#7eacae':'#aac7bd');
  d(c,'M-94 57Q-67 55 -41 40Q-5 65 57 45Q70 54 98 59Q57 47 17 62Q2 71 -19 62Q-42 61 -46 51Q-72 60 -94 57',ice);
  d(c,'M-83 32 Q0 90 83 30',null,gilt,1.5);
  const n=6+i*2;
  for(let j=0;j<=n;j++){
   const u=j/n,xx=156*(u-.5),yy=34+105*u*(1-u);
   circ(c,xx,yy,4.4,'#ffc45542');
   circ(c,xx,yy,1.8+sin(t*4+j+i)*.65,ivory);
  }
  c.restore();
  for(let j=0;j<=i;j++){
   const v=(j+.5)/(i+1)-.5,X=(v*1.58+.055*sin(i))*b*open,Y=a+33+48*(.25-v*v);
   group(c,X,Y,open);if((j+i)%3===0)star(c,0,0,10,gilt,.25);else bauble(c,0,0,7+2.5*sin(j),i+j,.12*sin(j+t));c.restore()
  }
 }
 glow(c,0,0,105,'#f9b956');star(c,0,3,56,'#975125');star(c,0,0,55,'#f1bb58');
 for(let i=0;i<5;i++){
  group(c,0,0,1,TAU*i/5);
  poly(c,ivory,0,-55,0,0,-14,-19);
  poly(c,'#d68940',0,-55,14,-19,0,0);
  c.restore()
 }
 star(c,0,0,28,'#ffdfa0');star(c,0,0,21,'#834132');star(c,0,0,16,night);
 for(let i=0;i<9;i++)glint(c,59*cos(i*2.39),sin(i*2.39)*59,2.8+2.2*sin(t*4+i),ivory);
 c.restore()
}
function foreground(c,t){
 d(c,'M-50 818Q63 755 285 821Q409 860 620 749V1033H-50Z','#adc2c4');
 d(c,'M-50 829Q63 766 285 829Q409 874 620 761V1033H-50Z',grad(c,786,940,'#33526b','#091b33'));
 smallFir(c,-80,940,5.08,ink,'#3b5d76');smallFir(c,630,996,5.3,ink,'#3b5d76');
 snow(c,t,54,.75)
}
export function scene2(c,u,t){
 c.save();const down=1-S(.0,.78,u),spin=sin(u*PI*2)*down;
 group(c,270,480,1+.26*down,.13*spin);c.translate(-270,-480);
 city(c,t,527*down);
 group(c,0,527*down);
 festoon(c,-50,235,194,-38,50,t);festoon(c,144,197,461,-24,129,t);
 fir(c,270,355,1,t);lamp(c,80,725,1.1);lamp(c,508,812,1.4);foreground(c,t);c.restore();
 c.restore();
 snow(c,t,54,1);
 const burst=S(.17,.5,u), fall=S(.22,.86,u);
 if(u<.43) {
  group(c,270,360+90*S(0,.22,u),1-.96*burst,u*2);
  glow(c,0,0,210,'#8ec0cf');flake(c,0,0,134,ice);flake(c,0,-3,132,'#fff7de');c.restore();
 }
 if(u>.17&&u<.84)for(let i=0;i<72;i++){
  const q=clamp((u-.17)/(.31+rnd(i)*.36)),a=i*2.4,r=(114+420*rnd(i))*Math.sqrt(q);
  group(c,270+r*cos(a),454+r*sin(a)+q*q*606,1-q*.75,8*q+i);
  c.scale(.05+Math.abs(cos(q*8+i)),1);poly(c,i%5?ivory:ice,0,-10,7,0,2,8,-8,0);c.restore()
 }
 if(u>.17){
  const x=270+154*sin(fall*2.5*PI)*(1-fall),y=447+180*sin(fall*PI)-92*fall;
  group(c,x,y,1-fall*.77,fall*PI*3);
  c.scale(.25+.75*Math.abs(cos(fall*PI*3)),1);poly(c,red,-14,-18,28,-9,13,23,-23,17);poly(c,'#f26853',-14,-18,28,-9,13,23);c.restore()
 }
 c.restore()
}
function pair(c,x,y,s,t,i){
 const a=sin(t*2.2+i);
 group(c,x,y,s);c.scale(.48+.52*Math.abs(a),1);
 c.beginPath();c.ellipse(0,0,58,5,0,0,TAU);f(c,'#09162965');
 for(const j of [-1,1]){
  group(c,31*j,-4*Math.max(0,sin(t*4+j)),1,.09*sin(t*3+j));c.scale(-j,1);
  const b=j===1?'#9b3543':'#13253a';
  line(c,ink,6,0,-36,-6,-2,1,-2);line(c,ink,6,1,-36,17,-9+8*a,23,-9+8*a);
  line(c,b,7,-5,-54,-25,-61,-37,-52-10*a);
  d(c,j===1?'M-9 -64Q-12 -31 -34 -25Q-4 -13 22 -26L9 -48L10 -63Z':'M-10 -65L-16 -25H12L10 -64Z',b);
  circ(c,0,-73,10,ink);poly(c,ink,8,-77,13,-71,7,-70);
  if(j===1)circ(c,-8,-80,6,ink);else {rect(c,-10,-89,19,12,ink);rect(c,-15,-81,30,4,ink)}
  line(c,b,7,7,-56,22,-43,31,-54);line(c,gilt,3,-10,-62,10,-62);
  c.restore()
 }
 c.restore();
}
function orb(c,x,y,s,t){
 group(c,x,y,s);
 line(c,ivory,2,0,-97,0,-850);circ(c,0,-128,10,null,gilt,3);rect(c,-21,-126,42,21,gilt);
 for(let i=-2;i<=2;i++)rect(c,i*7-2,-126,4,21,'#ae6c37');
 circ(c,4,7,115,'#09162777');circ(c,0,0,115,grad(c,-114,114,'#ef5c4d','#b52737','#6d1733'),ivory,2);
 d(c,'M0 -114C-123 -65 -110 67 0 114C-155 111 -149 -112 0 -114','#ec735230');
 d(c,'M0 -114C114 -51 110 70 0 114C155 107 142 -103 0 -114','#63133069');
 for(const side of [0,PI]){
  group(c,0,0,1,side);
  d(c,'M-100 -54Q0 -92 100 -54M-88 -69Q0 -101 88 -69',null,gilt,2);
  for(let i=-4;i<=4;i++)glint(c,i*14,-78+(.61*i*i),4,ivory);
  flake(c,78,0,27,ivory,.3+side);
  c.restore()
 }
 const hole='M-40 55V-17A40 40 0 0 1 40 -17V55Z';
 d(c,hole,'#0a2138',gilt,8);d(c,hole,grad(c,-60,55,'#11223b','#487090'),ivory,2);
 group(c,0,0);c.clip(new Path2D(hole));
 circ(c,12,-25,15,ivory);smallFir(c,-23,33,.69,ink,'#7e959e');smallFir(c,41,40,.59,ink,'#7e959e');
 for(let i=0;i<19;i++)circ(c,74*rnd(i)-37,(93*rnd(2*i)+t*13)%94-46,1.2,ice);
 c.restore();line(c,gilt,3,0,-56,0,54);line(c,gilt,3,-40,-11,40,-11);
 glint(c,-62,-69,13,ivory);c.restore();
}
export function scene3(c,u,t){
 c.save();const orbit=S(.02,.66,u),arc=sin(orbit*TAU);
 group(c,270,480,1+.12*(1-orbit),.075*arc);c.translate(-270,-480);
 city(c,t,130*(1-orbit),true);
 festoon(c,-20,157,247,-79,77,t);festoon(c,227,78,358,56,92,t);
 fir(c,270+arc*32,212+143*(1-orbit),1+.44*orbit,t,.44+.56*S(0,.27,u));
 for(let i=0;i<5;i++){
  const a=TAU*i/5+t*.5;
  pair(c,270+240*cos(a),729+41*sin(a),.96+.25*sin(a),t,i)
 }
 foreground(c,t);lamp(c,14,809,1.3);lamp(c,534,870,1.6);
 c.restore();
 const q=S(.44,.85,u);orb(c,589-259*q-31*sin(PI*q),274+141*q+22*sin(PI*q),.23+.77*q,t);
 snow(c,t,39,.75);c.restore()
}
function gondola(c,x,y,i,t){
 group(c,x,y);
 circ(c,0,-42,6,ink,gilt,2);line(c,ink,3,0,-42,0,-16);
 const a=i%2?'#216068':'#b3383e';
 d(c,'M-29 -16Q0 -37 29 -16L28 12Q22 30 0 30Q-25 30 -28 11Z',a,ink,2);
 d(c,'M-33 -12Q-23 -29 0 -29Q23 -29 33 -12Z','#ffdda2',ink,1.7);
 d(c,'M-30 -16Q-16 -35 0 -32Q18 -32 30 -16Q12 -26 -2 -25 Q-16 -26 -30 -16Z',ice);
 rect(c,-21,-13.5,42,27,'#ffe1a4');rect(c,-20,-12.5,40,25,grad(c,-14,15,'#a75b3d','#f3a957','#ffe3a0'));
 if(i){circ(c,-7,-1,5,ink);circ(c,4,2,5,ink);d(c,'M-17 12Q-10 -4 -2 6Q5 -2 13 12Z',ink)}
 else {smallFir(c,-13,15,.22,night,'#f6e8b9');smallFir(c,14,16,.17,night,'#e9bb85');glint(c,2,-4,5,ivory)}
 line(c,gilt,2,-24,15,24,15);
 for(let j=-2;j<3;j++)circ(c,j*7,21-.7*j*j,1.55,ivory);
 c.restore();
}
function wheel(c,turn,t){
 const r=204;group(c,270,421);
 for(const j of [-1,1]){line(c,ink,16,0,0,j*112,269);line(c,'#b47d53',4,0,0,j*112,269)}
 for(const rad of [95,103,179,196,204]){circ(c,0,0,rad,null,ink,7);circ(c,0,0,rad,null,gilt,1.6)}
 group(c,0,0,1,turn);
 for(let i=0;i<12;i++){
  group(c,0,0,1,i*TAU/12);
  d(c,'M0 0L0 -204L89.5 -155L0 -179L102 -177L0 -204M0 -103L30 -175L51.5 -89Z',null,ink,3);
  line(c,gilt,1,0,0,0,-204);
  d(c,'M0 -44Q34 -98 0 -174Q-34 -98 0 -44Z',null,'#deb77c',1.7);
  for(let j=0;j<5;j++){
   const x=cos(.105*j),y=sin(.105*j);
   circ(c,187*y,-187*x,3.2,(j+i)%2?ivory:'#f6a044');
   circ(c,99*y,-99*x,1.9,ivory)
  }
  glint(c,0,-127,12,ivory);c.restore()
 }
 circ(c,0,0,47,red,gilt,4);circ(c,0,0,40,null,ivory,1.5);flake(c,0,0,35,ivory);c.restore();
 for(let i=11;i>=0;i--){let a=turn+i*TAU/12;gondola(c,r*sin(a),42-r*cos(a),i,t)}
 c.restore()
}
export function scene7(c,u,t){
 c.save();
 const q=S(.58,.86,u), rise=1-S(0,.22,u);
 const theta=(1-S(.1,.86,u))*(-1.62);
 const x=270+204*sin(theta),y=463-204*cos(theta);
 group(c,270,480-130*q+295*rise,1+1.05*q+.15*rise);
 c.translate(-(270+q*(x-270)),-(480+q*(y-480)));
 city(c,t,0,true);
 c.save();c.globalAlpha=.68*S(.41,.55,u);glow(c,270,415,396,'#ffa04a');c.restore();
 wheel(c,theta,t);
 festoon(c,-35,78,264,18,94,t);festoon(c,229,96,354,-42,110,t);
 for(let i=0;i<7;i++){
  const a=i*TAU/7+t*.97;
  if(sin(a)<.55)pair(c,270+257*cos(a),708+59*sin(a),.94+.36*sin(a),t,i);
 }
 c.beginPath();c.ellipse(270,761,62,7,0,0,TAU);f(c,'#07142d70');
 hero(c,270,761,1.18,t,'stand',-1);
 for(let i=0;i<7;i++){
  const a=i*TAU/7+t*.97;
  if(sin(a)>=.55)pair(c,270+257*cos(a),708+59*sin(a),.94+.36*sin(a),t,i);
 }
 foreground(c,t);lamp(c,32,864,1.36);lamp(c,510,846,1.4);c.restore();
 if(rise>0){
  group(c,270,-390*(1-rise));
  d(c,'M-460 -250H460V468Q334 244 0 258Q-334 244 -460 468Z','#7b4035');
  d(c,'M-460 -250H460V448Q277 193 0 213Q-334 202 -460 448Z','#b46c3d');
  d(c,'M-460 -250H460V390Q277 166 0 185Q-334 166 -460 390Z',grad(c,-155,249,'#331c2c','#8c4534'));
  d(c,'M-407 344Q-242 210 0 226Q202 209 407 344',null,gilt,10);
  line(c,ink,17,0,0,43*sin(8*u),230);circ(c,43*sin(8*u),244,54,'#df9954',gilt,5);
  c.restore()
 }
 snow(c,t,56,.74);c.restore()
}
