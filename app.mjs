import {talks,licenses,media,search,clock,estimate,speakers,reels,playerURL} from './catalog.mjs?v=6';
import {createPreferences,parseRoute,maxPins,draftLimit} from './browser-state.mjs?v=6';
const $=s=>document.querySelector(s);
const root=$('main');
// System fonts remain usable if the optional font service is slow or blocked.
$('#typefaces').media='all';
root.addEventListener('error',e=>{
  const image=e.target;
  if(image instanceof HTMLImageElement && image.closest('.original')){
    const fallback=document.createElement('span');
    fallback.className='artFallback';
    fallback.textContent=image.alt;
    image.replaceWith(fallback);
  }
},true);
const icons={
  up:'M12 20V4M5 11L12 4L19 11',
  down:'M12 4V20M5 13L12 20L19 13',
  replay:'M3 10L3 4M3 10H9M3 10A9 9 0 1 1 4 16',
  film:'M3 4H21V20H3Z M3 9H21M3 15H21 M8 4V9 M16 4V9 M8 15V20 M16 15V20',
  reels:'M5 3H19Q21 3 21 5V19Q21 21 19 21H5Q3 21 3 19V5Q3 3 5 3ZM3 8H21M7 3L10 8M14 3L17 8M10 11L16 14.5L10 18Z',
  bookmark:'M6 4Q6 3 7 3H17Q18 3 18 4V21L12 17L6 21Z',
  mic:'M9 5a3 3 0 0 1 6 0v7a3 3 0 0 1-6 0ZM5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6',
  search:'M17 10.5A6.8 6.8 0 1 1 3.4 10.5a6.8 6.8 0 0 1 13.6 0ZM15.5 15.5l5.5 5.5',
  arrow:'M4 12H20m-7-7 7 7-7 7',
  play:'M7 4L20 12L7 20Z',
  back:'M20 12H4m7-7-7 7 7 7',
  grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z',
  list:'M8 5H21M8 12H21M8 19H21M3 5h.1M3 12h.1M3 19h.1',
  x:'M6 6l12 12M18 6L6 18',
  star:'M12 1V23M1 12H23M4 4L20 20M4 20L20 4',
  clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM12 6v6l4 2',
  pin:'M6 3H18L16 6V10L20 15H4L8 10V6ZM12 15V22',
  copy:'M9 9H21V21H9ZM5 15H3V3H15V5'
};
function icon(name){
  return `<svg aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="${name==='play'?'currentColor':'none'}" stroke-width="${name==='star'?3:1.85}"><path d="${icons[name]}"/></svg>`;
}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
let notice;
function say(msg){
  $('#toast').textContent=msg;
  clearTimeout(notice);
  notice=setTimeout(()=>$('#toast').textContent='',3000);
}
const {read,write,clear}=createPreferences(talks,()=>window.localStorage,say);
// Preserve older drafts. For new sessions, remembering a pitch is opt-in.
let pitch=read('draft','');
let rememberPitch=Boolean(pitch);
let draftStored=rememberPitch;
const saved=new Set(read('saved',[]));
function count(){$('#count').textContent=saved.size?' '+saved.size:''}
count();
const saveBtn=t=>`<button class="save" data-save="${t.id}" aria-label="Save ${t.speaker} talk · ${t.title}" title="Save this full talk" aria-pressed="${saved.has(t.id)}">${icon('bookmark')}</button>`;
const colors=new Map(talks.map((t,i)=>[t.id,'tone-'+i+' motif-'+i%6]));
const art=(t,defer=false)=>t.art==null?`<div class="art original"><img src="https://i.ytimg.com/vi/${t.youtube}/mqdefault.jpg" loading="lazy" alt="${escape(t.speaker)}"></div>`:`<div class="art a${t.art}${defer&&covers&&t.art<6?' deferred':''}" role="img" aria-label="Editorial illustration for ${t.speaker}"></div>`;
// Load the large, below-the-fold illustration sheets only near the viewport.
const covers=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
    target.classList.remove('deferred');
    covers.unobserve(target);
  }
},{rootMargin:'400px'}):null;
function card(t){
  return `<article class="card ${colors.get(t.id)}"><a href="#talk/${t.id}">
   <div class="cover">${art(t,true)}<span class="play">${icon('play')}</span><span class="duration">${t.rights==='embed'?'YouTube':clock(t.duration)}</span></div>
   <div class="meta">${t.speaker}<i></i><span>${t.skill}</span></div><h3>${t.title}</h3>${t.rights==='embed'?`<div class="channel">${escape(t.event)}</div>`:''}
   </a>${saveBtn(t)}</article>`;
}
let query='',skill='',list=false,savedPage=false;
function library(only){
  savedPage=only;
  root.innerHTML=`${only?`<section class="intro"><div class="label">Your library</div><h1>Saved <em>talks.</em></h1><p>Keep a few stories close for your next pitch. Saved on this browser.</p></section>`:`
    <section class="hero">
     <div class="copy">
      <div class="label">${icon('star')} By NexFounders</div>
      <h1>Tell a story<br>people <em>remember.</em></h1>
      <p>Watch real talks, discover what makes them work, and practice telling your own founder story.</p>
      <form role="search">${icon('search')}<input type="search" aria-label="Search speakers, topics or techniques" placeholder="Search speakers or topics…" maxlength="100">
      <button class="go" aria-label="Search">${icon('arrow')}</button></form>
      <a class="teaser" href="#reels">${icon('reels')} Watch ${reels.length} reels <span>· Under a minute</span> ${icon('arrow')}</a>
     </div>
     <img alt="" class="heroart" src="assets/hero.jpg" width="1536" height="1024" fetchpriority="high">
    </section>`}
    <section id="collection" aria-label="Talk library">
    <div class="tools">
     <h2>${only?'Your picks':'Full videos <sup>'+talks.length+'</sup>'}</h2>
     <div class="filters">${['','Hooks','Emotion','Trust','Clarity','Persuasion','Connection'].map(f=>`<button data-filter="${f}" aria-pressed="${skill===f}">${f||'All videos'}</button>`).join('')}</div>
     <div class="view"><button aria-label="Grid view" aria-pressed="${!list}" data-mode="grid">${icon('grid')}</button><button aria-label="List view" aria-pressed="${list}" data-mode="list">${icon('list')}</button></div>
    </div>
    <div id="result" role="status"></div><div id="cards"></div></section>
    <aside class="banner"><div><div class="label">Your turn</div><h2>Got a minute? Try your pitch.</h2></div><a class="pill black" href="#practice">Start practicing ${icon('arrow')}</a></aside>`;
  if(!only){
    const input=$('input');
    input.value=query;
    input.oninput=()=>{query=input.value.slice(0,100);renderCards()};
    $('form').onsubmit=e=>{e.preventDefault();input.blur();$('#collection').scrollIntoView({block:'start'})};
  }
  leave=()=>covers?.disconnect();
  renderCards();
}
function renderCards(){
  const results=search(savedPage?'':query,skill,talks.filter(t=>!savedPage||saved.has(t.id)));
  const filtering=(!savedPage&&query.trim())||skill;
  const result=$('#result');
  result.replaceChildren();
  if(filtering){
    const reset=document.createElement('button');
    reset.dataset.reset='';
    reset.innerHTML='Clear filters '+icon('x');
    result.append(results.length+' video'+(results.length===1?'':'s')+(!savedPage&&query.trim()?' for “'+query+'”':''),reset);
  }
  covers?.disconnect();
  $('#cards').className=list?'list':'grid';
  $('#cards').innerHTML=results.map(card).join('')||`<div class="empty"><h3>${savedPage&&!saved.size?'A place for your favourites':'No matching videos yet'}</h3><p>${savedPage&&!saved.size?'Tap the bookmark on any talk to save it here.':'We only include reviewed recordings. Try a speaker, “pitch” or “trust”.'}</p>${savedPage?'<a href="#explore" class="pill black">Explore talks</a>':'<button class="pill black" data-reset>Show all talks</button>'}</div>`;
  root.querySelectorAll('.art.deferred').forEach(el=>covers.observe(el));
}
function credit(t){
 const [label,url]=licenses[t.rights];
 if(t.rights==='embed')return `<div class="credit"><a href="${media(t).source}" target="_blank" rel="noopener noreferrer">${escape(t.sourceTitle)} ↗</a><div>${escape(t.author)} · <a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a></div></div>`;
 return `<div class="credit"><a target="_blank" rel="noopener noreferrer" href="${media(t).source}">${escape(decodeURIComponent(t.file).replaceAll('_',' ').replace('.webm',''))} ↗</a>
 <div>${t.author} · <a href="${url}" target="_blank" rel="noopener noreferrer">${label}</a> · Unmodified via Wikimedia Commons</div></div>`;
}
const back=()=>`<a class="back" href="#${savedPage?'saved':'explore'}">${icon('back')} ${savedPage?'Saved talks':'Full videos'}</a>`;
let leave=()=>{};
// Keep the publisher’s controls and the complete recording available.
function playerFrame(t,start=0,end=null,play=false){
 const frame=document.createElement('iframe');
 frame.title=t.speaker+' • '+t.event;
 frame.referrerPolicy='strict-origin-when-cross-origin';
 frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen; microphone 'none'; camera 'none'; geolocation 'none'";
 frame.src=playerURL(t,start,end,play);
 return frame;
}
function embed(t,start=0,end=null,play=false){
 const frame=playerFrame(t,start,end,play);
 $('#player').classList.add('youtube');
 $('#player').replaceChildren(frame);
 $('#external').href=media(t).source+(start?'&t='+start+'s':'');
}
const external=t=>`<a class="external" id="external" href="${media(t).source}" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>`;
const forTalk=t=>reels.filter(r=>r.talk.id===t.id);
const reelURL=r=>'#reels/'+r.id;
function videoLesson(t,from){
 const buttons=[...root.querySelectorAll('[data-beat]')];
 const selected=forTalk(t);
 const key='pins-'+t.id;
 const pins=new Set(read(key,[]));
 let current=null;
 $('#error').innerHTML=`<div class="underVideo">${external(t)}${from?'<button id="restart">Start from beginning</button>':selected.length?`<a href="${reelURL(selected[0])}">${icon('reels')} View reels</a>`:''}</div>`;
 function draw(){
   $('#pins').innerHTML=t.beats.map(([s],i)=>pins.has(s)?`<span><button data-jump="${i}">${icon('play')}${clock(s)}</button><button data-unpin="${s}" aria-label="Remove pin at ${clock(s)}">${icon('x')}</button></span>`:'').join('');
   const pinned=current!==null&&pins.has(t.beats[current][0]);
   $('#pin').innerHTML=icon('pin')+(pinned?'Unpin lesson':'Pin lesson');
   $('#pin').setAttribute('aria-pressed',pinned);
   $('#pin').title='Pin this lesson timestamp';
   $('#pin').disabled=current===null;
 }
 function select(i,play=true){
   current=i;
   embed(t,t.beats[i][0],null,play);
   buttons.forEach((b,j)=>{b.setAttribute('aria-expanded',j===i);b.nextElementSibling.hidden=j!==i});
   draw();
   if(play&&innerWidth<850)$('#player').scrollIntoView({block:'start'});
 }
 buttons.forEach((b,i)=>b.onclick=()=>select(i));
 $('#pin').onclick=()=>{
   const s=t.beats[current][0];
   if(pins.has(s))pins.delete(s);
   else{pins.add(s);if(!saved.has(t.id))$('.save').click()}
   write(key,[...pins]);draw();
 };
 $('#pins').onclick=e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.dataset.jump!==undefined)select(+b.dataset.jump);
   else{pins.delete(+b.dataset.unpin);write(key,[...pins]);draw()}
 };
 if(from){
   current=from.i;
   buttons.forEach((b,j)=>{b.setAttribute('aria-expanded',j===current);b.nextElementSibling.hidden=j!==current});
   const restart=$('#restart');
   const notice=document.createElement('p');
   notice.className='sub';
   notice.textContent='Full video from '+clock(from.end)+' · Picking up after the reel';
   $('#error').prepend(notice);
   const reset=()=>{notice.remove();restart.remove()};
   restart.onclick=()=>{reset();current=0;embed(t,0,null,true);draw();
     buttons.forEach((b,j)=>{b.setAttribute('aria-expanded',!j);b.nextElementSibling.hidden=!!j});
     history.replaceState(null,'','#talk/'+t.id)};
   for(const b of buttons)b.addEventListener('click',()=>notice.remove(),{once:true});
   embed(t,from.end,null,true);
 }else{embed(t);current=0}
 draw();
}
let reelSpeaker='',autoReels=false;
function showReels(id){
 const chosen=reels.find(r=>r.id===id);
 if(!chosen||chosen.talk.speaker!==reelSpeaker)reelSpeaker='';
 const queue=reels.filter(r=>!reelSpeaker||r.talk.speaker===reelSpeaker);
 const initial=Math.max(0,queue.indexOf(chosen));
 const number=i=>String(i+1).padStart(2,'0');
 const filter=(name,i)=>`<button data-speaker="${name}" aria-pressed="${name===reelSpeaker}">
    ${name?`<span class="portrait a${i+5}" aria-hidden="true"></span>`:icon('reels')}${name||'All speakers'}</button>`;
 const slide=(r,i)=>{
   const t=r.talk;
   return `<article class="reel tone-${reels.indexOf(r)} motif-${reels.indexOf(r)%6}" aria-label="${i+1} of ${queue.length} · ${t.speaker}">
    <div class="post">
     <div class="reel-heading">
      <div class="byline"><span class="portrait a${6+speakers.indexOf(t.speaker)}" aria-hidden="true"></span>
       <b>${t.speaker}</b><span class="reel-length">${icon('clock')} ${r.end-r.start}s</span></div>
      <h2>${r.title}</h2>
     </div>
     <div class="reel-player"></div>
     <div class="reel-body">
      <div class="watchrow">
        <a class="pill black watch" href="#talk/${t.id}/${r.i}">${icon('play')} Watch full video ${icon('arrow')}</a>
        <button class="again" aria-label="Replay reel" title="Replay reel">${icon('replay')}</button>
        ${saveBtn(t)}
      </div>
      <div class="takeaway"><b>${t.skill} · ${t.technique}</b><p>${r.insight}</p></div>
      <div class="reel-footer"><a href="${media(t).source}&t=${r.start}s" rel="noopener noreferrer" target="_blank">YouTube · ${escape(t.author)} ↗</a>
       <a class="practice-link" href="#practice/${t.id}/${r.i}">Practice this ${icon('arrow')}</a>
       <span class="time-range">${clock(r.start)} – ${clock(r.end)}</span></div>
     </div>
    </div>
   </article>`;
 };
 root.innerHTML=`<div class="reel-stage">
  <aside class="reel-index">
    <h1>Reels<em>.</em></h1><p class="sub">${queue.length} clips · Under 60 seconds</p>
    <div class="speakers" role="group" aria-label="Filter by speaker">${['',...speakers].map(filter).join('')}</div>
    <select id="pickSpeaker" aria-label="Choose speaker">
     ${['',...speakers].map(name=>`<option value="${name}" ${name===reelSpeaker?'selected':''}>${name||'All speakers'}</option>`).join('')}
    </select>
    <label class="auto"><input type="checkbox" id="autoplay" ${autoReels?'checked':''}><span>Play on scroll</span></label>
    <a class="allvideos" href="#explore">${icon('film')}Full videos ${icon('arrow')}</a>
  </aside>
  <section class="feed" aria-label="Founder reels">${queue.map(slide).join('')}</section>
  <aside class="reel-coach">
   <div class="position"><button id="prev" aria-label="Previous reel">${icon('up')}</button>
    <span id="where" role="status"></span>
    <button id="next" aria-label="Next reel">${icon('down')}</button></div>
   <div class="cue"><div class="label">${icon('star')} Try it in your pitch</div><p id="exercise"></p>
      <a id="tryReel" class="pill black">Practice this ${icon('arrow')}</a></div>
   <div class="swipeHint">${icon('down')} Scroll for the next reel</div>
  </aside></div>`;
 const articles=Array.from(root.querySelectorAll('.reel'));
 const prev=$('#prev'),next=$('#next'),where=$('#where');
 const indexPanel=$('.reel-index');
 let current=-1,scheduled=0,active=true;
 const dock=()=>$('header').offsetHeight+(matchMedia('(max-width: 900px)').matches?indexPanel.offsetHeight:0);
 function activate(i,play=false,force=false){
   if(!active||i<0||i>=queue.length||(!force&&current===i))return;
   if(current>=0&&current!==i)articles[current].querySelector('.reel-player').replaceChildren();
   current=i;
   const r=queue[i],box=articles[i].querySelector('.reel-player');
   box.replaceChildren(playerFrame(r.talk,r.start,r.end,play&&!document.hidden));
   where.textContent=number(i)+' / '+queue.length;
   prev.disabled=i===0;next.disabled=i===queue.length-1;
   $('#exercise').textContent=r.exercise;
   $('#tryReel').href='#practice/'+r.talk.id+'/'+r.i;
   $('.reel-coach').className='reel-coach tone-'+reels.indexOf(r);
   if(location.hash!==reelURL(r))history.replaceState(null,'',reelURL(r));
 }
 function jump(i,instant=false){
   if(i<0||i>=queue.length)return;
   const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
   articles[i].scrollIntoView({block:'start',behavior:instant||reduce?'instant':'smooth'});
 }
 function onScroll(){
   if(scheduled||!active)return;
   scheduled=requestAnimationFrame(()=>{
     scheduled=0;
     if(!active)return;
     const middle=(dock()+window.innerHeight)/2;
     const index=articles.findIndex(el=>el.getBoundingClientRect().bottom>middle);
     if(index!==-1)activate(index,autoReels);
   });
 }
 function keys(e){
   if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target.tagName==='SELECT')return;
   const direction={ArrowDown:1,ArrowRight:1,PageDown:1,ArrowUp:-1,ArrowLeft:-1,PageUp:-1}[e.key];
   if(direction){e.preventDefault();jump(current+direction)}
 }
 prev.onclick=()=>jump(current-1);
 next.onclick=()=>jump(current+1);
 articles.forEach((article,i)=>{
   article.querySelector('.again').onclick=()=>{jump(i,true);activate(i,true,true)};
 });
 $('#autoplay').onchange=e=>{
   autoReels=e.target.checked;
   if(autoReels){activate(current,true,true);say('Play on scroll is on. If paused, tap the player.')}
 };
 function chooseSpeaker(name){
   reelSpeaker=speakers.includes(name)?name:'';
   const first=reels.find(r=>!reelSpeaker||r.talk.speaker===reelSpeaker);
   leave();showReels(first.id);
 }
 root.querySelectorAll('[data-speaker]').forEach(b=>b.onclick=()=>chooseSpeaker(b.dataset.speaker));
 $('#pickSpeaker').onchange=e=>chooseSpeaker(e.target.value);
 leave=()=>{
   active=false;
   cancelAnimationFrame(scheduled);
   window.removeEventListener('scroll',onScroll);
   window.removeEventListener('resize',onScroll);
   document.removeEventListener('keydown',keys);
   root.querySelector('.reel-player iframe')?.remove();
 };
 activate(initial,autoReels);
 jump(initial,true);
 document.addEventListener('keydown',keys);
 window.addEventListener('scroll',onScroll,{passive:true});
 window.addEventListener('resize',onScroll);
}
function lesson(t,beat){
 const from=forTalk(t).find(r=>r.i===beat);
 const urls=media(t);
 root.innerHTML=`${from?`<a class="back" href="${reelURL(from)}">${icon('back')} Back to reel</a>`:back()}<div class="lesson ${colors.get(t.id)}">
 <section>
 <div id="player" class="cover">${art(t)}<button id="play" class="play" aria-label="Play talk">${icon('play')}</button></div>
 <div id="error" role="status"></div>
 <div class="row"><div class="meta">${t.speaker}<i></i>${t.rights==='embed'?escape(t.author):clock(t.duration)}</div><div class="actions"><button id="pin" title="Pin current moment" disabled>${icon('pin')} Pin moment</button>${saveBtn(t)}</div></div>
 <div id="pins"></div>
 <h1>${t.title}</h1><p>${t.intro}</p>
 <div class="sub">${t.event} · ${t.skill} / ${t.technique}</div>${credit(t)}
 </section>
 <section class="notes"><div class="label">${icon('star')} Story breakdown</div>
 <h2>What to listen for</h2><p class="sub">Jump to a suggested starting point. Times are approximate.</p>
 ${t.beats.map(([time,name,why,how],i)=>`<div class="beat"><button data-beat="${i}" aria-expanded="${!i}"><span>${icon('play')} ${clock(time)}</span>${name}</button><div ${i?'hidden':''}><p>${why}</p><p><b>Try it.</b> ${how}</p></div></div>`).join('')}
 <div class="example"><div class="label">Example founder pitch</div><blockquote>“${t.example}”</blockquote><a class="pill black" href="#practice/${t.id}">Try it with your idea ${icon('arrow')}</a></div></section></div>`;
 if(t.rights==='embed'){videoLesson(t,from);return}
 const holder=$('#player');
 let video,attempt=0,pending=0;
 const order=t.id==='trust'?[urls.smaller,urls.original]:[urls.original,urls.smaller];
 const status=$('#error');
 function playAt(time){
   pending=time;
   if(!video){
     video=document.createElement('video');
     video.controls=true;video.playsInline=true;
     video.setAttribute('controlslist','nodownload');
     video.setAttribute('aria-label',t.speaker+' · '+t.event);
     holder.replaceChildren(video);
     video.onloadedmetadata=()=>{status.textContent='';video.currentTime=pending;$('#pin').disabled=false};
     video.onerror=()=>{
       if(++attempt<order.length){video.src=order[attempt];start();return}
       $('#pin').disabled=true;
       status.innerHTML=`Playback unavailable here. <a href="${urls.source}" target="_blank" rel="noopener noreferrer">Watch at Wikimedia ↗</a> ${t.youtube?` · <a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${t.youtube}">YouTube ↗</a>`:''}`;
     };
     video.src=order[0];
   }
   if(video.readyState) video.currentTime=time;
   start();
 }
 function start(){
    video.play().catch(e=>{if(e.name==='NotAllowedError')status.textContent='Press play in the video to start.'});
 }
 $('#play').onclick=()=>playAt(0);
 const buttons=[...root.querySelectorAll('[data-beat]')];
 function show(i){
   buttons.forEach((b,j)=>{b.setAttribute('aria-expanded',i===j);b.nextElementSibling.hidden=i!==j});
 }
 buttons.forEach((b,i)=>b.onclick=()=>{show(i);playAt(t.beats[i][0]);if(innerWidth<850)holder.scrollIntoView({block:'start'})});
 const key='pins-'+t.id;
 let pins=read(key,[]).filter(x=>Number.isFinite(x)&&x>=0&&x<t.duration);
 function drawPins(){
   $('#pins').innerHTML=pins.map(x=>`<span><button data-time="${x}">${icon('play')}${clock(x)}</button><button data-remove="${x}" aria-label="Remove pin at ${clock(x)}">${icon('x')}</button></span>`).join('');
 }
 drawPins();
 $('#pin').onclick=()=>{
    const x=Math.floor(video.currentTime);
    if(!Number.isSafeInteger(x)||x<0||x>=t.duration)return;
    if(pins.includes(x))return say('Already pinned.');
    if(pins.length>=maxPins)return say('Remove a pin first. This talk has '+maxPins+' pins.');
    pins.push(x);
    pins.sort((a,b)=>a-b);write(key,pins);drawPins();
    if(!saved.has(t.id))$('.save').click();
    say('Moment pinned to Saved');
 };
 $('#pins').onclick=e=>{
    const b=e.target.closest('button');if(!b)return;
    if(b.dataset.time!==undefined)playAt(+b.dataset.time);
    else{pins=pins.filter(x=>x!==+b.dataset.remove);write(key,pins);drawPins()}
 };
 leave=()=>{if(video){video.onerror=null;video.pause();video.removeAttribute('src');video.load()}};
}
const tasks=[
 ['Customer pilot','Describe one frustrating moment. Show how your product changes it. Ask for a small trial.','Yesterday, a weaver waited two hours for colour approval. Our preview lets her buyer choose before she weaves. Could we test it on your next order?'],
 ['Investor pitch','Name the customer, the cost of the problem and the evidence you have. Explain what funding would let you test.','Three shops tried our repair tracker. Two asked to keep it. With funding for a second neighbourhood, we can test if shops renew at full price.'],
 ['Find a co-founder','Share the moment that made you start. Describe what you’ve tried, then ask for a specific skill.','Our robotics club lost a week to one loose wire. I built a wiring checklist. Will you help me turn it into a visual guide at Saturday’s build session?']
];
function practice(t,beat){
 const picked=t?.beats?.[beat];
 let choice=Number(read('choice',0));
 if(!tasks[choice])choice=0;
 root.innerHTML=`${picked?`<a class="back" href="#reels/${t.id}-${beat}">${icon('back')} Back to reel</a>`:t?`<a class="back" href="#talk/${t.id}">${icon('back')} ${t.speaker}</a>`:back()}
 <div class="intro slim"><div class="label">${icon('mic')} Practice room</div><h1>Pitch it in <em>60 seconds.</em></h1></div>
 <div class="lesson practice ${t?colors.get(t.id):''}"><section>
 <h2>Who’s listening?</h2>
 <div class="filters">${tasks.map(([task],i)=>`<button data-task="${i}">${task}</button>`).join('')}</div>
 <p id="brief"></p>
 ${t?`<p class="hint"><b>From ${t.speaker}’s lesson</b><br>${picked?picked[3]:t.prompt}</p>`:''}
 <details><summary>See an example</summary><blockquote id="sample"></blockquote></details>
 <label for="draft">Your pitch</label>
 <textarea id="draft" rows="7" autocomplete="off" spellcheck="false" maxlength="${draftLimit}" placeholder="Start with one person and a moment you remember…"></textarea>
 <div class="row"><span class="sub" id="words"></span><div class="actions"><button id="copy">${icon('copy')}Copy</button><button id="clear">Clear</button></div></div>
 <label class="remember"><input type="checkbox" id="remember">Remember this draft on this browser</label>
 <p class="sub" id="storage" role="status"></p><p class="hint" id="tip"></p>
 </section><section>
 <div class="timer"><div class="label">One-minute rehearsal</div><output id="time">1:00</output>
 <div class="actions"><button id="record" class="pill red">${icon('mic')}Record</button><button id="timer" class="pill">${icon('clock')}Timer only</button></div>
 <p id="message" role="status">Mic optional. Audio stays in memory until you leave this room or delete it.</p>
 <div id="audio"></div></div>
 <div class="checks"><h2>Ask a listener</h2><p>Have them repeat your pitch back. Tick what they remembered.</p>
 ${['Who has the problem?','What changes for them?','What did you ask for?'].map(q=>`<label><input type="checkbox">${q}</label>`).join('')}
 <p class="sub" id="review" role="status">Try one take before you revise.</p></div>
 </section></div>`;
 const draft=$('#draft'), msg=$('#message'),out=$('#audio'),rec=$('#record'),timer=$('#timer'),time=$('#time');
 function update(){
   const v=draft.value.trim(),{words,seconds}=estimate(v);
   $('#words').textContent=words+' word'+(words===1?'':'s')+' · ~'+clock(seconds)+' at 130 wpm';
   $('#storage').textContent=!rememberPitch?'This draft lasts until you refresh or close the page.':!pitch?'Your next draft will be saved on this device.':draftStored?'Saved locally. Avoid saving private details on shared devices.':'The latest changes could not be saved. Copy your draft before leaving.';
   $('#tip').textContent=!v?'Write the line you want someone to repeat to a friend.':seconds>60?'Cut about '+(words-130)+' words to get closer to a minute. Try removing background details first.':v.split(/[.!?]/).some(s=>estimate(s).words>26)?'One sentence runs over 26 words. Try splitting it where you naturally pause.':!v.includes('?')?'Read the last line out loud. Can you turn it into a question someone can answer?':'Try one take without reading. Notice which details you remember.';
 }
 function choose(i){
   choice=i;write('choice',i);
   root.querySelectorAll('[data-task]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.task)===i));
   $('#brief').textContent=tasks[i][1];$('#sample').textContent='“'+tasks[i][2]+'”';
 }
 root.querySelectorAll('[data-task]').forEach(b=>b.onclick=()=>choose(+b.dataset.task));
 choose(choice);
 draft.value=pitch;
 const remember=$('#remember');
 remember.checked=rememberPitch;
 remember.onchange=()=>{
   if(!remember.checked&&!write('draft','')){
      remember.checked=true;
      say('Could not remove the saved copy. Check browser storage settings.');
      return;
   }
   rememberPitch=remember.checked;
   draftStored=rememberPitch&&write('draft',pitch);
   update();
 };
 update();
 draft.oninput=()=>{
   pitch=draft.value.slice(0,draftLimit);
   draftStored=rememberPitch&&write('draft',pitch);
   if(rememberPitch&&!pitch){
     if(!draftStored)say('The saved copy could not be cleared.');
     else remember.checked=rememberPitch=false;
   }
   update();
 };
 $('#copy').onclick=async()=>{
   if(!draft.value.trim())return say('Write your pitch first.');
   try{await navigator.clipboard.writeText(draft.value);say('Pitch copied')}
   catch{draft.select();say('Text selected. Use your device’s Copy command.')}
 };
 $('#clear').onclick=()=>{if(draft.value&&confirm('Clear your pitch draft?')){draft.value='';draft.oninput()}};
 const checks=[...root.querySelectorAll('.checks input[type=checkbox]')];
 checks.forEach(c=>c.onchange=()=>{
   const missing=checks.find(c=>!c.checked);
   $('#review').textContent=missing?'Revise one line to answer “'+missing.parentElement.textContent+'”':'All three landed. Try the same story in 30 seconds.';
 });
 let interval,stream,recording,live=true,audioUrl,mode='',end;
 function discard(){
   out.replaceChildren();if(audioUrl)URL.revokeObjectURL(audioUrl);audioUrl=null;
 }
 function release(){stream?.getTracks().forEach(track=>track.stop());stream=null}
 function stop(){
   clearInterval(interval);mode='';
   try{if(recording?.state==='recording')recording.stop()}catch{recording=null}finally{release()}
   timer.disabled=rec.disabled=false;
   rec.innerHTML=icon('mic')+'Record';timer.innerHTML=icon('clock')+'Timer only';
   msg.textContent='Take finished. Ask someone what they remember.';
 }
 function run(type){
   mode=type;end=Date.now()+60000;time.value='1:00';
   rec.disabled=type==='timer';timer.disabled=type==='mic';
   (type==='mic'?rec:timer).textContent='Stop';
   msg.textContent=type==='mic'?'Recording on this device…':'Timer running. Microphone off.';
   interval=setInterval(()=>{
     const left=Math.max(0,Math.ceil((end-Date.now())/1000));
     time.value=clock(left);if(!left)stop();
   },200);
 }
 timer.onclick=()=>{if(mode)stop();else{out.querySelector('audio')?.pause();run('timer')}};
 rec.onclick=async()=>{
   if(mode)return stop();
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){msg.textContent='Recording is unavailable in this browser. Try the timer.';return}
   rec.disabled=timer.disabled=true;
   msg.textContent='Waiting for microphone permission…';
   try{
     stream=await navigator.mediaDevices.getUserMedia({audio:true});
     if(!live||document.hidden){stop();return}
     const take=recording=new MediaRecorder(stream);
     const parts=[];
     let byteCount=0,tooLarge=false;
     take.ondataavailable=e=>{
       if(!live||recording!==take||!e.data.size||tooLarge)return;
       byteCount+=e.data.size;
       if(byteCount>12*1024*1024){
         tooLarge=true;parts.length=0;
         stop();msg.textContent='Recording reached the size limit. Try a shorter take.';
       }else parts.push(e.data);
     };
     take.onstop=()=>{
       if(recording!==take||!live){parts.length=0;return}
       recording=null;
       if(mode==='mic')stop();
       if(!parts.length)return;
       discard();audioUrl=URL.createObjectURL(new Blob(parts,{type:parts[0].type}));
       parts.length=0;
       out.innerHTML='<audio controls></audio><button>Delete recording</button>';
       out.firstChild.src=audioUrl;out.lastChild.onclick=discard;
       msg.textContent='Listen back. Your next recording will replace this one.';
     };
     take.onerror=()=>{
       if(!live||recording!==take)return;
       parts.length=0;recording=null;stop();msg.textContent='Recording interrupted. Try the timer.'};
     out.querySelector('audio')?.pause();
     take.start(1000);run('mic');
   }catch{stop();msg.textContent='No microphone access. Use the timer or allow microphone access and try again.'}
 };
 function onVisibility(){
   if(document.hidden&&mode==='mic'){
     stop();msg.textContent='Recording stopped when you left this tab.';
   }
 }
 document.addEventListener('visibilitychange',onVisibility);
 leave=()=>{live=false;document.removeEventListener('visibilitychange',onVisibility);stop();recording=null;discard()};
}
function workshop(){
 const steps=[
 ['4 min','Pitch before you prepare','Pair up. Take a minute each to explain an idea. Ask your partner to write down the customer, the problem and your ask. Keep this first attempt for comparison.'],
 ['6 min','Study one short talk','Watch Greta Thunberg’s opening. Pause after the first idea. What does the time span make you feel? Compare your answers with the breakdown.'],
 ['7 min','Write for one listener','Pick a customer, investor or potential co-founder. Write one real scene, one thing that changed and a question that person can answer.'],
 ['6 min','Rehearse out loud','Give the pitch without reading. Try again without the first sentence. Which version gets to the problem faster?'],
 ['7 min','Run the retell test','Swap pitches. Can your partner now name your customer, problem and ask? Compare with the first attempt and rewrite the line they missed.']
 ];
 root.innerHTML=`${back()}<div class="intro slim"><div class="label">NexFounders workshop · 30 minutes</div><h1>Can they <em>retell it?</em></h1><p>Bring one idea and a partner. Leave with a pitch someone else can explain.</p></div><div class="steps">${steps.map(([duration,title,body],i)=>`<article><div class="num">0${i+1}</div><div><h2>${title}</h2><p>${body}</p>${i===1?'<a href="#talk/urgency">Watch the talk ↗</a>':i===2?'<a href="#practice">Open practice room ↗</a>':''}</div><b>${duration}</b></article>`).join('')}</div>`;
}
function credits(){
 root.innerHTML=`${back()}<div class="intro slim"><div class="label">Storyfolk by NexFounders</div><h1>Sources &amp; <em>privacy.</em></h1></div>
 <div class="reading"><h2>Recordings</h2><p>Founder talks and Reels use the publisher’s YouTube player. Reels use start and end times in the original player. Ads, seeking and playback availability are controlled by YouTube. These permissions cover playback through YouTube, not downloading or republishing footage. Other lessons stream unmodified recordings from Wikimedia Commons. Follow the source links for full credits, license terms and any additional notices. Public-domain labels refer to the United States. Check local rights before reuse.</p>
 ${talks.map(credit).join('')}
 <h2>About these lessons</h2><p>Storyfolk’s listening notes are independent interpretations. New lessons follow the publishers’ chapters. All timestamps are approximate listening cues. The sample pitches are fictional. Covers use editorial AI illustrations or original YouTube thumbnails. No endorsement by speakers or publishers is implied.</p>
 <h2>Your privacy</h2><p>Storyfolk has no account or server database. Bookmarks, pins and your selected audience stay in browser storage. New drafts stay in memory unless you choose to remember them. Previously saved drafts stay on this browser until cleared. Other sites under this same GitHub Pages host and anyone using this browser profile may be able to access saved text. Keep confidential details out of saved drafts. Microphone audio stays in memory and is discarded when you leave practice. Storyfolk has no analytics. GitHub Pages serves the site and Google Fonts supplies typography. Wikimedia receives requests when a Commons talk plays. YouTube receives requests for thumbnails and embedded players. See the <a href="https://policies.google.com/privacy">Google privacy policy</a> and <a href="https://www.youtube.com/t/terms">YouTube terms</a>.</p>
 <button class="pill black" id="wipe">Clear Storyfolk data</button>
 <p><a href="https://github.com/Nandhakishore7-A/Storyfolk/issues">Report a playback or rights issue ↗</a></p></div>`;
 $('#wipe').onclick=()=>{
  if(!confirm('Clear all Storyfolk drafts, pins and saved talks in this browser?'))return;
  pitch='';rememberPitch=false;draftStored=false;saved.clear();count();
  if(!clear()){say('Temporary data cleared. Unable to confirm removal of saved data.');return}
  location.reload();
 };
}
root.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 const d=b.dataset;
 if(d.save){
   if(saved.has(d.save)){saved.delete(d.save);say('Removed from Saved')}
   else{saved.add(d.save);say('Talk saved')}
   write('saved',[...saved]);count();
   root.querySelectorAll('[data-save]').forEach(other=>{if(other.dataset.save===d.save)other.setAttribute('aria-pressed',saved.has(d.save))});
   if($('#cards')&&savedPage)renderCards();
 }
 if(d.mode!==undefined||d.filter!==undefined||d.reset!==undefined){
   if(d.mode)list=d.mode==='list';
   if(d.filter!==undefined)skill=d.filter;
   if(d.reset!==undefined){skill='';query='';if($('input'))$('input').value=''}
   root.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.filter===skill));
   root.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode===(list?'list':'grid')));
   renderCards();
 }
});
function route(){
 leave();leave=()=>{};
 const {page,id,t,beat}=parseRoute(location.hash,talks,reels);
 document.documentElement.classList.toggle('is-reels',page==='reels');
 document.querySelectorAll('header a').forEach(a=>{
    if(a.hash==='#'+(page==='talk'?'explore':page))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 });
 if(page==='reels')showReels(id);
 else if(page==='practice')practice(t,beat);
 else if(page==='talk'&&t)lesson(t,beat);
 else if(page==='workshop')workshop();
 else if(page==='credits')credits();
 else{
   if(savedPage!==(page==='saved'))skill='';
   library(page==='saved');
 }
 document.title=(page==='talk'&&t?t.title:({reels:'Reels',workshop:'Workshop',saved:'Saved talks',credits:'Sources & privacy',practice:'Practice room'}[page]||'Storytelling for founders'))+' · Storyfolk';
 if(page!=='reels')window.scrollTo(0,0);
 root.focus({preventScroll:true});
}
window.addEventListener('hashchange',route);
window.addEventListener('pagehide',()=>leave());
window.addEventListener('pageshow',e=>{if(e.persisted)route()});
route();

