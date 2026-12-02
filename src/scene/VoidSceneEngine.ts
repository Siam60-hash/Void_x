import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/addons/lights/RectAreaLightUniformsLib.js';
import { computeSceneTargets } from '../utils/choreography';
import { createVoidMaterialLibrary, type VoidMaterialLibrary } from './materials';
import {
  buildHeroXSculpture,
  buildServiceAndGalleryClusters,
  type HeroSculptureRig,
  type SecondaryClusterRig,
} from './sculptureBuilder';

export interface SceneExternalState {
  scrollProgress: number;
  activeServiceIndex: number;
  activeGalleryIndex: number;
  pointerX: number;
  pointerY: number;
  reducedMotion: boolean;
}

const _vec3A = new THREE.Vector3();
const _vec3B = new THREE.Vector3();
const _dummy = new THREE.Object3D();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) ?? '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export class VoidSceneEngine {
  private container: HTMLElement;
  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private materials: VoidMaterialLibrary;
  private heroRig: HeroSculptureRig;
  private clusters: SecondaryClusterRig;
  private particlesMesh: THREE.InstancedMesh;
  private particleSeeds: Array<{
    x: number;
    y: number;
    z: number;
    speed: number;
    scale: number;
    phase: number;
  }> = [];

  private keyLight: THREE.DirectionalLight;
  private greenRimLight: THREE.PointLight;
  private accentLight: THREE.PointLight;
  private rectSoftbox: THREE.RectAreaLight | null = null;
  private envRT: THREE.WebGLRenderTarget;

  private isSoftwareGl: boolean;
  private frameId = 0;
  private disposed = false;
  private lastTime = performance.now();
  private elapsed = 0;
  private stateRef: { current: SceneExternalState };

  // Smoothed state for exponential damping
  private curCamPos = new THREE.Vector3(0, 0.2, 7.4);
  private curCamTarget = new THREE.Vector3(0.4, 0, 0);
  private curSculpturePos = new THREE.Vector3(1.95, 0.05, 0.2);
  private curSculptureRot = new THREE.Vector3(0.18, -0.45, 0.08);
  private curSculptureScale = 1.18;
  private curExplode = 0;
  private curServicesWeight = 0;
  private curGalleryWeight = 0;

  private onContextLostHandler: (e: Event) => void;
  private onContextRestoredHandler: () => void;
  private onResizeHandler: () => void;

  constructor(
    container: HTMLElement,
    stateRef: { current: SceneExternalState },
  ) {
    this.container = container;
    this.stateRef = stateRef;
    this.isSoftwareGl = detectSoftwareWebGL();

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#1d1a1b');
    this.scene.fog = new THREE.FogExp2('#1d1a1b', 0.036);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    this.camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    this.camera.position.copy(this.curCamPos);

    this.renderer = new THREE.WebGLRenderer({
      antialias: !this.isSoftwareGl,
      powerPreference: 'high-performance',
      alpha: false,
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.setPixelRatio(
      this.isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2),
    );
    this.renderer.setSize(width, height);
    this.renderer.shadowMap.enabled = !this.isSoftwareGl;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    container.appendChild(this.renderer.domElement);

    // Procedural studio environment reflections
    const pmremGenerator = new THREE.PMREMGenerator(this.renderer);
    this.envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    pmremGenerator.dispose();

    // Lighting rig: warm-neutral key, cool-forest fill, signature green rim + subtle cyan/violet accent
    const hemi = new THREE.HemisphereLight('#bbddaa', '#142b17', 0.85);
    this.scene.add(hemi);

    this.keyLight = new THREE.DirectionalLight('#f8fff5', 2.4);
    this.keyLight.position.set(5.5, 6.0, 5.0);
    if (!this.isSoftwareGl) {
      this.keyLight.castShadow = true;
      this.keyLight.shadow.mapSize.set(1024, 1024);
      this.keyLight.shadow.camera.near = 1;
      this.keyLight.shadow.camera.far = 24;
      const d = 5;
      this.keyLight.shadow.camera.left = -d;
      this.keyLight.shadow.camera.right = d;
      this.keyLight.shadow.camera.top = d;
      this.keyLight.shadow.camera.bottom = -d;
      this.keyLight.shadow.bias = -0.0005;
    }
    this.scene.add(this.keyLight);

    this.greenRimLight = new THREE.PointLight('#6DBE45', 3.4, 22, 1.4);
    this.greenRimLight.position.set(-2.5, 2.2, -2.2);
    this.scene.add(this.greenRimLight);

    this.accentLight = new THREE.PointLight('#38bdf8', 1.2, 20, 1.5);
    this.accentLight.position.set(3.8, -2.5, 2.5);
    this.scene.add(this.accentLight);

    if (!this.isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      this.rectSoftbox = new THREE.RectAreaLight('#bbddaa', 2.2, 4.5, 2.5);
      this.rectSoftbox.position.set(3.5, 3.0, 4.5);
      this.rectSoftbox.lookAt(0, 0, 0);
      this.scene.add(this.rectSoftbox);
    }

    const maxAniso = this.renderer.capabilities.getMaxAnisotropy();
    this.materials = createVoidMaterialLibrary(this.isSoftwareGl, maxAniso);

    // Build primary X-monolith sculpture
    this.heroRig = buildHeroXSculpture(this.materials);
    this.scene.add(this.heroRig.root);

    // Build services & gallery clusters
    this.clusters = buildServiceAndGalleryClusters(this.materials);
    this.scene.add(this.clusters.servicesGroup);
    this.scene.add(this.clusters.galleryGroup);

    // Build instanced atmospheric particle field (110 motes)
    const particleGeo = new THREE.OctahedronGeometry(0.032, 0);
    const particleMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      emissive: '#6DBE45',
      emissiveIntensity: 0.75,
      roughness: 0.3,
      metalness: 0.6,
    });
    const count = 110;
    this.particlesMesh = new THREE.InstancedMesh(particleGeo, particleMat, count);
    this.particlesMesh.frustumCulled = false;

    const palette = [
      new THREE.Color('#6DBE45'),
      new THREE.Color('#BBDDAA'),
      new THREE.Color('#28763A'),
      new THREE.Color('#5eead4'),
    ];

    for (let i = 0; i < count; i++) {
      const seed = {
        x: (Math.sin(i * 12.9898) * 43758.5453 % 1 - 0.5) * 14,
        y: (Math.sin(i * 78.233) * 43758.5453 % 1 - 0.5) * 9,
        z: (Math.sin(i * 39.346) * 43758.5453 % 1 - 0.5) * 10 - 1.5,
        speed: 0.25 + (i % 7) * 0.08,
        scale: 0.5 + (i % 5) * 0.25,
        phase: i * 0.41,
      };
      this.particleSeeds.push(seed);
      _dummy.position.set(seed.x, seed.y, seed.z);
      _dummy.scale.setScalar(seed.scale);
      _dummy.updateMatrix();
      this.particlesMesh.setMatrixAt(i, _dummy.matrix);
      this.particlesMesh.setColorAt(i, palette[i % palette.length]);
    }
    this.particlesMesh.instanceMatrix.needsUpdate = true;
    if (this.particlesMesh.instanceColor) {
      this.particlesMesh.instanceColor.needsUpdate = true;
    }
    this.particlesMesh.computeBoundingSphere();
    this.scene.add(this.particlesMesh);

    if (!this.isSoftwareGl) {
      this.renderer.compile(this.scene, this.camera);
    }

    this.onResizeHandler = this.handleResize.bind(this);
    this.onContextLostHandler = (e: Event) => {
      e.preventDefault();
      this.stopLoop();
    };
    this.onContextRestoredHandler = () => {
      this.startLoop();
    };

    window.addEventListener('resize', this.onResizeHandler);
    this.renderer.domElement.addEventListener('webglcontextlost', this.onContextLostHandler);
    this.renderer.domElement.addEventListener('webglcontextrestored', this.onContextRestoredHandler);

    // Perform one immediate pose sync so frame 1 is exact
    this.stepSimulation(0.016, true);
    this.startLoop();
  }

  private handleResize() {
    if (this.disposed) return;
    const width = this.container.clientWidth || window.innerWidth;
    const height = this.container.clientHeight || window.innerHeight;
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  private stepSimulation(dt: number, immediate = false) {
    const ext = this.stateRef.current;
    const motionScale = ext.reducedMotion ? 0.0 : 1.0;
    this.elapsed += dt * motionScale;

    const target = computeSceneTargets(
      ext.scrollProgress,
      ext.activeServiceIndex,
      ext.activeGalleryIndex,
    );

    const dampFactor = immediate ? 1.0 : 1 - Math.exp(-7.5 * dt);

    // Subtle pointer parallax
    const px = ext.pointerX * 0.28 * motionScale;
    const py = ext.pointerY * 0.18 * motionScale;

    _vec3A.set(
      target.cameraPos.x + px,
      target.cameraPos.y - py,
      target.cameraPos.z,
    );
    this.curCamPos.lerp(_vec3A, dampFactor);
    this.camera.position.copy(this.curCamPos);

    _vec3B.set(target.cameraTarget.x, target.cameraTarget.y, target.cameraTarget.z);
    this.curCamTarget.lerp(_vec3B, dampFactor);
    this.camera.lookAt(this.curCamTarget);

    // Responsive horizontal shift on narrower viewports
    const isNarrow = (this.container.clientWidth || window.innerWidth) < 900;
    const narrowOffset = isNarrow ? -0.85 : 0;

    _vec3A.set(
      target.sculpturePos.x + (target.sculpturePos.x > 0.5 ? narrowOffset : 0),
      target.sculpturePos.y + Math.sin(this.elapsed * 0.9) * 0.08,
      target.sculpturePos.z,
    );
    this.curSculpturePos.lerp(_vec3A, dampFactor);
    this.heroRig.root.position.copy(this.curSculpturePos);

    _vec3B.set(
      target.sculptureRot.x + py * 0.35,
      target.sculptureRot.y + this.elapsed * 0.22 + px * 0.45,
      target.sculptureRot.z,
    );
    this.curSculptureRot.lerp(_vec3B, dampFactor);
    this.heroRig.root.rotation.set(
      this.curSculptureRot.x,
      this.curSculptureRot.y,
      this.curSculptureRot.z,
    );

    this.curSculptureScale = THREE.MathUtils.lerp(
      this.curSculptureScale,
      target.sculptureScale * (isNarrow ? 0.78 : 1.0),
      dampFactor,
    );
    this.heroRig.root.scale.setScalar(this.curSculptureScale);

    // Explode / separate components in About section
    this.curExplode = THREE.MathUtils.lerp(this.curExplode, target.explodeFactor, dampFactor);
    for (let i = 0; i < this.heroRig.parts.length; i++) {
      const part = this.heroRig.parts[i];
      part.mesh.position.set(
        part.restPos.x + part.explodeOffset.x * this.curExplode,
        part.restPos.y + part.explodeOffset.y * this.curExplode,
        part.restPos.z + part.explodeOffset.z * this.curExplode,
      );
      part.mesh.rotation.set(
        part.restRot.x + part.explodeRot.x * this.curExplode,
        part.restRot.y + part.explodeRot.y * this.curExplode,
        part.restRot.z + part.explodeRot.z * this.curExplode,
      );
    }

    this.heroRig.orbitalRing.scale.setScalar(target.orbitalRingScale);
    this.heroRig.orbitalRing.rotation.z += dt * 0.25 * motionScale;
    this.heroRig.corePrism.rotation.y += dt * 0.55 * motionScale;

    // Services cluster (04)
    this.curServicesWeight = THREE.MathUtils.lerp(
      this.curServicesWeight,
      target.servicesClusterWeight,
      dampFactor,
    );
    this.clusters.servicesGroup.visible = this.curServicesWeight > 0.015;
    if (this.clusters.servicesGroup.visible) {
      const baseX = isNarrow ? 0.2 : 2.15;
      this.clusters.servicesGroup.position.set(baseX, 0.0, 0.2);
      const count = this.clusters.serviceArtifacts.length;
      for (let i = 0; i < count; i++) {
        const artifact = this.clusters.serviceArtifacts[i];
        const isSelected = i === ext.activeServiceIndex;
        const angle = (i / count) * Math.PI * 2 + this.elapsed * 0.22;
        const radius = isSelected ? 0.15 : 1.75;
        const targetX = isSelected ? -0.35 : Math.cos(angle) * radius;
        const targetY = isSelected ? 0.1 : Math.sin(angle) * (radius * 0.72);
        const targetZ = isSelected ? 1.15 : -0.7 + Math.sin(angle) * 0.4;

        artifact.position.set(targetX, targetY, targetZ);
        artifact.scale.setScalar(
          this.curServicesWeight * (isSelected ? 1.32 : 0.62),
        );
        artifact.rotation.y = this.elapsed * (isSelected ? 0.65 : 0.3) + i;
        artifact.rotation.x = Math.sin(this.elapsed * 0.5 + i) * 0.25;
      }
    }

    // Experimental Gallery cluster (05)
    this.curGalleryWeight = THREE.MathUtils.lerp(
      this.curGalleryWeight,
      target.galleryClusterWeight,
      dampFactor,
    );
    this.clusters.galleryGroup.visible = this.curGalleryWeight > 0.015;
    if (this.clusters.galleryGroup.visible) {
      const gx = isNarrow ? 0.0 : 1.75;
      this.clusters.galleryGroup.position.set(gx, 0.0, 0.4);
      const exCount = this.clusters.galleryExhibits.length;
      for (let i = 0; i < exCount; i++) {
        const ex = this.clusters.galleryExhibits[i];
        const active = i === ext.activeGalleryIndex;
        ex.visible = active;
        if (active) {
          ex.scale.setScalar(this.curGalleryWeight * (isNarrow ? 0.75 : 1.05));
          ex.rotation.y = this.elapsed * 0.38 + px * 0.6;
          ex.rotation.x = Math.sin(this.elapsed * 0.4) * 0.18 + py * 0.4;
        }
      }
    }

    // Dynamic lighting transitions
    this.keyLight.position.set(
      target.keyLightPos.x,
      target.keyLightPos.y,
      target.keyLightPos.z,
    );
    this.greenRimLight.intensity = target.greenLightIntensity;
    this.accentLight.intensity = 0.8 + target.accentVioletCyanWeight * 2.2;
    this.accentLight.color.setHSL(
      0.52 + target.accentVioletCyanWeight * 0.22,
      0.75,
      0.58,
    );

    // Subtle atmospheric particle drift
    for (let i = 0; i < this.particleSeeds.length; i++) {
      const s = this.particleSeeds[i];
      const yOffset = Math.sin(this.elapsed * s.speed + s.phase) * 0.35;
      const xOffset = Math.cos(this.elapsed * s.speed * 0.6 + s.phase) * 0.25;
      _dummy.position.set(s.x + xOffset, s.y + yOffset, s.z);
      _dummy.rotation.set(
        this.elapsed * 0.2 + s.phase,
        this.elapsed * 0.3 + s.phase,
        0,
      );
      _dummy.scale.setScalar(s.scale * (0.85 + target.convergenceWeight * 0.35));
      _dummy.updateMatrix();
      this.particlesMesh.setMatrixAt(i, _dummy.matrix);
    }
    this.particlesMesh.instanceMatrix.needsUpdate = true;
  }

  private afterDraw(cb: () => void) {
    if (this.disposed) return;
    const gl = this.renderer.getContext() as WebGL2RenderingContext;
    if (!gl || typeof gl.fenceSync !== 'function') {
      this.frameId = window.setTimeout(cb, 80);
      return;
    }
    const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
    gl.flush();
    const poll = () => {
      if (this.disposed) return;
      const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
      if (state === gl.UNSIGNALED) {
        this.frameId = window.setTimeout(poll, 5);
      } else {
        if (sync) gl.deleteSync(sync);
        this.frameId = window.setTimeout(cb, 80);
      }
    };
    this.frameId = window.setTimeout(poll, 5);
  }

  private tick = () => {
    if (this.disposed) return;
    const now = performance.now();
    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;

    this.stepSimulation(dt, false);
    this.renderer.render(this.scene, this.camera);

    if (this.isSoftwareGl) {
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  };

  private startLoop() {
    this.lastTime = performance.now();
    if (this.isSoftwareGl) {
      this.renderer.render(this.scene, this.camera);
      this.afterDraw(this.tick);
    } else {
      this.frameId = requestAnimationFrame(this.tick);
    }
  }

  private stopLoop() {
    cancelAnimationFrame(this.frameId);
    clearTimeout(this.frameId);
  }

  public dispose() {
    this.disposed = true;
    this.stopLoop();
    window.removeEventListener('resize', this.onResizeHandler);
    this.renderer.domElement.removeEventListener('webglcontextlost', this.onContextLostHandler);
    this.renderer.domElement.removeEventListener('webglcontextrestored', this.onContextRestoredHandler);

    this.heroRig.dispose();
    this.clusters.dispose();
    this.particlesMesh.geometry.dispose();
    (this.particlesMesh.material as THREE.Material).dispose();
    this.materials.dispose();
    this.envRT.dispose();
    this.renderer.dispose();
    if (this.renderer.domElement.parentNode === this.container) {
      this.container.removeChild(this.renderer.domElement);
    }
  }
}
