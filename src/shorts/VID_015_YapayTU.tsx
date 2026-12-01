import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/unbounded/900.css';
import '@fontsource/jetbrains-mono/500.css';
import {AUDIO, BEAT_STARTS, DURATION, s, WORDS, WORD_STARTS, beat} from './beats_015';
import audioRms from './audio_rms_015.json';

// A new, original visual system informed by Opus Motion Library's kinetic-type,
// comic impact, stamp-slam, message-bubble and confetti motion families.
const C={paper:'#FFFDF7',ink:'#17171B',blue:'#23B9E8',orange:'#FF5638',yellow:'#FFD84C',pink:'#FF78A8',mint:'#A9EED4',gray:'#737780',white:'#FFFFFF'};
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const scenes=[
 {eyebrow:'SES KLONLAMA · 01',title:'3 SANİYE\nYETER!',detail:'Kısa bir ses kaydı bile taklit için yeterli olabilir.',symbol:'timer',punch:'3 SN'},
 {eyebrow:'TANIŞIK SES · 02',title:'ANNENİN\nSESİ GİBİ…',detail:'Arayan, ailenden biriymiş gibi konuşabilir.',symbol:'family',punch:'TANI'},
 {eyebrow:'KOPYA SES · 03',title:'BİREBİR\nKOPYA!',detail:'Tanıdık sesin kopyası kulağa gerçek gelebilir.',symbol:'wave',punch:'KOPYA'},
 {eyebrow:'ACİL ARAMA · 04',title:'“HEMEN\nPARA GÖNDER!”',detail:'Sahte arama, acele karar verdirmeye çalışır.',symbol:'phone',punch:'ACİL'},
 {eyebrow:'UYARI · 05',title:'SESİNİ\nKULLANIRLAR.',detail:'Panik yaratan sesli aramalara karşı temkinli ol.',symbol:'alert',punch:'DİKKAT'},
 {eyebrow:'İLK KURAL · 06',title:'DUR.\nPARA GÖNDERME.',detail:'Önce telefonu kapat. Transferi hemen yapma.',symbol:'stop',punch:'DUR!'},
 {eyebrow:'AİLE KODU · 07',title:'GİZLİ BİR\nKOD BELİRLE.',detail:'Ailece bildiğiniz kısa bir doğrulama sözü seçin.',symbol:'key',punch:'KOD'},
 {eyebrow:'10 SANİYE · 08',title:'KODU SOR.\nGERİ ARA.',detail:'Bildiğin numarayı ara; arayanın verdiğini değil.',symbol:'timer',punch:'10 SN'},
 {eyebrow:'PROTOKOL · 09',title:'DOĞRULA.\nSONRA HAREKET ET.',detail:'Kod yoksa para yok. Bildiğin numaradan geri ara.',symbol:'check',punch:'ÖNCE KONTROL'},
 {eyebrow:'AİLE REHBERİ · 10',title:'YORUMA\n“SES” YAZ!',detail:'Aile koruma rehberini hemen göndereyim.',symbol:'chat',punch:'SES'},
];
const cueList=[
 ...BEAT_STARTS.slice(1).map((word)=>({at:Math.max(0,s(word)-3),name:'whoosh',len:11,volume:.16})),
 ...[0,6,12,21,25,29,36].map((word)=>({at:s(word)+2,name:'scribble',len:8,volume:.16})),
 ...[4,29,37].map((word)=>({at:s(word),name:'slap',len:7,volume:.18})),
 {at:DURATION-45,name:'chime',len:16,volume:.16},
];

const ImpactBurst:React.FC<{frame:number;accent:string;delay:number}> = ({frame,accent,delay})=>{
 const t=Math.max(0,frame-delay);const p=spring({frame:t,fps:30,config:{damping:9,stiffness:240,mass:.55}});
 const rays=Array.from({length:14},(_,i)=>{const a=(i/14)*Math.PI*2;const r1=70;const r2=126+(i%3)*13;return `${130+Math.cos(a)*r1},${118+Math.sin(a)*r1} ${130+Math.cos(a)*r2},${118+Math.sin(a)*r2}`}).join(' ');
 return <svg viewBox="0 0 260 236" width="260" height="236" style={{overflow:'visible',transform:`rotate(${interpolate(t,[0,16],[14,0],clamp)}deg) scale(${p})`}}>
  <g stroke={C.ink} strokeWidth="7" strokeLinecap="round"><path d={rays.split(' ').map((pt,i)=>i%2===0?`M${pt}`:`L${pt}`).join(' ')}/></g>
  <path d="M130 25 L151 81 L212 52 L190 108 L249 123 L189 142 L215 200 L156 175 L130 230 L106 175 L48 202 L70 145 L12 126 L73 106 L48 52 L106 78 Z" fill={accent} stroke={C.ink} strokeWidth="7" strokeLinejoin="round"/>
  <circle cx="130" cy="126" r="29" fill={C.yellow} stroke={C.ink} strokeWidth="6"/>
 </svg>;
};

const SceneArt:React.FC<{kind:string;frame:number;at:number;accent:string}> = ({kind,frame,at,accent})=>{
 const p=interpolate(frame,[at+2,at+13],[0,1],clamp);const bob=Math.sin(frame*.19)*5;
 const svg=(children:React.ReactNode)=><svg viewBox="0 0 360 310" width="360" height="310" fill="none" stroke={C.ink} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" style={{overflow:'visible',transform:`translateY(${bob}px) rotate(${Math.sin(frame*.11)*2}deg)`}}>{children}</svg>;
 switch(kind){
  case 'timer': return svg(<><circle cx="178" cy="167" r="110" fill={C.white}/><circle cx="178" cy="167" r="100" strokeDasharray="630" strokeDashoffset={630*(1-p)} transform="rotate(-90 178 167)" stroke={accent}/><path d="M178 100 L178 167 L224 194" stroke={C.ink}/><path d="M145 38 L211 38 M178 38 L178 66"/><path d="M263 66 L282 47" stroke={C.orange}/></>);
  case 'family': return svg(<><circle cx="180" cy="70" r="40" fill={C.yellow}/><path d="M92 250 Q96 148 180 148 Q264 148 268 250 Z" fill={C.white}/><circle cx="60" cy="151" r="28" fill={C.mint}/><circle cx="300" cy="151" r="28" fill={C.pink}/><path d="M89 161 L117 182 M271 182 L299 161" stroke={accent}/><path d="M145 82 Q180 98 215 82" stroke={C.ink}/></>);
  case 'wave': return svg(<><rect x="20" y="46" width="320" height="220" rx="34" fill={C.white}/>{Array.from({length:17},(_,i)=>{const x=42+i*17;const h=22+Math.abs(Math.sin(i*1.6+frame*.16))*100*p;return <rect key={i} x={x} y={155-h/2} width="8" height={h} rx="4" fill={i%4===0?accent:C.ink} stroke="none"/>})}<path d="M42 156 L318 156" stroke={C.gray} strokeWidth="3" strokeDasharray="8 10"/></>);
  case 'phone': return svg(<><rect x="105" y="15" width="150" height="274" rx="32" fill={C.white}/><rect x="125" y="56" width="110" height="74" rx="22" fill={C.pink} stroke={C.ink}/><path d="M145 93 L212 93"/><path d="M156 157 Q180 132 204 157 L225 194 Q231 209 215 217 L203 223 Q176 205 156 182 Q143 164 156 157Z" fill={C.orange}/><circle cx="180" cy="255" r="12" fill={C.blue}/><path d="M68 92 Q48 111 68 130 M40 67 Q3 110 40 154" stroke={accent}/></>);
  case 'alert': return svg(<><path d="M180 25 L330 276 L30 276 Z" fill={C.yellow}/><path d="M180 105 L180 181" stroke={C.ink}/><circle cx="180" cy="224" r="9" fill={C.orange}/><path d="M42 35 L67 11 M315 35 L340 11" stroke={accent}/></>);
  case 'stop': return svg(<><path d="M105 30 L255 30 L325 100 L325 235 L255 285 L105 285 L35 235 L35 100 Z" fill={C.orange}/><path d="M115 110 L245 110 M115 155 L245 155 M115 200 L245 200" stroke={C.white}/><path d="M69 79 L95 53 M265 256 L292 232" stroke={C.yellow}/></>);
  case 'key': return svg(<><circle cx="104" cy="119" r="68" fill={C.yellow}/><circle cx="104" cy="119" r="25" fill={C.paper}/><path d="M153 166 L298 273 L329 241 L301 214 L326 190 L297 163 L274 185 L191 124" fill={C.blue}/><circle cx="282" cy="264" r="11" fill={C.orange} stroke="none"/></>);
  case 'check': return svg(<><rect x="39" y="39" width="282" height="228" rx="36" fill={C.white}/><path d="M104 156 L158 208 L260 98" stroke={accent} strokeWidth="19"/><path d="M34 60 L14 40 M320 65 L343 42" stroke={C.orange}/></>);
  case 'chat': return svg(<><path d="M42 46 Q42 28 62 28 L297 28 Q318 28 318 49 L318 207 Q318 228 297 228 L142 228 L84 280 L98 228 L62 228 Q42 228 42 207 Z" fill={C.white}/><rect x="76" y="79" width="118" height="44" rx="20" fill={C.blue}/><rect x="150" y="144" width="122" height="45" rx="20" fill={C.yellow}/><path d="M99 101 L170 101 M173 167 L247 167" stroke={C.ink} strokeWidth="5"/></>);
  default:return svg(<><circle cx="180" cy="155" r="105" fill={accent}/><path d="M125 160 L164 199 L238 111" stroke={C.ink} strokeWidth="14"/></>);
 }
};

const SparkMascot:React.FC<{frame:number;scene:number}> = ({frame,scene})=>{
 const bob=Math.sin(frame*.16)*13;const turn=Math.sin(frame*.075)*7;const blink=(frame+scene*11)%121<5;
 return <svg width="200" height="220" viewBox="0 0 200 220" style={{position:'absolute',right:38,bottom:255,overflow:'visible',transform:`translateY(${bob}px) rotate(${turn}deg)`}}>
  <path d="M100 12 L121 57 L172 42 L148 88 L188 112 L140 126 L152 177 L108 150 L80 196 L72 146 L21 156 L49 115 L12 82 L66 76 L66 26 Z" fill={C.blue} stroke={C.ink} strokeWidth="7" strokeLinejoin="round"/>
  {blink?<><path d="M67 99 Q77 89 87 99 M112 99 Q122 89 132 99" stroke={C.ink} strokeWidth="6" fill="none"/></>:<><ellipse cx="77" cy="98" rx="6" ry="10" fill={C.ink}/><ellipse cx="122" cy="98" rx="6" ry="10" fill={C.ink}/></>}
  <path d="M85 122 Q100 139 116 122" stroke={C.ink} strokeWidth="6" fill="none"/>
  <path d="M38 182 L16 199 M152 175 L177 193" stroke={C.orange} strokeWidth="8" strokeLinecap="round"/>
  <circle cx="154" cy="51" r="12" fill={C.yellow} stroke={C.ink} strokeWidth="4"/>
 </svg>;
};

export const VID015YapayTU:React.FC=()=>{
 const frame=useCurrentFrame();const {fps}=useVideoConfig();
 let current=0;for(let i=1;i<BEAT_STARTS.length;i++)if(frame>=s(BEAT_STARTS[i]))current=i;
 const scene=scenes[current],at=beat(current).from;
 const entry=spring({frame:Math.max(0,frame-at),fps,config:{damping:10,stiffness:170,mass:.65}});
 const wordIndex=WORD_STARTS.reduce((last,wordAt,i)=>frame>=wordAt?i:last,-1);
 const pairStart=Math.max(0,Math.floor(wordIndex/2)*2);
 const transition=BEAT_STARTS.slice(1).reduce((max,word)=>Math.max(max,interpolate(frame,[s(word)-4,s(word),s(word)+5],[0,1,0],{...clamp,easing:Easing.inOut(Easing.quad)})),0);
 const accent=[C.blue,C.pink,C.orange,C.yellow,C.orange,C.blue,C.mint,C.yellow,C.blue,C.pink][current];
 const burstOn=[0,3,4,5,7,9].includes(current);
 const wordPunch=[0,4,5,7,9].includes(current);
 const burstScale=spring({frame:Math.max(0,frame-at-2),fps,config:{damping:8,stiffness:230,mass:.5}});
 const driftX=Math.sin(frame*.075)*15;const driftY=Math.cos(frame*.11)*12;
 return <AbsoluteFill style={{backgroundColor:C.paper,backgroundImage:`radial-gradient(${C.ink}18 1px, transparent 1px),linear-gradient(135deg,transparent 0%,transparent 48%,${accent}0A 48%,${accent}0A 52%,transparent 52%)`,backgroundSize:'22px 22px,100% 100%',overflow:'hidden'}}>
  <div style={{position:'absolute',top:62,left:62,right:62,display:'flex',alignItems:'center',justifyContent:'space-between',fontFamily:'Unbounded',fontWeight:900,color:C.ink,fontSize:22,letterSpacing:-1}}><span style={{display:'flex',alignItems:'center',gap:12}}><span style={{width:22,height:22,display:'inline-block',background:C.blue,border:'4px solid #17171B',transform:`rotate(${frame*2}deg)`,clipPath:'polygon(50% 0,63% 35%,100% 25%,76% 52%,95% 80%,59% 70%,42% 100%,36% 66%,0 55%,34% 42%)'}}/>AÇIK DEVRE</span><span style={{fontFamily:'JetBrains Mono',fontSize:17,color:C.gray}}>VID · 015</span></div>
  <div style={{position:'absolute',top:116,left:62,right:62,height:9,borderRadius:99,background:'#E4E0D8',overflow:'hidden',transform:`rotate(${Math.sin(frame*.08)*.4}deg)`}}><div style={{width:`${((current+entry)*10)}%`,height:'100%',background:C.ink,borderRadius:99}}/><div style={{position:'absolute',left:`${(current/10)*100}%`,top:-3,width:15,height:15,borderRadius:'50%',background:accent,border:'3px solid #17171B'}}/></div>
  <div style={{position:'absolute',top:174,left:68,padding:'11px 17px',background:C.yellow,border:'4px solid #17171B',boxShadow:'5px 5px 0 #17171B',fontFamily:'JetBrains Mono',fontWeight:500,fontSize:18,transform:`rotate(${Math.sin(frame*.12)*2-2}deg) translateY(${Math.sin(frame*.17)*3}px)`}}>{scene.eyebrow}</div>
  <div style={{position:'absolute',left:62,right:62,top:275,bottom:390,display:'flex',alignItems:'center',justifyContent:'center',transform:`translate(${driftX*transition}px,${driftY*transition}px) scale(${1+transition*.06})`,filter:`blur(${transition*5}px)`}}>
   <div style={{position:'relative',width:'100%',minHeight:760,padding:'62px 46px',boxSizing:'border-box',border:`8px solid ${C.ink}`,borderRadius:54,background:C.white,boxShadow:`18px 18px 0 ${C.ink}`,transform:`translateY(${interpolate(entry,[0,1],[130,0])}px) rotate(${interpolate(entry,[0,1],[4,0])}deg) scale(${interpolate(entry,[0,1],[.74,1])})`,overflow:'visible'}}>
    <div style={{position:'absolute',inset:15,borderRadius:34,border:`3px dashed ${accent}`,opacity:.6,pointerEvents:'none'}}/>
    <div style={{position:'relative',zIndex:2,display:'flex',flexDirection:'column',alignItems:'flex-start',gap:25}}>
     <div style={{fontFamily:'Unbounded',fontWeight:900,fontSize:scene.title.length>17?67:82,letterSpacing:-5,lineHeight:1.08,color:C.ink,textTransform:'uppercase',transform:`translateX(${Math.sin(frame*.14)*3}px)`}}>{scene.title.split('\n').map((line,i)=><React.Fragment key={i}>{line}{i===0&&<br/>}</React.Fragment>)}</div>
     <div style={{maxWidth:720,fontFamily:'Arial,sans-serif',fontWeight:700,fontSize:31,lineHeight:1.35,color:C.gray,transform:`translateY(${Math.sin(frame*.13)*2}px)`}}>{scene.detail}</div>
     <div style={{display:'inline-flex',alignItems:'center',gap:12,padding:'13px 20px',border:`5px solid ${C.ink}`,borderRadius:20,background:accent,color:C.ink,boxShadow:'7px 7px 0 #17171B',fontFamily:'Unbounded',fontWeight:900,fontSize:27,transform:`rotate(${Math.sin(frame*.18)*2}deg) scale(${1+Math.sin(frame*.2)*.025})`}}><span style={{fontFamily:'JetBrains Mono'}}>↯</span>{scene.punch}</div>
    </div>
    <div style={{position:'absolute',right:5,bottom:16,transform:`rotate(${Math.sin(frame*.16)*5}deg) scale(${.82+burstScale*.18})`}}><SceneArt kind={scene.symbol} frame={frame} at={at} accent={accent}/></div>
    {burstOn&&<div style={{position:'absolute',right:-54,top:-72,transform:`rotate(${Math.sin(frame*.18)*8}deg) scale(${burstScale})`}}><ImpactBurst frame={frame} accent={accent} delay={at+1}/></div>}
    <div style={{position:'absolute',left:34,bottom:-28,background:C.yellow,border:`5px solid ${C.ink}`,borderRadius:16,padding:'9px 16px',fontFamily:'JetBrains Mono',fontWeight:500,fontSize:18,boxShadow:'5px 5px 0 #17171B',transform:`rotate(-3deg) translateY(${Math.sin(frame*.21)*3}px)`}}>KISA · NET · GÜVENLİ</div>
   </div>
  </div>
  <SparkMascot frame={frame} scene={current}/>
  <div style={{position:'absolute',left:60,right:60,bottom:86,minHeight:94,display:'flex',justifyContent:'center',alignItems:'center',gap:10,padding:'0 24px',boxSizing:'border-box',fontFamily:'Unbounded',fontWeight:900,fontSize:32,letterSpacing:-1.2,color:C.ink,textAlign:'center'}}>
   {wordIndex>=0&&WORDS.slice(pairStart,pairStart+2).map((word,i)=>{const index=pairStart+i;const active=wordIndex===index;const amp=Number(audioRms[Math.max(0,frame)]??0);return <span key={index} style={{position:'relative',display:'inline-block',padding:'10px 12px',borderRadius:10,background:active?C.yellow:'transparent',border:active?`3px solid ${C.ink}`:'3px solid transparent',boxShadow:active?'4px 4px 0 #17171B':'none',transform:active?`translateY(-${5+amp*8}px) rotate(-2deg) scale(1.04)`:'translateY(0)',transition:'none'}}>{word.replace(/^['‘“”]+|['’“”]+$/g,'')}</span>})}
  </div>
  <div style={{position:'absolute',left:62,bottom:36,fontFamily:'JetBrains Mono',fontWeight:500,fontSize:14,color:C.gray,letterSpacing:1}}>BİR AİLE KODU · BİR GERİ ARAMA · DAHA AZ PANİK</div>
  <Audio src={staticFile(AUDIO)} volume={1}/><Audio src={staticFile('audio/music_bed_015.wav')} volume={.5}/>
  {cueList.map((cue,i)=><Sequence key={`${cue.name}-${i}`} from={cue.at} durationInFrames={cue.len}><Audio src={staticFile(`audio/sfx/${cue.name}.wav`)} volume={cue.volume}/></Sequence>)}
 </AbsoluteFill>;
};
