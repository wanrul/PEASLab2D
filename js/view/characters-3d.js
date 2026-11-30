// Semi-realistic procedural cat and person, with light procedural animation (visual only).
// Both face +Z, matching the existing heading conversion in map-3d.js.
import * as THREE from '../../lib/three/three.module.js';

function furTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 128;
  const ctx = canvas.getContext('2d'); if (!ctx || !ctx.fillRect) return null;
  // Ginger tabby. The body sphere is turned so its poles point nose-to-tail, so horizontal rows in this
  // texture become rings across the back (real mackerel stripes) and u≈0.25 is the belly.
  ctx.fillStyle = '#d98a3a'; ctx.fillRect(0, 0, 256, 128);
  ctx.strokeStyle = 'rgba(135,65,18,.8)'; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const y = 10 + i * 13; ctx.lineWidth = 4 + (i % 2) * 2;
    ctx.beginPath(); ctx.moveTo(0, y);
    for (let x = 0; x <= 256; x += 16) ctx.lineTo(x, y + Math.sin(x * .09 + i) * 3);
    ctx.stroke();
  }
  ctx.fillStyle = '#efc48e'; ctx.fillRect(40, 0, 48, 128); // belly band
  for (let i = 0; i < 900; i++) { // fine fur noise
    ctx.fillStyle = Math.random() < .5 ? 'rgba(255,220,170,.18)' : 'rgba(110,55,15,.16)';
    ctx.fillRect(Math.random() * 256, Math.random() * 128, 1, 3);
  }
  const t = new THREE.CanvasTexture(canvas); t.colorSpace = THREE.SRGBColorSpace; return t;
}

const shade = group => { group.traverse(c => { if (c.isMesh && !c.userData.contactShadow) { c.castShadow = true; c.receiveShadow = true; } }); return group; };

function contactShadow(rx, rz, opacity) {
  const g = new THREE.CircleGeometry(1, 24); g.rotateX(-Math.PI / 2); g.scale(rx, 1, rz);
  const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity, depthWrite: false }));
  m.name = 'contact_shadow'; m.userData.contactShadow = true; return m;
}

// ---------------------------------------------------------------- Cat
// Origin is placed 0.22 above the world floor by map-3d.js, so paws sit at y = -0.11 (floor ≈ 0.11).
export function buildCat() {
  const cat = new THREE.Group(), FLOOR = -0.11;
  const fur = new THREE.MeshStandardMaterial({ color: 0xffffff, map: furTexture(), roughness: .85 });
  const furPlain = new THREE.MeshStandardMaterial({ color: 0xd98a3a, roughness: .85 });
  const cream = new THREE.MeshStandardMaterial({ color: 0xf3d3a8, roughness: .9 });
  const pink = new THREE.MeshStandardMaterial({ color: 0xe9a2a0, roughness: .7 });
  const eye = new THREE.MeshStandardMaterial({ color: 0x9acd32, roughness: .1, emissive: 0x2a3a00, emissiveIntensity: .3 });
  const pupil = new THREE.MeshStandardMaterial({ color: 0x0b0b0b, roughness: .1 });

  const bodyGeometry = new THREE.SphereGeometry(.13, 32, 20); bodyGeometry.rotateX(Math.PI / 2);
  const body = new THREE.Mesh(bodyGeometry, fur); body.scale.set(1, .95, 2.05); body.position.set(0, FLOOR + .2, -.02);
  const chest = new THREE.Mesh(new THREE.SphereGeometry(.11, 20, 14), cream); chest.scale.set(1, 1.05, 1); chest.position.set(0, FLOOR + .2, .16);
  const head = new THREE.Group(); head.name = 'head'; head.position.set(0, FLOOR + .31, .27);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(.1, 24, 16), furPlain); skull.scale.set(1.05, .92, .95);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(.05, 16, 12), cream); muzzle.scale.set(1.2, .8, .9); muzzle.position.set(0, -.035, .08);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(.012, 10, 8), pink); nose.position.set(0, -.012, .125);
  head.add(skull, muzzle, nose);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.ConeGeometry(.04, .08, 4), furPlain); ear.position.set(s * .055, .085, -.005); ear.rotation.set(-.15, Math.PI / 4, s * -.25);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(.025, .055, 4), pink); inner.position.set(s * .055, .08, .008); inner.rotation.copy(ear.rotation);
    const e = new THREE.Mesh(new THREE.SphereGeometry(.018, 12, 10), eye); e.position.set(s * .04, .012, .082);
    const p = new THREE.Mesh(new THREE.SphereGeometry(.009, 8, 8), pupil); p.scale.set(.5, 1.3, .6); p.position.set(s * .042, .012, .099);
    head.add(ear, inner, e, p);
  }
  // Legs: thin tapered cylinders with paws; hips/shoulders are pivots for the walk cycle.
  const legs = [];
  const legNames = ['leg_front_left', 'leg_front_right', 'leg_back_left', 'leg_back_right'];
  for (const [i, [x, z]] of [[-.065, .17], [.065, .17], [-.07, -.18], [.07, -.18]].entries()) {
    const pivot = new THREE.Group(); pivot.name = legNames[i]; pivot.position.set(x, FLOOR + .17, z);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(.026, .02, .16, 10), furPlain); leg.position.y = -.08;
    const paw = new THREE.Mesh(new THREE.SphereGeometry(.026, 10, 8), cream); paw.scale.set(1, .55, 1.3); paw.position.set(0, -.162, .008);
    pivot.add(leg, paw); legs.push(pivot); cat.add(pivot);
  }
  // Tail: a curved tube rebuilt rarely; animated by rotating its root.
  const tailRoot = new THREE.Group(); tailRoot.name = 'tail'; tailRoot.position.set(0, FLOOR + .25, -.27);
  const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, .06, -.1), new THREE.Vector3(.02, .17, -.17), new THREE.Vector3(.05, .27, -.15)]);
  tailRoot.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 20, .02, 8), furPlain));
  body.name = 'body';
  cat.name = 'cat';
  cat.add(contactShadow(.16, .32, .22), body, chest, head, tailRoot);
  cat.userData.anim = { legs, tailRoot, head, last: null, phase: 0 };
  return shade(cat);
}

// ---------------------------------------------------------------- Person
// Origin is the floor (map-3d.js places it at 0.10). Total height ≈ 1.45 to match the original avatar,
// so third-person camera framing and collision tests stay valid. Shirt keeps the learner blue.
export function buildPerson(shirtColor = 0x2563eb) {
  const person = new THREE.Group();
  const shirt = new THREE.MeshStandardMaterial({ color: shirtColor, roughness: .75 });
  const jeans = new THREE.MeshStandardMaterial({ color: 0x2b3a55, roughness: .85 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xe2b08c, roughness: .6 });
  const hair = new THREE.MeshStandardMaterial({ color: 0x2b1d14, roughness: .7 });
  const shoe = new THREE.MeshStandardMaterial({ color: 0xf1f1ef, roughness: .5 });
  const sole = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: .8 });

  const legs = [], arms = [];
  for (const s of [-1, 1]) {
    const side = s < 0 ? 'right' : 'left';
    const hip = new THREE.Group(); hip.name = `hip_${side}`; hip.position.set(s * .085, .7, 0);
    const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(.065, .5, 4, 12), jeans); thigh.position.y = -.33;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(.1, .07, .2), shoe); foot.position.set(0, -.665, .035);
    const footSole = new THREE.Mesh(new THREE.BoxGeometry(.104, .02, .204), sole); footSole.position.set(0, -.69, .035);
    hip.add(thigh, foot, footSole); legs.push(hip); person.add(hip);

    const shoulder = new THREE.Group(); shoulder.name = `shoulder_${side}`; shoulder.position.set(s * .19, 1.12, 0);
    const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(.055, .16, 4, 10), shirt); sleeve.position.y = -.1;
    const forearm = new THREE.Mesh(new THREE.CapsuleGeometry(.042, .26, 4, 10), skin); forearm.position.y = -.33;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(.048, 12, 10), skin); hand.scale.set(.8, 1.1, .6); hand.position.y = -.5;
    shoulder.add(sleeve, forearm, hand); shoulder.rotation.z = s * .05; arms.push(shoulder); person.add(shoulder);
  }
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(.17, .32, 6, 16), shirt); torso.scale.set(1.05, 1, .68); torso.position.y = .95;
  const hips = new THREE.Mesh(new THREE.CapsuleGeometry(.15, .06, 4, 14), jeans); hips.scale.set(1.05, 1, .7); hips.position.y = .72;
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.045, .05, .08, 12), skin); neck.position.y = 1.19;
  const head = new THREE.Group(); head.name = 'head'; head.position.y = 1.32;
  const face = new THREE.Mesh(new THREE.SphereGeometry(.105, 24, 18), skin); face.scale.set(.92, 1.08, 1);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(.112, 24, 14, 0, Math.PI * 2, 0, Math.PI * .58), hair); hairCap.position.set(0, .018, -.012); hairCap.rotation.x = -.25;
  const ponytail = new THREE.Mesh(new THREE.CapsuleGeometry(.035, .1, 4, 8), hair); ponytail.position.set(0, -.02, -.11); ponytail.rotation.x = .5;
  head.add(face, hairCap, ponytail);
  for (const s of [-1, 1]) { const e = new THREE.Mesh(new THREE.SphereGeometry(.012, 8, 8), hair); e.position.set(s * .035, .01, .095); head.add(e); }
  person.name = 'person';
  person.add(contactShadow(.26, .2, .25), torso, hips, neck, head);
  person.userData.anim = { legs, arms, last: null, phase: 0 };
  person.userData.shirtMaterial = shirt;
  return shade(person);
}

// Walk cycle driven by how far the group actually moved this frame; idle breathing otherwise.
export function animateCharacter(group, time, { stride = 1, tail = false } = {}) {
  const a = group?.userData?.anim; if (!a) return;
  const pos = group.position, moved = a.last ? Math.hypot(pos.x - a.last.x, pos.z - a.last.z) : 0;
  a.last = { x: pos.x, z: pos.z };
  const walking = moved > .002;
  a.phase += walking ? Math.min(moved * 22 * stride, .5) : 0;
  a.blend = THREE.MathUtils.lerp(a.blend ?? 0, walking ? 1 : 0, .15);
  const swing = Math.sin(a.phase) * .55 * a.blend;
  a.legs.forEach((leg, i) => { leg.rotation.x = (i % 2 === (i < 2 ? 0 : 1) ? swing : -swing); });
  a.arms?.forEach((arm, i) => { arm.rotation.x = (i === 0 ? -swing : swing) * .8; });
  if (tail && a.tailRoot) { a.tailRoot.rotation.y = Math.sin(time * 1.7) * .35; a.tailRoot.rotation.x = Math.sin(time * 1.1) * .08; }
  if (a.head && !walking) a.head.rotation.y = Math.sin(time * .6) * .25;
}
