// iOS의 불투명 1024px 원본에서 Android와 웹 아이콘, 양쪽 시작 화면을 만든다.
// node tools/make_icons.mjs [--preview]  ·  FFmpeg (drawtext 포함)
import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {iconFilter, splashFilter} from './icon_art.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const res = 'mobile/android/app/src/main/res';
const ios = 'mobile/ios/App/App/Assets.xcassets';
const source = ios + '/AppIcon.appiconset/AppIcon-512@2x.png';
const master = fs.readFileSync(path.join(root,source));
if (master.readUInt32BE(16)!==1024 || master.readUInt32BE(20)!==1024 || master[25]!==2)
  throw Error('iOS 원본은 불투명 RGB 1024×1024 PNG여야 합니다.');
const preview = process.argv.includes('--preview');
const write = (file, data) => {
  const p=path.join(root,file);
  fs.mkdirSync(path.dirname(p),{recursive:true});
  fs.writeFileSync(p,data);
};
function png(filter) {
  return execFileSync('ffmpeg',['-hide_banner','-loglevel','error','-i',source,'-vf',filter,
    '-frames:v','1','-compression_level','9','-f','image2pipe','-c:v','png','pipe:1'],
    {cwd:root,maxBuffer:16*1024*1024});
}
const uri = bytes => 'data:image/png;base64,'+bytes.toString('base64');
if (preview) {
  const images=[master,png(iconFilter(192,'round')),png(iconFilter(432,'adaptive')),png(splashFilter(480,800))];
  write('design/prototypes/app-icon.html','<!doctype html><meta charset="utf-8"><title>탐정의 서재</title><body style="background:#14272a">'+images.map(x=>'<img style="margin:1rem;vertical-align:middle;width:240px" src="'+uri(x)+'">').join(''));
} else {
  const density = [['mdpi',1,320,480],['hdpi',1.5,480,800],['xhdpi',2,720,1280],['xxhdpi',3,960,1600],['xxxhdpi',4,1280,1920]];
  for(const [id,k,w,h] of density) {
    const base=res+'/mipmap-'+id+'/ic_launcher';
    write(base+'.png',png(iconFilter(48*k)));
    write(base+'_round.png',png(iconFilter(48*k,'round')));
    write(base+'_foreground.png',png(iconFilter(108*k,'adaptive')));
    write(res+'/drawable-port-'+id+'/splash.png',png(splashFilter(w,h)));
    const landscape=png(splashFilter(h,w));
    write(res+'/drawable-land-'+id+'/splash.png',landscape);
    if(id==='mdpi') write(res+'/drawable/splash.png',landscape);
  }
  const launch=png(splashFilter(2732,2732));
  for(const suffix of ['','-1','-2']) write(ios+'/Splash.imageset/splash-2732x2732'+suffix+'.png',launch);
  const web = uri(png(iconFilter(128)));
  write('app/icon.svg','<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128"><image width="128" height="128" href="'+web+'"/></svg>\n');
}
