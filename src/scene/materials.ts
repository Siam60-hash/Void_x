import * as THREE from 'three';

export interface VoidMaterialLibrary {
  obsidianMetal: THREE.MeshPhysicalMaterial;
  mintChrome: THREE.MeshPhysicalMaterial;
  liquidChrome: THREE.MeshPhysicalMaterial;
  deepForestMatte: THREE.MeshStandardMaterial;
  luminousGreenEdge: THREE.MeshStandardMaterial;
  iridescentGlass: THREE.MeshPhysicalMaterial;
  cyanAccentEdge: THREE.MeshStandardMaterial;
  dispose: () => void;
}

function createBrushedMetalTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 110 + Math.floor(Math.sin(y * 0.7) * 18 + (Math.random() - 0.5) * 28);
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

export function createVoidMaterialLibrary(
  isSoftwareGl: boolean,
  maxAnisotropy: number,
): VoidMaterialLibrary {
  const brushedTex = createBrushedMetalTexture(maxAnisotropy);

  const obsidianMetal = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#231F20'),
    metalness: 0.9,
    roughness: 0.28,
    roughnessMap: brushedTex,
    bumpMap: brushedTex,
    bumpScale: 0.008,
    clearcoat: 0.7,
    clearcoatRoughness: 0.16,
    anisotropy: 0.75,
    iridescence: 0.25,
    iridescenceIOR: 1.3,
    envMapIntensity: 1.35,
  });

  const mintChrome = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#BBDDAA'),
    metalness: 0.95,
    roughness: 0.16,
    roughnessMap: brushedTex,
    clearcoat: 0.85,
    clearcoatRoughness: 0.1,
    anisotropy: 0.8,
    iridescence: 0.55,
    iridescenceIOR: 1.4,
    envMapIntensity: 1.4,
  });

  const liquidChrome = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#eef7ee'),
    metalness: 0.98,
    roughness: 0.08,
    clearcoat: 1.0,
    clearcoatRoughness: 0.05,
    iridescence: 0.45,
    iridescenceIOR: 1.35,
    envMapIntensity: 1.5,
  });

  const deepForestMatte = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#142B17'),
    metalness: 0.28,
    roughness: 0.66,
    bumpMap: brushedTex,
    bumpScale: 0.012,
    envMapIntensity: 0.95,
  });

  const luminousGreenEdge = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#6DBE45'),
    emissive: new THREE.Color('#6DBE45'),
    emissiveIntensity: 1.45,
    metalness: 0.35,
    roughness: 0.22,
  });

  const cyanAccentEdge = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#5eead4'),
    emissive: new THREE.Color('#38bdf8'),
    emissiveIntensity: 0.9,
    metalness: 0.4,
    roughness: 0.2,
  });

  const iridescentGlass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#BBDDAA'),
    metalness: 0.05,
    roughness: 0.08,
    ior: 1.65,
    thickness: 1.2,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.52 : 1.0,
    attenuationColor: new THREE.Color('#6DBE45'),
    attenuationDistance: 1.8,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    iridescence: 1.0,
    iridescenceIOR: 1.48,
    iridescenceThicknessMinimum: 120,
    iridescenceThicknessMaximum: 480,
    envMapIntensity: 1.5,
    depthWrite: !isSoftwareGl,
  });

  return {
    obsidianMetal,
    mintChrome,
    liquidChrome,
    deepForestMatte,
    luminousGreenEdge,
    iridescentGlass,
    cyanAccentEdge,
    dispose: () => {
      brushedTex.dispose();
      obsidianMetal.dispose();
      mintChrome.dispose();
      liquidChrome.dispose();
      deepForestMatte.dispose();
      luminousGreenEdge.dispose();
      iridescentGlass.dispose();
      cyanAccentEdge.dispose();
    },
  };
}
