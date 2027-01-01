import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const {chromium}=await import('/Users/jovirosi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs');
const base=process.env.TEST_URL||'http://localhost:8094',out=process.env.ARTIFACT_DIR||'/private/tmp/peaslab-robot-assembly';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const page=await browser.newPage({viewport:{width:1512,height:1000}}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.goto(base+'/?preview=sensors');
 await page.waitForSelector('#sensorAssemblyPreview:not([hidden])');
 assert.equal(await page.locator('#sensorAssemblyPreview canvas').count(),1,'assembly uses the Zoey 3D robot instead of the old SVG');
 await page.waitForFunction(()=>document.querySelector('#sensorAssemblyPreview canvas')?.dataset.model==='zoey');
 await page.waitForFunction(()=>window.map3d?.modelLoaded,null,{timeout:90000});
 await page.evaluate(async()=>{const {appState}=await import('/js/state.js');appState.installedSensors.clear();appState.installedActuators.clear();openStepModal(3);});
 assert.equal(await page.locator('.sensor-body-slot:not(.mounted)').count(),7);
 const canvas=await page.locator('#sensorAssemblyPreview canvas').elementHandle();
 for(const id of ['SENSE_02','SENSE_04','SENSE_15']){
  await page.locator(`[data-module-id="${id}"]`).click();
  assert.equal(await page.locator(`#sensorAssemblyPreview [data-attached-sensor="${id}"]`).count(),1);
  assert.equal(await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-sensors'),['SENSE_02','SENSE_04','SENSE_15'].slice(0,['SENSE_02','SENSE_04','SENSE_15'].indexOf(id)+1).join(','));
 }
 assert.equal(await canvas.evaluate(el=>el===document.querySelector('#sensorAssemblyPreview canvas')),true,'selection reuses its renderer');
 await page.screenshot({path:out+'/sensors.png'});
 await page.locator('#sensorAssemblyPreview [data-remove-sensor="SENSE_04"]').click();
 assert.equal(await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-sensors'),'SENSE_02,SENSE_15');
 await page.locator('.mounting-continue').click();
 assert.equal(await page.locator('.sensor-body-slot:not(.mounted)').count(),10);
 for(const [id,part] of [['ACTUATOR_WHEELS','wheels'],['ACTUATOR_VACUUM','brushes'],['ACTUATOR_MOP','mop'],['ACTUATOR_ARM_EXT','arm'],['ACTUATOR_SPEAKER','speaker']]){
  await page.locator(`[data-module-id="${id}"]`).click();
  assert.ok((await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-visible-tools')).split(',').includes(part),`${id} displays Zoey's ${part}`);
  assert.equal(await page.locator(`#sensorAssemblyPreview [data-attached-actuator="${id}"]`).count(),1);
 }
 assert.equal(await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-sensors'),'SENSE_02,SENSE_15','installed sensors remain on the robot in actuator view');
 await page.screenshot({path:out+'/actuators.png'});
 assert.equal(await page.evaluate(()=>map3d.robotGroup.userData.tools.mop.position.z),-.24,'preview pose does not move the live mop');
 await page.locator('#sensorAssemblyPreview [data-remove-actuator="ACTUATOR_VACUUM"]').click();
 assert.ok(!(await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-visible-tools')).split(',').includes('brushes'));
 for(const step of [3,4,3,4])await page.evaluate(step=>openStepModal(step),step);
 assert.equal(await canvas.evaluate(el=>el===document.querySelector('#sensorAssemblyPreview canvas')),true,'switching steps preserves the canvas');
 for(const [stage,capacity] of [[2,8],[3,11],[1,7]]){
  await page.evaluate(stage=>{import('/js/state.js').then(({appState})=>{appState.currentStage=stage;openStepModal(3);});},stage);
  await page.waitForFunction(capacity=>document.querySelectorAll('#sensorAssemblyPreview .sensor-body-slot').length===capacity,capacity);
 }
 await page.evaluate(()=>openStepModal(4));
 for(const width of [800,1512,2048]){
  await page.setViewportSize({width,height:1000});await page.waitForTimeout(100);
  const layout=await page.locator('.sensor-body-preview').evaluate(host=>{const r=host.getBoundingClientRect();return [...host.querySelectorAll('.sensor-body-slot')].map(slot=>{const s=slot.getBoundingClientRect();return s.left>=r.left&&s.right<=r.right&&s.top>=r.top&&s.bottom<=r.bottom;});});
  assert.ok(layout.every(Boolean),'all slots stay within the robot preview');
 }
 await page.setViewportSize({width:1512,height:1000});
 await page.locator('[data-language="zh-CN"]').click();
 assert.match(await page.locator('#sensorAssemblyPreview h3').innerText(),/机器人/);
 assert.equal(await page.locator('#sensorAssemblyPreview canvas').getAttribute('data-model'),'zoey');
 await page.locator('[data-language="en"]').click();
 await page.locator('.mounting-pov').click();await page.keyboard.press('Escape');
 await page.waitForSelector('#sensorAssemblyPreview:not([hidden])');
 await page.locator('.mounting-continue').click();
 assert.equal(await page.locator('#sensorAssemblyPreview').isVisible(),false);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({pass:true,zoeyModel:true,physicalActuators:true,sensorsOnRobot:true,emptySlots:true,removeAndSwitch:true,rendererReused:true,responsive:true,bilingual:true,errors,artifacts:out}));
}finally{await browser.close();}
