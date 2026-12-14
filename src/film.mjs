import {PerspectiveCamera, Vector3} from 'three';
import {scene1,scene4,scene10} from './room.mjs';
import {scene2,scene3,scene7} from './city.mjs';
import {scene5,scene6,scene9} from './ribbon.mjs';
import {scene8} from './post.mjs';
import {beats,portals,cues,fps} from './timeline.mjs';
import {clamp,ease,mix,rnd,flake,star,dot,path,glow,gradient,TAU} from './art.mjs';

const acts=[scene1,scene2,scene3,scene4,scene5,scene6,scene7,scene8,scene9,scene10];
const {sin,cos,PI}=Math;
const interp=(a,b,x)=>ease((x-a)/(b-a));
const paths=new Map();
const paperEdge={
 ice:['#ffebc6','#91bbca','#234766'],
 star:['#f5c67c','#ffefb2','#b16b41'],
 arch:['#ffcc7d','#a02c39','#421732'],
 spiral:['#914832','#f2bd79','#391e29'],
 loop:['#b21c34','#f09051','#811c39'],
 knot:['#cf3c36','#ffc36d','#803032'],
 slot:['#e8a45b','#991c33','#201a2d'],
 tear:['#ffeac4','#fffcde','#b78a64'],
 memory:['#efdba9','#d49257','#734341']
};
function aperture(kind){
 if(paths.has(kind))return paths.get(kind);
 const p=new Path2D();
 if(kind==='ice'||kind==='star'){
  const n=kind==='ice'?6:5;
  for(let i=0;i<2*n;i++){
   let r=(kind==='ice'?(i%2?9:12):(i%2?12:26)),a=i*PI/n;
   p.lineTo(sin(a)*r,-cos(a)*r);
  }
 }else if(kind==='arch'){
  p.moveTo(-40,54);p.lineTo(-40,-14);p.arc(0,-14,40,PI,TAU);p.lineTo(40,54);
 }else if(kind==='slot'){
  p.rect(-40,-24,80,48)
 }else if(kind==='memory'){
  const fig=new Path2D('M-10 -35 C-34 -44 -19 -77 1 -71 Q23 -72 22 -53 Q22 -41 12 -34 L24 -25 L29 5 L19 8 L15 -11 L19 25 L15 27 L16 69 L4 69 L0 31 L-5 69 L-18 69 L-15 25 L-24 25 L-15 -13 L-37 4 L-43 -2 L-25 -26Z');paths.set(kind,fig);return fig;
 }else if(kind==='tear'){
  for(let j of [1,-1])for(let i=-18;i<=18;i++){
   let y=j*i*8, jag=rnd(i+61+j*67)*10;
   p.lineTo(sin(y*.039)*5+j*(19+jag+Math.abs(y)*.08),y);
  }
 }else if(kind==='knot'){
  p.moveTo(0,-40);p.bezierCurveTo(21,-39,57,16,33,32);p.bezierCurveTo(17,43,-32,38,-38,23);p.bezierCurveTo(-48,8,-19,-40,0,-40);
 }else p.ellipse(0,0,kind==='spiral'?31:39,kind==='spiral'?21:39,0,0,TAU);
 p.closePath();paths.set(kind,p);return p;
}
// Track the vanishing point in camera space, including the roll of the paper plane.
const lens=new PerspectiveCamera(2*Math.atan(480/700)*180/PI,540/960,.1,5000);
const point=new Vector3();
function cameraRig(c,x,y,scale,roll,dx=270,dy=480){
 lens.position.set(x,-y,700/scale);lens.rotation.z=roll;lens.updateMatrixWorld(true);
 point.set(0,0,0).project(lens);
 c.translate(dx+270*point.x,dy-480*point.y);c.rotate(roll);c.scale(scale,scale);
}
function drawScene(c,i,t){
 const u=clamp((t-beats[i])/(beats[i+1]-beats[i]));
 c.save();const k=sin(PI*u)**2;
 c.translate(270,480);c.scale(1+.025*k,1+.025*k);c.translate(-270,-480);
 acts[i](c,u,t);c.restore();
}
function handover(c,i,t,q){
 const [x,y,kind,angle,len,nx,ny]=portals[i];
 const p=aperture(kind), shades=paperEdge[kind];
 const dive=interp(.0,1,q);
 const z=1+8.5*dive**2.4, bank=angle*interp(.22,1,q);
 const dx=mix(x,270,interp(.00,.88,q)),dy=mix(y,480,interp(.0,.86,q));
 const reveal=interp(.32,.97,q);
 const trans=kind==='tear'?interp(.42,.92,q):1;
 // Keep the lens inside the old paper even while banking.
 const bound=Math.max(1,dx/x,(540-dx)/(540-x),dy/y,(960-dy)/(960-y));
 const safeZ=Math.max(z,bound+.003)+Math.abs(sin(bank))*2.5;
 const magnify=kind==='ice'?76:kind==='star'?60:kind==='memory'?44:kind==='loop'?20:kind==='arch'?17:kind==='knot'?27:36;
 const rimZ=(.2+.8*interp(.32,.59,q))*safeZ+(magnify-9.5)*interp(.56,1,q)**2;
 const sx=rimZ*trans, sy=kind==='tear'?rimZ*(.02+.98*interp(.32,.6,q)):rimZ;
 const rimAngle=bank+(kind==='spiral'?reveal*2.3:0);
 if(q<.997){
  c.save();cameraRig(c,x,y,safeZ,bank,dx,dy);
  drawScene(c,i,t);c.restore();
 }
 if(q<=.32||sx<.001)return;
 // A stack of paper bevels passes by, with live imagery inside, never a black wipe.
 c.save();c.translate(dx,dy);c.rotate(rimAngle);c.scale(sx,sy);
 c.save();
 const edge=clamp((q-.32)*8);
 c.globalAlpha=edge;
 c.lineJoin='round';
 for(let [w,clr] of [[5.4,'#0b0b2277'],[4,shades[0]],[2.2,shades[1]],[.8,shades[2]]]){
  c.lineWidth=w;c.strokeStyle=clr;c.stroke(p);
 }
 c.restore();
 c.clip(p);
 c.scale(1/sx,1/sy);c.rotate(-rimAngle);c.translate(-dx,-dy);
 const remain=1-interp(.42,1,q);
 const align=remain**1.6;
 const rr=-.16*angle*remain;
 const inZoom=1+remain*(kind==='memory'?2.4:kind==='slot'?1.5:.52)+Math.abs(sin(rr))*2.1;
 cameraRig(c,270+(nx-270)*align,480+(ny-480)*align,inZoom,rr,dx,dy);
 drawScene(c,i+1,t);
 c.restore();
}
let texture=null;
function paper(make){
 if(texture)return texture;
 const w=1080,h=1920;
 texture=make(w,h);
 const c=texture.getContext('2d'), bytes=c.createImageData(w,h);
 let s=0x71e82125;
 const r=()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296};
 for(let i=0;i<w*h;i++){
  let k=i*4,g=r()+r()+r()-1.5;
  bytes.data[k]=g>0?255:29;bytes.data[k+1]=g>0?243:16;bytes.data[k+2]=g>0?202:12;bytes.data[k+3]=Math.min(45,Math.abs(g)*21)
 }
 c.putImageData(bytes,0,0);
 for(let i=0;i<24000;i++){
  let x=w*r(),y=h*r(),a=r()*TAU,l=2+r()*12;
  c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+l*.45*cos(a+.4),y+l*.45*sin(a+.4),x+l*cos(a),y+l*sin(a));
  c.strokeStyle=r()<.5?'#29152a12':'#fff5c918';c.lineWidth=.35+r()*.9;c.stroke();
 }
 let shade=c.createRadialGradient(w*.51,h*.45,240,w*.51,h*.45,1170);
 shade.addColorStop(0,'#04122a00');shade.addColorStop(.72,'#06112a0d');shade.addColorStop(1,'#08061975');
 c.fillStyle=shade;c.fillRect(0,0,w,h);
 return texture;
}
function subtitle(c,t){
 c.save();c.globalAlpha=1-interp(41.84,42.35,t);
 c.fillStyle=gradient(c,676,960,'#09183100','#07152c45','#04102780','#08132b50');
 c.fillRect(0,676,540,284);c.restore();
 const cue=cues.find(([a,b])=>a<=t&&t<b);
 if(!cue)return;
 const [a,b,text]=cue,en=/^[A-Z]/.test(text),entrance=interp(a,a+.22,t),exit=1-interp(b-.19,b,t);
 const alpha=entrance*exit;
 c.save();c.globalAlpha=alpha;
 c.translate(270,823+(1-entrance)*8);
 c.textAlign='center';c.textBaseline='middle';
 c.font=en?'italic 29px Georgia, serif':'bold 27px "SimSun", "Songti SC", "Noto Serif CJK SC", serif';
 const spacing=en?0:3.1;
 const words=en?[text]:[...text];
 for(let i=0;i<words.length;i++){
  const x=en?0:(i-(words.length-1)*.5)*(27+spacing);
  const pos=interp(a+i*.019,a+.25+i*.019,t);
  c.save();c.globalAlpha*=pos;c.translate(x,(1-pos)*6);
  c.fillStyle='#122039';c.fillText(words[i],1.1,2.1);
  c.lineJoin='round';c.strokeStyle='#10112475';c.lineWidth=1.6;c.strokeText(words[i],0,0);
  c.fillStyle='#fff4d9';c.fillText(words[i],0,0);c.restore();
 }
 const f=(t-a)/(b-a);
 for(const m of [-1,1]){
  c.save();c.scale(m,1);
  path(c,'M9 34 Q33 32 62 34',null,'#f4c17d',.82);
  dot(c,66,34,1.2,'#ffcf87');c.restore();
 }
 star(c,0,34,5.1,'#ffce82',f*PI*.4);c.restore()
}
export function draw(c,frame,makeCanvas,options={}){
 const t=clamp(frame,0,1079)/fps;
 let i=0;while(i<9&&beats[i+1]<=t)i++;
 c.save();c.scale(c.canvas.width/540,c.canvas.height/960);
 c.fillStyle='#0c1930';c.fillRect(0,0,540,960);
 const timeLeft=beats[i+1]-t,travel=portals[i]?.[4]||0;
 if(timeLeft<travel)handover(c,i,t,1-timeLeft/travel);
 else drawScene(c,i,t);
 if(!options.clean)c.drawImage(paper(makeCanvas),0,0,540,960);
 if(!options.noCaptions)subtitle(c,t);
 c.restore();
}
