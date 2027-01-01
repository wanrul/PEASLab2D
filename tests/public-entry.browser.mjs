import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const {chromium}=await import('/Users/jovirosi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs');
const base=process.env.TEST_URL||'http://localhost:8095',out=process.env.ARTIFACT_DIR||'/private/tmp/peaslab-public-entry';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const page=await browser.newPage({viewport:{width:1512,height:1000}}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 const response=await page.goto(base);assert.equal(response.status(),200);
 await page.waitForSelector('#beginDesign');
 const initial=await page.evaluate(async()=>{const {appState:s}=await import('/js/state.js');return {stage:s.currentStage,overviewStarted:Boolean(s.overviewStarted),localPreview:s.localPreview,sensors:s.installedSensors.size,actuators:s.installedActuators.size,program:s.program.length};});
 assert.deepEqual(initial,{stage:1,overviewStarted:false,localPreview:false,sensors:0,actuators:0,program:0});
 await page.waitForFunction(()=>window.map3d?.modelLoaded,null,{timeout:120000});
 await page.waitForTimeout(300);await page.screenshot({path:out+'/first-page.png'});
 await page.locator('#beginDesign').click();
 await page.locator('[data-task-priority="TASK_1"][value="thorough"]').check();
 await page.locator('#priorityContinue').click();
 assert.match(await page.locator('.environment-step h2').innerText(),/Observe/);
 await page.evaluate(async()=>{
  const {appState:s}=await import('/js/state.js'),{getEnvironmentTargets}=await import('/js/data/environment.js');
  const world=simEngine.world,pose={...world.avatar};s.environmentWalkingEnabled=true;
  for(const target of getEnvironmentTargets(world)){
   if(target.id==='PERSON')continue;
   Object.assign(world.avatar,{x:target.entity.x,y:target.entity.y});s.observeEnvironment(world,'fps');
  }
  s.observeEnvironment(world,'thirdPerson');Object.assign(world.avatar,pose);s.environmentWalkingEnabled=false;
 });
 await page.locator('#environmentContinue').click();
 await page.locator('[data-module-id="SENSE_04"]').click();
 assert.equal(await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-sensors'),'SENSE_04');
 await page.locator('.mounting-continue').click();await page.locator('[data-module-id="ACTUATOR_WHEELS"]').click();
 assert.ok((await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-visible-tools')).includes('wheels'));
 await page.locator('.mounting-continue').click();await page.waitForSelector('.blocklySvg');
 assert.equal(await page.evaluate(()=>robotBlockWorkspace.getAllBlocks().filter(block=>block.type==='ROBOT_FOLLOW_ROUTE').length),0);
 await page.screenshot({path:out+'/logic-from-start.png'});
 if(!['localhost','127.0.0.1','[::1]'].includes(new URL(base).hostname)){
  await page.goto(base+'/?preview=logic-answer');await page.waitForSelector('#beginDesign');
  assert.equal(await page.evaluate(async()=>(await import('/js/state.js')).appState.localPreview),false);
  assert.equal(await page.locator('#logicBoardDialog[open]').count(),0,'local preview shortcuts must not prefill the public site');
 }
 assert.deepEqual(errors,[]);console.log(JSON.stringify({pass:true,initial,apartmentLoaded:true,flowFromBeginning:true,robotAssembly:true,logicNotPrefilled:true,errors,artifacts:out}));
}finally{await browser.close();}
