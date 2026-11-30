import React from 'react';
import { AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import '@fontsource/unbounded/900.css';
import '@fontsource/jetbrains-mono/500.css';
import { AUDIO, BEAT_STARTS, DURATION, s, WORDS, WORD_STARTS, beat } from './beats_015';
import audioRms from './audio_rms_015.json';

const C={paper:'#FFFFFF',ink:'#0E0E10',orange:'#FF4D2E',yellow:'#FCC033',gray:'#8B8E95',pale:'#F4F5F7'};
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const captionText=(word:string)=>word.replace(/^['‘“”]+|['’“”]+$/g,'');
const scenes=[
 {tag:'3 SANİYELİK KAYIT',title:'Bir ses kaydı\nyeterli olabilir.',detail:'Yapay zekâ sesi birkaç saniyede taklit edebiliyor.',icon:'clock',focus:0},
 {tag:'TANIŞIK SES',title:'Annenin veya\nçocuğunun sesi.',detail:'Tanıdık bir ses, acil bir isteği inandırıcı kılabilir.',icon:'quote',focus:1},
 {tag:'SES KOPYASI',title:'Ses birebir\nkopyalanabilir.',detail:'Kısa bir örnek, taklit için kullanılabilir.',icon:'wave',focus:2},
 {tag:'ACİL İSTEK',title:'“Hemen para\ngönder!”',detail:'Arama senden acil bir işlem yapmanı isteyebilir.',icon:'phone',focus:3},
 {tag:'DOLANDIRICILIK',title:'Yeni nesil sesli\ndolandırıcılık.',detail:'Panik yaratıp hızlı karar aldırmaya çalışır.',icon:'alert',focus:4},
 {tag:'ÖNCE DUR',title:'Panikte hemen\npara gönderme.',detail:'Transferi ertele; önce kişinin kimliğini doğrula.',icon:'check',focus:5},
 {tag:'AİLE PROTOKOLÜ',title:'Ailenle ortak\nbir kod belirle.',detail:'Yalnızca ailenizin bildiği kısa bir doğrulama cümlesi seçin.',icon:'family',focus:6},
 {tag:'10 SANİYE',title:'Kodu sor.\nDoğrula.',detail:'Şüphede kalırsan, bildiğin numarayı geri ara.',icon:'clock',focus:7},
 {tag:'GÜVENLİK ADIMI',title:'Önce doğrula,\nsonra harekete geç.',detail:'Aile kodu ve bilinen numaradan geri arama kullan.',icon:'steps',focus:8},
 {tag:'AİLE REHBERİ',title:'Yorumlara SES\nyaz, rehberi al.',detail:'Yapay zekâ dolandırıcılığına karşı aile rehberini gönderelim.',icon:'guide',focus:9},
];
const panelMotion=(f:number,at:number,fps:number)=>{
 const t=Math.max(0,f-at);const p=spring({frame:t,fps,config:{damping:15,stiffness:145,mass:.82}});
 return {p,y:interpolate(p,[0,1],[44,0]),scale:interpolate(p,[0,1],[.88,1])};
};
const SceneIcon:React.FC<{kind:string;f:number;at:number}> = ({kind,f,at})=>{
 const draw=(children:React.ReactNode)=><svg viewBox="0 0 260 230" width="260" height="230" fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">{children}</svg>;
 const p=interpolate(f,[at+2,at+18],[0,1],clamp);
 const line=(d:string,key?:string,c=C.ink)=><path key={key} d={d} stroke={c} pathLength={1} strokeDasharray={1} strokeDashoffset={1-p}/>;
 switch(kind){
  case 'bag': return draw(<>{line('M66 78 L195 78 L212 202 L48 202 Z')}{line('M94 78 C94 25 167 25 167 78')}{line('M82 119 L178 119','a',C.orange)}</>);
  case 'box': return draw(<>{line('M40 88 L130 42 L220 88 L220 188 L40 188 Z')}{line('M40 88 L130 136 L220 88')}{line('M130 136 L130 188')}{line('M78 68 L168 116 L207 90','lid',C.orange)}</>);
  case 'quote': return draw(<>{line('M38 45 L222 45 Q236 45 236 60 L236 155 Q236 170 222 170 L100 170 L56 207 L67 170 L38 170 Q24 170 24 155 L24 60 Q24 45 38 45 Z')}{line('M65 90 L190 90','quote',C.orange)}{line('M65 125 L158 125')}</>);
  case 'clock': return draw(<><circle cx="130" cy="116" r="86" strokeDasharray="540" strokeDashoffset={540*(1-p)} transform="rotate(-90 130 116)"/><path d="M130 62 L130 116 L176 143" stroke={C.orange}/><path d="M188 40 L205 23"/></>);
  case 'law': return draw(<>{line('M62 35 L165 35 L201 72 L201 197 L62 197 Z')}{line('M165 35 L165 72 L201 72')}{line('M85 108 L177 108')}{line('M85 142 L177 142')}{line('M85 176 L148 176','num',C.orange)}</>);
  case 'check': return draw(<>{line('M48 49 L212 49 L212 184 L48 184 Z')}{line('M83 119 L119 153 L180 84','check',C.orange)}</>);
  case 'openbox': return draw(<>{line('M32 100 L120 55 L228 100 L228 191 L32 191 Z')}{line('M32 100 L128 150 L228 100')}{line('M128 150 L128 191')}{line('M64 83 L22 44 L107 43 L128 74','flap',C.orange)}</>);
  case 'mail': return draw(<>{line('M34 57 L226 57 L226 186 L34 186 Z')}{line('M36 68 L130 137 L224 68')}{line('M38 180 L99 126')}{line('M222 180 L161 126','send',C.orange)}</>);
  case 'steps': return draw(<>{[0,1,2].map((n)=><g key={n}><circle cx="63" cy={63+n*58} r="18"/><path d={`M55 ${63+n*58} L62 ${70+n*58} L74 ${55+n*58}`} stroke={n===2?C.orange:C.ink}/><path d={`M101 ${63+n*58} L210 ${63+n*58}`} stroke={C.gray}/></g>)}</>);
  case 'wave': return draw(<>{line('M24 116 L45 116 L59 72 L78 160 L98 92 L117 137 L137 105 L158 116')}{line('M158 116 L176 116 L191 65 L210 164 L234 116','wave',C.orange)}</>);
  case 'phone': return draw(<>{line('M75 28 L185 28 Q202 28 202 45 L202 190 Q202 207 185 207 L75 207 Q58 207 58 190 L58 45 Q58 28 75 28 Z')}{line('M84 67 L177 67')}{line('M84 101 L162 101','alert',C.orange)}<circle cx="130" cy="178" r="8" fill={C.ink}/></>);
  case 'alert': return draw(<>{line('M130 30 L235 198 L25 198 Z')}{line('M130 83 L130 132','bang',C.orange)}<circle cx="130" cy="163" r="5" fill={C.orange} stroke="none"/></>);
  case 'family': return draw(<><circle cx="130" cy="69" r="27"/>{line('M77 176 Q79 119 130 119 Q181 119 183 176')}{line('M63 107 Q90 86 107 106 M153 106 Q171 86 198 107','family',C.orange)}<circle cx="59" cy="92" r="17"/><circle cx="201" cy="92" r="17"/></>);
  case 'guide': return draw(<>{line('M34 50 L226 50 L226 183 L34 183 Z')}{line('M64 92 L192 92')}{line('M64 132 L156 132','cta',C.orange)}<circle cx="189" cy="162" r="21" fill={C.yellow} stroke="none"/></>);
  default:return draw(<>{line('M34 50 L226 50 L226 183 L34 183 Z')}{line('M64 92 L192 92')}{line('M64 132 L156 132','cta',C.orange)}</>);
 }
};

const RobotTu:React.FC<{f:number;scene:number}> = ({f,scene})=>{
 const amp=Number(audioRms[Math.min(audioRms.length-1,Math.max(0,f))]??0);
 const mouth=5+Math.min(1,amp*2.6)*22;
 const blink=f%137<4;
 const tilt=Math.sin(f/13)*4;
 const pose=[-16,12,-8,18,-12,10,-18,6,-10,16][scene]+Math.sin(f/8)*2;
 return <svg width="300" height="310" viewBox="0 0 300 310" style={{position:'absolute',right:2,bottom:265,overflow:'visible',transform:`translateY(${Math.sin(f/11)*5}px) rotate(${tilt*.15}deg)`}}>
  <g fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
   <path d="M145 20 L145 5 L166 5"/><circle cx="174" cy="5" r="7" fill={C.yellow}/>
   <g transform={`rotate(${pose} 42 145)`}><path d="M23 165 C0 142 4 115 24 103 C42 91 55 106 63 125 L78 164" fill={C.paper}/><path d="M38 140 L20 127 M45 124 L31 106"/></g>
   <g transform={`rotate(${-pose} 220 145)`}><path d="M236 164 C262 140 260 113 240 101 C222 90 209 106 201 125 L187 164" fill={C.paper}/><path d="M226 140 L245 127 M219 124 L233 106"/></g>
  </g>
  <rect x="58" y="42" width="174" height="158" rx="66" fill={C.paper} stroke={C.ink} strokeWidth="8"/>
  <g fill={C.ink}>{blink?<><path d="M91 106 Q108 96 124 106" stroke={C.ink} strokeWidth="6" fill="none"/><path d="M167 106 Q183 96 199 106" stroke={C.ink} strokeWidth="6" fill="none"/></>:<><circle cx="108" cy="106" r="9"/><circle cx="184" cy="106" r="9"/></>}</g>
  <ellipse cx="146" cy="151" rx="20" ry={mouth} fill={C.ink}/>
  <path d="M73 231 Q52 247 66 267 Q83 283 101 263 L111 246 M226 231 Q247 247 233 267 Q216 283 198 263 L188 246" fill={C.paper} stroke={C.ink} strokeWidth="7" strokeLinecap="round"/>
  <path d="M66 262 L55 274 M81 270 L76 285 M232 262 L243 274 M217 270 L222 285" stroke={C.ink} strokeWidth="6" strokeLinecap="round"/>
  <text x="145" y="224" textAnchor="middle" fontFamily="Unbounded" fontWeight="900" fontSize="18" fill={C.gray}>TU</text>
 </svg>;
};

const cueList=[
 ...BEAT_STARTS.slice(1).map((word)=>({at:Math.max(0,s(word)-3),name:'whoosh',len:11,volume:.17})),
 ...[0,6,12,21,25,29,36].map((word)=>({at:s(word)+2,name:'scribble',len:8,volume:.18})),
 ...[4,29,37].map((word)=>({at:s(word),name:'slap',len:7,volume:.20})),
 {at:DURATION-45,name:'chime',len:16,volume:.18},
];

export const VID015YapayTU:React.FC=()=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();
 let sceneIndex=0;for(let i=1;i<BEAT_STARTS.length;i++)if(f>=s(BEAT_STARTS[i]))sceneIndex=i;
 const current=sceneIndex,scene=scenes[current],at=beat(current).from;
 const motion=panelMotion(f,at,fps);
 const transition=BEAT_STARTS.slice(1).reduce((peak,word)=>Math.max(peak,interpolate(f,[s(word)-3,s(word),s(word)+4],[0,1,0],{...clamp,easing:Easing.inOut(Easing.quad)})),0);
 const blur=transition*5.5;
 const zoom=1+transition*.095;
 const emphasis=current===0?4:current===7?29:current===9?37:-1;
 const stampAt=emphasis>=0?s(emphasis):-1000;
 const stampProgress=interpolate(f,[stampAt,stampAt+13],[0,1],{...clamp,easing:Easing.out(Easing.back(1.8))});
 const shake=f>=stampAt&&f<stampAt+9?Math.sin((f-stampAt)*2.1)*(1-(f-stampAt)/9)*4:0;
 const wordIndex=WORD_STARTS.reduce((last,wordAt,i)=>f>=wordAt?i:last,-1);
 const pairStart=Math.max(0,Math.floor(wordIndex/2)*2);
 const titleLines=scene.title.split('\n');
 const tagStamp=emphasis===4?'3 SN':emphasis===29?'10 SN':'SES';
 return <AbsoluteFill style={{backgroundColor:C.paper,backgroundImage:'radial-gradient(rgba(14,14,16,.12) 1px, transparent 1px)',backgroundSize:'24px 24px',overflow:'hidden'}}>
  <div style={{position:'absolute',top:72,left:72,right:72,display:'flex',justifyContent:'space-between',alignItems:'center',fontFamily:'Unbounded',fontWeight:900,fontSize:22,letterSpacing:-1,color:C.ink}}><span>YAPAYTU</span><span style={{fontFamily:'JetBrains Mono',fontWeight:500,fontSize:17,color:C.gray}}>HUKUK NOTU / 015</span></div>
  <div style={{position:'absolute',left:72,right:72,top:132,height:2,background:'#E7E8EA'}}><div style={{height:'100%',width:`${((current+motion.p)/10)*100}%`,background:C.ink,transformOrigin:'left',transition:'none'}}/></div>
  <div style={{position:'absolute',inset:0,display:'flex',alignItems:'center',justifyContent:'center',padding:'0 70px 180px',transform:`translate(${shake}px,${-shake*.45}px) scale(${zoom})`,filter:`blur(${blur}px)`}}>
   <div style={{position:'relative',width:930,minHeight:750,background:C.paper,border:`7px solid ${C.ink}`,borderRadius:30,boxShadow:'14px 14px 0 #0E0E10',padding:'52px 58px',boxSizing:'border-box',opacity:interpolate(f,[at,at+4],[0,1],clamp),transform:`translateY(${motion.y+Math.sin(f/12)*2}px) scale(${motion.scale+Math.sin(f/10)*.0015})`,overflow:'hidden'}}>
    <div style={{display:'inline-flex',background:C.yellow,color:C.ink,padding:'12px 18px',borderRadius:8,fontFamily:'Unbounded',fontWeight:900,fontSize:17,letterSpacing:-.7}}>{scene.tag}</div>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:22,marginTop:34}}>
     <div style={{flex:'1 1 540px',minWidth:0}}>
      <div style={{fontFamily:'Unbounded',fontWeight:900,fontSize:scene.title.length>24?47:54,letterSpacing:-2.8,lineHeight:1.22,color:C.ink}}>{titleLines.map((line,i)=><React.Fragment key={i}>{line}{i<titleLines.length-1&&<br/>}</React.Fragment>)}</div>
      <div style={{fontFamily:'Arial,sans-serif',fontWeight:600,fontSize:25,lineHeight:1.5,color:C.gray,marginTop:24,maxWidth:500}}>{scene.detail}</div>
     </div>
     <div style={{flex:'0 0 260px',display:'flex',justifyContent:'center',alignItems:'center',transform:`translateY(${Math.sin(f/10)*4}px) scale(${1+Math.sin(f/7)*.012})`}}><SceneIcon kind={scene.icon} f={f} at={at}/></div>
    </div>
    <div style={{position:'absolute',left:58,bottom:40,fontFamily:'JetBrains Mono',fontSize:14,color:C.gray}}>KISA REHBER · {String(current+1).padStart(2,'0')}/10</div>
   </div>
   {stampProgress>0&&stampProgress<1&&<div style={{position:'absolute',top:'25%',right:'15%',padding:'14px 22px',background:C.yellow,color:C.ink,border:`5px solid ${C.ink}`,boxShadow:'8px 8px 0 #0E0E10',fontFamily:'Unbounded',fontWeight:900,fontSize:28,transform:`rotate(-9deg) scale(${stampProgress})`,opacity:stampProgress}}>{tagStamp}</div>}
  </div>
  <RobotTu f={f} scene={current}/>
  <div style={{position:'absolute',left:100,right:100,bottom:54,display:'flex',justifyContent:'center',alignItems:'center',gap:15,minHeight:74,padding:'0 24px',boxSizing:'border-box',fontFamily:'Unbounded',fontWeight:900,fontSize:30,letterSpacing:-1.2,color:C.ink,textAlign:'center'}}>
   {wordIndex>=0&&WORDS.slice(pairStart,pairStart+2).map((word,i)=>{const index=pairStart+i;const active=wordIndex===index;return <span key={index} style={{position:'relative',display:'inline-block',padding:'8px 10px',borderRadius:7,background:active?C.yellow:'transparent',transform:active?`scale(${1+Math.min(.04,Number(audioRms[f]??0)*.04)})`:'scale(1)'}}>{captionText(word)}</span>})}
  </div>
  <Audio src={staticFile(AUDIO)} volume={1}/>
  <Audio src={staticFile('audio/music_bed_015.wav')} volume={.5}/>
  {cueList.map((cue,i)=><Sequence key={`${cue.name}-${i}`} from={cue.at} durationInFrames={cue.len}><Audio src={staticFile(`audio/sfx/${cue.name}.wav`)} volume={cue.volume}/></Sequence>)}
 </AbsoluteFill>;
};
