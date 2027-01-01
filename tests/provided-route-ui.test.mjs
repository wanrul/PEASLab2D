import test from 'node:test';
import assert from 'node:assert/strict';
import {learnerDefinitions,learnerToolbox} from '../js/view/learner-blocks.js';
import {compileLearnerWorkspace} from '../js/view/learner-compiler.js';
import {StepsView} from '../js/view/steps-view.js';
import {translate} from '../js/i18n.js';
test('route actions compile from actual Blockly interfaces without waypoint procedures',()=>{
 const definitions=learnerDefinitions();assert.ok(definitions.some(d=>d.type==='ROBOT_FOLLOW_ROUTE'));
 const action={id:'route',type:'ROBOT_FOLLOW_ROUTE',getFieldValue:()=>null,getInputTargetBlock:()=>null,getNextBlock:()=>null};
 const behavior={id:'driving',type:'LEARNER_BEHAVIOR',getFieldValue:f=>({NAME:'Driving',TASK:'TASK_1',PRIORITY:'20'})[f],getInputTargetBlock:()=>action};
 const {program,errors}=compileLearnerWorkspace({getTopBlocks:()=>[behavior]});assert.deepEqual(errors,[]);assert.equal(program[0].body[0].command,'followRoute');
 const actions=learnerToolbox().contents.find(g=>g.name==='Action').contents;assert.ok(actions.some(b=>b.type==='ROBOT_FOLLOW_DESTINATION'));
});
test('results show recorded reasons and identify rule-based evaluation',t=>{const previous=globalThis.window;globalThis.window={simEngine:{getCleaningMetrics:()=>({}),navigationCoveragePercent:()=>0}};t.after(()=>globalThis.window=previous);const html=Object.create(StepsView.prototype).renderCriteria([{id:'docking',label:'Charge and resume',observed:'Not connected',status:'Not achieved',feedback:'Check your dock connector and resume rule.'}],0);assert.match(html,/Why \/ what to review/);assert.match(html,/Check your dock connector and resume rule/);assert.match(html,/recorded simulation data/);});
test('new navigation and teaching explanations have Chinese presentation text',()=>{for(const text of ['Follow the provided route. Define safety, charging and resume rules.','System provides','You decide','How to use the blocks','Following provided route','Coverage goal reached','The selected mode changes when routine coverage ends. Task 1 always requires a full patrol.'])assert.match(translate(text,'zh-CN'),/[\u3400-\u9fff]/,text);});
test('past run patrol is rendered from its snapshot, not the current engine',t=>{const previous=globalThis.window;globalThis.window={simEngine:{getCleaningMetrics:()=>({}),navigationCoveragePercent:()=>20}};t.after(()=>globalThis.window=previous);const html=Object.create(StepsView.prototype).renderCriteria([{id:'navigation',label:'Patrol',observed:'100% visited',status:'Achieved'}],300,{patrolCoveragePercent:100});assert.match(html,/<strong>100\.0%<\/strong>/);assert.doesNotMatch(html,/<strong>20\.0%<\/strong>/);});
