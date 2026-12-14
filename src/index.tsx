import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill, Audio, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {draw} from './film.mjs';
import {width,height,fps,duration} from './timeline.mjs';

function surface(w:number,h:number){
 const el=document.createElement('canvas');el.width=w;el.height=h;return el;
}
const MusicVideo:React.FC<{noCaptions:boolean}>=({noCaptions})=>{
 const frame=useCurrentFrame();
 const canvas=useRef<HTMLCanvasElement>(null);
 useLayoutEffect(()=>{
  const c=canvas.current!.getContext('2d')!;
  draw(c,frame,surface,{noCaptions});
 },[frame,noCaptions]);
 return <AbsoluteFill style={{background:'#102039'}}>
  <canvas ref={canvas} width={width} height={height} style={{width:'100%',height:'100%'}}/>
  <Audio src={staticFile('music.wav')}/>
 </AbsoluteFill>;
};
const Root:React.FC=()=> <Composition id="ChristmasKnot" component={MusicVideo}
 width={width} height={height} durationInFrames={duration*fps} fps={fps}
 defaultProps={{noCaptions:false}}/>;
registerRoot(Root);
