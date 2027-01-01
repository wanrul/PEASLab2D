import * as THREE from '../../lib/three/three.module.js';
import { buildRobot } from './robot-3d.js';
import { updateRobotTools } from './robot-tools-3d.js';
import { appState } from '../state.js';

export function assemblySlotPosition(kind, index, capacity) {
  const angle = index * Math.PI * 2 / capacity;
  const radius = kind === 'sensor' ? .31 : .42;
  return new THREE.Vector3(Math.sin(angle) * radius, .16, Math.cos(angle) * radius);
}

class RobotAssembly {
  constructor() {
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.domElement.dataset.model = 'zoey';
    this.renderer.domElement.setAttribute('aria-hidden', 'true');
    this.scene = new THREE.Scene();
    this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, 20);
    this.camera.position.set(1.2, 4, 2.2);
    this.camera.lookAt(0, .04, 0);
    this.scene.add(new THREE.HemisphereLight(0xffffff, 0x94a3b8, 2));
    const light = new THREE.DirectionalLight(0xffffff, 3);
    light.position.set(-2, 4, 3); this.scene.add(light);
    const environment = document.createElement('canvas');
    environment.width = 256; environment.height = 128;
    const context = environment.getContext('2d');
    const gradient = context.createLinearGradient(0, 0, 0, 128);
    gradient.addColorStop(0, '#cfe5fc'); gradient.addColorStop(.45, '#ffffff'); gradient.addColorStop(1, '#8798ad');
    context.fillStyle = gradient; context.fillRect(0, 0, 256, 128);
    this.scene.environment = new THREE.CanvasTexture(environment);
    this.scene.environment.mapping = THREE.EquirectangularReflectionMapping;
    this.scene.environment.colorSpace = THREE.SRGBColorSpace;
    this.robot = buildRobot().group;
    // Preview poses and materials must not affect the live apartment robot.
    this.robot.traverse(part => { if (part.isMesh) part.material = part.material.clone(); });
    this.scene.add(this.robot);
    this.modules = new THREE.Group(); this.robot.add(this.modules);
    this.baseGeometry = new THREE.CylinderGeometry(.031, .036, .016, 16);
    this.sensorGeometry = new THREE.BoxGeometry(.044, .035, .04);
    this.lensGeometry = new THREE.SphereGeometry(.012, 12, 8);
    this.emptyMaterial = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: .7 });
    this.mountedMaterial = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: .4 });
    this.lensMaterial = new THREE.MeshStandardMaterial({ color: 0x082f49, metalness: .4, roughness: .15 });
    this.resizeObserver = new ResizeObserver(() => this.draw());
  }

  mount(host, kind, slots) {
    this.host = host; this.kind = kind;
    host.prepend(this.renderer.domElement);
    this.resizeObserver.disconnect(); this.resizeObserver.observe(host);
    this.modules.clear();
    const addModule = (type, id, index, capacity) => {
      const module = new THREE.Group();
      module.position.copy(assemblySlotPosition(type, index, capacity));
      module.userData.moduleId = id;
      module.add(new THREE.Mesh(this.baseGeometry, id ? this.mountedMaterial : this.emptyMaterial));
      if (id && type === 'sensor') {
        const sensor = new THREE.Mesh(this.sensorGeometry, this.mountedMaterial); sensor.position.y = .021;
        const lens = new THREE.Mesh(this.lensGeometry, this.lensMaterial); lens.position.set(0, .025, .022);
        module.add(sensor, lens);
      }
      this.modules.add(module);
    };
    for (const type of ['sensor', 'actuator']) {
      const capacity = type === 'sensor' ? appState.sensorBudget : 10;
      slots[type].slice(0, capacity).forEach((id, index) => {
        if (id || type === kind) addModule(type, id, index, capacity);
      });
    }
    updateRobotTools(this.robot, appState.installedActuators, {
      vacuumActive: false, mopDeployed: appState.installedActuators.has('ACTUATOR_MOP'),
      armExtended: false, gripperClosed: false
    }, 1);
    // Show the pad just behind the chassis so it remains visible in this overhead assembly view.
    this.robot.userData.tools.mop.position.z = -.49;
    const canvas = this.renderer.domElement;
    canvas.dataset.sensors = slots.sensor.filter(Boolean).join(',');
    canvas.dataset.actuators = slots.actuator.filter(Boolean).join(',');
    canvas.dataset.visibleTools = Object.entries(this.robot.userData.tools).filter(([, part]) => part.visible).map(([name]) => name).join(',');
    this.draw();
  }

  draw() {
    if (!this.host?.isConnected) return;
    const { width, height } = this.host.getBoundingClientRect();
    if (!width || !height) return;
    const halfHeight = .65, halfWidth = halfHeight * width / height;
    this.camera.left = -halfWidth; this.camera.right = halfWidth;
    this.camera.top = halfHeight; this.camera.bottom = -halfHeight;
    this.camera.updateProjectionMatrix(); this.camera.updateMatrixWorld();
    this.renderer.setSize(width, height, false);
    this.renderer.render(this.scene, this.camera);
    const capacity = this.kind === 'sensor' ? appState.sensorBudget : 10;
    this.host.querySelectorAll('[data-mount-index]').forEach(slot => {
      const position = assemblySlotPosition(this.kind, Number(slot.dataset.mountIndex), capacity).project(this.camera);
      slot.style.left = `${(position.x + 1) * 50}%`;
      slot.style.top = `${(1 - position.y) * 50}%`;
    });
  }
}

let assembly;
export function renderRobotAssembly(host, kind, slots) {
  assembly ??= new RobotAssembly();
  assembly.mount(host, kind, slots);
}
