import * as THREE from 'three';
import type { VoidMaterialLibrary } from './materials';

export interface ArticulatedPart {
  mesh: THREE.Object3D;
  restPos: THREE.Vector3;
  explodeOffset: THREE.Vector3;
  restRot: THREE.Euler;
  explodeRot: THREE.Vector3;
}

export interface HeroSculptureRig {
  root: THREE.Group;
  parts: ArticulatedPart[];
  orbitalRing: THREE.Mesh;
  corePrism: THREE.Mesh;
  dispose: () => void;
}

function createArmGeometry(length: number, width: number, depth: number): THREE.ExtrudeGeometry {
  const hw = width * 0.5;
  const hl = length * 0.5;
  const chamfer = width * 0.28;

  const shape = new THREE.Shape();
  shape.moveTo(-hw + chamfer, -hl);
  shape.lineTo(hw - chamfer, -hl);
  shape.lineTo(hw, -hl + chamfer);
  shape.lineTo(hw, hl - chamfer);
  shape.lineTo(hw - chamfer, hl);
  shape.lineTo(-hw + chamfer, hl);
  shape.lineTo(-hw, hl - chamfer);
  shape.lineTo(-hw, -hl + chamfer);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    steps: 1,
    depth,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.065,
    bevelSegments: 3,
  });
  geo.center();
  return geo;
}

function createWingBladeGeometry(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, -1.35);
  shape.lineTo(0.28, -0.95);
  shape.lineTo(0.32, 0.95);
  shape.lineTo(0, 1.35);
  shape.lineTo(-0.14, 0.75);
  shape.lineTo(-0.14, -0.75);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    steps: 1,
    depth: 0.14,
    bevelEnabled: true,
    bevelThickness: 0.035,
    bevelSize: 0.03,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function buildHeroXSculpture(materials: VoidMaterialLibrary): HeroSculptureRig {
  const root = new THREE.Group();
  const parts: ArticulatedPart[] = [];
  const geometries: THREE.BufferGeometry[] = [];

  const registerPart = (
    mesh: THREE.Object3D,
    restPos: THREE.Vector3,
    explodeOffset: THREE.Vector3,
    restRot = new THREE.Euler(0, 0, 0),
    explodeRot = new THREE.Vector3(0, 0, 0),
  ) => {
    mesh.position.copy(restPos);
    mesh.rotation.copy(restRot);
    root.add(mesh);
    parts.push({ mesh, restPos, explodeOffset, restRot, explodeRot });
  };

  // 1. Primary Arm A (Diagonal /)
  const armGeoA = createArmGeometry(3.45, 0.58, 0.44);
  geometries.push(armGeoA);
  const armMeshA = new THREE.Mesh(armGeoA, materials.obsidianMetal);
  armMeshA.castShadow = true;
  armMeshA.receiveShadow = true;
  registerPart(
    armMeshA,
    new THREE.Vector3(0, 0, 0.12),
    new THREE.Vector3(-0.65, 0.45, 0.85),
    new THREE.Euler(0, 0, -Math.PI / 4),
    new THREE.Vector3(0.2, -0.35, 0.15),
  );

  // 2. Primary Arm B (Diagonal \)
  const armGeoB = createArmGeometry(3.45, 0.58, 0.44);
  geometries.push(armGeoB);
  const armMeshB = new THREE.Mesh(armGeoB, materials.obsidianMetal);
  armMeshB.castShadow = true;
  armMeshB.receiveShadow = true;
  registerPart(
    armMeshB,
    new THREE.Vector3(0, 0, -0.12),
    new THREE.Vector3(0.7, -0.4, -0.85),
    new THREE.Euler(0, 0, Math.PI / 4),
    new THREE.Vector3(-0.22, 0.35, -0.15),
  );

  // 3 & 4. Luminous Green Edge Light-Pipes tracing the X spine
  const pipeCurveA = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.12, -1.12, 0.38),
    new THREE.Vector3(0, 0, 0.42),
    new THREE.Vector3(1.12, 1.12, 0.38),
  ]);
  const pipeGeoA = new THREE.TubeGeometry(pipeCurveA, 28, 0.028, 8, false);
  geometries.push(pipeGeoA);
  const pipeMeshA = new THREE.Mesh(pipeGeoA, materials.luminousGreenEdge);
  registerPart(
    pipeMeshA,
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-0.95, 0.75, 1.35),
    new THREE.Euler(0, 0, 0),
    new THREE.Vector3(0.1, 0.2, 0.15),
  );

  const pipeCurveB = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-1.12, 1.12, -0.38),
    new THREE.Vector3(0, 0, -0.42),
    new THREE.Vector3(1.12, -1.12, -0.38),
  ]);
  const pipeGeoB = new THREE.TubeGeometry(pipeCurveB, 28, 0.028, 8, false);
  geometries.push(pipeGeoB);
  const pipeMeshB = new THREE.Mesh(pipeGeoB, materials.luminousGreenEdge);
  registerPart(
    pipeMeshB,
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.95, -0.7, -1.3),
    new THREE.Euler(0, 0, 0),
    new THREE.Vector3(-0.1, -0.2, -0.15),
  );

  // 5 & 6. Secondary Pale Mint Chrome Wing Blades flanking the X
  const wingGeo = createWingBladeGeometry();
  geometries.push(wingGeo);
  const wingLeft = new THREE.Mesh(wingGeo, materials.mintChrome);
  wingLeft.castShadow = true;
  registerPart(
    wingLeft,
    new THREE.Vector3(-0.82, 0.0, 0.34),
    new THREE.Vector3(-1.55, 0.5, 0.45),
    new THREE.Euler(0.18, -0.35, -0.2),
    new THREE.Vector3(0.1, -0.5, -0.25),
  );

  const wingRight = new THREE.Mesh(wingGeo, materials.mintChrome);
  wingRight.castShadow = true;
  registerPart(
    wingRight,
    new THREE.Vector3(0.82, 0.0, -0.34),
    new THREE.Vector3(1.55, -0.5, -0.45),
    new THREE.Euler(-0.18, Math.PI - 0.35, 0.2),
    new THREE.Vector3(-0.1, 0.5, 0.25),
  );

  // 7. Deep Forest Matte Lathe Core Collar
  const lathePoints = [
    new THREE.Vector2(0.0, -0.38),
    new THREE.Vector2(0.42, -0.32),
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.42, 0.32),
    new THREE.Vector2(0.0, 0.38),
  ];
  const coreCollarGeo = new THREE.LatheGeometry(lathePoints, 12);
  geometries.push(coreCollarGeo);
  const coreCollar = new THREE.Mesh(coreCollarGeo, materials.deepForestMatte);
  registerPart(
    coreCollar,
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0.95, 0.1),
    new THREE.Euler(Math.PI / 2, 0, 0),
    new THREE.Vector3(0.35, 0.45, 0),
  );

  // 8. Iridescent Optical Glass Core Prism
  const prismGeo = new THREE.OctahedronGeometry(0.44, 0);
  geometries.push(prismGeo);
  const corePrism = new THREE.Mesh(prismGeo, materials.iridescentGlass);
  corePrism.renderOrder = 2;
  registerPart(
    corePrism,
    new THREE.Vector3(0, 0, 0.48),
    new THREE.Vector3(0, 0, 1.85),
    new THREE.Euler(0.4, 0.5, 0.2),
    new THREE.Vector3(0.8, 0.8, 0.4),
  );

  // 9. Tilted Precision Orbital Ring
  const ringGeo = new THREE.TorusGeometry(1.75, 0.024, 12, 84);
  geometries.push(ringGeo);
  const orbitalRing = new THREE.Mesh(ringGeo, materials.mintChrome);
  registerPart(
    orbitalRing,
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0.1, -0.85, -0.4),
    new THREE.Euler(1.12, 0.38, 0.2),
    new THREE.Vector3(-0.35, 0.4, 0.2),
  );

  // 10. Secondary Outer Cyan/Green Horizon Ring Arc
  const arcGeo = new THREE.TorusGeometry(2.05, 0.015, 10, 72, Math.PI * 1.15);
  geometries.push(arcGeo);
  const outerArc = new THREE.Mesh(arcGeo, materials.cyanAccentEdge);
  registerPart(
    outerArc,
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(-0.35, -1.1, 0.7),
    new THREE.Euler(-0.95, 0.6, 0.85),
    new THREE.Vector3(0.3, -0.5, -0.3),
  );

  return {
    root,
    parts,
    orbitalRing,
    corePrism,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
    },
  };
}

export interface SecondaryClusterRig {
  servicesGroup: THREE.Group;
  serviceArtifacts: THREE.Group[];
  galleryGroup: THREE.Group;
  galleryExhibits: THREE.Group[];
  dispose: () => void;
}

export function buildServiceAndGalleryClusters(
  materials: VoidMaterialLibrary,
): SecondaryClusterRig {
  const geometries: THREE.BufferGeometry[] = [];
  const servicesGroup = new THREE.Group();
  const serviceArtifacts: THREE.Group[] = [];

  // 01 Branding: Architectural Monolith Prism (3-part group)
  const brandingGroup = new THREE.Group();
  const slabGeo = createArmGeometry(1.35, 0.65, 0.22);
  const frameGeo = new THREE.TorusGeometry(0.68, 0.022, 10, 48);
  const pinGeo = new THREE.OctahedronGeometry(0.18, 0);
  geometries.push(slabGeo, frameGeo, pinGeo);
  brandingGroup.add(new THREE.Mesh(slabGeo, materials.obsidianMetal));
  const bRing = new THREE.Mesh(frameGeo, materials.luminousGreenEdge);
  bRing.rotation.x = 0.85;
  brandingGroup.add(bRing);
  const bPin = new THREE.Mesh(pinGeo, materials.mintChrome);
  bPin.position.set(0, 0.82, 0.15);
  brandingGroup.add(bPin);
  serviceArtifacts.push(brandingGroup);
  servicesGroup.add(brandingGroup);

  // 02 Logo Design: Interlocking Precision Emblem
  const logoGroup = new THREE.Group();
  const emblemRingA = new THREE.TorusGeometry(0.55, 0.08, 14, 42);
  const emblemCore = new THREE.CylinderGeometry(0.18, 0.18, 0.55, 6);
  geometries.push(emblemRingA, emblemCore);
  const eMeshA = new THREE.Mesh(emblemRingA, materials.mintChrome);
  eMeshA.rotation.y = 0.5;
  const eMeshB = new THREE.Mesh(emblemRingA, materials.obsidianMetal);
  eMeshB.rotation.x = Math.PI / 2.3;
  const eMeshC = new THREE.Mesh(emblemCore, materials.luminousGreenEdge);
  eMeshC.rotation.z = Math.PI / 4;
  logoGroup.add(eMeshA, eMeshB, eMeshC);
  serviceArtifacts.push(logoGroup);
  servicesGroup.add(logoGroup);

  // 03 Poster Design: Layered Typographic Planes
  const posterGroup = new THREE.Group();
  const planeA = new THREE.BoxGeometry(0.85, 1.2, 0.04);
  const planeB = new THREE.BoxGeometry(0.75, 1.05, 0.03);
  const barGeo = new THREE.BoxGeometry(0.62, 0.1, 0.06);
  geometries.push(planeA, planeB, barGeo);
  const pBack = new THREE.Mesh(planeA, materials.deepForestMatte);
  const pMid = new THREE.Mesh(planeB, materials.iridescentGlass);
  pMid.position.set(0.12, -0.06, 0.16);
  const pBar = new THREE.Mesh(barGeo, materials.luminousGreenEdge);
  pBar.position.set(0.08, 0.25, 0.26);
  posterGroup.add(pBack, pMid, pBar);
  serviceArtifacts.push(posterGroup);
  servicesGroup.add(posterGroup);

  // 04 Digital Artwork: Iridescent Toroidal Knot Sculpture
  const artGroup = new THREE.Group();
  const knotGeo = new THREE.TorusKnotGeometry(0.45, 0.13, 84, 16, 2, 3);
  const haloGeo = new THREE.TorusGeometry(0.8, 0.018, 8, 64);
  geometries.push(knotGeo, haloGeo);
  const knotMesh = new THREE.Mesh(knotGeo, materials.liquidChrome);
  const haloMesh = new THREE.Mesh(haloGeo, materials.luminousGreenEdge);
  haloMesh.rotation.x = 1.1;
  const innerGlass = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 0), materials.iridescentGlass);
  geometries.push(innerGlass.geometry);
  artGroup.add(knotMesh, haloMesh, innerGlass);
  serviceArtifacts.push(artGroup);
  servicesGroup.add(artGroup);

  // 05 Photo Manipulation: Optical Lens Array
  const photoGroup = new THREE.Group();
  const lensBody = new THREE.CylinderGeometry(0.56, 0.56, 0.34, 32, 1, true);
  const lensGlass = new THREE.SphereGeometry(0.44, 24, 24);
  const lensRing = new THREE.TorusGeometry(0.62, 0.035, 12, 48);
  geometries.push(lensBody, lensGlass, lensRing);
  const lbMesh = new THREE.Mesh(lensBody, materials.obsidianMetal);
  lbMesh.rotation.x = Math.PI / 2;
  const lgMesh = new THREE.Mesh(lensGlass, materials.iridescentGlass);
  lgMesh.scale.set(1, 1, 0.45);
  const lrMesh = new THREE.Mesh(lensRing, materials.cyanAccentEdge);
  photoGroup.add(lbMesh, lgMesh, lrMesh);
  serviceArtifacts.push(photoGroup);
  servicesGroup.add(photoGroup);

  // GALLERY EXHIBITS (Section 05)
  const galleryGroup = new THREE.Group();
  const galleryExhibits: THREE.Group[] = [];

  // Exhibit 01: Liquid Chrome Torus Assembly
  const ex1 = new THREE.Group();
  const ex1Torus = new THREE.TorusGeometry(1.15, 0.32, 24, 84);
  const ex1Core = new THREE.IcosahedronGeometry(0.48, 1);
  const ex1Rim = new THREE.TorusGeometry(1.52, 0.02, 10, 84);
  geometries.push(ex1Torus, ex1Core, ex1Rim);
  ex1.add(
    new THREE.Mesh(ex1Torus, materials.liquidChrome),
    new THREE.Mesh(ex1Core, materials.luminousGreenEdge),
    new THREE.Mesh(ex1Rim, materials.mintChrome),
  );
  galleryExhibits.push(ex1);
  galleryGroup.add(ex1);

  // Exhibit 02: Dichroic Emerald Prism Cluster
  const ex2 = new THREE.Group();
  const prismTall = new THREE.ConeGeometry(0.65, 2.1, 6);
  const prismShard = new THREE.OctahedronGeometry(0.52, 0);
  const prismBase = new THREE.CylinderGeometry(0.95, 1.05, 0.16, 6);
  geometries.push(prismTall, prismShard, prismBase);
  const pTallMesh = new THREE.Mesh(prismTall, materials.iridescentGlass);
  pTallMesh.position.y = 0.25;
  const pShardL = new THREE.Mesh(prismShard, materials.obsidianMetal);
  pShardL.position.set(-0.82, -0.15, 0.25);
  const pShardR = new THREE.Mesh(prismShard, materials.cyanAccentEdge);
  pShardR.scale.setScalar(0.55);
  pShardR.position.set(0.8, 0.35, -0.2);
  const pBaseMesh = new THREE.Mesh(prismBase, materials.deepForestMatte);
  pBaseMesh.position.y = -0.95;
  ex2.add(pTallMesh, pShardL, pShardR, pBaseMesh);
  galleryExhibits.push(ex2);
  galleryGroup.add(ex2);

  // Exhibit 03: Kinetic Glyph Matrix (Interlocking X-Frames)
  const ex3 = new THREE.Group();
  const barA = createArmGeometry(2.3, 0.26, 0.16);
  const barB = createArmGeometry(2.3, 0.26, 0.16);
  const barC = new THREE.TorusGeometry(1.25, 0.03, 12, 72);
  geometries.push(barA, barB, barC);
  const mA = new THREE.Mesh(barA, materials.mintChrome);
  mA.rotation.z = Math.PI / 4;
  const mB = new THREE.Mesh(barB, materials.obsidianMetal);
  mB.rotation.z = -Math.PI / 4;
  const mC = new THREE.Mesh(barC, materials.luminousGreenEdge);
  mC.rotation.y = 0.5;
  ex3.add(mA, mB, mC);
  galleryExhibits.push(ex3);
  galleryGroup.add(ex3);

  // Exhibit 04: Orbital Resonance
  const ex4 = new THREE.Group();
  const sphereCore = new THREE.SphereGeometry(0.58, 32, 32);
  const r1 = new THREE.TorusGeometry(1.05, 0.04, 14, 72);
  const r2 = new THREE.TorusGeometry(1.38, 0.025, 12, 72);
  const r3 = new THREE.TorusGeometry(1.68, 0.018, 10, 72);
  geometries.push(sphereCore, r1, r2, r3);
  const sMesh = new THREE.Mesh(sphereCore, materials.iridescentGlass);
  const r1Mesh = new THREE.Mesh(r1, materials.liquidChrome);
  r1Mesh.rotation.set(0.7, 0.4, 0);
  const r2Mesh = new THREE.Mesh(r2, materials.luminousGreenEdge);
  r2Mesh.rotation.set(-0.8, 0.6, 0.3);
  const r3Mesh = new THREE.Mesh(r3, materials.cyanAccentEdge);
  r3Mesh.rotation.set(0.2, -0.9, 0.5);
  ex4.add(sMesh, r1Mesh, r2Mesh, r3Mesh);
  galleryExhibits.push(ex4);
  galleryGroup.add(ex4);

  return {
    servicesGroup,
    serviceArtifacts,
    galleryGroup,
    galleryExhibits,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
    },
  };
}
