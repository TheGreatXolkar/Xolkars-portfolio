const artworks=[
  {title:'The Fire Serpent',type:'Fantasy · Fan render',image:'fire-serpent.webp'},
  {title:'The Frozen Frontier',type:'Historical · Environment',image:'frozen-frontier.webp'},
  {title:'Into the Ice',type:'Survival · Cinematic',image:'ice-cave.webp'},
  {title:'Infernal Riders',type:'Dark fantasy · Fan render',image:'infernal-riders.webp'},
  {title:'The Corridor',type:'Sci-fi · Fan render',image:'corridor.webp'},
  {title:'Tombstone',type:'Western · Game key art',image:'tombstone.webp'}
];
const processes=[
  {art:0,viewport:'fire-serpent-process.webp',note:'Fire and water effects, dramatic contrast, and a reflective environment bring the duel to life.'},
  {art:3,viewport:'infernal-riders-process.webp',note:'Flame effects, reflective metal and a night-time desert create a supernatural atmosphere.'},
  {art:4,viewport:'corridor-process.webp',note:'Character staging, atmospheric haze and red light transform a corridor into a cinematic action scene.'},
  {art:5,viewport:'tombstone-process.webp',note:'Dynamic posing, warm sunset light and layered props give the Western chase its sense of motion.'}
];
const dialog=document.querySelector('#lightbox'),image=document.querySelector('#lightbox-img'),title=document.querySelector('#lightbox-title'),subtitle=document.querySelector('#lightbox-subtitle'),counter=document.querySelector('#lightbox-count'),prev=document.querySelector('#prev'),next=document.querySelector('#next');
let current=0,selected=0,processView=false,focusReturn=null;
function renderArt(index){
  current=(index+artworks.length)%artworks.length;processView=false;const art=artworks[current];
  image.src='images/'+art.image;image.alt=art.title;title.textContent=art.title;subtitle.textContent=art.type;counter.textContent=(current+1)+' / '+artworks.length;prev.hidden=false;next.hidden=false;
}
function openArt(index){focusReturn=document.activeElement;renderArt(index);if(!dialog.open)dialog.showModal();document.querySelector('#close').focus()}
document.querySelectorAll('.art-open').forEach(b=>b.addEventListener('click',()=>openArt(Number(b.dataset.art))));
function move(n){if(!processView)renderArt(current+n)}
prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));document.querySelector('#close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{focusReturn?.focus();focusReturn=null});
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.addEventListener('keydown',e=>{if(!dialog.open)return;if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1)});
const tabs=Array.from(document.querySelectorAll('[data-process]')),vp=document.querySelector('#viewport-img'),fin=document.querySelector('#final-img'),note=document.querySelector('#process-note'),panel=document.querySelector('#process-panel');
function selectProcess(i){selected=i;const p=processes[i],art=artworks[p.art];tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1});panel.setAttribute('aria-labelledby','tab-'+i);vp.src='images/'+p.viewport;vp.alt='Blender viewport of '+art.title;fin.src='images/'+art.image;fin.alt='Final render of '+art.title;note.textContent=p.note}
tabs.forEach((t,i)=>{t.addEventListener('click',()=>selectProcess(i));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const j=e.key==='Home'?0:e.key==='End'?tabs.length-1:(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;selectProcess(j);tabs[j].focus()}})});
selectProcess(0);
document.querySelector('#final-open').addEventListener('click',()=>openArt(processes[selected].art));
document.querySelector('#viewport-open').addEventListener('click',()=>{focusReturn=document.activeElement;processView=true;const p=processes[selected],art=artworks[p.art];image.src='images/'+p.viewport;image.alt='Blender viewport of '+art.title;title.textContent=art.title;subtitle.textContent='Blender viewport';counter.textContent='Behind the render';prev.hidden=true;next.hidden=true;dialog.showModal();document.querySelector('#close').focus()});
const toast=document.querySelector('#toast');let timer;function message(s){toast.textContent=s;toast.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove('visible'),2800)}
document.querySelector('#share').addEventListener('click',async()=>{const url=location.origin+location.pathname;try{if(navigator.share){await navigator.share({title:'Xolkar — Roblox GFX Portfolio',url});return}}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(url);message('Portfolio link copied.')}catch{window.prompt('Copy your portfolio link:',url)}});
