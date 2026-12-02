export type SectionId =
  | 'hero'
  | 'about'
  | 'portfolio'
  | 'services'
  | 'gallery'
  | 'contact';

export interface SectionDefinition {
  id: SectionId;
  index: number;
  numberLabel: string;
  title: string;
  start: number;
  end: number;
}

export const SECTIONS: SectionDefinition[] = [
  { id: 'hero', index: 0, numberLabel: '01', title: 'Hero', start: 0.0, end: 0.16 },
  { id: 'about', index: 1, numberLabel: '02', title: 'About', start: 0.16, end: 0.34 },
  { id: 'portfolio', index: 2, numberLabel: '03', title: 'Portfolio', start: 0.34, end: 0.56 },
  { id: 'services', index: 3, numberLabel: '04', title: 'Services', start: 0.56, end: 0.74 },
  { id: 'gallery', index: 4, numberLabel: '05', title: 'Gallery', start: 0.74, end: 0.9 },
  { id: 'contact', index: 5, numberLabel: '06', title: 'Contact', start: 0.9, end: 1.0 },
];

export interface Vec3Tuple {
  x: number;
  y: number;
  z: number;
}

export interface SceneChoreographyTarget {
  sectionId: SectionId;
  sectionIndex: number;
  localProgress: number;
  cameraPos: Vec3Tuple;
  cameraTarget: Vec3Tuple;
  sculpturePos: Vec3Tuple;
  sculptureRot: Vec3Tuple;
  sculptureScale: number;
  explodeFactor: number;
  orbitalRingScale: number;
  servicesClusterWeight: number;
  galleryClusterWeight: number;
  convergenceWeight: number;
  greenLightIntensity: number;
  accentVioletCyanWeight: number;
  keyLightPos: Vec3Tuple;
}

interface KeyframePose {
  at: number;
  cameraPos: Vec3Tuple;
  cameraTarget: Vec3Tuple;
  sculpturePos: Vec3Tuple;
  sculptureRot: Vec3Tuple;
  sculptureScale: number;
  explodeFactor: number;
  orbitalRingScale: number;
  servicesClusterWeight: number;
  galleryClusterWeight: number;
  convergenceWeight: number;
  greenLightIntensity: number;
  accentVioletCyanWeight: number;
  keyLightPos: Vec3Tuple;
}

const KEYFRAMES: KeyframePose[] = [
  {
    // 01 HERO: Large metallic X-sculpture floating on the right side
    at: 0.0,
    cameraPos: { x: 0.0, y: 0.2, z: 7.4 },
    cameraTarget: { x: 0.4, y: 0.0, z: 0.0 },
    sculpturePos: { x: 1.95, y: 0.05, z: 0.2 },
    sculptureRot: { x: 0.18, y: -0.45, z: 0.08 },
    sculptureScale: 1.18,
    explodeFactor: 0.0,
    orbitalRingScale: 1.0,
    servicesClusterWeight: 0.0,
    galleryClusterWeight: 0.0,
    convergenceWeight: 0.0,
    greenLightIntensity: 3.4,
    accentVioletCyanWeight: 0.22,
    keyLightPos: { x: 5.5, y: 6.0, z: 5.0 },
  },
  {
    // 02 ABOUT: Sculpture moves left-center and separates into precision geometric components
    at: 0.24,
    cameraPos: { x: -0.45, y: 0.35, z: 8.3 },
    cameraTarget: { x: -0.35, y: 0.0, z: 0.0 },
    sculpturePos: { x: -2.05, y: -0.05, z: 0.0 },
    sculptureRot: { x: -0.18, y: 0.92, z: 0.28 },
    sculptureScale: 0.92,
    explodeFactor: 0.88,
    orbitalRingScale: 1.28,
    servicesClusterWeight: 0.0,
    galleryClusterWeight: 0.0,
    convergenceWeight: 0.0,
    greenLightIntensity: 4.1,
    accentVioletCyanWeight: 0.35,
    keyLightPos: { x: -4.0, y: 5.5, z: 6.0 },
  },
  {
    // 03 PORTFOLIO: Sculpture recedes into a clean architectural backdrop halo
    at: 0.45,
    cameraPos: { x: 0.4, y: 0.0, z: 8.8 },
    cameraTarget: { x: 0.0, y: 0.0, z: -1.0 },
    sculpturePos: { x: 3.35, y: 1.55, z: -4.4 },
    sculptureRot: { x: 0.45, y: 2.1, z: -0.28 },
    sculptureScale: 0.65,
    explodeFactor: 0.35,
    orbitalRingScale: 1.45,
    servicesClusterWeight: 0.05,
    galleryClusterWeight: 0.0,
    convergenceWeight: 0.0,
    greenLightIntensity: 2.8,
    accentVioletCyanWeight: 0.48,
    keyLightPos: { x: 6.0, y: 4.0, z: 3.5 },
  },
  {
    // 04 SERVICES: Floating 3D icons/artifacts bloom into the right-center stage
    at: 0.65,
    cameraPos: { x: 0.2, y: 0.4, z: 7.2 },
    cameraTarget: { x: 1.15, y: 0.0, z: 0.0 },
    sculpturePos: { x: -2.9, y: -1.4, z: -3.2 },
    sculptureRot: { x: 0.8, y: 3.15, z: 0.15 },
    sculptureScale: 0.68,
    explodeFactor: 0.28,
    orbitalRingScale: 0.85,
    servicesClusterWeight: 1.0,
    galleryClusterWeight: 0.0,
    convergenceWeight: 0.0,
    greenLightIntensity: 3.8,
    accentVioletCyanWeight: 0.38,
    keyLightPos: { x: 3.5, y: 7.0, z: 5.5 },
  },
  {
    // 05 EXPERIMENTAL GALLERY: Chrome, translucent glass & prismatic sculptures take center-stage
    at: 0.82,
    cameraPos: { x: -0.35, y: 0.15, z: 6.4 },
    cameraTarget: { x: 0.3, y: 0.0, z: 0.0 },
    sculpturePos: { x: 0.0, y: 2.2, z: -3.8 },
    sculptureRot: { x: 1.1, y: 4.2, z: -0.4 },
    sculptureScale: 0.72,
    explodeFactor: 0.6,
    orbitalRingScale: 1.45,
    servicesClusterWeight: 0.0,
    galleryClusterWeight: 1.0,
    convergenceWeight: 0.0,
    greenLightIntensity: 4.3,
    accentVioletCyanWeight: 0.85,
    keyLightPos: { x: -5.0, y: 4.5, z: 6.5 },
  },
  {
    // 06 CONTACT: All 3D elements converge into the signature VOID_X composition
    at: 1.0,
    cameraPos: { x: 0.0, y: 0.0, z: 6.6 },
    cameraTarget: { x: 0.0, y: 0.0, z: 0.0 },
    sculpturePos: { x: 1.75, y: 0.0, z: 0.0 },
    sculptureRot: { x: 0.14, y: Math.PI * 2 - 0.36, z: 0.0 },
    sculptureScale: 1.24,
    explodeFactor: 0.0,
    orbitalRingScale: 1.12,
    servicesClusterWeight: 0.0,
    galleryClusterWeight: 0.0,
    convergenceWeight: 1.0,
    greenLightIntensity: 4.6,
    accentVioletCyanWeight: 0.25,
    keyLightPos: { x: 4.5, y: 5.0, z: 6.0 },
  },
];

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

export function smoothstep01(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export function lerpNumber(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function lerpVec3(a: Vec3Tuple, b: Vec3Tuple, t: number): Vec3Tuple {
  return {
    x: lerpNumber(a.x, b.x, t),
    y: lerpNumber(a.y, b.y, t),
    z: lerpNumber(a.z, b.z, t),
  };
}

export function getSectionFromProgress(rawProgress: number): {
  id: SectionId;
  index: number;
  numberLabel: string;
  title: string;
  localProgress: number;
} {
  const p = clamp01(rawProgress);
  for (let i = 0; i < SECTIONS.length; i++) {
    const sec = SECTIONS[i];
    const isLast = i === SECTIONS.length - 1;
    if ((p >= sec.start && p < sec.end) || (isLast && p >= sec.start)) {
      const span = Math.max(0.0001, sec.end - sec.start);
      return {
        id: sec.id,
        index: sec.index,
        numberLabel: sec.numberLabel,
        title: sec.title,
        localProgress: clamp01((p - sec.start) / span),
      };
    }
  }
  return {
    id: 'hero',
    index: 0,
    numberLabel: '01',
    title: 'Hero',
    localProgress: 0,
  };
}

export function computeSceneTargets(
  rawProgress: number,
  activeServiceIndex = 0,
  activeGalleryIndex = 0,
): SceneChoreographyTarget {
  const p = clamp01(rawProgress);
  const section = getSectionFromProgress(p);

  let lower = KEYFRAMES[0];
  let upper = KEYFRAMES[KEYFRAMES.length - 1];

  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (p >= KEYFRAMES[i].at && p <= KEYFRAMES[i + 1].at) {
      lower = KEYFRAMES[i];
      upper = KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(0.0001, upper.at - lower.at);
  const t = smoothstep01((p - lower.at) / span);

  const serviceBias = (activeServiceIndex - 2) * 0.14;
  const galleryBias = (activeGalleryIndex - 1.5) * 0.18;

  const cameraPos = lerpVec3(lower.cameraPos, upper.cameraPos, t);
  const cameraTarget = lerpVec3(lower.cameraTarget, upper.cameraTarget, t);
  const sculpturePos = lerpVec3(lower.sculpturePos, upper.sculpturePos, t);
  const sculptureRot = lerpVec3(lower.sculptureRot, upper.sculptureRot, t);
  const keyLightPos = lerpVec3(lower.keyLightPos, upper.keyLightPos, t);

  const servicesWeight = lerpNumber(lower.servicesClusterWeight, upper.servicesClusterWeight, t);
  const galleryWeight = lerpNumber(lower.galleryClusterWeight, upper.galleryClusterWeight, t);

  sculptureRot.y += servicesWeight * serviceBias + galleryWeight * galleryBias;

  return {
    sectionId: section.id,
    sectionIndex: section.index,
    localProgress: section.localProgress,
    cameraPos,
    cameraTarget,
    sculpturePos,
    sculptureRot,
    sculptureScale: lerpNumber(lower.sculptureScale, upper.sculptureScale, t),
    explodeFactor: lerpNumber(lower.explodeFactor, upper.explodeFactor, t),
    orbitalRingScale: lerpNumber(lower.orbitalRingScale, upper.orbitalRingScale, t),
    servicesClusterWeight: servicesWeight,
    galleryClusterWeight: galleryWeight,
    convergenceWeight: lerpNumber(lower.convergenceWeight, upper.convergenceWeight, t),
    greenLightIntensity: lerpNumber(lower.greenLightIntensity, upper.greenLightIntensity, t),
    accentVioletCyanWeight: lerpNumber(lower.accentVioletCyanWeight, upper.accentVioletCyanWeight, t),
    keyLightPos,
  };
}
