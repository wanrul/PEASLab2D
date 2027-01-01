// Semi-realistic procedural props for the apartment scene (visual only).
// Each builder returns a THREE.Group whose origin sits on the floor at the entity position,
// so the existing placement code (position copied from world coordinates) keeps working.
import * as THREE from '../../lib/three/three.module.js';

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6D2B79F5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

function canvasTexture(width, height, draw) {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
  const ctx = canvas.getContext('2d'); if (!ctx || !ctx.fillRect) return null;
  draw(ctx, width, height);
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace; return texture;
}

const shadowed = group => { group.traverse(child => { if (child.isMesh && !child.userData.contactShadow) { child.castShadow = true; child.receiveShadow = true; } }); return group; };

// Soft contact shadow so props sit on the floor instead of floating.
function contactShadow(radius, opacity = .14) {
  const geometry = new THREE.CircleGeometry(radius, 24); geometry.rotateX(-Math.PI / 2);
  const mesh = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity, depthWrite: false }));
  mesh.position.y = .002; mesh.name = 'contact_shadow'; mesh.userData.contactShadow = true; return mesh;
}

// ---------------------------------------------------------------- Trash
export function buildCrumpledPaper(seed = 1) {
  const group = new THREE.Group(); group.name = 'crumpled_paper'; const rand = rng(seed * 977);
  // Displaced icosphere = crumpled ball of paper. Copied into a plain BufferGeometry.
  const source = new THREE.IcosahedronGeometry(.085, 2), pos = source.attributes.position, v = new THREE.Vector3();
  const offsets = new Map();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const key = `${v.x.toFixed(4)},${v.y.toFixed(4)},${v.z.toFixed(4)}`; // keep shared corners welded
    if (!offsets.has(key)) offsets.set(key, .62 + rand() * .5);
    v.multiplyScalar(offsets.get(key)); v.y *= .82; pos.setXYZ(i, v.x, v.y, v.z);
  }
  const geometry = new THREE.BufferGeometry().copy(source); geometry.computeVertexNormals();
  const lined = canvasTexture(128, 128, (ctx, w, h) => {
    ctx.fillStyle = '#f4f1e8'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(90,140,200,.55)'; ctx.lineWidth = 1.2;
    for (let y = 12; y < h; y += 12) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = 'rgba(210,80,80,.5)'; ctx.beginPath(); ctx.moveTo(22, 0); ctx.lineTo(22, h); ctx.stroke();
  });
  const paper = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ color: 0xf2eee4, map: lined, roughness: .92, flatShading: true }));
  paper.rotation.set(rand(), rand() * 6, rand()); paper.position.y = .065;
  paper.updateMatrix(); const paperBox = new THREE.Box3().setFromBufferAttribute(geometry.attributes.position).applyMatrix4(paper.matrix); paper.position.y -= paperBox.min.y; // rest on the floor
  group.add(contactShadow(.09), paper);
  // Crease line kept as a subtle detail (and for scene tests that look for the folded sheet).
  const crease = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-.05, .1, .02), new THREE.Vector3(0, .125, 0), new THREE.Vector3(.05, .1, -.03)]);
  group.add(new THREE.Line(crease, new THREE.LineBasicMaterial({ color: 0xb5b0a6 })));
  return shadowed(group);
}

export function buildSodaCan() {
  const group = new THREE.Group(); group.name = 'soda_can';
  const label = canvasTexture(256, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient?.(0, 0, 0, h);
    if (g) { g.addColorStop(0, '#c9302c'); g.addColorStop(1, '#a51f1b'); }
    ctx.fillStyle = g || '#c0392b'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.moveTo(0, h * .55);
    ctx.bezierCurveTo(w * .3, h * .25, w * .6, h * .85, w, h * .5); ctx.lineTo(w, h * .62);
    ctx.bezierCurveTo(w * .6, h * .95, w * .3, h * .38, 0, h * .66); ctx.closePath(); ctx.fill();
    ctx.font = 'bold 34px sans-serif'; ctx.fillText?.('FIZZ', w * .08, h * .38);
  });
  // Can lies on its side with a dent: reads as discarded rubbish rather than a fresh drink.
  const bodyGeometry = new THREE.CylinderGeometry(.033, .033, .12, 28, 6);
  const p = bodyGeometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
    const dent = Math.max(0, 1 - Math.hypot(x - .03, (y - .01) * 1.6) / .045);
    p.setXYZ(i, x * (1 - dent * .45), y, z * (1 - dent * .12));
  }
  bodyGeometry.computeVertexNormals();
  const aluminium = new THREE.MeshStandardMaterial({ color: 0xc8ccd2, metalness: .9, roughness: .3 });
  const body = new THREE.Mesh(bodyGeometry, new THREE.MeshStandardMaterial({ color: 0xffffff, map: label, metalness: .55, roughness: .35 }));
  const top = new THREE.Mesh(new THREE.CylinderGeometry(.029, .033, .012, 28), aluminium); top.position.y = .066;
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(.033, .027, .01, 28), aluminium); bottom.position.y = -.065;
  const tab = new THREE.Mesh(new THREE.BoxGeometry(.016, .003, .024), aluminium); tab.position.set(0, .073, .008);
  // Bake the lying-down pose into each part so the parts stay direct children of the prop.
  const pose = new THREE.Matrix4().compose(new THREE.Vector3(0, .033, 0), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, .6, Math.PI / 2, 'YXZ')), new THREE.Vector3(1, 1, 1));
  for (const part of [body, top, bottom, tab]) part.applyMatrix4(pose);
  group.add(contactShadow(.07, .12), body, top, bottom, tab);
  return shadowed(group);
}

// ---------------------------------------------------------------- Belongings
export function buildMug() {
  const group = new THREE.Group(); group.name = 'mug';
  const glaze = new THREE.MeshStandardMaterial({ color: 0x2f5d8a, roughness: .22, metalness: .05 });
  const inner = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: .2, side: THREE.BackSide });
  const profile = [[0, 0], [.042, 0], [.046, .004], [.048, .095], [.044, .098], [.041, .012], [0, .012]].map(([x, y]) => new THREE.Vector2(x, y));
  const cup = new THREE.Mesh(new THREE.LatheGeometry(profile, 32), glaze);
  const lining = new THREE.Mesh(new THREE.CylinderGeometry(.0405, .0405, .084, 32, 1, true), inner); lining.position.y = .055;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.026, .0065, 10, 24, Math.PI * 1.25), glaze);
  handle.position.set(.05, .05, 0); handle.rotation.z = -Math.PI * .62;
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(.04, 24), new THREE.MeshStandardMaterial({ color: 0x3b2414, roughness: .1 }));
  coffee.rotation.x = -Math.PI / 2; coffee.position.y = .08;
  group.add(contactShadow(.06), cup, lining, handle, coffee);
  return shadowed(group);
}

export function buildFoodBowl() {
  const group = new THREE.Group(); group.name = 'food_bowl'; const rand = rng(31);
  const steel = new THREE.MeshStandardMaterial({ color: 0xd5d9de, metalness: .85, roughness: .28, side: THREE.DoubleSide });
  const profile = [[0, 0], [.06, 0], [.075, .01], [.085, .045], [.09, .048], [.082, .045], [.07, .012], [0, .012]].map(([x, y]) => new THREE.Vector2(x, y));
  group.add(contactShadow(.1), new THREE.Mesh(new THREE.LatheGeometry(profile, 36), steel));
  const kibble = new THREE.MeshStandardMaterial({ color: 0x8a5a2e, roughness: .8 });
  const piece = new THREE.SphereGeometry(.009, 8, 6);
  for (let i = 0; i < 34; i++) {
    const a = rand() * Math.PI * 2, r = Math.sqrt(rand()) * .055;
    const k = new THREE.Mesh(piece, kibble); k.position.set(Math.cos(a) * r, .02 + rand() * .012 + (.055 - r) * .2, Math.sin(a) * r);
    k.scale.set(1, .7, 1.2); k.rotation.y = rand() * 3; group.add(k);
  }
  return shadowed(group);
}

// ---------------------------------------------------------------- Charging dock
function roundedBox(width, height, depth, radius) {
  const shape = new THREE.Shape(), w = width / 2, h = height;
  shape.moveTo(-w, 0); shape.lineTo(w, 0); shape.lineTo(w, h - radius);
  shape.quadraticCurveTo(w, h, w - radius, h); shape.lineTo(-w + radius, h); shape.quadraticCurveTo(-w, h, -w, h - radius); shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 10 });
  geometry.translate(0, 0, -depth / 2); return geometry;
}

export function buildChargingDock() {
  const group = new THREE.Group(); group.name = 'charging_dock';
  const shell = new THREE.MeshStandardMaterial({ color: 0x24282f, roughness: .35, metalness: .1 });
  const matte = new THREE.MeshStandardMaterial({ color: 0x3a404a, roughness: .8 });
  const metal = new THREE.MeshStandardMaterial({ color: 0xd9dde2, metalness: .95, roughness: .18 });
  const tower = new THREE.Mesh(roundedBox(.46, .3, .1, .08), shell); tower.position.set(0, 0, -.17);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.34, .16), new THREE.MeshStandardMaterial({ color: 0x111318, roughness: .15, metalness: .3 }));
  face.position.set(0, .16, -.106);
  // Ramp the robot drives onto, with two sprung contact plates.
  const ramp = new THREE.Mesh(new THREE.BoxGeometry(.46, .018, .3), matte); ramp.position.set(0, .009, .02); ramp.rotation.x = .03;
  const contacts = new THREE.Group();
  for (const x of [-.08, .08]) { const plate = new THREE.Mesh(new THREE.BoxGeometry(.07, .008, .05), metal); plate.position.set(x, .022, -.04); contacts.add(plate); }
  // Status light: emissive, driven each frame by the robot's charging state.
  const ledMaterial = new THREE.MeshStandardMaterial({ color: 0x1f2937, emissive: 0x22c55e, emissiveIntensity: .25, roughness: .3 });
  const led = new THREE.Mesh(new THREE.CapsuleGeometry(.012, .12, 4, 8), ledMaterial); led.name = 'status_led'; led.rotation.z = Math.PI / 2; led.position.set(0, .26, -.11);
  const bolt = canvasTexture(64, 64, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h); ctx.fillStyle = '#9ca3af';
    ctx.beginPath(); ctx.moveTo(36, 6); ctx.lineTo(18, 36); ctx.lineTo(31, 36); ctx.lineTo(26, 58); ctx.lineTo(46, 26); ctx.lineTo(33, 26); ctx.closePath(); ctx.fill();
  });
  if (bolt) { const icon = new THREE.Mesh(new THREE.PlaneGeometry(.06, .06), new THREE.MeshBasicMaterial({ map: bolt, transparent: true })); icon.position.set(0, .16, -.104); group.add(icon); }
  group.add(contactShadow(.3, .16), tower, face, ramp, contacts, led);
  group.userData.ledMaterial = ledMaterial;
  return shadowed(group);
}

// Idle = dim green; charging = breathing amber-to-green glow.
export function updateDockLight(dock, robot, time) {
  const material = dock?.userData?.ledMaterial; if (!material) return;
  if (robot?.isCharging) {
    const pulse = .5 + .5 * Math.sin(time * 3.2);
    material.emissive.setHex(robot.battery >= 95 ? 0x22c55e : 0xf59e0b); material.emissiveIntensity = 1.2 + pulse * 1.6;
  } else { material.emissive.setHex(0x22c55e); material.emissiveIntensity = .35; }
}
