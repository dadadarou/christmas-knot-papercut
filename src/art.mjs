/** All drawings are in 540 × 960 paper units. */
export const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
export const ease=x=>(x=clamp(x),x*x*(3-2*x));
export const mix=(a,b,x)=>a+(b-a)*x;
export const rnd=x=>{let k=Math.sin(x*27.1351+4.173)*43875.374;return k-Math.floor(k)};
export const TAU=Math.PI*2;
export function path(c,d,fill,stroke,w=1){
 const p=typeof d==='string'?new Path2D(d):d;
 if(fill){c.fillStyle=fill;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
 return p;
}
export function dot(c,x,y,r,fill,ry=r) {
 c.beginPath();c.ellipse(x,y,r,ry,0,0,TAU);c.fillStyle=fill;c.fill();
}
export function gradient(c,y0,y1,...stops){
 const g=c.createLinearGradient(0,y0,0,y1);stops.forEach((s,i)=>g.addColorStop(i/(stops.length-1),s));return g;
}
export function glow(c,x,y,r,color) {
 const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,color);g.addColorStop(.21,color+'83');g.addColorStop(.54,color+'2d');g.addColorStop(1,color+'00');
 c.fillStyle=g;c.fillRect(x-r,y-r,r*2,r*2);
}
export function star(c,x,y,r,color,rot=0){
 c.beginPath();
 for(let i=0;i<10;i++){let a=rot+i*Math.PI/5,d=r*(i%2?.438:1);c.lineTo(x+Math.sin(a)*d,y-Math.cos(a)*d)}
 c.closePath();c.fillStyle=color;c.fill()
}
let ice;
function iceStencil(){
 let p=new Path2D();
 for(let j=0;j<6;j++){
  let a=j*Math.PI/3,cs=Math.cos(a),sn=Math.sin(a);
  const line=(x,y,m=false)=>p[m?'moveTo':'lineTo'](cs*x+sn*y,sn*x-cs*y);
  line(-.035,.19,true);line(-.035,.86);line(0,1);line(.035,.86);line(.035,.19);p.closePath();
  for(let f of [-1,1]){
   for(let [y,d] of [[.33,.23],[.57,.172],[.74,.11]]){
    line(0,y,true);line(f*d,y+d*.89);line(f*d,y+d*1.23);line(0,y+.08);p.closePath()
   }
   line(0,.156,true);line(f*.184,.288);line(f*.184,.369);line(0,.21);p.closePath()
  }
 }
 return p;
}
export function flake(c,x,y,r,color,rot=0){
 ice??=iceStencil(); c.save();c.translate(x,y);c.rotate(rot);c.scale(r,r);c.fillStyle=color;c.fill(ice);c.restore();
}
export function snow(c,t,count=70,scale=1){
 c.save();const base=c.globalAlpha;
 for(let j=0;j<count;j++){
  const a=rnd(j+12),y=(rnd(242+j)*1100+(10+43*a)*t*scale)%1100-70;
  const x=620*rnd(574+j)-40+Math.sin(t*.62+j*3+y*.007)*(10+30*a);
  const r=(.6+2.55*a*a)*scale;c.globalAlpha=base*(.34+.58*a);
  if(j%17===0)flake(c,x,y,r*2.25,'#fff6d8',t*.37+j);
  else{c.translate(x,y);c.rotate(j+t*(.38+a));c.fillStyle='#fff9e5';c.fillRect(-r,-r*.54,r*2,r*1.08);c.rotate(-j-t*(.38+a));c.translate(-x,-y)}
 }
 c.restore();
}
export function hero(c,x,y,s,t,pose='stand',face=1){
 const clock=Math.floor(t*12)/12, step=pose==='walk'?Math.sin(clock*7.8):0,sitting=pose==='sit';
 c.save(); c.translate(x,y);c.scale(s*face,s);c.lineJoin='round';c.lineCap='round';
 const p=(...args)=>path(c,...args);
 const leg=(off,rot,front)=>{
  c.save();c.translate(off,-46);c.rotate(rot);
  p('M-7 -5 L7 -4 L5 35 L-6 35Z',front?'#25304a':'#101b31','#101930',1.4);
  p('M-7 30 L6 30 Q6 37 13 38 Q21 42 18 45 L-8 45Z','#15192f','#0b162d',1.4);
  p('M-7 43 L17 43',null,'#a97359',1.3);c.restore();
 }
 if(sitting){
  c.translate(0,26);
  for(let j=0;j<2;j++){
   c.save();c.translate(10*j,0);
   p('M-6 -78 L32 -81 Q42 -81 41 -73 L39 -38 L26 -38 L23 -65 L-3 -63Z',j?'#27344e':'#101b30','#101c33',1);
   p('M25 -41 L40 -42 Q40 -35 51 -33 L54 -28 L25 -28Z','#14182a','#0c182d',1.4);p('M25 -28 L54 -28',null,'#a8785f',1.6);c.restore();
  }
 }else{leg(-6,step*.52+.11,false);leg(6,-step*.53-.08,true);c.translate(0,-Math.abs(step)*3)}
 c.translate(0,sitting?-20:0);
 const wave=6*Math.sin(clock*3.3);
 p('M-12 -103 Q-39 '+(-98+wave)+' -53 -91 T-89 '+(-98-wave)+' L-84 '+(-87-wave)+' L-90 '+(-81-wave)+' Q-68 -70 -49 '+(-77+wave)+' Q-28 -89 -13 -87Z','#8d1d31','#742338',.8);
 p('M-13 -99 C-39 '+(-110-wave)+' -52 '+(-71+wave)+' -84 '+(-88+wave)+' L-80 '+(-79+wave)+' L-84 '+(-73+wave)+' C-48 '+(-62+wave)+' -36 -91 -12 -88Z','#ce3c3d','#931e2c',1);
 p('M-78 '+(-85+wave)+' L-76 '+(-73+wave)+' M-74 '+(-84+wave)+' L-72 '+(-72+wave),null,'#eda45b',1.35);
 c.save();c.translate(1,-91);c.rotate(sitting?-.52:-step*.48);
 p('M-7 -3 Q15 -10 22 13 L24 35 L7 38 L-8 9Z','#16253d','#112039',1.3);
 dot(c,17,36,7,'#aa2b37',8);c.restore();
 const coat=gradient(c,-103,-36,'#455776','#213550','#17253d');
 p(sitting?'M-15 -101 Q8 -106 17 -86 L29 -53 Q8 -39 -22 -44 Q-27 -61 -15 -101Z':'M-15 -101 Q6 -105 16 -89 L25 -44 Q3 -36 -27 -43 Q-20 -69 -15 -101Z',coat,'#101c33',1.6);
 p('M10 -92 L15 -47 M-21 -47 Q1 -42 20 -48',null,'#6b747d',1);
 for(let i=0;i<4;i++)dot(c,10.5+1.2*i,-83+i*10.5,1.8,'#edbd77');
 c.save();c.translate(-10,-87);c.rotate(sitting?-.84:.17+step*.49);
 p('M-8 1 Q-1 -10 6 -2 L10 26 L-6 29 Q-12 15 -8 1Z','#364962','#12233c',1.4);
 p('M-6 24 L9 22',null,'#7b8183',1.6);dot(c,2,33,7.1,'#b92c39',8);dot(c,8,31,3,'#cf3f40',4);c.restore();
 c.save();c.translate(1,-107);c.rotate(.13+Math.sin(clock*.9)*.036+(sitting?.16:0));
 p('M-19 -9 C-21 -35 18 -33 20 -18 L20 -12 L24 -7 L19 -6 Q18 6 4 5 L-8 3Z','#f0b882','#532b34',1);
 p('M-19 -24 Q-6 -36 20 -24 L18 -14 L8 -18 L5 -14 L0 -17 L-5 -6 L-4 4 L-15 3 L-14 -2 L-20 1 Q-26 -15 -19 -24Z','#241e31');
 dot(c,13,-8,1.65,'#251e2a',2.2);dot(c,9,-3,3.5,'#d97a60',1.7);dot(c,-4,-5,4.5,'#d49369',4.5);
 p('M-25 -18 Q-27 -39 -7 -41 Q11 -43 21 -22Z','#a82b37','#65233a',1);
 dot(c,-12,-42,6.7,'#f1d49a');
 p('M-25 -26 Q-12 -26 20 -25 L22 -15 Q-5 -21 -26 -15Z','#cc3c40','#7f2336',1);
 p('M-24 -20 Q-3 -24 21 -19',null,'#ffca7c',1.5);
 for(let j=-18;j<=9;j+=6)p('M'+j+' -29 l3 -4 l3 4',null,'#ebb568',1.15);
 c.restore();
 p('M-19 -105 Q1 -99 17 -106 L19 -95 Q-1 -86 -20 -95Z','#d1373d','#812238',1.1);
 p('M-17 -99 Q0 -92 17 -100',null,'#f07b55',1.3);c.restore();
}
