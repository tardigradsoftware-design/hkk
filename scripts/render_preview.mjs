import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
import Chromium, {inflate} from '@sparticuz/chromium';

const id=process.env.VIDEO_ID??'015';
const libDir='/tmp/al2023/lib';
if(!existsSync(join(libDir,'libnspr4.so'))){await inflate(join(process.cwd(),'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));}
const browser=await Chromium.executablePath();
const output=`out/VID_${id}_YapayTU_preview.mp4`;
const result=spawnSync('npx',['remotion','render','src/index.ts',`VID-${id}-YapayTU`,output,'--scale=0.5','--crf=36','--jpeg-quality=40',`--browser-executable=${browser}`],{stdio:'inherit',env:{...process.env,LD_LIBRARY_PATH:`${libDir}:${process.env.LD_LIBRARY_PATH??''}`}});
process.exit(result.status??1);
