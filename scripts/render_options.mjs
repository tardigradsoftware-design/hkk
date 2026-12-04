import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
import {join} from 'node:path';
import Chromium, {inflate} from '@sparticuz/chromium';
const libDir='/tmp/al2023/lib';
if(!existsSync(join(libDir,'libnspr4.so'))) await inflate(join(process.cwd(),'node_modules/@sparticuz/chromium/bin/al2023.tar.br'));
const browser=await Chromium.executablePath();
const env={...process.env,LD_LIBRARY_PATH:`${libDir}:${process.env.LD_LIBRARY_PATH??''}`};
for(const [id,name] of [['VID-015-Comic','VID_015_COMIC_preview.mp4'],['VID-015-KineticType','VID_015_KINETIC_TYPE_preview.mp4'],['VID-015-FamilyUI','VID_015_FAMILY_UI_preview.mp4']]){
 console.log(`\nRendering ${id}...`);
 const result=spawnSync('npx',['remotion','render','src/index.ts',id,`out/${name}`,'--scale=0.5','--crf=36','--jpeg-quality=40',`--browser-executable=${browser}`],{stdio:'inherit',env});
 if(result.status!==0) process.exit(result.status??1);
}
