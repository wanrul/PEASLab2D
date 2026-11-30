// Visible hardware on the 3D robot: each part appears only when its actuator is installed,
// and moves with the robot's live state (visual only; the simulation never reads these meshes).
// Robot local frame (see create3DRobot): body radius 0.48, centre at y = 0, bottom at y ≈ -0.10, front = +Z.
import * as THREE from '../../lib/three/three.module.js';

const M = {
  rubber: new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: .9 }),
  hub: new THREE.MeshStandardMaterial({ color: 0x9aa3ad, metalness: .7, roughness: .35 }),
  bristle: new THREE.MeshStandardMaterial({ color: 0x3b82f6, roughness: .8 }),
  pad: new THREE.MeshStandardMaterial({ color: 0xcfe3ef, roughness: .95 }),
  padFrame: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: .5 }),
  arm: new THREE.MeshStandardMaterial({ color: 0xe5e7eb, metalness: .3, roughness: .35 }),
  joint: new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: .5, roughness: .4 }),
  pin: new THREE.MeshStandardMaterial({ color: 0xd4a017, metalness: .9, roughness: .25 }),
  grille: new THREE.MeshStandardMaterial({ color: 0x111827, roughness: .6 }),
};

function sideBrush(side) {
  const brush = new THREE.Group(); brush.name = side < 0 ? 'side_brush_left' : 'side_brush_right'; brush.position.set(side * .3, -.105, .3);
  brush.add(new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .015, 12), M.hub));
  for (let i = 0; i < 3; i++) {
    const bristle = new THREE.Mesh(new THREE.BoxGeometry(.012, .006, .17), M.bristle);
    bristle.position.z = .085; const arm = new THREE.Group(); arm.rotation.y = i * Math.PI * 2 / 3; arm.add(bristle); brush.add(arm);
  }
  brush.userData.spinDirection = side; return brush;
}

function wheel(side) {
  const w = new THREE.Group(); w.name = side < 0 ? 'wheel_left' : 'wheel_right'; w.position.set(side * .44, -.06, 0);
  const tyre = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .05, 20), M.rubber); tyre.rotation.z = Math.PI / 2;
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, .054, 14), M.hub); hub.rotation.z = Math.PI / 2;
  w.add(tyre, hub); return w;
}

function mop() {
  const m = new THREE.Group(); m.name = 'mop_pad'; m.position.set(0, -.1, -.24);
  const frame = new THREE.Mesh(new THREE.BoxGeometry(.5, .02, .2), M.padFrame);
  const pad = new THREE.Mesh(new THREE.BoxGeometry(.52, .025, .22), M.pad); pad.position.y = -.02;
  m.add(frame, pad); return m;
}

function arm() {
  // Base turret on top, shoulder pivot, upper arm, forearm, two-finger gripper.
  const root = new THREE.Group(); root.name = 'arm'; root.position.set(.21, .13, -.04); // beside the lidar turret
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.07, .08, .05, 18), M.joint);
  const shoulder = new THREE.Group(); shoulder.name = 'arm_shoulder'; shoulder.position.y = .04;
  const upper = new THREE.Mesh(new THREE.BoxGeometry(.075, .06, .36), M.arm); upper.position.z = .18;
  const elbow = new THREE.Group(); elbow.name = 'arm_elbow'; elbow.position.z = .36;
  const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 10), M.joint);
  const fore = new THREE.Mesh(new THREE.BoxGeometry(.06, .05, .34), M.arm); fore.position.z = .17;
  const wrist = new THREE.Group(); wrist.name = 'arm_wrist'; wrist.position.z = .35;
  const fingers = [-1, 1].map(s => { const f = new THREE.Mesh(new THREE.BoxGeometry(.016, .07, .09), M.joint); f.name = s < 0 ? 'gripper_finger_left' : 'gripper_finger_right'; f.position.set(s * .03, -.02, .03); f.userData.side = s; wrist.add(f); return f; });
  wrist.add(new THREE.Mesh(new THREE.BoxGeometry(.08, .025, .03), M.joint));
  elbow.add(elbowJoint, fore, wrist); shoulder.add(upper, elbow); root.add(base, shoulder);
  root.userData = { shoulder, elbow, fingers }; return root;
}

export function attachRobotTools(robotGroup) {
  const tools = {
    wheels: new THREE.Group(), brushes: new THREE.Group(), mop: mop(), arm: arm(),
    dockPins: new THREE.Group(), speaker: new THREE.Mesh(new THREE.CircleGeometry(.05, 20), M.grille),
  };
  tools.wheels.name = 'wheels'; tools.brushes.name = 'side_brushes'; tools.dockPins.name = 'dock_pins'; tools.speaker.name = 'speaker';
  tools.wheels.add(wheel(-1), wheel(1));
  tools.brushes.add(sideBrush(-1), sideBrush(1));
  for (const x of [-.07, .07]) { const pin = new THREE.Mesh(new THREE.BoxGeometry(.05, .02, .03), M.pin); pin.position.set(x, -.06, -.49); tools.dockPins.add(pin); }
  tools.speaker.rotation.x = -Math.PI / 2; tools.speaker.position.set(.25, .132, -.18);
  for (const part of Object.values(tools)) { part.visible = false; part.traverse(c => { if (c.isMesh) c.castShadow = true; }); robotGroup.add(part); }
  robotGroup.userData.tools = tools; robotGroup.userData.toolAnim = { armExtend: 0, grip: 0, mopDrop: 0 };
  return tools;
}

const lerp = THREE.MathUtils.lerp;

export function updateRobotTools(robotGroup, installed, robot, dt = 1 / 60) {
  const tools = robotGroup?.userData?.tools; if (!tools || !robot) return;
  const has = id => installed?.has?.(id);
  const a = robotGroup.userData.toolAnim, k = Math.min(1, dt * 6);
  tools.wheels.visible = has('ACTUATOR_WHEELS');
  tools.brushes.visible = has('ACTUATOR_VACUUM');
  tools.mop.visible = has('ACTUATOR_MOP');
  tools.arm.visible = has('ACTUATOR_ARM_EXT') || has('ACTUATOR_ARM_RET') || has('ACTUATOR_GRIP_CLOSE') || has('ACTUATOR_GRIP_OPEN');
  tools.dockPins.visible = has('ACTUATOR_DOCK_PIN');
  tools.speaker.visible = has('ACTUATOR_SPEAKER');

  // Side brushes spin only while suction is on.
  if (robot.vacuumActive) for (const b of tools.brushes.children) b.rotation.y += b.userData.spinDirection * dt * 18;
  // Mop pad drops onto the floor when deployed, lifts when retracted.
  a.mopDrop = lerp(a.mopDrop, robot.mopDeployed ? 1 : 0, k); tools.mop.position.y = -.1 - .02 * a.mopDrop;
  tools.mop.children[1].material.color.setHex(robot.mopDeployed ? 0xa9d3e8 : 0xcfe3ef);
  // Arm: folded flat on the lid when retracted (upper arm forward, forearm doubled back beside it);
  // when extended it pitches forward over the bumper and reaches down toward the floor.
  const { shoulder, elbow, fingers } = tools.arm.userData;
  a.armExtend = lerp(a.armExtend, robot.armExtended ? 1 : 0, k);
  shoulder.rotation.set(lerp(-.04, -.38, a.armExtend), lerp(0, -.28, a.armExtend), 0);
  elbow.rotation.set(lerp(0, 1.25, a.armExtend), lerp(Math.PI - .3, 0, a.armExtend), 0);
  a.grip = lerp(a.grip, robot.gripperClosed || robot.heldObject ? 1 : 0, k);
  for (const f of fingers) f.position.x = f.userData.side * lerp(.034, .012, a.grip);
}
