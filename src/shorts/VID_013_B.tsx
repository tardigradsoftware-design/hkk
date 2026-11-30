import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, staticFile, useCurrentFrame } from 'remotion';
import '@fontsource/caveat/700.css';
import { AUDIO, BEAT_STARTS, DURATION, FPS, SCRIPT, s, WORDS, WORD_STARTS, beat } from './beats_013';

const P={paper:'#FDFDF8',grid:'rgba(70,120,200,.15)',major:'rgba(70,120,200,.25)',ink:'#1D3A8A',red:'#E03131',green:'#2F9E44',black:'#1A1A1A',hi:'rgba(255,224,102,.85)'};
const SW=1080,SH=1300,WW=2160,WH=6500,clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const ease=Easing.bezier(.65,0,.35,1);
const pr=(f:number,a:number,d=12)=>interpolate(f,[a,a+d],[0,1],{...clamp,easing:Easing.out(Easing.quad)});
const pos=(k:number)=>({x:(Math.floor(k/2)%2===0?k%2:1-k%2)*SW,y:Math.floor(k/2)*SH});
const stationAt=(f:number)=>{let k=0;for(let i=1;i<BEAT_STARTS.length;i++)if(f>=s(BEAT_STARTS[i]))k=i;return k;};
const hand=(x:number,y:number,text:string,p:number,size=76,color=P.ink,rotate=-2,highlight=false)=> <div style={{position:'absolute',left:x,top:y,whiteSpace:'nowrap',transform:`rotate(${rotate}deg)`,fontFamily:'Caveat, cursive',fontWeight:700,fontSize:size,lineHeight:1,color,clipPath:`inset(-18% ${(1-p)*100}% -18% -4%)`}}>{highlight&&<i style={{position:'absolute',zIndex:-1,left:-8,right:-8,top:'48%',height:'45%',borderRadius:8,background:P.hi,transform:'rotate(-2deg)'}}/>}{text}</div>;
const line=(x1:number,y1:number,x2:number,y2:number,color=P.ink,w=6)=> <path d={`M${x1} ${y1} Q${(x1+x2)/2+4} ${(y1+y2)/2-5} ${x2} ${y2}`} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={0}/>;
const circ=(x:number,y:number,r:number,color=P.ink)=> <circle cx={x} cy={y} r={r} fill="none" stroke={color} strokeWidth={7} strokeDasharray="4 2"/>;
const Ink:React.FC<{children:React.ReactNode;at:number;f:number;color?:string;w?:number}> = ({children,at,f,color=P.ink,w=7})=>{const p=pr(f,at,16);return <g opacity={p} stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" fill="none" style={{strokeDasharray:1,strokeDashoffset:1-p}}>{children}</g>};
const Svg:React.FC<{children:React.ReactNode}> = ({children})=><svg width={SW} height={SH} style={{position:'absolute',inset:0,overflow:'visible'}}>{children}</svg>;
type StationProps={f:number};
const Stations:React.FC<StationProps>=({f})=>{
 const a=(n:number)=>s(BEAT_STARTS[n]);
 const panel=(k:number,children:React.ReactNode)=><div style={{position:'absolute',left:pos(k).x,top:pos(k).y,width:SW,height:SH}}>{children}</div>;
 return <>
  {panel(0,<>{hand(90,90,'İnternetten aldın…',pr(f,a(0),14),90,P.black)}<Svg><Ink at={a(0)+4} f={f}><path d="M220 350 L400 230 L580 350 L580 620 L220 620 Z M400 230 L400 620 M220 350 L580 350"/>{line(270,410,360,410)}{line(440,410,530,410)}</Ink></Svg></>)}
  {panel(1,<><Svg><Ink at={a(1)} f={f} color={P.red}><path d="M650 480 L780 480 M740 440 L780 480 L740 520"/></Ink><Ink at={a(1)+3} f={f} color={P.green}><path d="M840 370 L1010 370 L1010 580 L840 580 Z"/>{circ(925,475,42,P.green)}</Ink></Svg>{hand(260,650,'Kutuyu açtın…',pr(f,a(1),12),78)}{hand(830,620,'✓',pr(f,a(1)+4,8),100,P.green,0)}</>)}
  {panel(2,<>{hand(100,95,'Satıcı “açılmış!”',pr(f,a(2),12),74,P.black)}<Svg><Ink at={a(2)+4} f={f} color={P.red}><path d="M200 330 Q280 240 390 330 L390 500 Q280 580 200 500 Z M390 420 L470 420"/>{line(250,380,350,380,P.red,5)}{line(250,440,320,440,P.red,5)}</Ink></Svg></>)}
  {panel(3,<><Svg><Ink at={a(3)} f={f}><path d="M570 350 L820 350 M770 300 L820 350 L770 400"/></Ink><Ink at={a(3)+4} f={f} color={P.green}><path d="M870 300 L1030 300 L1030 540 L870 540 Z M900 400 L940 445 L1005 365"/></Ink></Svg>{hand(175,610,'İade yok mu?',pr(f,a(3)+1,12),78,P.red)}{hand(650,620,'Hakkın var!',pr(f,a(3)+6,12),82,P.green,1,true)}</>)}
  {panel(4,<>{hand(80,100,'Kanun: 6502',pr(f,a(4),14),90,P.black)}<Svg><Ink at={a(4)+4} f={f}><path d="M250 300 L820 300 L820 720 L250 720 Z M330 400 L730 400 M330 500 L730 500 M330 600 L630 600"/></Ink><Ink at={a(4)+12} f={f} color={P.red}><path d="M400 690 L690 400"/></Ink></Svg>{hand(340,330,'6502',pr(f,a(4)+6,10),100,P.ink,0)}{hand(340,745,'Tüketici Kanunu',pr(f,a(4)+10,12),68,P.red)}</>)}
  {panel(5,<>{hand(80,100,'14 gün içinde',pr(f,a(5),14),96,P.black,0,true)}<Svg><Ink at={a(5)+8} f={f} color={P.red}><circle cx="540" cy="520" r="230"/><path d="M540 340 L540 520 L680 590"/></Ink><Ink at={a(5)+14} f={f} color={P.green}><path d="M300 800 L780 800 M720 750 L780 800 L720 850"/></Ink></Svg>{hand(410,410,'14',pr(f,a(5)+10,10),170,P.red,0)}{hand(365,635,'gün',pr(f,a(5)+16,10),86,P.ink,0)}</>)}
  {panel(6,<>{hand(80,100,'Gerekçe gerekmez',pr(f,a(6),14),82,P.black)}<Svg><Ink at={a(6)+4} f={f}><path d="M210 350 L860 350 L860 700 L210 700 Z M300 440 L770 440 M300 530 L770 530"/></Ink><Ink at={a(6)+10} f={f} color={P.green}><path d="M390 590 L490 650 L700 480"/></Ink></Svg>{hand(300,400,'CAYMA HAKKI',pr(f,a(6)+8,14),84,P.green,0,true)}</>)}
  {panel(7,<>{hand(80,100,'Kutuyu açmak',pr(f,a(7),12),90,P.black)}<Svg><Ink at={a(7)+4} f={f} color={P.red}><path d="M280 340 L800 340 L800 680 L280 680 Z M350 420 L730 600 M730 420 L350 600"/></Ink><Ink at={a(7)+10} f={f} color={P.green}><path d="M860 510 L970 510 M930 470 L970 510 L930 550"/></Ink></Svg>{hand(305,730,'hakkını bitirmez!',pr(f,a(7)+10,12),82,P.green,0,true)}</>)}
  {panel(8,<>{hand(90,100,'Yorumlara yaz:',pr(f,a(8),12),84,P.black)}<Svg><Ink at={a(8)+4} f={f} color={P.red}><path d="M250 330 L850 330 L850 650 L250 650 Z"/>{line(340,560,760,560,P.red,8)}</Ink></Svg>{hand(360,410,'İADE',pr(f,a(8)+10,12),150,P.red,0)}</>)}
  {panel(9,<>{hand(60,80,'Rehber burada',pr(f,a(9),14),94,P.black,0,true)}<Svg>{[0,1,2].map(i=><Ink key={i} at={a(9)+i*3} f={f} color={P.green}><path d={`M170 ${300+i*180} L260 ${390+i*180} L380 ${260+i*180}`}/></Ink>)}<Ink at={a(9)+8} f={f}><path d="M430 300 L920 300 M430 480 L920 480 M430 660 L920 660"/></Ink></Svg>{hand(450,310,'Başvurunu yap',pr(f,a(9)+4,14),74,P.ink)}{hand(450,490,'Cayma hakkını kullan',pr(f,a(9)+8,14),70,P.ink)}</>)}
 </>;
};

const cues=[
 ...BEAT_STARTS.slice(1).map((word)=>({at:Math.max(0,s(word)-5),name:'whoosh',len:11,volume:.16})),
 ...[0,4,12,20,25,33].map((word)=>({at:s(word)+3,name:'scribble',len:8,volume:.2})),
 ...[7,16,28].map((word)=>({at:s(word)+2,name:'marker',len:9,volume:.16})),
 {at:s(34),name:'tick',len:4,volume:.18},
 {at:DURATION-72,name:'slap',len:7,volume:.24},
 {at:DURATION-58,name:'chime',len:17,volume:.18},
];

export const VID013B:React.FC=()=>{
 const f=useCurrentFrame();
 const k=stationAt(f), start=k===0?-12:beat(k).from-8;
 const t=interpolate(f,[start,start+19],[0,1],{...clamp,easing:ease});
 const p0=pos(Math.max(0,k-1)),p1=pos(k);
 const end=interpolate(f,[DURATION-80,DURATION-48],[0,1],{...clamp,easing:Easing.out(Easing.quad)});
 const localCx=p0.x+(p1.x-p0.x)*t+SW/2,localCy=p0.y+(p1.y-p0.y)*t+620;
 const cx=localCx+(WW/2-localCx)*end,cy=localCy+(WH/2-localCy)*end;
 const zoom=1-end*.71;
 const captions=WORDS;
 const wi=WORD_STARTS.reduce((last,at,i)=>f>=at?i:last,0);
 const pageStart=Math.floor(wi/4)*4;
 return <AbsoluteFill style={{background:'#ECEDEA',overflow:'hidden'}}>
  <div style={{position:'absolute',width:WW,height:WH,transformOrigin:'0 0',transform:`translate(${540-cx*zoom}px,${960-cy*zoom}px) scale(${zoom})`}}>
   <div style={{position:'absolute',inset:-300,backgroundColor:P.paper,backgroundImage:`linear-gradient(${P.major} 2px,transparent 2px),linear-gradient(90deg,${P.major} 2px,transparent 2px),linear-gradient(${P.grid} 1px,transparent 1px),linear-gradient(90deg,${P.grid} 1px,transparent 1px)`,backgroundSize:'240px 240px,240px 240px,48px 48px,48px 48px'}}/>
   <div style={{position:'absolute',left:40,top:-300,bottom:-300,width:3,background:'rgba(224,49,49,.35)'}}/>
   <Stations f={f}/>
  </div>
  <div style={{position:'absolute',left:46,right:46,bottom:170,minHeight:150,padding:'24px 26px',background:'rgba(253,253,248,.97)',border:`3px solid ${P.ink}`,borderRadius:24,boxShadow:'6px 8px 0 rgba(29,58,138,.18)',display:'flex',flexWrap:'wrap',justifyContent:'center',alignItems:'center',gap:'4px 16px',transform:'rotate(-.7deg)'}}>
   {captions.slice(pageStart,pageStart+4).map((word,i)=><span key={pageStart+i} style={{position:'relative',fontFamily:'Arial,sans-serif',fontWeight:800,fontSize:42,color:P.black,opacity:pageStart+i<=wi?1:.28}}><i style={{position:'absolute',zIndex:-1,left:-5,right:-5,top:'48%',height:'48%',borderRadius:4,background:P.hi,transform:`scaleX(${pageStart+i===wi?1:0})`,transformOrigin:'left'}}/>{word}</span>)}
  </div>
  {f>DURATION-68&&<div style={{position:'absolute',top:690,left:55,right:55,display:'flex',justifyContent:'center',opacity:end,transform:`scale(${end}) rotate(-5deg)`}}><div style={{padding:'28px 34px',borderRadius:35,background:P.red,color:'#fff',textAlign:'center',boxShadow:'0 18px 38px rgba(0,0,0,.25)',fontFamily:'Caveat,cursive',fontWeight:700,fontSize:62,lineHeight:1.05}}>Yorumlara İADE yaz ↓<br/><span style={{fontFamily:'Arial,sans-serif',fontWeight:900,fontSize:48}}>Cayma hakkını kullan</span></div></div>}
  <Audio src={staticFile(AUDIO)} volume={1}/>
  {cues.map((cue,i)=><Sequence key={`${cue.name}-${i}`} from={cue.at} durationInFrames={cue.len}><Audio src={staticFile(`audio/sfx/${cue.name}.wav`)} volume={cue.volume}/></Sequence>)}
 </AbsoluteFill>;
};
