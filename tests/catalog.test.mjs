import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { talks, media, licenses, clock, estimate, search } from '../catalog.mjs';

test('catalogue has unique routes and documented sources',()=>{
  assert.equal(new Set(talks.map(t=>t.id)).size,talks.length);
  for(const t of talks){
    assert.ok(t.reviewed && licenses[t.rights] && t.author);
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
  assert.equal(search('how to explain AI')[0].id,'answers');
  assert.equal(search('','Hooks')[0].id,'urgency');
  assert.equal(search('Steve Jobs').length,0);
  assert.equal(search('Obama').length,2);
  assert.equal(search('Obama','',talks.slice(0,3)).length,1);
});
test('time and speaking pace',()=>{
  assert.equal(clock(233),'3:53');
  assert.equal(estimate('  ').words,0);
  assert.equal(estimate('word '.repeat(130)).seconds,60);
  assert.equal(estimate('Two\n words').words,2);
});