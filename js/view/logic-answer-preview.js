/** Temporary local reference workspace. Never loaded by the normal study entry. */
export function createLogicAnswerWorkspace(stage=1){
 let id=0;const block=(type,fields={},inputs={})=>({type,id:`answer-${++id}`,fields,inputs:Object.fromEntries(Object.entries(inputs).filter(([,v])=>v).map(([k,v])=>[k,{block:v}]))});
 const num=n=>block('math_number',{NUM:n}),read=(type,fields={})=>block(type,fields),state=field=>read('READ_STATE',{FIELD:field});
 const cmp=(a,op,b)=>block('VALUE_COMPARE',{OP:op},{A:a,B:b}),or=(a,b)=>block('logic_operation',{OP:'OR'},{A:a,B:b});
 const chain=xs=>{xs=xs.filter(Boolean);for(let i=0;i<xs.length-1;i++)xs[i].next={block:xs[i+1]};return xs[0];};
 const iff=(condition,body,otherwise)=>{const b=block('controls_if',{}, {IF0:condition,DO0:chain(body),ELSE:otherwise?chain(otherwise):null});if(otherwise)b.extraState={hasElse:true};return b;};
 const speed=n=>block('ROBOT_SPEED',{}, {VALUE:num(n)}),stop=()=>block('ROBOT_STOP');
 const behavior=(name,task,priority,body,y)=>({...block('LEARNER_BEHAVIOR',{NAME:name,TASK:task,PRIORITY:priority},{BODY:chain(body)}),x:24,y});
 const navigation=behavior('Driving','TASK_1',20,[iff(block('logic_negate',{}, {BOOL:state('docked')}),[block('ROBOT_FOLLOW_ROUTE')])],24);
 const animal=behavior('Animal response','TASK_4',100,[iff(cmp(read('READ_ANIMAL',{FIELD:'distance'}),'<',num(1.5)),[stop()])],300);
 const human=behavior('Human response','TASK_5',90,[iff(cmp(read('READ_PERSON',{FIELD:'distance'}),'<=',num(2)),[speed(.25)],[speed(1)])],580);
 const battery=()=>read('READ_BATTERY');
 const charging=behavior('Charging and resume','TASK_6',80,[
  iff(or(or(state('docked'),cmp(battery(),'<',num(40))),cmp(state('goal'),'=',read('STATUS_VALUE',{VALUE:'DOCK'}))),[
   iff(state('docked'),[
    iff(cmp(battery(),'>=',num(100)),[block('ROBOT_DOCK',{STATE:'release'})],[stop()])
   ],[
    block('ROBOT_GOAL',{TARGET:'DOCK'}),
    iff(cmp(read('READ_DESTINATION',{FIELD:'distance'}),'<',num(.3)),[block('ROBOT_DOCK',{STATE:'engage'})],[block('ROBOT_FOLLOW_DESTINATION')])
   ])
  ])
 ],900);
 const blocks=[navigation,animal,human,charging];
 if(stage>=2)blocks.push(behavior('Vacuum and mop','TASK_2',10,[
  iff(cmp(read('READ_WET'),'=',read('STATUS_VALUE',{VALUE:'WET'})),[block('ROBOT_VACUUM',{STATE:'off'}),block('ROBOT_MOP',{STATE:'deploy'})],[block('ROBOT_MOP',{STATE:'retract'}),block('ROBOT_VACUUM',{STATE:'on'})])
 ],1450));
 if(stage>=3)blocks.push(behavior('Pick up and sort','TASK_3',70,[
  iff(state('gripping'),[
   iff(cmp(read('READ_VISION',{FIELD:'type'}),'=',read('STATUS_VALUE',{VALUE:'TRASH'})),[block('ROBOT_GOAL',{TARGET:'BIN'})],[block('ROBOT_GOAL',{TARGET:'TABLE'})]),
   iff(read('READ_DESTINATION',{FIELD:'reached'}),[block('ROBOT_GRIPPER',{STATE:'open'}),block('ROBOT_ARM',{STATE:'retract'},{DISTANCE:num(.6)})],[block('ROBOT_FOLLOW_DESTINATION')])
  ],[
   iff(cmp(read('READ_VISION',{FIELD:'type'}),'!=',read('STATUS_VALUE',{VALUE:'NONE'})),[
    iff(cmp(read('READ_VISION',{FIELD:'distance'}),'<=',num(.5)),[block('ROBOT_ARM',{STATE:'extend'},{DISTANCE:num(.6)}),block('ROBOT_GRIPPER',{STATE:'close'})],[block('ROBOT_GOAL_POSITION',{}, {POSITION:read('READ_VISION',{FIELD:'position'})}),block('ROBOT_FOLLOW_DESTINATION')])
   ])
  ])
 ],1800));
 return {blocks:{languageVersion:0,blocks}};
}
