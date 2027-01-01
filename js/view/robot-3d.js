import * as THREE from '../../lib/three/three.module.js';
import { attachRobotTools } from './robot-tools-3d.js';

// Shared Zoey robot for the apartment and the assembly preview.
export function buildRobot() {
  const group = new THREE.Group();
  group.name = 'robot';

  // 3. Main Metallic Chassis Body
  const bodyGeom = new THREE.CylinderGeometry(0.48, 0.50, 0.20, 36);
  const bodyMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.85,
    roughness: 0.2
  });
  const body = new THREE.Mesh(bodyGeom, bodyMat);
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // 4. Chrome Top Shell Trim
  const topShellGeom = new THREE.CylinderGeometry(0.44, 0.46, 0.04, 36);
  const topShellMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.9,
    roughness: 0.15
  });
  const topShell = new THREE.Mesh(topShellGeom, topShellMat);
  topShell.position.y = 0.11;
  group.add(topShell);

  // 5. Rotating Lidar Scanner Turret
  const turretBaseGeom = new THREE.CylinderGeometry(0.14, 0.16, 0.06, 24);
  const turretBaseMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 });
  const turretBase = new THREE.Mesh(turretBaseGeom, turretBaseMat);
  turretBase.position.y = 0.15;
  group.add(turretBase);

  const lidarTurret = new THREE.Group();
  lidarTurret.position.y = 0.19;
  const lidarHeadGeom = new THREE.CylinderGeometry(0.09, 0.09, 0.05, 16);
  const lidarHeadMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.6 });
  const lidarHead = new THREE.Mesh(lidarHeadGeom, lidarHeadMat);
  lidarTurret.add(lidarHead);

  const lidarEyeGeom = new THREE.BoxGeometry(0.05, 0.03, 0.04);
  const lidarEyeMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const lidarEye = new THREE.Mesh(lidarEyeGeom, lidarEyeMat);
  lidarEye.position.set(0, 0, 0.08);
  lidarTurret.add(lidarEye);
  group.add(lidarTurret);

  // 6. Glowing LED Halo Perimeter Ring
  const ledGeom = new THREE.TorusGeometry(0.48, 0.035, 16, 48);
  ledGeom.rotateX(Math.PI / 2);
  const ledMaterial = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.9,
    roughness: 0.2
  });
  const ledMesh = new THREE.Mesh(ledGeom, ledMaterial);
  ledMesh.position.y = 0.09;
  group.add(ledMesh);

  // 7. Dual Forward Headlights / Navigation Eyes
  const lightGeom = new THREE.SphereGeometry(0.05, 16, 16);
  const lightMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const leftLight = new THREE.Mesh(lightGeom, lightMat);
  leftLight.position.set(-0.22, 0.05, 0.44);
  const rightLight = new THREE.Mesh(lightGeom, lightMat);
  rightLight.position.set(0.22, 0.05, 0.44);
  group.add(leftLight);
  group.add(rightLight);

  // 8. Front Directional Bumper
  const bumpGeom = new THREE.BoxGeometry(0.30, 0.10, 0.12);
  const bumpMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.5 });
  const bumper = new THREE.Mesh(bumpGeom, bumpMat);
  bumper.position.set(0, 0.03, 0.44);
  group.add(bumper);

  attachRobotTools(group);

  return { group, ledMaterial, lidarTurret };
}
