import argparse, json, math, subprocess, wave
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
parser=argparse.ArgumentParser(description='Prepare frame-level audio envelope and a continuous ambient bed.')
parser.add_argument('--audio',default='public/audio/VID_013_kisa.mp3')
parser.add_argument('--id',default='013',help='Two/three digit video ID')
parser.add_argument('--duration',type=float,default=None,help='MP3 duration; measured automatically when omitted')
args=parser.parse_args()
AUDIO=ROOT/args.audio; OUT=ROOT/'public/audio'; FPS=30; RATE=24000
ffmpeg=ROOT/'node_modules/@ffmpeg-installer/linux-x64/ffmpeg'
probe=subprocess.check_output([str(ffmpeg),'-v','error','-i',str(AUDIO),'-f','s16le','-ac','1','-ar',str(RATE),'-'])
samples=[int.from_bytes(probe[i:i+2],'little',signed=True)/32768 for i in range(0,len(probe)-1,2)]
DURATION=args.duration or len(samples)/RATE
per=RATE//FPS
rms=[]
for i in range(math.ceil(len(samples)/per)):
    seg=samples[i*per:(i+1)*per]
    rms.append(round(math.sqrt(sum(x*x for x in seg)/max(1,len(seg))),5))
peak=max(rms) or 1
(ROOT/f'src/shorts/audio_rms_{args.id}.json').write_text(json.dumps([round(min(1,x/peak),4) for x in rms]))

# Original continuous ambient bed, with slow chord shifts and a gentle pulse.
N=math.ceil(DURATION*RATE)
chords=[(130.81,164.81,196.00),(110.00,138.59,164.81),(98.00,123.47,146.83),(116.54,146.83,174.61)]
with wave.open(str(OUT/f'music_bed_{args.id}.wav'),'wb') as f:
    f.setparams((1,2,RATE,N,'NONE','not compressed'))
    frames=bytearray()
    for i in range(N):
        t=i/RATE; section=int(t//5.65)%4; phase=(t%5.65)/5.65
        blend=min(1,phase*8,(1-phase)*8)
        a,b,c=chords[section]
        pad=(math.sin(2*math.pi*a*t)+.7*math.sin(2*math.pi*b*t)+.45*math.sin(2*math.pi*c*t))/2.15
        pulse=math.sin(2*math.pi*(a/2)*t)*(.62+.08*math.sin(2*math.pi*.18*t))
        val=(pad*.58+pulse*.42)*.075*max(.45,blend)
        frames.extend(int(max(-1,min(1,val))*32767).to_bytes(2,'little',signed=True))
    f.writeframes(frames)
print(f'{AUDIO.name}: {DURATION:.3f}s, {len(rms)} RMS frames, music_bed_{args.id}.wav')
