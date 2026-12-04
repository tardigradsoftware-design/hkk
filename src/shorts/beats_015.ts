import type {Caption} from '@remotion/captions';
import captionJson from '../../public/audio/VID_015_captions.json';

export const CAPTIONS=captionJson as Caption[];
export const WORDS=CAPTIONS.map((caption)=>caption.text);
export const FPS=30;
export const WORD_STARTS=CAPTIONS.map((caption)=>Math.round(caption.startMs*FPS/1000));
export const DURATION=Math.ceil(23.064*FPS);
export const s=(wordIndex:number)=>Math.round((CAPTIONS[Math.min(WORDS.length-1,Math.max(0,wordIndex))]?.startMs??0)*FPS/1000);
export const e=(wordIndex:number)=>Math.round((CAPTIONS[Math.min(WORDS.length-1,Math.max(0,wordIndex))]?.endMs??0)*FPS/1000);
export const BEAT_STARTS=[0,6,12,14,17,21,25,29,33,36];
export const beat=(k:number)=>({from:k<10?s(BEAT_STARTS[k]):DURATION-45,to:k<9?s(BEAT_STARTS[k+1]):DURATION});
export const AUDIO='audio/VID_015_kisa.mp3';
