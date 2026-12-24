import test from 'node:test';
import assert from 'node:assert/strict';
import {snapshot,appendDaily} from '../scripts/project-stats.mjs';
test('GitHub snapshot counts skill archives only and does not duplicate a UTC day',()=>{
 const info={stargazers_count:2,forks_count:0};
 const releases=[{assets:[{name:'v2-skill.zip',download_count:4},{name:'v2-source.zip',download_count:20}]},
  {draft:true,assets:[{name:'v3-skill.zip',download_count:7}]},{assets:[{name:'v1-skill.zip',download_count:3}]}];
 const row=snapshot(info,releases,new Date('2026-10-12T00:00:00Z'));
 assert.deepEqual(row,{date:'2026-10-12',stars:2,forks:0,downloads:7,packages:2});
 const prev={...row,date:'2026-10-11',downloads:6};
 assert.deepEqual(appendDaily([prev,{...row,stars:1}],row),[prev,row]);
 assert.throws(()=>snapshot(info,[]));
 assert.throws(()=>snapshot({},releases));
});
