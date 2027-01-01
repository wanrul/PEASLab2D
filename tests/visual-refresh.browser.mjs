import assert from 'node:assert/strict';
import {mkdir} from 'node:fs/promises';
const {chromium}=await import('/Users/jovirosi/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/index.mjs');
const base=process.env.TEST_URL||'http://localhost:8089';
const out=process.env.ARTIFACT_DIR||'/private/tmp/peaslab-zoey-visuals';
await mkdir(out,{recursive:true});
const browser=await chromium.launch({executablePath:'/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
try{
 const page=await browser.newPage({viewport:{width:1512,height:1000}}),errors=[];
 page.on('pageerror',error=>errors.push(error.message));
 await page.goto(base+'/?preview=logic-answer');
 await page.waitForSelector('#logicBoardDialog[open]');
 await page.waitForFunction(()=>window.map3d?.modelLoaded,null,{timeout:90000});
 await page.keyboard.press('Escape');
 const models=await page.evaluate(async()=>{
  const THREE=await import('/lib/three/three.module.js');
  const {GLTFLoader}=await import('/lib/three/GLTFLoader.js');
  const loader=new GLTFLoader(),names=['robot','charging_dock','cat','person','crumpled_paper','soda_can','mug','food_bowl','dirt_decal_1','dirt_decal_2','dirt_decal_3','dirt_decal_4','spill_decal'];
  const results=[];
  for(const name of names){
   const {scene}=await loader.loadAsync(`/assets/models/${name}.glb`);
   const size=new THREE.Box3().setFromObject(scene).getSize(new THREE.Vector3());
   let meshes=0;scene.traverse(object=>{if(object.isMesh)meshes++;});
   results.push({name,size:size.toArray(),meshes});
   scene.traverse(object=>object.geometry?.dispose());
  }
  return results;
 });
 assert.equal(models.length,13);
 assert.ok(models.every(model=>model.meshes>0&&model.size.every(Number.isFinite)&&Math.max(...model.size)>0));
 const stateCheck=await page.evaluate(async()=>{
  const {appState}=await import('/js/state.js');
  const {updateRobotTools}=await import('/js/view/robot-tools-3d.js');
  const {updateDockLight}=await import('/js/view/props-3d.js');
  const {animateCharacter}=await import('/js/view/characters-3d.js');
  const before=JSON.stringify(simEngine.world),selected=JSON.stringify([...appState.installedActuators]);
  const group=map3d.robotGroup,tools=group.userData.tools;
  updateRobotTools(group,new Set(),simEngine.world.robot,.05);
  const empty=Object.values(tools).every(tool=>!tool.visible);
  const installed=new Set(['ACTUATOR_WHEELS','ACTUATOR_VACUUM','ACTUATOR_MOP','ACTUATOR_ARM_EXT','ACTUATOR_DOCK_PIN','ACTUATOR_SPEAKER']);
  updateRobotTools(group,installed,simEngine.world.robot,.05);
  const mounted=Object.values(tools).every(tool=>tool.visible);
  const fake={...simEngine.world.robot,vacuumActive:true,mopDeployed:true,armExtended:true,gripperClosed:true,isCharging:true};
  const brush=tools.brushes.children[0].rotation.y;
  updateRobotTools(group,installed,fake,.05);updateDockLight(map3d.chargingDock,fake,1);
  animateCharacter(map3d.catGroup,1,{tail:true});animateCharacter(map3d.avatarGroup,1);
  const animated=tools.brushes.children[0].rotation.y!==brush&&group.userData.toolAnim.armExtend>0;
  const unchanged=before===JSON.stringify(simEngine.world)&&selected===JSON.stringify([...appState.installedActuators]);
  updateRobotTools(group,appState.installedActuators,simEngine.world.robot,.05);
  return {empty,mounted,animated,unchanged,cat:map3d.catGroup.name,person:map3d.avatarGroup.name,dirt:map3d.dirtDecals.length,water:map3d.wetDecals.length,props:map3d.scatteredObjects.map(({mesh})=>mesh.name)};
 });
 assert.equal(stateCheck.empty,true);assert.equal(stateCheck.mounted,true);assert.equal(stateCheck.animated,true);assert.equal(stateCheck.unchanged,true);
 assert.equal(stateCheck.cat,'cat');assert.equal(stateCheck.person,'person');assert.equal(stateCheck.dirt,11);assert.equal(stateCheck.water,3);
 assert.deepEqual(stateCheck.props,['crumpled_paper','soda_can','mug']);
 await page.evaluate(()=>{closeStepModal();switchViewMode('3d');map3d.viewWholeApartment();});
 await page.screenshot({path:out+'/apartment.png'});
 for(const mode of ['fps','thirdPerson','fallback']){
  await page.evaluate(mode=>switchViewMode(mode),mode);
  await page.waitForTimeout(150);
  await page.screenshot({path:`${out}/${mode}.png`});
 }
 const decals=await page.evaluate(()=>{
  switchViewMode('3d');simEngine.pause();
  const dirt=map3d.dirtDecals[0],wet=map3d.wetDecals[0],saved=[dirt.cell.cleaned,wet.cell.cleaned];
  dirt.cell.cleaned=true;wet.cell.cleaned=true;
  for(let frame=0;frame<30;frame++)map3d.update(0);
  const hidden=!dirt.mesh.visible&&!wet.mesh.visible;
  [dirt.cell.cleaned,wet.cell.cleaned]=saved;map3d.update(0);
  return {hidden,restored:dirt.mesh.visible&&wet.mesh.visible};
 });
 assert.equal(decals.hidden,true);assert.equal(decals.restored,true);
 await page.goto(base);await page.waitForSelector('#beginDesign');
 assert.equal(await page.evaluate(async()=>{const {appState}=await import('/js/state.js');return appState.program.length;}),0);
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify({pass:true,models:models.map(({name})=>name),stateCheck,decals,normalEntryHasNoAnswers:true,errors,artifacts:out}));
}finally{await browser.close();}
