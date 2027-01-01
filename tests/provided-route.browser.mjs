import assert from 'node:assert/strict';
const {chromium}=await import('/Users/jovirosi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs');
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const base=process.env.TEST_URL||'http://localhost:8093';
try{
 const page=await browser.newPage({viewport:{width:1512,height:1000}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base+'/?preview=logic-answer');await page.waitForSelector('#logicBoardDialog[open]');await page.keyboard.press('Escape');
 const results=[];
 for(const [stage,mode] of [[1,'speed'],[2,'speed'],[2,'thorough'],[3,'thorough']]){
  await page.evaluate(async({stage,mode})=>{
   const s=(await import('/js/state.js')).appState,{PILOT_STAGES}=await import('/js/pilot-config.js'),{createLogicAnswerWorkspace}=await import('/js/view/logic-answer-preview.js'),{compileWorkspace}=await import('/js/view/structured-blocks.js');
   simEngine.endRun('test setup');s.currentStage=stage;s.selectedTasks=[...PILOT_STAGES[stage-1].taskIds];s.stageResults[stage]??={passingRunId:null,closingText:''};s.stagePurposes[stage]=s.createStagePurposes(stage);s.setTaskPriority('TASK_1',mode);if(stage>=2)s.setTaskPriority('TASK_2',mode);
   s.installedSensors=new Set(['SENSE_07','SENSE_04','SENSE_01','SENSE_09','SENSE_02','SENSE_03',...(stage>=2?['SENSE_05','SENSE_06']:[]),...(stage>=3?['SENSE_15','SENSE_08','SENSE_11']:[])]);
   s.installedActuators=new Set(['ACTUATOR_WHEELS','ACTUATOR_ROTATION','ACTUATOR_ESTOP','ACTUATOR_DOCK_PIN',...(stage>=2?['ACTUATOR_VACUUM','ACTUATOR_MOP']:[]),...(stage>=3?['ACTUATOR_ARM_EXT','ACTUATOR_ARM_RET','ACTUATOR_GRIP_CLOSE','ACTUATOR_GRIP_OPEN']:[])]);
   Blockly.serialization.workspaces.load(createLogicAnswerWorkspace(stage),robotBlockWorkspace);const compiled=compileWorkspace(robotBlockWorkspace);if(compiled.errors.length)throw Error(compiled.errors.join('\n'));s.setProgram(compiled.program,Blockly.serialization.workspaces.save(robotBlockWorkspace));
   simEngine.reset();simEngine.start();simEngine.pause();
  },{stage,mode});
  let result;
  for(let batch=0;batch<36;batch++){
   result=await page.evaluate(()=>{for(let i=0;i<500&&!simEngine.criteriaResults.every(c=>c.status==='Achieved');i++)simEngine.tick();return {passed:simEngine.criteriaResults.every(c=>c.status==='Achieved'),ticks:simEngine.tickCount,criteria:simEngine.criteriaResults,collisions:simEngine.wallCollisions,patrol:simEngine.navigationCoveragePercent(),metrics:simEngine.getCleaningMetrics(),robot:{x:simEngine.world.robot.x,y:simEngine.world.robot.y,battery:simEngine.world.robot.battery},status:simEngine.getRunStatus(),route:simEngine.providedRouteRuntime?.index};});
   if(result.passed)break;
  }
  results.push({stage,mode,...result});console.log(JSON.stringify(results.at(-1)));
  assert.equal(result.passed,true,JSON.stringify(result));assert.equal(result.collisions,0);
  await page.evaluate(()=>{simEngine.endRun('evaluate');openStepModal(6);});await page.screenshot({path:`/private/tmp/peaslab-provided-task${stage}-${mode}.png`});
 }
 assert.ok(results[1].ticks<results[2].ticks,'Quick should end before Thorough with identical rules');
 const normal=await browser.newPage();await normal.goto(base);await normal.waitForSelector('#beginDesign');assert.equal(await normal.evaluate(async()=>(await import('/js/state.js')).appState.program.length),0);
 assert.deepEqual(errors,[]);console.log(JSON.stringify({pass:true,errors,results:results.map(({stage,mode,ticks,metrics})=>({stage,mode,ticks,floor:metrics.floorCoveragePercent}))}));
}finally{await browser.close();}
