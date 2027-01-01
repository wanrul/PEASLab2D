import {appState} from '../state.js';
import {PROVIDED_ROUTE_POINTS} from './provided-route-points.js';
const graphs=new WeakMap(),spacing=8,offset=4;
const distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
function clear(world,a,b){
  const steps=Math.max(1,Math.ceil(distance(a,b)/2));
  for(let i=1;i<=steps;i++)if(world.checkCollision(a.x+(b.x-a.x)*i/steps,a.y+(b.y-a.y)*i/steps,world.robot.radius))return false;
  return true;
}
function graphFor(world){
  if(graphs.has(world))return graphs.get(world);
  const nodes=[],indices=new Map();
  for(let y=offset;y<world.height;y+=spacing)for(let x=offset;x<world.width;x+=spacing)if(!world.checkCollision(x,y,world.robot.radius)){indices.set(`${x},${y}`,nodes.length);nodes.push({x,y,neighbors:[]});}
  nodes.forEach((p,i)=>{for(const [dx,dy] of [[spacing,0],[0,spacing]]){const j=indices.get(`${p.x+dx},${p.y+dy}`);if(j!==undefined&&clear(world,p,nodes[j])){p.neighbors.push(j);nodes[j].neighbors.push(i);}}});
  const graph={nodes};graphs.set(world,graph);return graph;
}
function pathTo(world,start,goal){
  if(clear(world,start,goal))return [goal];
  const {nodes}=graphFor(world);
  const nearest=point=>{
    const ordered=nodes.map((p,i)=>({i,d:distance(point,p)})).sort((a,b)=>a.d-b.d);
    return ordered.find(({i})=>clear(world,point,nodes[i]))?.i;
  };
  const from=nearest(start),to=nearest(goal);
  if(from===undefined||to===undefined)return null;
  const parents=new Map([[from,null]]),queue=[from];
  for(let i=0;i<queue.length&&!parents.has(to);i++)for(const next of nodes[queue[i]].neighbors)if(!parents.has(next)){parents.set(next,queue[i]);queue.push(next);}
  if(!parents.has(to))return null;
  const path=[];for(let i=to;i!==null;i=parents.get(i))path.push({x:nodes[i].x,y:nodes[i].y});path.reverse();path.push(goal);
  return path.filter((p,i)=>!i||i===path.length-1||Math.abs((p.x-path[i-1].x)*(path[i+1].y-p.y)-(p.y-path[i-1].y)*(path[i+1].x-p.x))>.001);
}
function targetReached(engine){
  if(appState.currentStage===1)return engine.navigationCoveragePercent()>=100-1e-9;
  const m=engine.getCleaningMetrics(),target=engine.learnerSetting('coverageTarget');
  return Number.isFinite(target)&&m.floorTotalCells>0&&m.floorCleanedCells/m.floorTotalCells>=target/100&&
    engine.world.wetCells.every(w=>w.cleaned)&&(!appState.selectedTasks.includes('TASK_3')||engine.world.objects.every(o=>o.sorted));
}
export function followProvidedRoute(engine,destination=false){
  const r=engine.world.robot;
  const required=['SENSE_07','SENSE_04',...(destination?['SENSE_03']:[])];
  const missing=required.filter(s=>!appState.installedSensors.has(s));
  if(missing.length){const names={SENSE_07:'Floor Map Sensor',SENSE_04:'Distance Sensor',SENSE_03:'Destination Sensor'};engine.programDiagnostic={decide:`Missing sensor: ${missing.map(s=>names[s]).join(', ')}`};return 'blocked';}
  if(!engine.canDrive()||r.isStopped||r.speed<=0)return 'waiting';
  const route=engine.providedRouteRuntime??={index:0,path:[],target:null,last:null};
  let goal;
  if(destination){goal=engine.destination();if(!goal){engine.programDiagnostic={decide:'Select a destination before following its route.'};return 'blocked';}if(distance(r,goal)<=12){engine.routeMessage='Destination reached; choose the next action';return 'done';}}
  else{
    if(targetReached(engine)){engine.routeMessage=appState.currentStage===1?'Patrol complete':'Coverage goal reached';return 'done';}
    while(route.index<PROVIDED_ROUTE_POINTS.length&&distance(r,{x:PROVIDED_ROUTE_POINTS[route.index][0],y:PROVIDED_ROUTE_POINTS[route.index][1]})<.05)route.index++;
    if(route.index>=PROVIDED_ROUTE_POINTS.length){engine.routeMessage='Route completed; check unfinished task rules';return 'done';}
    goal={x:PROVIDED_ROUTE_POINTS[route.index][0],y:PROVIDED_ROUTE_POINTS[route.index][1]};
  }
  const key=`${destination?'destination':'coverage'}:${goal.x},${goal.y}`;
  if(route.target!==key||!route.path.length||(route.last&&distance(r,route.last)>.1)){
    route.path=pathTo(engine.world,r,goal)||[];route.target=key;
    if(!route.path.length){engine.programDiagnostic={decide:'Path blocked; no safe route to the selected position.'};return 'blocked';}
  }
  while(route.path.length&&distance(r,route.path[0])<.05)route.path.shift();
  if(!route.path.length)return 'done';
  const next=route.path[0],d=distance(r,next),step=Math.min(d,r.speed);
  r.heading=Math.atan2(next.y-r.y,next.x-r.x);
  const candidate={x:r.x+Math.cos(r.heading)*step,y:r.y+Math.sin(r.heading)*step};
  if(!clear(engine.world,r,candidate)){graphs.delete(engine.world);route.path=[];engine.lastMovementBlocked=true;engine.programDiagnostic={decide:'Path blocked; checking a safe route around furniture.'};return 'blocked';}
  r.x=candidate.x;r.y=candidate.y;route.last={x:r.x,y:r.y};engine.lastMovementBlocked=false;engine.navigationMotionTarget=destination?engine.selectedGoal:'COVERAGE';
  engine.routeMessage=destination?(engine.selectedGoal==='DOCK'?'Returning to charging dock':'Moving to selected destination'):'Following provided route';
  return destination&&distance(r,goal)<=12?'done':'waiting';
}
