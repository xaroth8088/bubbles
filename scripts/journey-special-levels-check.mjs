// Start new Journey levels through the application, then exercise the actual
// mobile UI rather than injecting a preconstructed deck.
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import {clearableGroups,linkedPartner,validateState} from '../src/engine.js';
const {chromium}=await import(process.env.PLAYWRIGHT_PATH?pathToFileURL(process.env.PLAYWRIGHT_PATH).href:'playwright');
const base=process.env.TEST_URL||'http://127.0.0.1:4191';
let server,browser;
try{
  if(!process.env.TEST_URL){
    server=spawn(process.execPath,[fileURLToPath(new URL('./server.mjs',import.meta.url))],{env:{...process.env,PORT:'4191',HOST:'127.0.0.1'},stdio:['ignore','pipe','pipe']});
    await new Promise((resolve,reject)=>{server.stdout.once('data',resolve);server.once('error',reject);server.once('exit',code=>reject(Error(`Server exited ${code}`)));});
  }
  browser=await chromium.launch({headless:true,...(process.env.BROWSER_PATH?{executablePath:process.env.BROWSER_PATH}:{})});
  const errors=[];
  for(const language of ['en','de'])for(const [level,kind] of [[23,'split'],[31,'linked']]){
    const context=await browser.newContext({viewport:{width:360,height:780},isMobile:true,hasTouch:true});
    await context.addInitScript(({level,language})=>{
      if(!localStorage.getItem('bubble-grove-v1'))localStorage.setItem('bubble-grove-v1',JSON.stringify({
        version:1,settings:{language,motion:'reduced'},level,round:1,activeMode:'journey',
        completed:[],dailyWins:[],stats:{groups:0,puzzles:0},sessions:{}
      }));
    },{level,language});
    const page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
    const read=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('bubble-grove-v1')).sessions.journey);
    const settle=()=>page.waitForFunction(()=>document.querySelector('#board').dataset.arriving==='0'&&document.querySelector('#board').dataset.busy!=='true');
    const bubble=id=>page.locator(`.bubble[data-id="${id}"]`);
    const check=async()=>{
      const state=await read();assert.ok(validateState(state));assert.equal(state.puzzle.fullLevel,kind);
      assert.equal(await page.locator(`.bubble.${kind}`).count(),state.bubbles.length);
      if(kind==='linked')assert.equal(await page.locator('.link-lines line').count(),state.bubbles.length/2);
      assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      return state;
    };
    await page.goto(base);await page.locator(`.bubble.${kind}`).first().waitFor();await settle();
    const opening=await check();
    const members=opening.bubbles.filter(b=>b.groupId===clearableGroups(opening)[0].id);
    const left=members[0],right=kind==='split'?members.find(b=>b!==left&&b.atoms[0].id===left.atoms[0].id):members[1];
    const oldDecoys=kind==='linked'?[left,right].map(b=>linkedPartner(b,opening.bubbles)):[];
    for(const b of [left,right])await bubble(b.id).press('Enter');
    await settle();
    const joined=await read();
    assert.equal(joined.moves,1);assert.ok(validateState(joined));
    assert.equal(await bubble(right.id).locator('.bubble-term,.bubble-label').first().textContent(),right.atoms[0].word);
    for(const b of oldDecoys)assert.equal(await bubble(b.id).count(),0);
    if(kind==='linked')assert.equal(await page.locator('.link-lines line').count(),opening.bubbles.length/2-2);
    await page.reload();await page.locator(`.bubble.${kind}`).first().waitFor();await settle();
    const resumed=await read();
    const strip=state=>JSON.parse(JSON.stringify(state),(k,v)=>k==='position'?undefined:v);
    assert.deepEqual(strip(resumed),strip(joined));
    await context.close();
  }
  assert.deepEqual(errors,[]);
  console.log('Journey special levels: mobile generation, split assembly, tether rendering and removal, and saved progress passed in both languages.');
}finally{await browser?.close();server?.kill();}
