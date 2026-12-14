import {town} from './city.mjs';
import {hero,star,flake,snow,glow,rnd,mix,clamp,ease,path,dot,gradient,TAU} from './art.mjs';
const ink='#102239',ivory='#fff0d0',gold='#efbd73',red='#a3263b';
function box(c){
 c.save();c.translate(392,581);
 const p=(...args)=>path(c,...args);
 p('M-59 0 L-63 -242 L67 -242 L61 0Z',red,ink,3);
 p('M-58 -237L-32 -236L-35 -17L-56 -9Z','#d54841');
 p('M46 -241H66L61 -1 H44Z','#651d32');
 for(let i=0;i<2;i++){
  c.save();c.translate(0,i?-194:-30);
  p('M-66 -12H69V-2H-66Z',i?'#7c1f2d':ink,ink);
  p('M-66 -12H69',null,gold,2);c.restore();
 }
 p('M-71 -239 Q-69 -267 -34 -271 L-6 -281 L4 -281 L39 -270 Q73 -260 72 -239Z','#a72138',ink,2);
 p('M-75 -243Q-67 -273 -22 -277Q-2 -297 36 -275Q75 -269 74 -244Q57 -241 36 -249Q23 -251 13 -246Q-5 -240 -30 -246T-75 -243Z','#d2e5dc',ink,1);
 p('M-79 -236H78V-227H-79Z','#58182e',ink,1.4);
 p('M-67 -230 H67',null,'#f68751',2);
 p('M-53 -182L54 -182L54 -149L-53 -149Z',ink,gold,2);
 p('M-56 -185H57L65 -172H-62Z','#862137','#f89d5a',1.6);
 p('M-53 -181H52',null,'#f3c381',1);
 c.textAlign='center'; c.fillStyle=ivory;c.font='bold 13px Georgia';c.fillText('P O S T',0,-123);
 dot(c,0,-89,24,'#821e2b');flake(c,0,-89,19,gold);
 for(let i of [-1,1]){
  for(let j of [-196,-137,-57])dot(c,48*i,j,1.7,gold);
 }
 p('M-76 -34H74V4H-76Z',ink);
 p('M-70 -9Q-38 -22 -12 -8T76 -6L84 13L-73 12Z','#ccdfd6');c.restore();
}
export function scene8(c,u,t){
 c.save();
 const approach=ease(u/.69);
 c.translate(270,480);c.scale(1.08+approach*.21,1.08+approach*.21);c.translate(-270,-480);
 town(c,t);
 path(c,'M-6 556Q131 536 301 572T546 555V990H-6Z',gradient(c,555,950,'#d6e1cf','#819cae','#1e3652'));
 for(let i=0;i<85;i++){
  let x=rnd(i+177)*540,y=576+rnd(i+19)*346;
  dot(c,x,y,rnd(i+3)*5,'#28557345',.8);
 }
 for(let i=0;i<10;i++){c.save();c.translate(135+9*Math.sin(i*2.5)-9*i,665+27*i);c.rotate(.4+(i%2)*.33);dot(c,0,0,5,'#546e88',10);c.restore()}
 dot(c,380,595,89,'#4658748a',13);
 box(c);
 dot(c,147,618,80,'#4658748a',10);
 hero(c,151,619,1.94,t,'stand',1);
 const reach=ease(u/.42),fly=ease((u-.42)/.43),letGo=ease((u-.49)/.24);
 c.save();c.translate(166,459);c.rotate(-.2-.32*reach+1.7*letGo);
 path(c,'M-4 -14 Q15 -25 38 -17 L77 -14 L74 16 L17 21 Q-17 17 -4 -14Z','#344760','#16283b',2.5);
 path(c,'M61 -13V15M67 -13V15',null,'#e3b578',2);
 dot(c,83,0,17,'#a02738',15);dot(c,81,-12,7,'#d94742');c.restore();
 snow(c,t,92,1);
 c.restore();
 // Once it leaves the mitten the letter travels towards the lens and tears down its fold.
 c.save();
 c.translate(mix(234+43*reach,270,fly),mix(416-25*reach,455,fly)-Math.sin(fly*Math.PI)*124);
 c.rotate(mix(-.28+reach*.22,0,fly)+Math.sin(fly*Math.PI*2)*.54);
 const s=.36+fly*1.62;c.scale(s*(1-.4*Math.sin(fly*Math.PI)**2),s);
 const p=(...args)=>path(c,...args);
 p('M-103 -70H112V79H-103Z','#06162b60');
 p('M-108 -75H108V75H-108Z',gradient(c,-75,75,'#fff6dd','#edcf9a'),'#e7af62',.9);
 c.save();c.setLineDash([6,4]);p('M-103 -70H103V70H-103Z',null,red,1.6);c.restore();
 p('M-99 -66H99V66H-99Z',null,'#be8750',.55);
 c.fillStyle=red;c.textAlign='left';c.font='italic bold 23px Georgia';c.fillText('Noël',-85,-34);
 c.font='italic 11px Georgia';c.fillStyle=ink;c.fillText('To',-84,2);
 p('M-66 1H67 M-66 17H49',null,'#a97756',.6);
 p('M-60 -2q2 -12 6 -4t9 1q-2 5 8 2l13 -1',null,red,1.1);
 p('M51 -56H89V-24H51Z',red);flake(c,70,-40,14,ivory);
 p('M-98 47Q-43 31 12 51T98 33V65H-98Z','#375468');
 for(let i=0;i<13;i++){
  let x=-88+i*14,y=56+5*Math.sin(i),h=6+15*rnd(i+9);
  p('M'+(x-7)+' '+y+'l7 -'+h+'l7 '+h+'Z',i%3?ink:'#932332');
 }
 p('M-98 55Q-39 46 12 58T98 50V65H-98Z',ink);
 c.restore();
 snow(c,t,24,1.8);
}
