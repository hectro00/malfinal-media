import {load} from './collage.js';
const qs=new URLSearchParams(location.search);const A=(await(await fetch('assets.json')).json());
await Promise.all([...A.map(load),...['900 40px Archivo','40px Marker','900 40px Playf','500 40px Playf','700 40px Mono'].map(f=>document.fonts.load(f))]);
const M=await import('./'+(qs.get('s')||'scene.js'));window.FRAMES=M.FRAMES;window.ready=true;
