import {createCanvas,Path2D} from '@napi-rs/canvas';
import {draw} from './src/film.mjs';
import {fps,beats,portals,width,height,duration} from './src/timeline.mjs';
import {mkdirSync,writeFileSync,existsSync} from 'node:fs';
import {spawn} from 'node:child_process';
import {once} from 'node:events';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
const root=fileURLToPath(new URL('.',import.meta.url));
globalThis.Path2D=Path2D;
const flags=process.argv.slice(2);
const preview=flags.includes('--preview'),stills=flags.includes('--stills');
const options={clean:flags.includes('--clean'),noCaptions:flags.includes('--no-captions')};
const size=(preview||stills) ? .5 : 1;
const canvas=createCanvas(width*size,height*size),ctx=canvas.getContext('2d');
const frame=(f)=>{draw(ctx,f,createCanvas,options);return canvas};
const qa=join(root,'qa');
const full=duration*fps;
if(stills){
 mkdirSync(qa,{recursive:true});
 const cols=6,rows=portals.length;
 const stages=createCanvas(5*342,2*608),ss=stages.getContext('2d');
 for(let i=0;i<10;i++){
  const f=Math.round((beats[i]+(beats[i+1]-beats[i])*(i===9?.93:i===2?.66:.44))*fps);
  ss.drawImage(frame(f),i%5*342,Math.floor(i/5)*608,342,608);
 }
 writeFileSync(join(qa,'scenes.jpg'),stages.toBuffer('image/jpeg',95));
 const board=createCanvas(162*cols,288*rows),b=board.getContext('2d');
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){
  const f=Math.round((beats[i+1]-portals[i][4]*(1-[.25,.48,.61,.73,.85,1.04][j]))*fps);
  b.drawImage(frame(f),j*162,i*288,162,288);
 }
 writeFileSync(join(qa,'gates.jpg'),board.toBuffer('image/jpeg',95));
 console.log('Saved qa/scenes.jpg and qa/gates.jpg');
}else{
 const start=Date.now();
 const dst=process.env.OUTPUT||join(root,preview?'preview.mp4':'ChristmasKnot.mp4');

 const ffmpeg=process.env.FFMPEG||'ffmpeg';
 const music=join(root,'public','music.wav');
 if(!existsSync(music))throw Error('Missing public/music.wav');
 const ff=spawn(ffmpeg,['-y','-nostdin','-loglevel','error','-f','rawvideo','-pixel_format','rgba','-video_size',canvas.width+'x'+canvas.height,'-framerate',String(fps),'-i','pipe:0','-i',music,'-map','0:v:0','-map','1:a:0','-map_metadata','-1','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-crf',preview?'21':'19','-preset',preview?'veryfast':'medium','-threads','6','-c:a','aac','-b:a','192k','-t',String(duration),'-movflags','+faststart',dst],{stdio:['pipe','inherit','inherit']});
 const done=once(ff,'close');
 ff.stdin.on('error',e=>{if(e.code!=='EPIPE')console.error(e)});
 for(let i=0;i<full;i++){
  if(ff.exitCode!==null)break;
  const buf=Buffer.from(frame(i).data());
  if(!ff.stdin.write(buf))await once(ff.stdin,'drain');
  if(i%72===0)console.log(i+'/'+full,((Date.now()-start)/1000).toFixed(1)+'s');
 }
 ff.stdin.end();const [code]=await done;
 if(code)throw Error('FFmpeg failed with exit code '+code);
 console.log('Encoded',dst,'in',(Date.now()-start)/1000,'s');
}

