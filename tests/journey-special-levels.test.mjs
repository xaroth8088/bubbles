import test from 'node:test';
import assert from 'node:assert/strict';
import {ALL_PACK_IDS} from '../src/catalog.js';
import {INTRO_LEVELS} from '../src/data.js';
import {normalizeLabel} from '../src/nesting.js';
import {clearableGroups,createPuzzle,decoyPool,linkedPartner,liveLoad,makeState,merge,upgradeDealing,validateState} from '../src/engine.js';

const all=state=>[...state.bubbles,...state.reserve.flat()];

test('Journey rotates three special types without changing the eight-level spacing',()=>{
  for(let offset=1;offset<=73;offset++){
    const puzzle=createPuzzle({level:INTRO_LEVELS+offset});
    const expected=(offset-1)%8===0?['picture','split','linked'][Math.floor((offset-1)/8)%3]:undefined;
    assert.equal(puzzle.pictureMajority?'picture':puzzle.fullLevel,expected,puzzle.id);
  }
  for(const options of [{mode:'lab',special:'split'},{mode:'endless',round:9},{mode:'daily',date:'2026-12-05'},{level:23,special:'linked'}]){
    assert.equal(createPuzzle(options).fullLevel,undefined);
  }
});

function checkOpening(state,kind){
  assert.ok(validateState(state),state.puzzle.id);
  assert.ok(state.bubbles.length<=24);
  assert.ok(all(state).length<=64);
  assert.ok(clearableGroups(state).length);
  assert.ok(state.reserve.length);
  const deck=all(state);
  const labels=new Map();
  if(kind==='linked'){
    const pool=new Set(decoyPool(state.puzzle));
    for(const b of deck){
      if(b.decoy)assert.ok(pool.has(b.atoms[0].word));
      const partner=linkedPartner(b,deck);
      assert.ok(partner);
      assert.equal(b.kind,'linked');
      assert.equal(state.bubbles.includes(b),state.bubbles.includes(partner));
      const key=normalizeLabel(b.atoms[0].word);
      assert.ok(!labels.has(key));
      labels.set(key,b.id);
    }
  }else{
    for(const b of deck){
      assert.equal(b.kind,'split');
      const {label,id,part}=b.atoms[0],key=normalizeLabel(label);
      assert.equal(label,label.toLowerCase());
      assert.ok(!labels.has(key)||labels.get(key)===id);
      labels.set(key,id);
      assert.ok(deck.some(other=>other.atoms[0].id===id&&other.atoms[0].part!==part));
    }
  }
}

test('both full-board types cover every language, difficulty, and standalone pack',()=>{
  for(const language of ['en','de'])for(const packIds of [...ALL_PACK_IDS.map(id=>[id]),ALL_PACK_IDS]){
    for(const difficulty of ['gentle','balanced','tricky'])for(const [level,kind] of [[23,'split'],[31,'linked']]){
      const opts={level,language,packIds,difficulty};
      const puzzle=createPuzzle(opts);
      assert.equal(puzzle.fullLevel,kind,puzzle.id);
      assert.deepEqual(puzzle.packIds,[...packIds].sort());
      assert.deepEqual(puzzle,createPuzzle(opts));
      checkOpening(makeState(puzzle,{shuffleSeed:'rotation-test'}),kind);
    }
  }
});

test('full-deck levels can be finished with no assists; reloading preserves returns, progress, and mechanics',()=>{
  let returned=0;
  for(const language of ['en','de'])for(const difficulty of ['gentle','balanced','tricky'])for(const level of [23,31,47,55]){
    const puzzle=createPuzzle({language,difficulty,level});
    let state=makeState(puzzle,{challenge:true,shuffleSeed:'journey-clean-choices'});
    checkOpening(state,puzzle.fullLevel);
    for(let step=0;state.status==='playing'&&step<100;step++){
      const saved=JSON.parse(JSON.stringify(state));assert.ok(validateState(saved));
      assert.deepEqual(upgradeDealing(saved),state);state=saved;
      const group=clearableGroups(state).at(step%2?-1:0);
      assert.ok(group,'Each deal leaves a playable connection');
      const members=state.bubbles.filter(b=>b.groupId===group.id);
      const half=members.find(b=>b.kind==='split');
      const [a,b]=half?[half,members.find(x=>x!==half&&x.atoms[0].id===half.atoms[0].id)]:members;
      const decoys=[a,b].map(b=>linkedPartner(b,all(state))).filter(Boolean);
      const result=merge(state,a.id,b.id);
      assert.ok(result.ok);
      if(half)assert.ok(result.assembled);
      assert.deepEqual(result.poppedDecoys,decoys.map(b=>b.id));
      if(result.cleared?.returnedId){
        returned++;
        const clue=state.bubbles.find(b=>b.id===result.cleared.returnedId);
        assert.equal(clue.kind,puzzle.fullLevel);
        if(puzzle.fullLevel==='split'){
          assert.ok(state.bubbles.some(b=>b!==clue&&b.atoms[0].id===clue.atoms[0].id));
        }else assert.ok(linkedPartner(clue,state.bubbles));
      }
      assert.ok(liveLoad(state)<=state.capacity);
      assert.ok(validateState(state));
    }
    assert.equal(state.status,'won',puzzle.id);
    assert.equal(all(state).length,0);
  }
  assert.ok(returned>0);
});

test('existing Journey sessions on new special slots still load their original deck',()=>{
  for(const [level,special] of [[23,'picture'],[31,'linked']]){
    const legacy=makeState(createPuzzle({level,special}),{shuffleSeed:'old-session'});
    const snapshot=structuredClone(legacy);
    assert.ok(validateState(legacy));
    assert.deepEqual(upgradeDealing(legacy),snapshot);
    assert.equal(legacy.puzzle.fullLevel,undefined);
  }
});
