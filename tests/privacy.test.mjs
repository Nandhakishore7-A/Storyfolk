import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {talks,reels} from '../catalog.mjs';
import {createPreferences,parseRoute,maxPins,draftLimit} from '../browser-state.mjs';

function fixture(){
  const data=new Map(), warnings=[];
  const storage={
    getItem:key=>data.get(key)??null,
    setItem:(key,value)=>data.set(key,value),
    removeItem:key=>data.delete(key)
  };
  const open=()=>createPreferences(talks,()=>storage,m=>warnings.push(m));
  return {data,storage,open,warnings};
}

test('all lessons, reels and practice links resolve to the catalogue',()=>{
  const parse=h=>parseRoute(h,talks,reels);
  for(const t of talks){
    assert.equal(parse('#talk/'+t.id).t,t);
    assert.equal(parse('#practice/'+t.id).t,t);
  }
  for(const r of reels){
    assert.equal(parse('#reels/'+r.id).id,r.id);
    assert.deepEqual(parse('#practice/'+r.talk.id+'/'+r.i),{page:'practice',t:r.talk,beat:r.i});
  }
  for(const page of ['practice','explore','saved','credits','workshop','reels'])
    assert.equal(parse('#'+page).page,page);
  for(const hash of ['','#talk/missing','#not-a-page','#practice/no-such-talk/0','#'+ 'z'.repeat(120)])
    assert.deepEqual(parse(hash),{page:'explore'});
  assert.equal(parse('#reels/unknown').id,undefined);
  assert.equal(parse('#practice/'+reels[0].talk.id+'/abc').beat,undefined);
});

test('broken, oversized and unexpected saved data fall back safely',()=>{
  const {data,open}=fixture(), {read}=open();
  for(const raw of ['{','null','{}','123','"text"',' '.repeat(25000)+'["trust"]']){
    data.set('storyfolk:saved',raw);
    assert.deepEqual(read('saved',[]),[]);
  }
  data.set('storyfolk:saved',JSON.stringify([null,[],{},'trust','missing','trust']));
  assert.deepEqual(read('saved',[]),['trust']);
  data.set('storyfolk:choice','9');
  assert.equal(read('choice',0),0);
  data.set('storyfolk:draft','{"wrong":true}');
  assert.equal(read('draft',''),'');
  data.set('storyfolk:draft',JSON.stringify('x'.repeat(draftLimit+10)));
  assert.equal(read('draft','').length,draftLimit);
});

test('pins accept valid time points, deduplicate and cap local lists',()=>{
  const {open}=fixture(), {read,write}=open();
  const t=talks.find(t=>t.rights!=='embed'&&t.duration>maxPins+2);
  const key='pins-'+t.id;
  write(key,[0,0,1,1.5,-1,'2',t.duration,t.duration+1]);
  assert.deepEqual(read(key,[]),[0,1]);
  write(key,Array.from({length:maxPins+2},(_,i)=>i));
  assert.equal(read(key,[]).length,maxPins);
  const r=reels[0], lesson='pins-'+r.talk.id;
  write(lesson,[r.start,r.start,-1,999999]);
  assert.deepEqual(open().read(lesson,[]),[r.start]);
});

test('storage disabled, unavailable or full still allows temporary changes',()=>{
  const fail=()=>{throw new Error('Storage denied')};
  const warnings=[];
  const prefs=createPreferences(talks,fail,m=>warnings.push(m));
  assert.deepEqual(prefs.read('saved',[]),[]);
  assert.equal(prefs.write('saved',['trust']),false);
  assert.deepEqual(prefs.read('saved',[]),['trust']);
  assert.equal(prefs.clear(),false);
  assert.deepEqual(prefs.read('saved',[]),[]);
  assert.equal(warnings.length,1);
  const {open,storage}=fixture(), p=open();
  storage.setItem=fail;
  assert.equal(p.write('choice',2),false);
  assert.equal(p.read('choice',0),2);
  assert.equal(open().read('choice',0),0);
});

test('draft deletion, bookmarks and clearing stay scoped to known Storyfolk keys',()=>{
  const {data,open}=fixture(), {read,write,clear}=open();
  data.set('sibling-app','unrelated');
  assert.equal(read('draft',''),'');
  assert.equal(write('sibling-app','x'),false);
  assert.equal(write('draft','Example pitch'),true);
  assert.equal(open().read('draft',''),'Example pitch');
  write('draft','');
  assert.equal(data.has('storyfolk:draft'),false);
  write('saved',['trust']);
  write('pins-trust',[1]);
  write('choice',2);
  assert.equal(clear(),true);
  assert.deepEqual([...data],[['sibling-app','unrelated']]);
});

test('static page restricts networking, framing sources and script execution',()=>{
  const load=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
  const html=load('index.html'), app=load('app.mjs');
  const policy=html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1].split('; ');
  for(const directive of ["default-src 'none'","base-uri 'none'","object-src 'none'",
    "form-action 'none'","connect-src 'none'","script-src 'self'","script-src-attr 'none'",
    "frame-src https://www.youtube-nocookie.com/embed/","media-src blob: https://upload.wikimedia.org/"])
    assert.ok(policy.includes(directive),directive);
  assert.equal(html.match(/<script\b/g).length,1);
  assert.match(html,/<script type="module" src="app\.mjs(\?v=\d+)?"><\/script>/);
  assert.doesNotMatch(html,/unsafe-inline|unsafe-eval/);
  assert.match(app,/microphone 'none'; camera 'none'; geolocation 'none'/);
  assert.match(app,/rememberPitch&&write\('draft',pitch\)/);
  for(const file of ['app.mjs','catalog.mjs','founders.mjs','collection.mjs','browser-state.mjs']){
    assert.doesNotMatch(load(file),/\b(fetch\s*\(|XMLHttpRequest|WebSocket|sendBeacon|indexedDB|eval\s*\(|new Function\s*\()|from\s+['"]https?:/);
  }
});
