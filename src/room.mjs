import {hero,flake,star,glow,snow,rnd,ease,clamp} from './art.mjs'
import {town,house,fir,tower} from './city.mjs'

const B='#102039', M='#a32335', P='#f2e5cf', G='#e8b969', W='#fff2d4', D='#09182a'
const sin=Math.sin,cos=Math.cos
function begin(c,x,y,s=1,a=0,h=s){c.save();c.translate(x,y);c.rotate(a);c.scale(s,h)}
function rect(c,x,y,w,h,f) {c.fillStyle=f;c.fillRect(x,y,w,h)}
function path(c,d,f,l,w=1) {
 const p=new Path2D(d)
 if(f){c.fillStyle=f;c.fill(p)}
 if(l){c.strokeStyle=l;c.lineWidth=w;c.stroke(p)}
}
function oval(c,x,y,a,b,f,l,w=1) {
 c.beginPath(); c.ellipse(x,y,a,b,0,0,Math.PI*2)
 if(f){c.fillStyle=f;c.fill()}
 if(l){c.lineWidth=w;c.strokeStyle=l;c.stroke()}
}
function grad(c,x,y,w,h,...colors){
 const f=c.createLinearGradient(x,y,w,h)
 colors.forEach((s,i)=>f.addColorStop(i/(colors.length-1),s));return f
}
function tint(c,x,y,r,f,a){ c.save();c.globalAlpha*=a; glow(c,x,y,r,f);c.restore() }
function type(c,x,y,font,s,f){
 c.fillStyle=f;c.textAlign='center';c.font=font;c.fillText(s,x,y)
}
function leaf(c,x,y,s,a,f){
 begin(c,x,y,s,a)
 path(c,'M0 0Q-4 -8 -11 -10 Q-4 -12 -11 -23 Q-4 -22 0 -36 Q3 -24 10 -23 Q5 -18 11 -11 Q6 -11 0 0',f)
 path(c,'M0 -4Q-2 -17 0 -31 M0 -14L-7 -21 M0 -11L7 -19',null,'#e6c99069',.85)
 c.restore()
}
function sprig(c,x,y,s,a,lit=true){
 begin(c,x,y,s,a)
 for(let j=0;j<3;j++){
   begin(c,0,-j*16,1,(j-1)*.65)
   path(c,'M0 0 L0 -104',null,'#795135',3)
   for(let i=0;i<18;i++){
    const y=-5*i
    for(const m of [-1,1]){
     const len=18-i*.4+5*rnd(i+117*j+m)
     const shade=(lit?['#1b4a48','#286156','#366954','#49785b']:['#102f36','#163d3f','#1d4d49'])[Math.floor(rnd(i*6+44+m)*(lit?4:3))]
     path(c,'M0 '+y+'q'+(m*len*.6)+' 0 '+m*len+' -20 q'+(-m*len*.8)+' 8 '+(-m*len)+' 15Z',shade)
    }
   }
   c.restore()
 }
 for(let j=0;j<3;j++)leaf(c,7*j-8,-9,1.27,-1.55+1.36*j,['#36554a','#29705e','#1d493f'][j])
 for (let j=0;j<4;j++){
   const x=[-4,8,4,-10][j],y=[-23,-18,-8,-9][j]
   oval(c,x,y+2,7,7,'#611627');oval(c,x,y,6.7,6.7,j%2?'#d74336':'#b32032')
   oval(c,x-2.6,y-2.6,1.5,1.3,'#ffd8a2')
 }
 c.restore()
}
function desk(c,t){
 rect(c,-10,-10,560,980,grad(c,0,0,340,850,'#712a27','#60252d','#451728','#200f20'))
 for(let i=0;i<80;i++){
   const x=rnd(i)*560, y=rnd(i+5)*1040-60
   path(c,'M'+x+' '+y+' q-4 50 1 134',null,'#ef92631a',rnd(i+94)*1.6)
 }
 for(let i=0;i<100;i++){
   const x=540*rnd(i*123+9),y=960*rnd(i+93)
   if(i%7===0) star(c,x,y,4+rnd(i)*5,'#ffc88394',rnd(i))
   else oval(c,x,y,1.7,1.7,'#ffdf9b81')
 }
 for(let i=0;i<7;i++)flake(c,[31,433,493,144,47,350,178][i],[115,755,413,861,727,109,51][i],11+i*2,'#eac48995',i*.3)
 path(c,'M549 986Q302 782 398 743 C503 698 440 871 315 842 S51 769 -10 832',null,'#5e1826',9)
 path(c,'M549 981Q302 777 398 738 C503 693 440 866 315 837 S51 764 -10 827',null,'#cc333e',6)
 path(c,'M549 979Q302 775 398 736 C503 691 440 864 315 835 S51 762 -10 825',null,'#fe725b',1)
 sprig(c,-15,13,1.65,2.15,false);sprig(c,121,-8,1.6,1.86)
 sprig(c,527,17,1.8,3.7);sprig(c,544,170,1.25,3.7,false)
 sprig(c,13,927,1.52,.6);sprig(c,141,1001,1.7,.68,false)
 sprig(c,514,973,1.7,-.55)
 oval(c,99,168,86,76,'#371524a6')
 oval(c,84,154,77,73,'#79432e',G,2)
 oval(c,84,151,66,63,'#331924',G,2)
 oval(c,84,151,55,52,'#d98544')
 oval(c,84,143,55,51,'#ffd58e')
 oval(c,84,143,44,42,'#f4af5a',W,1.5)
 const a=2*sin(t*8)
 tint(c,86,135,240,'#ffb74e',.54+.03*a)
 begin(c,84,145,1,a*.055)
 path(c,'M0 0 C-31 -7 1 -32 5 -56 C4 -38 31 -8 0 0',W)
 path(c,'M0 -1 L-1 -15',null,'#8c3420',2)
 c.restore()
}
function frame(c,x,y,w,h,border,col){
 c.strokeStyle=col;c.lineWidth=border;c.strokeRect(x,y,w,h)
 for(const [xx,yy] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]) {
  oval(c,xx,yy,3.7,3.7,col)
  star(c,xx,yy,7.2,col,.3)
 }
}
function stamp(c){
 begin(c,370,340,1,.09)
 rect(c,-58,-62,116,124,'#a8a18b')
 rect(c,-58,-64,116,124,'#fff9e5')
 for(let i=0;i<14;i++){
  for(const s of [-1,1]){
   oval(c,s*58,i*9-60,2.35,2.35,'#cfc0a1')
   oval(c,i*8.7-56,s*62-2,2.35,2.35,'#cfc0a1')
  }
 }
 rect(c,-52,-57,104,110,M)
 frame(c,-48,-53,96,102,1.3,G)
 flake(c,0,0,44,W,0)
 for(let j=0;j<6;j++)star(c,37*sin(j*1.047+.52),37*cos(j*1.047+.52),3.5,G)
 c.restore()
 begin(c,293,348,1,-.23)
 c.globalAlpha*=.65
 oval(c,0,0,41,41,null,'#4a3842',2)
 oval(c,0,0,36,36,null,'#4a3842',1.1)
 type(c,0,-6,'bold 10px Georgia','D E C',B)
 type(c,0,21,'bold 26px Georgia','25',B)
 for(let i=0;i<4;i++)path(c,'M-93 '+(-18+11*i)+'q13 -7 26 0 t26 0',null,'#4a3842',1.55)
 c.restore()
}
function pine(c,x,y,s,col){
 begin(c,x,y,s)
 path(c,'M0 -76 L-14 -48 L-7 -51L-20 -32L-11 -35L-25 -15L-14 -19L-30 1Q-15 -2 -3 -4L-3 9L3 9L3 -4L30 1L15 -20L24 -16L10 -35L20 -32L6 -52L14 -48Z',col)
 for(let i=0;i<5;i++)oval(c,((i%2)*2-1)*i*3,-58+i*11,1.3,1.3,G)
 c.restore()
}
function card(c){
 for(let i=4;i>=1;i--)rect(c,44+i*4,232+i*4,451+i*2,470+i,'#190e1b35')
 for(let i=3;i>=0;i--)rect(c,43+i*1.7,226+i*3.3,454,470,i?'#ac7954':grad(c,60,260,490,670,'#fff6d8','#f2e6c8','#e8d7ae'))
 c.save(); c.beginPath();c.rect(53,236,434,450);c.clip()
 oval(c,334,593,69,69,'#c03936')
 path(c,'M43 647L157 579L210 594L266 538L377 605L445 535L498 548L498 715H43Z','#baa379')
 path(c,'M43 587L232 641L361 590L401 611L498 577L498 710H43Z','#768379')
 for(let i=0;i<=5;i++)pine(c,221+i*53,629-i*6,.57+.25*rnd(i),'#3e5e57')
 for(let j=0;j<3;j++){
   begin(c,221+j*59,651-j*13,.8)
   path(c,'M-35 0V-48L0 -75L35 -48V0Z','#852936')
   path(c,'M-43 -46L0 -84L44 -46L37 -43L0 -72L-36 -42Z',P)
   for(let k=-1;k<2;k++)rect(c,k*18-5,-39,10,16,'#ffce6f')
   c.restore()
 }
 path(c,'M39 614Q168 656 335 626T516 611V713H39Z',W)
 path(c,'M39 629 Q286 723 509 619V699H39Z','#89a8a1')
 pine(c,133,642,1.46,'#224c50');pine(c,444,624,1.79,B)
 pine(c,68,638,2.08,B);pine(c,393,649,.93,'#1e4649')
 path(c,'M40 651Q170 622 319 670T498 628L506 708H46Z',B)
 c.restore()
 frame(c,56,239,428,444,2.3,'#bb8241')
 frame(c,61,244,418,434,1,'#cd9b55')
 for(let j=0;j<4;j++)star(c,93+j*36,288,4,'#b0813d')
 stamp(c)
 type(c,157,359,'italic bold 52px Georgia','Noël',M)
 type(c,159,384,'11px Georgia','P A R   A V I O N',B)
 type(c,118,468,'italic 29px Georgia','To',B)
 path(c,'M151 473H434 M150 509H381',null,'#ac8558',1)
}
function hand(c,x,y,a,f=1){
 begin(c,x,y,f,a,1)
 path(c,'M-54 125L-39 83Q-77 48 -61 -1Q-44 -57 -8 -45Q16 -40 23 13Q44 -18 59 0Q73 23 37 63L26 88L51 138Z','#63182b')
 path(c,'M-51 118L-37 83Q-73 46 -56 -4Q-42 -50 -10 -43Q8 -39 19 24Q42 -15 54 1Q66 21 27 62L17 87L42 125Z','#b62537')
 for(let i=-2;i<=2;i++)flake(c,i*16-10,52,7,G)
 flake(c,-19,10,23,P,.7)
 rect(c,-55,85,94,34,P)
 path(c,'M-56 118L-101 435H96L38 118Z',B)
 for(let j=-49;j<37;j+=8)rect(c,j,87,1.1,30,'#c99a71')
 c.restore()
}
export function scene1(c,u,t){
 c.save()
 const q=1-ease(clamp(u/.81))
 begin(c,270+28*q,480+55*q,1+.22*q,-.075*q);c.translate(-270,-480)
 desk(c,t);card(c)
 hand(c,61,721,-.28,-1)
 const w=ease(clamp((u-.03)/.45)), k=ease(clamp((u-.48)/.22))
 const x=157+91*w, ink=v=>451-10*sin(v*6.283)*sin(v*3.1415)-5*sin(v*18.85)*sin(v*3.1415),y=ink(w)
 c.save();c.beginPath();c.rect(152,407,x-151,68);c.clip()
 let squiggle='M157 451';for(let j=1;j<=91;j++)squiggle+='L'+(157+j)+' '+ink(j/91);path(c,squiggle,null,M,2.3)
 c.restore();if(w>.985)oval(c,248,451,1+4*k,1+3*k,M)
 begin(c,x+60*k,y+34*k,1,-.84+k*.2)
 path(c,'M0 0L-16 39L-10 69H10L16 39Z','#c18d41',B,1.1)
 path(c,'M0 0L0 33 M-14 39Q0 60 14 39',null,B,1.2)
 oval(c,0,34,3,3,B)
 rect(c,-15,55,30,302,grad(c,-15,0,15,0,B,'#345560',D))
 for(const h of [54,60,80,295])rect(c,-15,h,30,3,G)
 hand(c,32,151,-.59)
 c.restore(); c.restore(); c.restore()
}
function chair(c,x,y,s){
 begin(c,x,y,s)
 for(const m of [-1,1]){
   rect(c,44*m-5,-39,10,208,'#491a27')
   rect(c,44*m-3,-39,4,208,'#b6613f')
   oval(c,44*m,-40,7,9,G)
 }
 path(c,'M-44 -32Q0 -78 44 -32V30Q0 13 -44 30Z','#672333','#d6965d',2)
 path(c,'M-40 -29Q0 -68 40 -29 M-40 22 Q0 8 40 22',null,'#e6ad6b',1)
 path(c,'M0 11C-6 4 -27 -10 -12 -19 Q-6 -22 0 -14Q6 -22 12 -19 C27 -10 6 4 0 11',B,G,1.5)
 for(let j=-1;j<=1;j++)rect(c,18*j-2,23,4,66,'#7b3b38')
 rect(c,-54,87,108,10,'#582039')
 rect(c,-54,82,108,7,'#b25b3e')
 c.restore()
}
function windowRoom(c,t,last){
 rect(c,0,0,540,960,grad(c,0,0,0,960,'#0a1529','#354359','#101731',D))
 const arch=new Path2D('M42 581V280A228 220 0 0 1 498 280L498 581Z')
 c.save();c.clip(arch)
 begin(c,30,-132,.90,0,.78)
 town(c,t);snow(c,t,115,1.25); c.restore()
 rect(c,0,0,540,580,'#2d609142')
 for(let i=0;i<3;i++){
  const x=140+i*130
  rect(c,x-7,0,15,594,B);rect(c,x-6,0,2,594,'#dbab75')
 }
 rect(c,0,270,540,13,B);rect(c,0,283,540,2,G)
 rect(c,0,444,540,13,B);rect(c,0,457,540,2,G)
 c.restore()
 c.lineWidth=23;c.strokeStyle='#0d182d';c.stroke(arch)
 c.lineWidth=2;c.strokeStyle='#c68f52';c.stroke(arch)
 rect(c,0,572,540,18,D);rect(c,0,570,540,4,G)
 for(const m of [1,-1]){
  begin(c,m===1?0:540,0,m,0,1)
  path(c,'M0 0H165Q151 247 24 397Q62 463 43 622H0Z','#5e293a')
  for(let i=0;i<4;i++)path(c,'M'+(76+i*24)+' 0 Q'+(63+24*i)+' 229 20 397 Q'+(32+12*i)+' 481 '+(21+7*i)+' 605',null,i===3?G:'#842d40',i===3?2:10)
  rect(c,0,390,36,11,G)
  sprig(c,0,10,1.9,2.3,false);sprig(c,107,10,1.35,1.79)
  c.restore()
 }
 for(let i=0;i<5;i++){
  const x=99+i*86, y=[268,185,116,219,290][i]
  begin(c,x,0,1,.033*sin(i+t*1.53))
  rect(c,0,0,1,y,'#fad596')
  tint(c,0,y,58,'#ffad53',.57)
  if(i%2)flake(c,0,y,23,P,t*.17)
  else star(c,0,y,17+7*sin(i),G)
  c.restore()
 }
 oval(c,258,730,342,93,'#21192a')
 oval(c,258,722,331,86,'#632132',G,1)
 for(let i=0;i<3;i++)oval(c,258,722,304-28*i,78-8*i,null,'#cb7754',2.5)
 for(let i=0;i<40;i++)star(c,258+285*cos(i*.1571),722+73*sin(i*.1571),5,G,i)
 tint(c,194,485,156,'#ffcc82',.42)
 chair(c,151,509,1.12);chair(c,last?325:384,510,1.12)
 hero(c,153,677,1.38,t,'sit')
}
function cup(c,x,y,s,t){
 begin(c,x,y,s)
 oval(c,4,37,78,55,'#3b101f99');oval(c,0,34,75,52,P,'#aa7943',2)
 oval(c,0,35,61,43,null,'#b97642',1.4)
 oval(c,53,15,19,16,null,P,9)
 path(c,'M-49 0Q-50 66 0 67Q50 66 49 0Z',grad(c,-48,0,50,0,'#dab581','#fff3ca','#b49279'))
 oval(c,0,0,49,36,W); oval(c,0,0,43,30,'#481f24')
 flake(c,0,48,13,M)
 let d='M0 0'
 for(let j=0;j<85;j++){
  const a=j*.28-t*2.9,r=j*.44
  d+=' L'+r*cos(a)+' '+r*.71*sin(a)
 }
 path(c,d,null,'#f6ae71b9',1.7)
 for(let j=0;j<3;j++){
  const a=sin(t*2.6+j)*25
  begin(c,(j-1)*20,-21,.9)
  path(c,'M0 0 q'+a+' -24 1 -48 t1 -44',null,'#fff4d374',2.6)
  c.restore()
 }
 c.restore()
}
export function scene4(c,u,t){
 c.save()
 const q=1-ease(u/.86)
 begin(c,270,480,1+.18*q);c.translate(-270,-480-44*q)
 windowRoom(c,t,false)
 path(c,'M-13 651Q243 503 555 614L558 982H-20Z',grad(c,0,600,0,960,'#a2413b','#642133','#251429'))
 path(c,'M-2 651Q243 502 555 612',null,G,3)
 for(let i=0;i<11;i++){
  path(c,'M'+(-680+i*145)+' 584 l530 437 m-26 0 l-530 -437',null,'#401c3656',8)
  path(c,'M'+(-680+i*145)+' 1021 l530 -437 m-26 0 l-530 437',null,'#ffc07426',6)
 }
 cup(c,124,671,.85,t)
 cup(c,330,625,1,t)
 sprig(c,533,779,1.35,-.83)
 c.restore();c.restore()
}
function cover(c){
 rect(c,50,265,456,453,'#170d1b99');rect(c,42,251,456,458,grad(c,48,251,499,717,'#bf333d','#91192f','#611b2b'))
 frame(c,54,263,432,434,1.7,G)
 frame(c,60,269,420,422,1,G)
 for(let j=0;j<12;j++)star(c,270+164*sin(j*.5236),480+166*cos(j*.5236),j%3?4:8,G,j)
 oval(c,270,479,174,176,null,'#f4c780a2')
 flake(c,270,380,54,G,.5)
 for(let j=0;j<3;j++){
  type(c,170+j*100,526,'bold 80px SimSun, "Noto Serif CJK SC", serif','圣诞结'[j],'#4b1428')
  type(c,168+j*100,522,'bold 80px SimSun, "Noto Serif CJK SC", serif','圣诞结'[j],P)
 }
 type(c,270,571,'italic 23px Georgia','Lonely Christmas',G)
 for(let i=0;i<4;i++)flake(c,i%2?438:102,i<2?309:651,27,G,.21+i*.1)
 path(c,'M148 601 Q273 590 347 607 C437 641 232 664 273 594 C302 561 326 646 238 632 Q187 627 201 605',null,G,2)
}
// The folded feet and the buildings above them turn at different rates.
function popUp(c,z,fold,t){
 const a=ease((z-.028)/.86);
 if(a<.001)return
 c.save()
 const b=690-48*a+30*fold, f=a*(1-ease(fold/.79))
 if(f>.0001){
  begin(c,270,b,1,0,f)
  path(c,'M-212 1Q-67 -25 206 -4L209 17L-208 19Z','#09183088')
  tower(c,-171,0,.68)
  for(const j of [-2,-1,0,1,2])house(c,j*58-13,5,.85,21+j)
  fir(c,139,-198,.57,t)
  path(c,'M-213 -5Q-164 -21 -54 1T213 -16V25H-213Z','#f4e7c3')
  path(c,'M-213 10Q-55 0 21 12T213 -2V28H-213Z','#8ca8a5')
  for(const [x,s] of [[-188,1.1],[-151,.6],[176,.82],[197,1.18]])pine(c,x,18,s,B)
  path(c,'M-213 14Q-159 -3 -55 18T213 5V29H-213Z','#143349')
  c.restore()
 }
 c.restore()
}
export function scene10(c,u,t){
 c.save()
 const z=ease((u-.29)/.45), fold=ease((u-.71)/.18)
 if(z>.0001)desk(c,t)
 else rect(c,0,0,540,960,D)
 if(fold<1){
  const scale=1-.212*z
  begin(c,270,480+228*fold,scale,0,(1-.555*z)*(1-.98*fold))
  c.translate(-270,-480)
  rect(c,-12,-15,581,1022,'#170d1ba6');rect(c,-18,-29,576,1018,P)
  c.save();c.beginPath();c.rect(0,0,540,960);c.clip()
  rect(c,0,0,540,960,B)
  begin(c,270,480,1,0,(1-fold*.92)*(1+.59*z))
  c.translate(-270,-480)
  windowRoom(c,t,true)
  const k=ease((u-.07)/.38)
  c.save();c.setLineDash([k*950,.01+1000]);c.lineCap='round'
  const thread='M44 561 Q12 647 33 675 C100 765 375 766 328 619 C310 581 299 663 352 622 Q377 590 325 609 Q303 620 352 663'
  path(c,thread,null,'#541529',7)
  path(c,thread,null,'#df3944',5)
  path(c,thread,null,'#fc8665',1)
  c.restore()
  const a=ease(u/.35)
  flake(c,220-44*a+18*sin(a*6.28),270+300*a,15-4*a,W,a*2.1)
  c.restore();c.restore();c.restore()
 }
 popUp(c,z,fold,t)
 if(fold>0){
  begin(c,0,709,1,0,fold)
  c.translate(0,-709);cover(c);c.restore()
 }
 if(u>.85){
  const a=ease((u-.85)/.145)
  flake(c,402+36*sin(a*5),117+206*a,19,W,a*2.6)
 }
 c.restore()
}

