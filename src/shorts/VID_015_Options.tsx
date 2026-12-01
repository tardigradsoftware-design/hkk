import React from 'react';
import {AbsoluteFill, Audio, Easing, interpolate, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/unbounded/900.css';
import '@fontsource/jetbrains-mono/500.css';
import {AUDIO, BEAT_STARTS, DURATION, s, WORDS, WORD_STARTS, beat} from './beats_015';

const C={paper:'#FFFDF8',ink:'#15151B',orange:'#FF5138',blue:'#20B9E8',yellow:'#FFD84A',pink:'#FF79AD',mint:'#8FE6C9',lav:'#B49AFF',gray:'#777B83',white:'#FFFFFF'};
const clamp={extrapolateLeft:'clamp' as const,extrapolateRight:'clamp' as const};
const scenes=[
 {title:['3 SANİYE','YETER!'],tag:'KISA SES KAYDI',detail:'Kısa bir ses kaydı bile taklit için yeterli olabilir.',motif:'3'},
 {title:['ANNENİN','SESİ GİBİ…'],tag:'TANIŞIK SES',detail:'Arayan, ailenden biriymiş gibi konuşabilir.',motif:'AİLE'},
 {title:['BİREBİR','KOPYA!'],tag:'SES KLONLAMA',detail:'Tanıdık sesin kopyası kulağa gerçek gelebilir.',motif:'DALGA'},
 {title:['“HEMEN PARA','GÖNDER!”'],tag:'ACİL ARAMA',detail:'Sahte arama, acele karar verdirmeye çalışır.',motif:'ARA'},
 {title:['YENİ NESİL','DOLANDIRICILIK'],tag:'SAHTE SES',detail:'Panik yaratan sesli aramalara karşı temkinli ol.',motif:'!'},
 {title:['DUR.','PARA YOK.'],tag:'İLK KURAL',detail:'Önce telefonu kapat. Transferi hemen yapma.',motif:'DUR'},
 {title:['AİLECE','BİR KOD'],tag:'GİZLİ DOĞRULAMA',detail:'Ailece bildiğiniz kısa bir doğrulama sözü seçin.',motif:'KOD'},
 {title:['10 SANİYE','KONTROL'],tag:'KODU SOR',detail:'Bildiğin numarayı ara; arayanın verdiğini değil.',motif:'10'},
 {title:['ÖNCE','DOĞRULA'],tag:'SONRA HAREKET ET',detail:'Kod yoksa para yok. Bildiğin numaradan geri ara.',motif:'✓'},
 {title:['YORUMA','SES YAZ!'],tag:'AİLE REHBERİ',detail:'Aile koruma rehberini hemen göndereyim.',motif:'SES'},
];
const accentAt=(i:number)=>[C.orange,C.blue,C.pink,C.yellow,C.orange,C.blue,C.mint,C.yellow,C.lav,C.pink][i];

const CaptionLine:React.FC<{f:number}> = ({f})=>{
 const wi=WORD_STARTS.reduce((last,t,i)=>f>=t?i:last,-1);if(wi<0)return null;
 const pair=Math.max(0,Math.floor(wi/2)*2);
 return <div style={{position:'absolute',zIndex:20,left:54,right:54,bottom:91,minHeight:82,display:'flex',justifyContent:'center',alignItems:'center',gap:9,fontFamily:'Unbounded',fontWeight:900,fontSize:29,letterSpacing:-1.1,color:C.ink,textAlign:'center'}}>{WORDS.slice(pair,pair+2).map((w,j)=>{const idx=pair+j,on=wi===idx;return <span key={idx} style={{padding:'8px 11px',borderRadius:10,background:on?C.yellow:'transparent',border:on?`3px solid ${C.ink}`:'3px solid transparent',boxShadow:on?'4px 4px 0 #15151B':'none',transform:on?`translateY(${Math.sin(f*.9)*-4-4}px) rotate(-2deg) scale(1.04)`:'none'}}>{w.replace(/^['‘“”]+|['’“”]+$/g,'')}</span>})}</div>;
};

const Burst:React.FC<{f:number;color:string;large?:boolean}> = ({f,color,large=false})=>{
 const p=spring({frame:Math.max(0,f),fps:30,config:{damping:8,stiffness:250,mass:.52}});const r=large?1.45:1;
 const pts=Array.from({length:24},(_,i)=>{const a=-Math.PI/2+i*Math.PI/12;const radius=(i%2===0?86:62)*r;return `${110+Math.cos(a)*radius},${110+Math.sin(a)*radius}`}).join(' ');
 return <svg viewBox="0 0 220 220" width="220" height="220" style={{overflow:'visible',transform:`rotate(${f*.7-12}deg) scale(${p})`}}><polygon points={pts} fill={color} stroke={C.ink} strokeWidth="7" strokeLinejoin="round"/><circle cx="110" cy="110" r="29" fill={C.yellow} stroke={C.ink} strokeWidth="6"/><path d="M98 111 L107 120 L124 99" fill="none" stroke={C.ink} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round"/></svg>;
};

const ComicScene:React.FC<{scene:number;f:number;age:number}> = ({scene,f,age})=>{
 const color=accentAt(scene),p=spring({frame:age,fps:30,config:{damping:10,stiffness:165,mass:.6}});const shake=(scene===3||scene===4||scene===5)?Math.sin(age*2.7)*Math.max(0,1-age/14)*11:0;
 const title=scenes[scene].title;
 return <AbsoluteFill style={{backgroundColor:'#FFF5D9',backgroundImage:'radial-gradient(#28232820 1.15px, transparent 1.15px)',backgroundSize:'17px 17px',overflow:'hidden'}}>
  <div style={{position:'absolute',inset:'8% 5% 17%',border:'5px solid #15151B',borderRadius:'42% 3% 4% 3% / 3% 4% 3% 4%',background:'#FFFEF9',boxShadow:'15px 16px 0 #15151B',transform:`translate(${shake}px,${(1-p)*150}px) rotate(${interpolate(p,[0,1],[5,-1],clamp)}deg)`}}/>
  <div style={{position:'absolute',left:'9%',top:'13%',padding:'10px 16px',fontFamily:'JetBrains Mono',fontWeight:500,fontSize:20,border:'4px solid #15151B',background:C.yellow,transform:`rotate(-5deg) translateY(${Math.sin(f*.2)*5}px)`}}>PANEL {String(scene+1).padStart(2,'0')}</div>
  <div style={{position:'absolute',left:'9%',top:'28%',width:'78%',fontFamily:'Unbounded',fontWeight:900,fontSize:scene===8?77:94,lineHeight:.98,letterSpacing:-5,color:C.ink,transform:`translate(${shake}px,${interpolate(p,[0,1],[120,0])}px) scale(${.8+p*.2}) rotate(${scene%2?1:-1}deg)`,textShadow:`5px 5px 0 ${color}`}}>{title.map((x,i)=><React.Fragment key={x}>{x}{i===0&&<br/>}</React.Fragment>)}</div>
  <div style={{position:'absolute',left:'12%',top:'56%',maxWidth:'67%',padding:'15px 19px',background:C.white,border:'4px solid #15151B',borderRadius:'28px 28px 28px 7px',fontFamily:'Arial,sans-serif',fontSize:25,fontWeight:700,lineHeight:1.27,boxShadow:'6px 6px 0 #15151B',transform:`scale(${interpolate(p,[0,1],[.3,1])}) rotate(${Math.sin(f*.13)*1.5}deg)`}}>{scenes[scene].detail}</div>
  <div style={{position:'absolute',right:'6%',bottom:'21%',transform:`translateY(${Math.sin(f*.18)*10}px) rotate(${f*.35}deg)`}}><Burst f={age-3} color={color} large={scene===9}/></div>
  {scene===3&&<div style={{position:'absolute',right:'12%',top:'21%',fontFamily:'JetBrains Mono',fontSize:22,fontWeight:700,background:C.pink,padding:14,border:'4px solid #15151B',borderRadius:18,transform:`rotate(8deg) scale(${p})`}}>GELEN ARAMA</div>}
  <div style={{position:'absolute',left:'9%',bottom:'21%',fontFamily:'Unbounded',fontWeight:900,fontSize:24,color:C.ink,transform:`rotate(-8deg) scale(${1+Math.sin(f*.22)*.04})`}}>POW! · DUR! · DOĞRULA!</div>
  <div style={{position:'absolute',left:54,right:54,top:44,display:'flex',justifyContent:'space-between',fontFamily:'Unbounded',fontWeight:900,fontSize:18,color:C.ink}}><span>SES KALKANI</span><span>COMIC CUT / 01</span></div>
 </AbsoluteFill>;
};

const TypeScene:React.FC<{scene:number;f:number;age:number}> = ({scene,f,age})=>{
 const color=accentAt(scene),sc=scenes[scene];const p=spring({frame:age,fps:30,config:{damping:7,stiffness:210,mass:.48}});const offset=Math.sin(f*.19)*12;
 const title=sc.title;
 return <AbsoluteFill style={{background:C.paper,overflow:'hidden'}}>
  <div style={{position:'absolute',width:850,height:850,left:115,top:300,borderRadius:'50%',border:`2px solid ${color}55`,transform:`rotate(${f*.3}deg) scale(${.8+Math.sin(f*.08)*.04})`}}/>
  <div style={{position:'absolute',width:650,height:650,left:215,top:400,borderRadius:'50%',border:`4px dashed ${C.ink}22`,transform:`rotate(${-f*.45}deg)`}}/>
  <div style={{position:'absolute',inset:0,background:`linear-gradient(${120+Math.sin(f*.1)*22}deg,transparent 0 52%,${color}24 52% 66%,transparent 66%)`}}/>
  <div style={{position:'absolute',top:54,left:58,right:58,display:'flex',justifyContent:'space-between',fontFamily:'JetBrains Mono',fontSize:18,fontWeight:500,color:C.ink}}><span>WORDS IN MOTION / 02</span><span>{String(scene+1).padStart(2,'0')}—10</span></div>
  <div style={{position:'absolute',top:'20%',left:40,right:40,fontFamily:'Unbounded',fontWeight:900,fontSize:scene===8?100:124,lineHeight:.88,letterSpacing:-10,color:C.ink,transform:`translate(${offset}px,${interpolate(p,[0,1],[220,0])}px) scale(${.65+p*.35}) rotate(${scene%2?-2:2}deg)`,textAlign:'center'}}>
   {title.map((line,i)=><div key={line} style={{display:'block',color:i===0?C.ink:color,textShadow:i===0?`5px 5px 0 ${color}`:`5px 5px 0 ${C.ink}`,WebkitTextStroke:'1px #15151B'}}>{line}</div>)}
  </div>
  <div style={{position:'absolute',left:70,right:70,top:'58%',fontFamily:'Arial,sans-serif',fontSize:30,lineHeight:1.3,fontWeight:700,textAlign:'center',color:C.ink,opacity:interpolate(age,[4,12],[0,1],clamp),transform:`translateY(${Math.sin(f*.16)*6}px)`}}>{sc.detail}</div>
  <div style={{position:'absolute',left:0,right:0,top:'68%',height:10,background:C.ink,transform:`rotate(${Math.sin(f*.1)*1.6}deg) scaleX(${.8+Math.sin(f*.16)*.12})`}}/>
  <div style={{position:'absolute',left:'50%',top:'72%',transform:`translate(-50%,-50%) rotate(${f*.9}deg) scale(${p})`,fontFamily:'Unbounded',fontWeight:900,fontSize:30,whiteSpace:'nowrap',padding:'16px 24px',background:C.yellow,border:'5px solid #15151B',boxShadow:'8px 8px 0 #15151B'}}>{sc.tag}</div>
  <div style={{position:'absolute',right:46,bottom:235,transform:`rotate(${Math.sin(f*.14)*12}deg) scale(${.65+p*.35})`}}><Burst f={age-1} color={color}/></div>
  <div style={{position:'absolute',left:50,bottom:245,fontFamily:'JetBrains Mono',fontSize:20,fontWeight:500,color:C.gray,writingMode:'vertical-rl',transform:`rotate(180deg) translateY(${Math.sin(f*.15)*12}px)`}}>HIZLI FİKİR / NET MESAJ</div>
 </AbsoluteFill>;
};

const UiScene:React.FC<{scene:number;f:number;age:number}> = ({scene,f,age})=>{
 const color=accentAt(scene),sc=scenes[scene],p=spring({frame:age,fps:30,config:{damping:11,stiffness:185,mass:.58}});const drift=Math.sin(f*.14)*7;
 const bubble=(label:string,side:'left'|'right',bg:string,delay:number)=>{const isRight=side==='right';return <div style={{alignSelf:isRight?'flex-end':'flex-start',maxWidth:'84%',padding:'16px 21px',borderRadius:isRight?'23px 23px 6px 23px':'23px 23px 23px 6px',background:bg,border:'3px solid #15151B',fontFamily:'Arial,sans-serif',fontSize:25,fontWeight:700,lineHeight:1.2,boxShadow:'4px 5px 0 #15151B',transform:`translateX(${interpolate(p,[0,1],[isRight?240:-240,0])}px) scale(${interpolate(Math.max(0,age-delay),[0,7],[.72,1],clamp)})`}}>{label}</div>};
 return <AbsoluteFill style={{background:'#E9F8FC',backgroundImage:'linear-gradient(90deg,#FFFFFF77 1px,transparent 1px),linear-gradient(#FFFFFF77 1px,transparent 1px)',backgroundSize:'32px 32px',overflow:'hidden'}}>
  <div style={{position:'absolute',inset:'5% 8% 15%',borderRadius:58,background:'#FFFDF8',border:'7px solid #15151B',boxShadow:'14px 15px 0 #15151B',overflow:'hidden',transform:`translateY(${interpolate(p,[0,1],[160,0])}px) rotate(${Math.sin(f*.09)*.8}deg)`}}>
   <div style={{height:95,display:'flex',alignItems:'center',gap:20,padding:'0 28px',borderBottom:'4px solid #15151B',background:C.white}}><div style={{width:55,height:55,borderRadius:'50%',background:color,border:'4px solid #15151B',display:'grid',placeItems:'center',fontFamily:'Unbounded',fontWeight:900,fontSize:20}}>A</div><div style={{fontFamily:'Arial,sans-serif',fontWeight:800,fontSize:26}}>Aile Güvenlik Hattı<div style={{fontSize:16,color:C.gray,fontWeight:600}}>ÖZEL DOĞRULAMA · ŞİMDİ</div></div><div style={{marginLeft:'auto',fontFamily:'JetBrains Mono',fontWeight:700,fontSize:18}}>•••</div></div>
   <div style={{position:'absolute',top:113,left:24,right:24,bottom:100,display:'flex',flexDirection:'column',justifyContent:'center',gap:19,transform:`translateY(${drift}px)`}}>
    {scene===0&&<>{bubble('3 saniyelik kayıtla ses taklidi?', 'left',C.white,0)}{bubble('Bu kadar kısa sesle de olur.', 'right',color,5)}</>}
    {scene===1&&<>{bubble('Anne gibi duyuluyorsa?', 'left',C.white,0)}{bubble('Sesi tanıman, arayanı doğrulamaz.', 'right',color,4)}</>}
    {scene===2&&<>{bubble('Ses kopyalanmış olabilir.', 'left',C.white,0)}{bubble('Aynı ses. Farklı kişi.', 'right',color,5)}</>}
    {scene===3&&<>{bubble('ACİL! Hemen para gönder!', 'left',C.pink,0)}{bubble('Transfer isteğini durdur.', 'right',C.yellow,5)}</>}
    {scene===4&&<>{bubble('Panik yaratmaya çalışıyorlar.', 'left',C.white,0)}{bubble('Bilinmeyen aramaya güvenme.', 'right',color,4)}</>}
    {scene===5&&<>{bubble('Arama geldi. Ne yapayım?', 'left',C.white,0)}{bubble('Kapat. Para gönderme.', 'right',C.orange,4)}</>}
    {scene===6&&<>{bubble('Aile içinde gizli bir kod.', 'left',C.white,0)}{bubble('Sadece sizin bildiğiniz bir söz.', 'right',C.mint,4)}</>}
    {scene===7&&<>{bubble('10 saniye ayır.', 'left',C.white,0)}{bubble('Kodu sor. Bilinen numarayı ara.', 'right',C.yellow,4)}</>}
    {scene===8&&<>{bubble('Kod doğru mu?', 'left',C.white,0)}{bubble('Önce doğrula. Sonra hareket et.', 'right',C.blue,4)}</>}
    {scene===9&&<>{bubble('Aile rehberi hazır.', 'left',C.white,0)}{bubble('Yoruma SES yaz, gönderelim.', 'right',C.pink,4)}</>}
   </div>
   <div style={{position:'absolute',bottom:0,left:0,right:0,height:88,display:'flex',alignItems:'center',gap:13,padding:'0 22px',background:C.white,borderTop:'4px solid #15151B'}}><div style={{flex:1,border:'3px solid #15151B',borderRadius:30,padding:'12px 18px',fontFamily:'Arial,sans-serif',fontSize:21,color:C.gray}}>Mesajını doğrula…</div><div style={{width:54,height:54,borderRadius:'50%',background:C.orange,border:'4px solid #15151B',display:'grid',placeItems:'center',fontSize:27,fontWeight:900}}>↗</div></div>
  </div>
  <div style={{position:'absolute',top:52,left:54,right:54,display:'flex',justifyContent:'space-between',fontFamily:'JetBrains Mono',fontSize:17,fontWeight:500,color:C.ink}}><span>FAMILY OS / SAFETY MODE</span><span>LIVE · {String(scene+1).padStart(2,'0')}</span></div>
  <div style={{position:'absolute',right:'4%',top:'17%',transform:`rotate(${Math.sin(f*.17)*12}deg) scale(${.7+p*.3})`}}><Burst f={age-2} color={color}/></div>
  {scene===3&&<div style={{position:'absolute',left:'4%',top:'18%',padding:'13px 16px',background:C.orange,color:C.white,border:'4px solid #15151B',borderRadius:16,fontFamily:'Unbounded',fontWeight:900,fontSize:19,transform:`rotate(-8deg) scale(${p})`}}>ACİL PARA?</div>}
  <div style={{position:'absolute',left:'6%',bottom:'18%',fontFamily:'Unbounded',fontSize:20,fontWeight:900,color:C.ink,transform:`rotate(-5deg) translateY(${Math.sin(f*.2)*7}px)`}}>{sc.tag}</div>
 </AbsoluteFill>;
};

const VideoOption:React.FC<{variant:'comic'|'type'|'ui'}> = ({variant})=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();let scene=0;for(let i=1;i<BEAT_STARTS.length;i++)if(f>=s(BEAT_STARTS[i]))scene=i;
 const at=beat(scene).from,age=Math.max(0,f-at);
 const next=BEAT_STARTS.slice(1).reduce((m,w)=>Math.max(m,interpolate(f,[s(w)-4,s(w),s(w)+5],[0,1,0],{...clamp,easing:Easing.inOut(Easing.quad)})),0);
 const Content=variant==='comic'?ComicScene:variant==='type'?TypeScene:UiScene;
 return <AbsoluteFill style={{background:C.paper}}>
  <div style={{position:'absolute',inset:0,transform:`scale(${1+next*.06})`,filter:`blur(${next*7}px)`}}><Content scene={scene} f={f} age={age}/></div>
  <div style={{position:'absolute',left:52,right:52,bottom:30,height:4,background:'#15151B22'}}><div style={{height:'100%',width:`${((f+1)/DURATION)*100}%`,background:C.ink}}/></div>
  <CaptionLine f={f}/>
  <Audio src={staticFile(AUDIO)} volume={1}/><Audio src={staticFile('audio/music_bed_015.wav')} volume={.5}/>
  {[...BEAT_STARTS.slice(1).map((w)=>({at:Math.max(0,s(w)-3),name:'whoosh',len:10,volume:.15})),{at:DURATION-42,name:'chime',len:16,volume:.16}].map((cue,i)=><Sequence key={`${cue.name}-${i}`} from={cue.at} durationInFrames={cue.len}><Audio src={staticFile(`audio/sfx/${cue.name}.wav`)} volume={cue.volume}/></Sequence>)}
 </AbsoluteFill>;
};
export const VID015Comic:React.FC=()=> <VideoOption variant="comic"/>;
export const VID015KineticType:React.FC=()=> <VideoOption variant="type"/>;
export const VID015FamilyUI:React.FC=()=> <VideoOption variant="ui"/>;
