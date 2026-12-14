import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { talks, reels, speakers, playerURL, media, licenses, clock, estimate, search } from '../catalog.mjs';

test('catalogue has unique routes and documented sources',()=>{
  assert.equal(new Set(talks.map(t=>t.id)).size,talks.length);
  for(const t of talks){
    assert.ok(t.reviewed && licenses[t.rights] && t.author);
    if(t.rights==='embed'){
      assert.ok(t.sourceTitle && t.youtube && t.prompt && t.example);
      assert.match(media(t).source,/^https:\/\/www.youtube.com\/watch\?v=[a-zA-Z0-9_-]{11}$/);
      assert.equal(t.beats.length,3);
      t.beats.forEach(([sec,...notes],i)=>{
        assert.ok(Number.isInteger(sec) && sec>=0 && (!i||sec>t.beats[i-1][0]));
        assert.equal(notes.filter(Boolean).length,3);
      });
      continue;
    }
    const digest=createHash('md5').update(decodeURIComponent(t.file)).digest('hex');
    assert.equal(t.hash,digest[0]+'/'+digest.slice(0,2));
    assert.equal(new URL(media(t).original).host,'upload.wikimedia.org');
    assert.ok(t.beats.length>=3);
    let previous=-1;
    for(const [s,title,why,application] of t.beats){
      assert.ok(s>previous && s<t.duration && title && why && application);
      previous=s;
    }
  }
});
test('speaker, topic, filters and saved subset',()=>{
  assert.equal(search('JIMMY Wales')[0].id,'trust');
  assert.ok(search('how to explain AI').some(t=>t.id==='answers'));
  assert.ok(search('','Hooks').some(t=>t.id==='urgency'));
  assert.equal(search('Steve Jobs').length,3);
  assert.equal(search('Obama').length,2);
  assert.equal(search('Obama','',talks.filter(t=>t.id==='connection')).length,1);
});
test('time and speaking pace',()=>{
  assert.equal(clock(233),'3:53');
  assert.equal(estimate('  ').words,0);
  assert.equal(estimate('word '.repeat(130)).seconds,60);
  assert.equal(estimate('Two\n words').words,2);
});

test('72 unique sources, including at least three talks for each featured speaker',()=>{
  assert.equal(talks.length,72);
  assert.equal(new Set(talks.map(t=>media(t).source)).size,talks.length);
  for(const name of speakers){
    assert.ok(search(name).length>=3);
    assert.equal(reels.filter(r=>r.talk.speaker===name).length,9);
  }
});
test('36 distinct short windows use the original four speakers and link to full talks',()=>{
  assert.equal(reels.length,36);
  assert.equal(new Set(reels.map(r=>r.id)).size,36);
  assert.equal(new Set(reels.map(r=>r.talk.youtube+'#'+r.start)).size,36);
  for(const r of reels){
    assert.ok(speakers.includes(r.talk.speaker));
    assert.ok(r.end-r.start>=30 && r.end-r.start<=55);
    assert.ok(r.title && r.insight && r.exercise);
    const video=new URL(playerURL(r.talk,r.start,r.end));
    assert.equal(video.hostname,'www.youtube-nocookie.com');
    assert.equal(video.pathname,'/embed/'+r.talk.youtube);
    assert.equal(+video.searchParams.get('start'),r.start);
    assert.equal(+video.searchParams.get('end'),r.end);
    assert.equal(new URL(playerURL(r.talk)).searchParams.get('end'),null);
    assert.ok(talks.includes(r.talk));
  }
});

test('new lessons have a verified publisher entry and three timestamped exercises',async()=>{
  const {collection}=await import('../collection.mjs');
  assert.equal(collection.length,48);
  for(const t of collection){
    assert.ok(t.author && t.sourceTitle && t.reviewed && t.rights==='embed');
    assert.ok(talks.some(lesson=>lesson.youtube===t.youtube));
    assert.equal(new URL(playerURL(t)).pathname,'/embed/'+t.youtube);
    assert.ok(t.beats.every(([,title,why,how])=>title&&why.length>25&&how.length>16));
  }
  for(const query of ['Razorpay','Zepto','Meesho','airbnb','fundraising','Jeff Bezos'])
    assert.ok(search(query).length,query);
});

test('each viewing window can continue in its own full player without an end bound',async()=>{
  const {parseRoute}=await import('../browser-state.mjs');
  for(const r of reels){
    const route=parseRoute('#talk/'+r.talk.id+'/'+r.i,talks,reels);
    assert.equal(route.t,r.talk);
    assert.equal(route.beat,r.i);
    const full=new URL(playerURL(route.t,r.end,null,true));
    assert.equal(full.searchParams.get('end'),null);
    assert.equal(Number(full.searchParams.get('start')),r.end);
    assert.equal(full.pathname,'/embed/'+r.talk.youtube);
  }
  assert.equal(parseRoute('#talk/stanford/unknown',talks,reels).beat,undefined);
});
