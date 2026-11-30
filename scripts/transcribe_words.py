#!/usr/bin/env python3
"""Local Turkish Whisper alignment: emits Remotion Caption JSON word by word."""
import argparse, json, math, re, subprocess, unicodedata
from pathlib import Path
from faster_whisper import WhisperModel

ROOT=Path(__file__).resolve().parents[1]
FFMPEG=ROOT/'node_modules/@ffmpeg-installer/linux-x64/ffmpeg'
MODEL=ROOT/'.cache/whisper-model'

def norm(text):
    text=unicodedata.normalize('NFD',text.casefold())
    text=''.join(ch for ch in text if not unicodedata.combining(ch))
    text=re.sub(r'[^a-z0-9]+','',text)
    return {'uc':'3','on':'10','birebir':'birebir'}.get(text,text)

def first_voiced_time(audio):
    raw=subprocess.check_output([str(FFMPEG),'-v','error','-i',str(audio),'-f','s16le','-ac','1','-ar','24000','-'])
    samples=[int.from_bytes(raw[i:i+2],'little',signed=True)/32768 for i in range(0,len(raw)-1,2)]
    hop=240
    rms=[math.sqrt(sum(x*x for x in samples[i:i+hop])/max(1,len(samples[i:i+hop]))) for i in range(0,len(samples),hop)]
    threshold=max(rms)*.012
    return next((i*.01 for i,x in enumerate(rms) if x>threshold),0.0)

def main():
    ap=argparse.ArgumentParser()
    ap.add_argument('--audio',required=True); ap.add_argument('--transcript',required=True); ap.add_argument('--output',required=True)
    args=ap.parse_args(); audio=Path(args.audio); transcript=Path(args.transcript); output=Path(args.output)
    target=transcript.read_text(encoding='utf-8').split()
    model=WhisperModel(str(MODEL),device='cpu',compute_type='int8',cpu_threads=4)
    segments,info=model.transcribe(str(audio),language='tr',word_timestamps=True,vad_filter=False,beam_size=5)
    raw=[w for seg in segments for w in (seg.words or [])]
    aligned=[]; i=0
    while i<len(raw):
        w=raw[i]; token=norm(w.word)
        # Whisper may split the spoken compound “birebir” into two tokens.
        if token=='bire' and i+1<len(raw) and norm(raw[i+1].word)=='bir':
            aligned.append((w.start,raw[i+1].end,'birebir',min(w.probability,raw[i+1].probability))); i+=2; continue
        if token=='bire':
            raise ValueError('Could not safely merge Whisper tokens for birebir')
        aligned.append((w.start,w.end,token,w.probability)); i+=1
    found=[x[2] for x in aligned]; expected=[norm(x) for x in target]
    if found!=expected:
        raise ValueError('Whisper/script mismatch.\nWhisper: '+repr(found)+'\nScript: '+repr(expected))
    first=first_voiced_time(audio)
    captions=[]
    for i,(start,end,_,conf) in enumerate(aligned):
        if i==0: start=max(start,first)
        start_ms=round(start*1000); end_ms=round(end*1000)
        captions.append({'text':target[i],'startMs':start_ms,'endMs':max(start_ms+1,end_ms),'timestampMs':None,'confidence':round(float(conf),4)})
    output.parent.mkdir(parents=True,exist_ok=True)
    output.write_text(json.dumps(captions,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Whisper {info.language} · {len(captions)} word timings · {info.duration:.3f}s · first voice {first:.3f}s')
    print(f'Wrote {output}')

if __name__=='__main__': main()
