// Treat the address bar and Web Storage as untrusted, optional inputs.
// No requests, background sync, server or secret configuration.
const prefix='storyfolk:';
export const maxPins=100;
export const draftLimit=3500;
const maxStoredChars=24000; // enough for a JSON-encoded draft, including escapes

export function parseRoute(hash,talks,reels){
  const home={page:'explore'};
  if(typeof hash!=='string'||hash.length>96||!hash.startsWith('#'))return home;
  const [page,id,segment,extra]=hash.slice(1).split('/');
  if(extra!==undefined)return home;
  if(['explore','saved','workshop','credits'].includes(page)&&id===undefined)return {page};
  if(page==='reels')return {page,id:reels.find(r=>r.id===id)?.id};
  if(page==='practice'&&id===undefined)return {page};
  const t=talks.find(item=>item.id===id);
  if(!t)return home;
  if(page==='talk')return {page,t};
  if(page==='practice'){
    const match=reels.find(r=>r.talk===t&&String(r.i)===segment);
    return {page,t,beat:match?.i};
  }
  return home;
}

export function createPreferences(talks,getStorage,notify=()=>{}){
  const byId=new Map(talks.map(t=>[t.id,t]));
  const cache=new Map();
  const known=['saved','choice','draft',...talks.map(t=>'pins-'+t.id)];
  let warned=false;
  function unavailable(){
    if(!warned)notify('Browser storage unavailable. Changes last only on this page.');
    warned=true;
  }
  function clean(key,value){
    if(key==='choice')return [0,1,2].includes(value)?value:0;
    if(key==='draft')return typeof value==='string'?value.slice(0,draftLimit):'';
    if(!Array.isArray(value))return [];
    if(key==='saved')return [...new Set(value.filter(id=>byId.has(id)))];
    const t=byId.get(key.slice(5));
    if(!t)return [];
    const valid=x=>Number.isSafeInteger(x)&&x>=0&&(t.rights==='embed'
      ? t.beats.some(b=>b[0]===x) : x<t.duration);
    return [...new Set(value.filter(valid))].slice(0,maxPins);
  }
  function read(key,fallback){
    if(!known.includes(key))return fallback;
    if(cache.has(key))return cache.get(key);
    let raw;
    try{raw=getStorage().getItem(prefix+key)}catch{unavailable();return fallback}
    if(!raw||raw.length>maxStoredChars)return fallback;
    try{return clean(key,JSON.parse(raw))}catch{return fallback}
  }
  function write(key,value){
    if(!known.includes(key))return false;
    const safe=clean(key,value);
    cache.set(key,safe);
    try{
      const storage=getStorage();
      if(key==='draft'&&!safe)storage.removeItem(prefix+key);
      else storage.setItem(prefix+key,JSON.stringify(safe));
      return true;
    }catch{unavailable();return false}
  }
  function clear(){
    cache.clear();
    try{
      const storage=getStorage();
      for(const key of known)storage.removeItem(prefix+key);
      return true;
    }catch{unavailable();return false}
  }
  return {read,write,clear};
}
