import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createWire,
  disposeScene,
  makeSeeThrough,
} from './sceneHelpers';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const G_CONST = 6.674e-11;
const K_COULOMB = 8.99e9;
const E_CHARGE = 1.602e-19;

const LORENTZ_META = [
  { label: 'Proton H+', mass: 1.6726e-27, qMult: 1, color: 0x38bdf8 },
  { label: 'Deuteron D+', mass: 3.3436e-27, qMult: 1, color: 0xf59e0b },
  { label: 'Alpha He2+', mass: 6.6447e-27, qMult: 2, color: 0xf43f5e },
];

const THERMAL_META = [
  { name: 'Eau', c: 4185, isLiquid: true, color: 0x0ea5e9 },
  { name: 'Huile', c: 2000, isLiquid: true, color: 0xd97706 },
  { name: 'Aluminium', c: 900, isLiquid: false, color: 0x94a3b8 },
  { name: 'Cuivre', c: 385, isLiquid: false, color: 0xc2410c },
];

// ============================================================================
// SHARED PROCEDURAL HELPERS & TEXTURES
// ============================================================================

/** Reusable 3D vector arrow with crisp un-distorted cone head */
function createVectorArrow(
  color: number,
  shaftRadius = 0.036,
  headRadius = 0.095,
  headLength = 0.22
): {
  group: THREE.Group;
  material: THREE.MeshStandardMaterial;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
} {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
    metalness: 0.15,
  });

  const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 10);
  shaftGeo.translate(0, 0.5, 0);
  const shaft = new THREE.Mesh(shaftGeo, material);

  const headGeo = new THREE.ConeGeometry(headRadius, headLength, 12);
  headGeo.translate(0, headLength / 2, 0);
  const head = new THREE.Mesh(headGeo, material);

  group.add(shaft, head);
  addHiddenArrowGhost(group);

  const tmpDir = new THREE.Vector3();
  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => {
    if (!Number.isFinite(length) || length < 0.05 || dir.lengthSq() < 1e-8) {
      group.visible = false;
      return;
    }
    group.visible = true;
    group.position.copy(origin);
    tmpDir.copy(dir).normalize();
    group.quaternion.setFromUnitVectors(UP_VEC, tmpDir);

    const effHead = Math.min(headLength, length * 0.45);
    const shaftLen = Math.max(0.02, length - effHead);
    shaft.scale.set(1, shaftLen, 1);
    head.scale.set(1, effHead / headLength, 1);
    head.position.set(0, shaftLen, 0);
  };

  return { group, material, setVector };
}

/** Stretch and orient a unit-height cylinder between two 3D points */
function setBeamBetween(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
  const diff = new THREE.Vector3().subVectors(b, a);
  const len = diff.length();
  if (!Number.isFinite(len) || len < 1e-4) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;
  mesh.position.copy(a).add(b).multiplyScalar(0.5);
  mesh.scale.set(1, len, 1);
  mesh.quaternion.setFromUnitVectors(UP_VEC, diff.normalize());
}

/** Procedural Earth & Moon surface textures */
function createPlanetTexture(isEarth: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  if (isEarth) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#172554');
    grad.addColorStop(0.22, '#0369a1');
    grad.addColorStop(0.5, '#0284c7');
    grad.addColorStop(0.78, '#0369a1');
    grad.addColorStop(1, '#172554');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Subtle ocean bathymetry swirls
    ctx.fillStyle = 'rgba(56, 189, 248, 0.14)';
    for (let i = 0; i < 16; i++) {
      ctx.beginPath();
      ctx.ellipse((i * 41) % 512, 48 + (i % 5) * 34, 38, 12, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Stylized continents with lush green + highland ochre
    const blobs: [number, number, number, number, number][] = [
      [108, 92, 56, 36, 0.25],
      [152, 152, 34, 44, -0.15],
      [272, 86, 68, 32, 0.12],
      [298, 138, 44, 42, -0.1],
      [412, 114, 54, 34, 0.18],
      [438, 168, 28, 20, 0.2],
    ];
    blobs.forEach(([x, y, rx, ry, rot]) => {
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.ellipse(x - rx * 0.15, y - ry * 0.12, rx * 0.55, ry * 0.45, rot, 0, Math.PI * 2);
      ctx.fill();
    });

    // Sahara / desert ochre bands
    ctx.fillStyle = '#ca8a04';
    ctx.beginPath();
    ctx.ellipse(285, 112, 32, 14, 0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(438, 168, 18, 10, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Polar ice caps
    ctx.fillStyle = 'rgba(241, 245, 249, 0.9)';
    ctx.fillRect(0, 0, 512, 16);
    ctx.fillRect(0, 240, 512, 16);
  } else {
    // Moon regolith + dark basaltic maria + crisp impact craters
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 0, 512, 256);

    // Lunar maria (darker plains)
    ctx.fillStyle = 'rgba(71, 85, 105, 0.48)';
    const maria = [
      [140, 96, 62, 42],
      [250, 128, 74, 48],
      [370, 92, 52, 36],
      [310, 170, 48, 28],
    ];
    maria.forEach(([mx, my, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(mx, my, rx, ry, 0.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Multi-scale craters with bright ejecta rim & shaded floor
    for (let i = 0; i < 48; i++) {
      const cx = ((i * 73 + 29) % 480) + 16;
      const cy = ((i * 53 + 19) % 216) + 20;
      const r = 4 + (i % 7) * 3.6;
      ctx.fillStyle = i % 3 === 0 ? '#64748b' : '#7c8ba1';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(226, 232, 240, 0.55)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx + 1.2, cy + 1.2, r * 0.78, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Separate translucent wispy cloud layer texture for Earth */
function createEarthCloudTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 256);

  for (let i = 0; i < 36; i++) {
    const cx = (i * 59 + 20) % 512;
    const cy = 26 + ((i * 37) % 204);
    const rx = 24 + (i % 5) * 14;
    const ry = 6 + (i % 3) * 4;
    const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, rx);
    g.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Radial glowing Sun corona sprite texture for astrophysical real mode */
function createSunCoronaTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  grad.addColorStop(0, 'rgba(255, 251, 235, 1)');
  grad.addColorStop(0.22, 'rgba(253, 224, 71, 0.85)');
  grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.35)');
  grad.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

/** Procedural brushed aluminum texture for Dewar calorimeter shell */
function createBrushedMetalTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 256, 0);
  grad.addColorStop(0, '#94a3b8');
  grad.addColorStop(0.5, '#cbd5e1');
  grad.addColorStop(1, '#94a3b8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.09)' : 'rgba(15,23,42,0.06)';
    ctx.fillRect(0, y, 256, 1);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural engraved optical protractor disk (0° along normal to 90° left/right) */
function createProtractorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  const cx = 256;
  const cy = 256;
  const R = 242;

  ctx.clearRect(0, 0, 512, 512);

  // Brushed metallic/ivory optical disk
  const bg = ctx.createRadialGradient(cx, cy, 18, cx, cy, R);
  bg.addColorStop(0, '#1e293b');
  bg.addColorStop(0.76, '#273549');
  bg.addColorStop(0.95, '#334155');
  bg.addColorStop(1, '#64748b');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.arc(cx, cy, R, 0, Math.PI * 2);
  ctx.fill();

  // Concentric reference rings
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 2;
  [R - 4, R - 48, R - 110].forEach((r) => {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();
  });

  // Crosshairs (mirror plane & normal)
  ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - R, cy);
  ctx.lineTo(cx + R, cy);
  ctx.moveTo(cx, cy - R);
  ctx.lineTo(cx, cy + R);
  ctx.stroke();

  // Degree ticks around front semicircle (+Z corresponds to +Y in canvas space after rotation)
  ctx.font = 'bold 18px Inter, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let deg = -90; deg <= 90; deg += 5) {
    // 0° at bottom (+Y in canvas -> +Z in world)
    const rad = ((90 - deg) * Math.PI) / 180;
    const isMajor = deg % 15 === 0;
    const isMid = deg % 10 === 0;
    const inner = isMajor ? R - 28 : isMid ? R - 20 : R - 12;
    ctx.strokeStyle = deg === 0 ? '#38bdf8' : isMajor ? '#f8fafc' : '#94a3b8';
    ctx.lineWidth = deg === 0 ? 3.5 : isMajor ? 2.5 : 1.3;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner);
    ctx.lineTo(cx + Math.cos(rad) * (R - 4), cy + Math.sin(rad) * (R - 4));
    ctx.stroke();

    if (deg % 30 === 0 || Math.abs(deg) === 45) {
      const lr = R - 46;
      ctx.fillStyle = deg === 0 ? '#38bdf8' : Math.abs(deg) === 45 ? '#34d399' : '#e2e8f0';
      ctx.fillText(`${Math.abs(deg)}°`, cx + Math.cos(rad) * lr, cy + Math.sin(rad) * lr);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural wound copper wire texture for Helmholtz coils */
function createCopperWindingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#b45309';
  ctx.fillRect(0, 0, 256, 128);

  for (let y = 0; y < 128; y += 6) {
    const g = ctx.createLinearGradient(0, y, 0, y + 6);
    g.addColorStop(0, '#7c2d12');
    g.addColorStop(0.45, '#ea580c');
    g.addColorStop(0.65, '#fdba74');
    g.addColorStop(1, '#7c2d12');
    ctx.fillStyle = g;
    ctx.fillRect(0, y, 256, 6);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(6, 2);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural glowing phosphor reticle grid texture for Lorentz detector screen */
function createPhosphorGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#052e16';
  ctx.fillRect(0, 0, 512, 128);

  // Subtle phosphor screen glow gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, 'rgba(34, 197, 94, 0.08)');
  grad.addColorStop(0.5, 'rgba(34, 197, 94, 0.22)');
  grad.addColorStop(1, 'rgba(34, 197, 94, 0.08)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 128);

  // Calibration grid lines
  ctx.strokeStyle = 'rgba(74, 222, 128, 0.48)';
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 512; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 128);
    ctx.stroke();
  }
  for (let y = 0; y <= 128; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  // Center reticle line
  ctx.strokeStyle = 'rgba(134, 239, 172, 0.82)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 64);
  ctx.lineTo(512, 64);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createWave3LyceeScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. UNIVERSAL GRAVITATION — Observatoire astrophysique: Terre + nuages + Lune + Soleil
  // ==========================================================================
  if (labId === 'universal-gravitation') {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020612);

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.72);
    scene.add(hemi);
    const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.0);
    sunLight.position.set(10, 7, 9);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
    rimLight.position.set(-9, -4, -6);
    scene.add(rimLight);

    // Rich deep-space multi-tint starfield (warm white, pale blue, subtle gold)
    const starCount = 720;
    const starPos = new Float32Array(starCount * 3);
    const starCol = new Float32Array(starCount * 3);
    const palette = [
      new THREE.Color(0xf8fafc),
      new THREE.Color(0xbae6fd),
      new THREE.Color(0xfef08a),
      new THREE.Color(0xe0e7ff),
    ];
    for (let i = 0; i < starCount; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      const r = 17 + (i % 9) * 2.4;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      const c = palette[i % palette.length];
      const bright = 0.65 + (i % 5) * 0.085;
      starCol[i * 3] = c.r * bright;
      starCol[i * 3 + 1] = c.g * bright;
      starCol[i * 3 + 2] = c.b * bright;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCol, 3));
    const starMat = new THREE.PointsMaterial({
      size: 0.14,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Distant glowing Sun with corona halo in real mode (astrophysical observatory feel)
    let sunCoronaSprite: THREE.Sprite | null = null;
    if (isReal) {
      const coronaTex = createSunCoronaTexture();
      textures.push(coronaTex);
      sunCoronaSprite = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: coronaTex,
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      sunCoronaSprite.position.set(6.8, 4.2, -10.5);
      sunCoronaSprite.scale.set(4.8, 4.8, 1);
      scene.add(sunCoronaSprite);
    }

    // Planet A (Earth-like with oceans/continents + rotating cloud layer + atmospheric glow halo)
    const earthTex = createPlanetTexture(true);
    const cloudTex = createEarthCloudTexture();
    const moonTex = createPlanetTexture(false);
    textures.push(earthTex, cloudTex, moonTex);

    const bodyA = new THREE.Mesh(
      new THREE.SphereGeometry(0.86, 40, 40),
      new THREE.MeshStandardMaterial({
        map: earthTex,
        roughness: 0.52,
        metalness: 0.08,
      })
    );
    const cloudsA = new THREE.Mesh(
      new THREE.SphereGeometry(0.885, 36, 36),
      new THREE.MeshStandardMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.78,
        roughness: 0.9,
        depthWrite: false,
      })
    );
    bodyA.add(cloudsA);

    const atmoA = new THREE.Mesh(
      new THREE.SphereGeometry(0.96, 36, 36),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.18,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    bodyA.add(atmoA);

    // Body B (Moon-like with detailed maria & craters)
    const bodyB = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 36, 36),
      new THREE.MeshStandardMaterial({
        map: moonTex,
        roughness: 0.88,
        metalness: 0.04,
      })
    );
    scene.add(bodyA, bodyB);

    // Distance dashed line
    const distLineGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-2, 0, 0),
      new THREE.Vector3(2, 0, 0),
    ]);
    const distLineMat = new THREE.LineDashedMaterial({
      color: 0x94a3b8,
      dashSize: 0.22,
      gapSize: 0.14,
    });
    const distLine = new THREE.Line(distLineGeo, distLineMat);
    distLine.computeLineDistances();
    scene.add(distLine);

    // Reciprocal force arrows
    const arrowBA = createVectorArrow(0x38bdf8, 0.045, 0.12, 0.28);
    const arrowAB = createVectorArrow(0x34d399, 0.045, 0.12, 0.28);
    scene.add(arrowBA.group, arrowAB.group);

    // Dynamic labels (scale.x >= 1.1)
    const lblA = createDynamicLabel('A : 6×10²⁴ kg', '#38bdf8');
    lblA.sprite.scale.set(1.75, 0.36, 1);
    const lblB = createDynamicLabel('B : 7×10²² kg', '#cbd5e1');
    lblB.sprite.scale.set(1.75, 0.36, 1);
    const lblD = createDynamicLabel('d = 4.0×10⁸ m', '#fbbf24');
    lblD.sprite.scale.set(1.75, 0.36, 1);
    const lblF = createDynamicLabel('F = 1.75×10²⁰ N', '#34d399');
    lblF.sprite.scale.set(2.15, 0.4, 1);
    lblF.sprite.position.set(0, 2.25, 0);
    scene.add(lblA.sprite, lblB.sprite, lblD.sprite, lblF.sprite);

    const originA = new THREE.Vector3();
    const originB = new THREE.Vector3();
    const dirRight = new THREE.Vector3(1, 0, 0);
    const dirLeft = new THREE.Vector3(-1, 0, 0);

    return {
      scene,
      cameraPos: [0, 2.2, 8.6] as [number, number, number],
      targetPos: [0, 0.2, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const m1 = Math.max(1, params.m1 ?? 6);
        const m2 = Math.max(1, params.m2 ?? 7);
        const d = Math.max(2, params.d ?? 4);

        const F20 = (G_CONST * m1 * 1e24 * m2 * 1e22) / Math.pow(d * 1e8, 2) / 1e20;

        const sA = 0.72 + (m1 / 10) * 0.48;
        const sB = 0.7 + (m2 / 10) * 0.55;
        bodyA.scale.setScalar(sA);
        bodyB.scale.setScalar(sB);

        const halfSep = 1.45 + ((d - 2) / 6) * 2.55;
        bodyA.position.set(-halfSep, 0, 0);
        bodyB.position.set(halfSep, 0, 0);

        if (playing) {
          bodyA.rotation.y += dt * 0.32;
          cloudsA.rotation.y += dt * 0.14;
          bodyB.rotation.y += dt * 0.52;
        }
        if (sunCoronaSprite) {
          const pulse = 4.6 + 0.35 * Math.sin(elapsed * 2.2);
          sunCoronaSprite.scale.set(pulse, pulse, 1);
        }

        const posAttr = distLineGeo.getAttribute('position') as THREE.BufferAttribute;
        posAttr.setXYZ(0, -halfSep, -1.25, 0);
        posAttr.setXYZ(1, halfSep, -1.25, 0);
        posAttr.needsUpdate = true;
        distLine.computeLineDistances();

        const maxArrowLen = Math.max(0.55, halfSep - 0.86 * sA * 0.5 - 0.25);
        const arrowLen = Math.min(maxArrowLen, Math.max(0.42, 0.35 + Math.sqrt(F20) * 0.78));

        originA.set(-halfSep + 0.86 * sA, 0, 0);
        originB.set(halfSep - 0.45 * sB, 0, 0);
        arrowBA.setVector(originA, dirRight, arrowLen);
        arrowAB.setVector(originB, dirLeft, arrowLen);

        lblA.sprite.position.set(-halfSep, 0.86 * sA + 0.58, 0);
        lblB.sprite.position.set(halfSep, 0.45 * sB + 0.55, 0);
        lblD.sprite.position.set(0, -1.62, 0);

        lblA.setText(`A : ${m1}×10²⁴ kg`, '#38bdf8');
        lblB.setText(`B : ${m2}×10²² kg`, '#e2e8f0');
        lblD.setText(`d = ${d.toFixed(1)}×10⁸ m`, '#fbbf24');

        const inGoal = isReal && F20 >= 1.8 && F20 <= 2.2;
        lblF.setText(
          inGoal
            ? `TERRE–LUNE OK · F = ${F20.toFixed(2)}×10²⁰ N`
            : `F(A/B) = F(B/A) = ${F20.toFixed(2)}×10²⁰ N`,
          inGoal ? '#4ade80' : '#34d399'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. ELECTROSTATIC FIELD — Tiges isolantes verre/céramique + sphères métalliques + aura + champ E
  // ==========================================================================
  if (labId === 'electrostatic-field') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(8.8, 4.4));
    const tableY = 0.16;
    const chargeY = tableY + 1.56;

    const glassRodMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transmission: 0.78,
      ior: 1.52,
      thickness: 0.12,
      roughness: 0.06,
      clearcoat: 1.0,
      transparent: true,
      opacity: 1,
    });
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.22,
      metalness: 0.05,
    });
    const baseMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.72,
      roughness: 0.34,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.88,
      roughness: 0.22,
    });

    const createChargeStand = () => {
      const g = new THREE.Group();

      // Weighted stepped laboratory base + brass collar
      const baseFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.44, 0.1, 28), baseMat);
      baseFoot.position.y = tableY + 0.05;
      baseFoot.castShadow = true;
      baseFoot.receiveShadow = true;

      const baseStep = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.29, 0.08, 24), baseMat);
      baseStep.position.y = tableY + 0.14;

      const brassCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.12, 20), brassMat);
      brassCollar.position.y = tableY + 0.24;

      // Sleek borosilicate glass insulating rod
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 1.08, 16), glassRodMat);
      rod.position.y = tableY + 0.82;

      // 3 ribbed high-voltage porcelain insulator skirts near bottom of rod
      [0.42, 0.56, 0.7].forEach((sy) => {
        const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.145, 0.045, 20), ceramicMat);
        skirt.position.y = tableY + sy;
        g.add(skirt);
      });

      // Top brass mounting socket
      const topSocket = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.068, 0.09, 18), brassMat);
      topSocket.position.y = chargeY - 0.31;

      // Glossy metallic charge sphere (+Q crimson / -Q cobalt)
      const sphereMat = new THREE.MeshPhysicalMaterial({
        color: 0xdc2626,
        emissive: 0xb91c1c,
        emissiveIntensity: 0.35,
        roughness: 0.14,
        metalness: 0.72,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
      });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.32, 32, 32), sphereMat);
      sphere.position.y = chargeY;
      sphere.castShadow = true;

      // Dual subtle electric aura rings around sphere
      const auraMat = new THREE.MeshBasicMaterial({
        color: 0xef4444,
        transparent: true,
        opacity: 0.32,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      const aura1 = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.012, 10, 36), auraMat);
      aura1.position.y = chargeY;
      const aura2 = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.01, 10, 36), auraMat);
      aura2.position.y = chargeY;
      aura2.rotation.x = Math.PI / 2;

      g.add(baseFoot, baseStep, brassCollar, rod, topSocket, sphere, aura1, aura2);
      return { group: g, sphereMat, auraMat, aura1, aura2 };
    };

    const stand1 = createChargeStand();
    const stand2 = createChargeStand();
    scene.add(stand1.group, stand2.group);

    // Coulomb force arrows on q1 and q2
    const force1 = createVectorArrow(0xfbbf24, 0.04, 0.105, 0.24);
    const force2 = createVectorArrow(0xfbbf24, 0.04, 0.105, 0.24);
    scene.add(force1.group, force2.group);

    // Grid of 12 dynamic 3D electric field arrows
    const fieldGridCoords: [number, number][] = [
      [-2.8, chargeY + 1.15],
      [-0.95, chargeY + 1.15],
      [0.95, chargeY + 1.15],
      [2.8, chargeY + 1.15],
      [-3.1, chargeY],
      [-0.55, chargeY + 0.48],
      [0.55, chargeY + 0.48],
      [3.1, chargeY],
      [-2.8, chargeY - 0.95],
      [-0.95, chargeY - 0.95],
      [0.95, chargeY - 0.95],
      [2.8, chargeY - 0.95],
    ];

    const fieldArrows = fieldGridCoords.map(([fx, fy]) => {
      const a = createVectorArrow(0x38bdf8, 0.024, 0.068, 0.16);
      scene.add(a.group);
      return { arrow: a, pos: new THREE.Vector3(fx, fy, 0) };
    });

    // Dynamic labels (scale.x >= 1.1)
    const lblQ1 = createDynamicLabel('q1 = +5 µC', '#f87171');
    lblQ1.sprite.scale.set(1.45, 0.34, 1);
    const lblQ2 = createDynamicLabel('q2 = -5 µC', '#60a5fa');
    lblQ2.sprite.scale.set(1.45, 0.34, 1);
    const lblMid = createDynamicLabel('E_mid = 5.75 MV/m', '#38bdf8');
    lblMid.sprite.scale.set(2.05, 0.38, 1);
    lblMid.sprite.position.set(0, chargeY + 1.85, 0);
    const lblForce = createDynamicLabel('F = 3.60 N (Attraction)', '#fbbf24');
    lblForce.sprite.scale.set(2.25, 0.38, 1);
    lblForce.sprite.position.set(0, tableY + 0.35, 1.35);
    scene.add(lblQ1.sprite, lblQ2.sprite, lblMid.sprite, lblForce.sprite);

    const p1 = new THREE.Vector3();
    const p2 = new THREE.Vector3();
    const rVec = new THREE.Vector3();
    const eTotal = new THREE.Vector3();

    const styleCharge = (
      stand: ReturnType<typeof createChargeStand>,
      q: number,
      elapsed: number,
      playing: boolean
    ) => {
      const absNorm = Math.min(1, Math.abs(q) / 10);
      if (q > 0) {
        stand.sphereMat.color.setHex(0xdc2626);
        stand.sphereMat.emissive.setHex(0xb91c1c);
        stand.sphereMat.emissiveIntensity = 0.22 + absNorm * 0.52;
        stand.auraMat.color.setHex(0xf87171);
      } else if (q < 0) {
        stand.sphereMat.color.setHex(0x2563eb);
        stand.sphereMat.emissive.setHex(0x1d4ed8);
        stand.sphereMat.emissiveIntensity = 0.22 + absNorm * 0.52;
        stand.auraMat.color.setHex(0x60a5fa);
      } else {
        stand.sphereMat.color.setHex(0x64748b);
        stand.sphereMat.emissive.setHex(0x1e293b);
        stand.sphereMat.emissiveIntensity = 0.06;
      }
      const showAura = q !== 0;
      stand.aura1.visible = showAura;
      stand.aura2.visible = showAura;
      if (showAura) {
        stand.auraMat.opacity = 0.14 + absNorm * 0.3;
        const pulse = playing ? 1 + 0.06 * Math.sin(elapsed * 3.8) : 1;
        stand.aura1.scale.setScalar((0.92 + absNorm * 0.16) * pulse);
        stand.aura2.scale.setScalar((0.92 + absNorm * 0.16) / pulse);
        if (playing) {
          stand.aura1.rotation.y = elapsed * 0.7;
          stand.aura2.rotation.z = -elapsed * 0.55;
        }
      }
    };

    return {
      scene,
      cameraPos: [0, 2.7, 7.8] as [number, number, number],
      targetPos: [0, 1.65, 0] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const q1 = params.q1 ?? 5;
        const q2 = params.q2 ?? -5;
        const dCm = Math.max(10, params.d ?? 25);

        const halfSep = 0.85 + ((dCm - 10) / 40) * 1.45;
        stand1.group.position.x = -halfSep;
        stand2.group.position.x = halfSep;

        styleCharge(stand1, q1, elapsed, playing);
        styleCharge(stand2, q2, elapsed + 1.2, playing);

        const dSI = dCm / 100;
        const F = (K_COULOMB * Math.abs(q1 * q2) * 1e-12) / (dSI * dSI);
        const EmidMV = (4 * K_COULOMB * Math.abs(q1 - q2) * 1e-6) / (dSI * dSI) / 1e6;

        p1.set(-halfSep, chargeY, 0);
        p2.set(halfSep, chargeY, 0);

        const prod = q1 * q2;
        if (prod === 0) {
          force1.group.visible = false;
          force2.group.visible = false;
        } else {
          const isAttr = prod < 0;
          const fLen = Math.min(1.15, Math.max(0.35, 0.28 + Math.log10(1 + F) * 0.52));
          const pulse = playing ? 1 + 0.05 * Math.sin(elapsed * 4.5) : 1;
          const dir1 = new THREE.Vector3(isAttr ? 1 : -1, 0, 0);
          const dir2 = new THREE.Vector3(isAttr ? -1 : 1, 0, 0);
          force1.setVector(
            new THREE.Vector3(-halfSep + (isAttr ? 0.36 : -0.36), chargeY, 0),
            dir1,
            fLen * pulse
          );
          force2.setVector(
            new THREE.Vector3(halfSep + (isAttr ? -0.36 : 0.36), chargeY, 0),
            dir2,
            fLen * pulse
          );
        }

        fieldArrows.forEach(({ arrow, pos }) => {
          eTotal.set(0, 0, 0);
          rVec.subVectors(pos, p1);
          const d1Sq = Math.max(0.28, rVec.lengthSq());
          eTotal.addScaledVector(rVec.normalize(), q1 / d1Sq);
          rVec.subVectors(pos, p2);
          const d2Sq = Math.max(0.28, rVec.lengthSq());
          eTotal.addScaledVector(rVec.normalize(), q2 / d2Sq);

          const mag = eTotal.length();
          if (mag < 0.05) {
            arrow.group.visible = false;
            return;
          }
          const len = Math.min(0.68, Math.max(0.28, 0.24 + Math.log10(1 + mag) * 0.32));
          const origin = pos.clone().addScaledVector(eTotal.clone().normalize(), -len * 0.5);
          arrow.setVector(origin, eTotal, len);
          arrow.material.emissiveIntensity = Math.min(0.95, 0.25 + mag * 0.14);
        });

        lblQ1.sprite.position.set(-halfSep, chargeY - 0.62, 0.35);
        lblQ2.sprite.position.set(halfSep, chargeY - 0.62, 0.35);
        lblQ1.setText(
          `q1 = ${q1 > 0 ? '+' : ''}${q1} µC`,
          q1 > 0 ? '#f87171' : q1 < 0 ? '#60a5fa' : '#94a3b8'
        );
        lblQ2.setText(
          `q2 = ${q2 > 0 ? '+' : ''}${q2} µC`,
          q2 > 0 ? '#f87171' : q2 < 0 ? '#60a5fa' : '#94a3b8'
        );
        lblMid.setText(`E_mid = ${EmidMV.toFixed(2)} MV/m`, '#38bdf8');

        const nat = prod < 0 ? 'Attraction' : prod > 0 ? 'Repulsion' : 'Nulle';
        const inGoal = isReal && prod < 0 && F >= 4.0 && F <= 6.0;
        lblForce.setText(
          inGoal ? `OK · F = ${F.toFixed(2)} N (Attraction)` : `F = ${F.toFixed(2)} N (${nat})`,
          inGoal ? '#4ade80' : prod < 0 ? '#34d399' : '#fbbf24'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. THERMAL ENERGY — Calorimètre Dewar double paroi alu brossé, couvercle bakélite,
  //    agitateur laiton, résistance cuivre chauffante & sonde thermomètre LCD numérique
  // ==========================================================================
  if (labId === 'thermal-energy') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(8.4, 4.4));
    const tableY = 0.16;

    // Brushed aluminum outer Dewar shell (240° cutaway to reveal double-wall & interior)
    const brushedTex = createBrushedMetalTexture();
    textures.push(brushedTex);
    const aluMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xdbeafe,
      metalness: 0.82,
      roughness: 0.28,
      side: THREE.DoubleSide,
    });
    const outerDewar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.22, 1.22, 2.28, 40, 1, true, Math.PI * 0.26, Math.PI * 1.48),
      aluMat
    );
    outerDewar.position.set(0, tableY + 1.18, 0);
    outerDewar.castShadow = true;
    scene.add(outerDewar);

    // Silvered inner Dewar reflective liner (creating visible vacuum double-wall gap)
    const innerLinerMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.94,
      roughness: 0.1,
      side: THREE.DoubleSide,
    });
    const innerDewar = new THREE.Mesh(
      new THREE.CylinderGeometry(1.06, 1.06, 2.16, 36, 1, true, Math.PI * 0.26, Math.PI * 1.48),
      innerLinerMat
    );
    innerDewar.position.set(0, tableY + 1.16, 0);
    scene.add(innerDewar);

    // Rubberized base ring
    const calBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.25, 1.3, 0.16, 36),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, metalness: 0.12 })
    );
    calBase.position.set(0, tableY + 0.08, 0);
    calBase.receiveShadow = true;
    scene.add(calBase);

    // Matte black bakelite lid ring + cutaway top deck with brass thumbscrews
    const bakeliteMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.72,
      metalness: 0.08,
    });
    const lidRing = new THREE.Mesh(new THREE.TorusGeometry(1.16, 0.1, 14, 40), bakeliteMat);
    lidRing.rotation.x = Math.PI / 2;
    lidRing.position.set(0, tableY + 2.34, 0);
    scene.add(lidRing);

    const lidBackCap = new THREE.Mesh(
      new THREE.CylinderGeometry(1.2, 1.2, 0.1, 36, 1, false, Math.PI * 0.45, Math.PI * 1.1),
      bakeliteMat
    );
    lidBackCap.position.set(0, tableY + 2.34, 0);
    scene.add(lidBackCap);

    // Brass thumbscrews & binding posts on bakelite lid
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.88,
      roughness: 0.22,
    });
    [-0.55, 0.55].forEach((bx) => {
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 14), brassMat);
      screw.position.set(bx, tableY + 2.44, -0.72);
      scene.add(screw);
    });

    // Inner borosilicate glass calorimeter cup
    const innerGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.94, 0.94, 2.02, 32, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.22)
    );
    innerGlass.position.set(0, tableY + 1.16, 0);
    scene.add(innerGlass);

    // PBR Liquid cylinder (Eau & Huile)
    const liquidMat = createLiquidMaterial(0x0ea5e9, 0.72, 0.07);
    const liquidGeo = new THREE.CylinderGeometry(0.9, 0.9, 1.0, 32);
    liquidGeo.translate(0, 0.5, 0);
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.set(0, tableY + 0.18, 0);
    scene.add(liquidMesh);

    // Solid metallic block (Aluminium & Cuivre)
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.88,
      roughness: 0.22,
    });
    const solidGeo = new THREE.CylinderGeometry(0.72, 0.72, 1.0, 28);
    solidGeo.translate(0, 0.5, 0);
    const solidMesh = new THREE.Mesh(solidGeo, solidMat);
    solidMesh.position.set(0, tableY + 0.18, 0);
    solidMesh.visible = false;
    scene.add(solidMesh);

    // Brass stirring rod + submerged ring + bakelite handle knob
    const stirrerGroup = new THREE.Group();
    const stirRod = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 2.25, 12), brassMat);
    stirRod.position.set(-0.56, tableY + 1.55, 0.22);
    const stirKnob = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), bakeliteMat);
    stirKnob.position.set(-0.56, tableY + 2.7, 0.22);
    const stirRing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.022, 10, 24), brassMat);
    stirRing.rotation.x = Math.PI / 2;
    stirRing.position.set(-0.56, tableY + 0.44, 0.22);
    stirrerGroup.add(stirRod, stirKnob, stirRing);
    scene.add(stirrerGroup);

    // Glowing copper immersion heater coil inside calorimeter
    const coilPts: THREE.Vector3[] = [];
    const turns = 6;
    for (let i = 0; i <= 96; i++) {
      const t = i / 96;
      const ang = t * turns * Math.PI * 2;
      coilPts.push(new THREE.Vector3(Math.cos(ang) * 0.32 - 0.12, tableY + 0.32 + t * 1.16, Math.sin(ang) * 0.32));
    }
    const coilCurve = new THREE.CatmullRomCurve3(coilPts);
    const coilMat = new THREE.MeshStandardMaterial({
      color: 0xc26d3a,
      emissive: 0xff4500,
      emissiveIntensity: 0.75,
      roughness: 0.26,
      metalness: 0.85,
    });
    const coilMesh = new THREE.Mesh(new THREE.TubeGeometry(coilCurve, 96, 0.034, 10, false), coilMat);
    scene.add(coilMesh);

    // Rising convection bubbles (visible for liquids)
    const bubbles: THREE.Mesh[] = [];
    const bubbleGeo = new THREE.SphereGeometry(0.035, 10, 10);
    const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.65 });
    for (let i = 0; i < 16; i++) {
      const b = new THREE.Mesh(bubbleGeo, bubbleMat);
      b.position.set(
        Math.cos(i * 1.9) * (0.15 + (i % 4) * 0.15),
        tableY + 0.35 + (i % 5) * 0.25,
        Math.sin(i * 1.9) * (0.15 + (i % 4) * 0.15)
      );
      scene.add(b);
      bubbles.push(b);
    }

    // Stainless-steel Digital LCD Thermometer Probe
    const probeX = 0.52;
    const probeZ = 0.2;
    const steelMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.18 });
    const probeShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.022, 2.32, 14), steelMat);
    probeShaft.position.set(probeX, tableY + 1.56, probeZ);
    scene.add(probeShaft);

    const lcdHousing = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.44, 0.18),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.4 })
    );
    lcdHousing.position.set(probeX + 0.08, tableY + 2.86, probeZ);
    lcdHousing.rotation.x = -0.18;
    scene.add(lcdHousing);

    // Live-updating digital LCD screen canvas
    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 256;
    lcdCanvas.height = 128;
    const lcdCtx = lcdCanvas.getContext('2d')!;
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    textures.push(lcdTex);
    const lcdScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.64, 0.32),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    lcdScreen.position.set(0, 0, 0.095);
    lcdHousing.add(lcdScreen);

    let lastLcdVal = '';
    const updateLcd = (tf: number) => {
      const txt = `${tf.toFixed(1)} °C`;
      if (txt === lastLcdVal) return;
      lastLcdVal = txt;
      lcdCtx.fillStyle = '#06201a';
      lcdCtx.fillRect(0, 0, 256, 128);
      lcdCtx.strokeStyle = '#10b981';
      lcdCtx.lineWidth = 4;
      lcdCtx.strokeRect(4, 4, 248, 120);
      lcdCtx.fillStyle = '#34d399';
      lcdCtx.font = 'bold 48px JetBrains Mono, monospace';
      lcdCtx.textAlign = 'center';
      lcdCtx.textBaseline = 'middle';
      lcdCtx.fillText(txt, 128, 66);
      lcdTex.needsUpdate = true;
    };
    updateLcd(50);

    // Side Joule energy supply unit + insulated power leads to calorimeter
    const psu = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.88, 0.96),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.55 })
    );
    psu.position.set(-2.48, tableY + 0.44, 0);
    psu.castShadow = true;
    scene.add(psu);

    const redLead = createWire(
      [
        [-2.1, tableY + 0.72, 0.32],
        [-1.65, tableY + 1.45, 0.25],
        [-0.9, tableY + 2.45, -0.35],
        [-0.55, tableY + 2.45, -0.7],
      ],
      0xdc2626,
      0.025
    );
    const blkLead = createWire(
      [
        [-2.35, tableY + 0.72, -0.2],
        [-1.75, tableY + 1.5, -0.45],
        [-0.2, tableY + 2.52, -0.82],
        [0.55, tableY + 2.45, -0.7],
      ],
      0x1e293b,
      0.025
    );
    scene.add(redLead, blkLead);

    // Dynamic labels (scale.x >= 1.1)
    const lblQ = createDynamicLabel('Q = 125.6 kJ', '#fb7185');
    lblQ.sprite.scale.set(2.05, 0.4, 1);
    lblQ.sprite.position.set(-0.2, tableY + 3.52, 0);
    const lblTemp = createDynamicLabel('Tf = 50 °C (+30°C)', '#fbbf24');
    lblTemp.sprite.scale.set(1.9, 0.36, 1);
    lblTemp.sprite.position.set(1.9, tableY + 2.45, 0.25);
    const lblMat = createDynamicLabel('Eau · c = 4185', '#38bdf8');
    lblMat.sprite.scale.set(1.9, 0.36, 1);
    lblMat.sprite.position.set(-2.48, tableY + 1.28, 0);
    scene.add(lblQ.sprite, lblTemp.sprite, lblMat.sprite);

    let bubblePhase = 0;

    return {
      scene,
      cameraPos: [0.3, 2.75, 6.8] as [number, number, number],
      targetPos: [0, 1.5, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const m = Math.max(0.2, params.m ?? 1.0);
        const dT = Math.max(5, params.dT ?? 30);
        const matIdx = Math.round(params.mat ?? 0);
        const meta = THERMAL_META[matIdx] ?? THERMAL_META[0];

        const QkJ = (m * meta.c * dT) / 1000;
        const Tf = 20 + dT;
        const fillH = 0.42 + (m / 2.0) * 1.28;

        if (meta.isLiquid) {
          liquidMesh.visible = true;
          solidMesh.visible = false;
          liquidMesh.scale.y = fillH;
          liquidMat.color.setHex(meta.color);
          stirrerGroup.visible = true;
          if (playing) {
            stirrerGroup.position.y = Math.sin(elapsed * 3.2) * 0.14;
          }
        } else {
          liquidMesh.visible = false;
          solidMesh.visible = true;
          solidMesh.scale.y = fillH * 0.85;
          solidMat.color.setHex(meta.color);
          stirrerGroup.visible = false;
        }

        const heatNorm = dT / 80;
        const pulse = playing ? 0.15 * Math.sin(elapsed * 6) : 0;
        coilMat.emissiveIntensity = 0.35 + heatNorm * 2.1 + pulse;
        updateLcd(Tf);

        if (playing) bubblePhase += dt * (0.4 + heatNorm * 1.4);
        bubbles.forEach((b, idx) => {
          b.visible = meta.isLiquid;
          if (!meta.isLiquid) return;
          const u = (bubblePhase + idx * 0.13) % 1;
          b.position.y = tableY + 0.25 + u * Math.max(0.3, fillH - 0.12);
        });

        const inGoal = isReal && matIdx === 0 && Math.abs(m - 1.0) < 0.05 && QkJ >= 200 && QkJ <= 260;
        lblQ.setText(
          inGoal ? `CIBLE OK · Q = ${QkJ.toFixed(1)} kJ` : `Q = ${QkJ.toFixed(1)} kJ`,
          inGoal ? '#4ade80' : '#fb7185'
        );
        lblTemp.setText(`Tf = ${Tf.toFixed(0)} °C (ΔT=${dT}°C)`, '#fbbf24');
        lblMat.setText(`${meta.name} · c=${meta.c}`, '#38bdf8');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. PLANE MIRROR — Miroir argenté biseauté, rapporteur optique gravé 0°–90°,
  //    laser cylindrique métallique & faisceaux lumineux + prolongement virtuel
  // ==========================================================================
  if (labId === 'plane-mirror') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(8.8, 4.6));
    const tableY = 0.16;
    const beamY = tableY + 0.96;

    // Engraved optical protractor disk lying flat on bench centered at incidence point
    const protTex = createProtractorTexture();
    textures.push(protTex);
    const protractorDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(1.75, 1.78, 0.04, 48),
      [
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 }),
        new THREE.MeshStandardMaterial({ map: protTex, roughness: 0.38, metalness: 0.25 }),
        new THREE.MeshStandardMaterial({ color: 0x1e293b }),
      ]
    );
    protractorDisk.position.set(0, tableY + 0.02, 0);
    protractorDisk.receiveShadow = true;
    scene.add(protractorDisk);

    // Silver-backed beveled glass mirror standing along X-axis at z = 0
    const mirrorGroup = new THREE.Group();
    const mirrorSurface = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 1.9, 0.04),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.95,
        roughness: 0.05,
      })
    );
    mirrorSurface.position.set(0, tableY + 0.98, 0);

    // Beveled front borosilicate glass pane
    const mirrorGlass = new THREE.Mesh(
      new THREE.BoxGeometry(3.84, 1.94, 0.075),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        transmission: 0.76,
        ior: 1.52,
        thickness: 0.08,
        roughness: 0.04,
        clearcoat: 1.0,
        transparent: true,
        opacity: 1,
      })
    );
    mirrorGlass.position.set(0, tableY + 0.98, 0.025);

    const mirrorBack = new THREE.Mesh(
      new THREE.BoxGeometry(3.94, 2.04, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.48, metalness: 0.55 })
    );
    mirrorBack.position.set(0, tableY + 0.98, -0.05);

    // Machined aluminum mirror mounting feet
    const bracketMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.82, roughness: 0.25 });
    [-1.55, 1.55].forEach((mx) => {
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.44), bracketMat);
      foot.position.set(mx, tableY + 0.07, -0.02);
      foot.castShadow = true;
      mirrorGroup.add(foot);
    });

    // Translucent silvering: the virtual image A' and the extended rays are seen "in" the mirror
    makeSeeThrough(mirrorSurface, 0.32);
    makeSeeThrough(mirrorBack, 0.25);
    mirrorGlass.material.depthWrite = false;
    mirrorGroup.add(mirrorSurface, mirrorGlass, mirrorBack);
    scene.add(mirrorGroup);

    // Dashed normal line at x = 0, perpendicular to mirror (+Z)
    const normalGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, beamY, -1.8),
      new THREE.Vector3(0, beamY, 2.3),
    ]);
    const normalLine = new THREE.Line(
      normalGeo,
      new THREE.LineDashedMaterial({ color: 0x94a3b8, dashSize: 0.16, gapSize: 0.1 })
    );
    normalLine.computeLineDistances();
    scene.add(normalLine);

    // Detailed cylindrical metallic laser housing on optical pedestal
    const laserGroup = new THREE.Group();
    const barrelMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.82, roughness: 0.24 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.22 });

    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.125, 0.62, 20), barrelMat);
    barrel.rotation.x = Math.PI / 2;
    const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.105, 0.12, 18), brassMat);
    nozzle.rotation.x = Math.PI / 2;
    nozzle.position.z = 0.34;
    const led = new THREE.Mesh(
      new THREE.SphereGeometry(0.032, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xf43f5e })
    );
    led.position.set(0, 0.12, -0.14);
    laserGroup.add(barrel, nozzle, led);
    scene.add(laserGroup);

    // Pedestal stand under laser
    const laserStand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.055, beamY - tableY, 14), barrelMat);
    const laserFoot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.08, 18), barrelMat);
    scene.add(laserStand, laserFoot);

    // Crisp dual-layer glowing laser beams (bright core + soft outer sheath)
    const coreGeo = new THREE.CylinderGeometry(0.022, 0.022, 1, 10);
    const glowGeo = new THREE.CylinderGeometry(0.052, 0.052, 1, 10);

    const incidentCore = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0xfda4af }));
    const incidentGlow = new THREE.Mesh(
      glowGeo,
      new THREE.MeshBasicMaterial({
        color: 0xf43f5e,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    const reflectedCore = new THREE.Mesh(coreGeo, new THREE.MeshBasicMaterial({ color: 0xa7f3d0 }));
    const reflectedGlow = new THREE.Mesh(
      glowGeo,
      new THREE.MeshBasicMaterial({
        color: 0x10b981,
        transparent: true,
        opacity: 0.38,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(incidentCore, incidentGlow, reflectedCore, reflectedGlow);

    // Glowing incidence spot on mirror surface
    const hitSpot = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 16, 16),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    hitSpot.position.set(0, beamY, 0.05);
    scene.add(hitSpot);

    // Virtual ray extension behind mirror (dashed)
    const virtRayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, beamY, 0),
      new THREE.Vector3(-1, beamY, -1),
    ]);
    const virtRayLine = new THREE.Line(
      virtRayGeo,
      new THREE.LineDashedMaterial({
        color: 0x34d399,
        dashSize: 0.14,
        gapSize: 0.12,
        transparent: true,
        opacity: 0.72,
      })
    );
    scene.add(virtRayLine);

    // Real luminous object A (+Z) & symmetric virtual image A' (-Z)
    const createOpticPin = (virtual: boolean) => {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: virtual ? 0x38bdf8 : 0xfbbf24,
        emissive: virtual ? 0x0284c7 : 0xd97706,
        emissiveIntensity: virtual ? 0.45 : 0.7,
        transparent: virtual,
        opacity: virtual ? 0.44 : 1.0,
        roughness: 0.28,
      });
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.72, 12), mat);
      stem.position.y = tableY + 0.36;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.24, 14), mat);
      tip.position.y = tableY + 0.84;
      g.add(stem, tip);
      return g;
    };

    const realObj = createOpticPin(false);
    const virtualImg = createOpticPin(true);
    scene.add(realObj, virtualImg);

    // Dashed symmetry line A -- A'
    const symGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(-1.35, tableY + 0.55, 1.0),
      new THREE.Vector3(-1.35, tableY + 0.55, -1.0),
    ]);
    const symLine = new THREE.Line(
      symGeo,
      new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.12, gapSize: 0.1 })
    );
    scene.add(symLine);

    // Periscope target detector (only visible in real mode at 90° reflection = 45° incidence)
    const targetSensorMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      emissive: 0x0f172a,
      emissiveIntensity: 0.4,
    });
    const targetSensor = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.12, 20), targetSensorMat);
    targetSensor.rotation.x = Math.PI / 2;
    targetSensor.position.set(1.7, beamY, 1.7);
    targetSensor.visible = isReal;
    scene.add(targetSensor);

    // Dynamic labels (scale.x >= 1.1)
    const lblAngles = createDynamicLabel('i = 40° · r = 40° · D = 100°', '#34d399');
    lblAngles.sprite.scale.set(2.35, 0.4, 1);
    lblAngles.sprite.position.set(0, tableY + 2.38, 0);
    const lblObj = createDynamicLabel('Objet A (25 cm)', '#fbbf24');
    lblObj.sprite.scale.set(1.65, 0.34, 1);
    const lblImg = createDynamicLabel("Image A' (25 cm)", '#38bdf8');
    lblImg.sprite.scale.set(1.65, 0.34, 1);
    scene.add(lblAngles.sprite, lblObj.sprite, lblImg.sprite);

    const hitPt = new THREE.Vector3(0, beamY, 0.05);
    const laserPt = new THREE.Vector3();
    const reflEnd = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0.4, 4.1, 6.2] as [number, number, number],
      targetPos: [0, 0.9, 0] as [number, number, number],
      update: (_dt: number, _elapsed: number, params: Record<string, number>, _playing: boolean) => {
        const iDeg = Math.max(10, Math.min(75, params.i ?? 40));
        const dObj = Math.max(10, Math.min(50, params.dObj ?? 25));
        const iRad = (iDeg * Math.PI) / 180;
        const D = 180 - 2 * iDeg;

        const armLen = 2.4;
        laserPt.set(-Math.sin(iRad) * armLen, beamY, Math.cos(iRad) * armLen);
        reflEnd.set(Math.sin(iRad) * armLen, beamY, Math.cos(iRad) * armLen);

        laserGroup.position.copy(laserPt);
        laserGroup.lookAt(hitPt);
        laserStand.position.set(laserPt.x, tableY + (beamY - tableY) / 2, laserPt.z);
        laserFoot.position.set(laserPt.x, tableY + 0.04, laserPt.z);

        setBeamBetween(incidentCore, laserPt, hitPt);
        setBeamBetween(incidentGlow, laserPt, hitPt);
        setBeamBetween(reflectedCore, hitPt, reflEnd);
        setBeamBetween(reflectedGlow, hitPt, reflEnd);

        const vPos = virtRayGeo.getAttribute('position') as THREE.BufferAttribute;
        vPos.setXYZ(0, 0, beamY, 0);
        vPos.setXYZ(1, -Math.sin(iRad) * 1.85, beamY, -Math.cos(iRad) * 1.85);
        vPos.needsUpdate = true;
        virtRayLine.computeLineDistances();

        const zObj = 0.45 + ((dObj - 10) / 40) * 1.45;
        const pinX = -1.35;
        realObj.position.set(pinX, 0, zObj);
        virtualImg.position.set(pinX, 0, -zObj);

        const sPos = symGeo.getAttribute('position') as THREE.BufferAttribute;
        sPos.setXYZ(0, pinX, tableY + 0.55, zObj);
        sPos.setXYZ(1, pinX, tableY + 0.55, -zObj);
        sPos.needsUpdate = true;
        symLine.computeLineDistances();

        lblObj.sprite.position.set(pinX, tableY + 1.25, zObj);
        lblImg.sprite.position.set(pinX, tableY + 1.25, -zObj);
        lblObj.setText(`Objet A (${dObj} cm)`, '#fbbf24');
        lblImg.setText(`Image A' (${dObj} cm)`, '#38bdf8');

        const inGoal = isReal && Math.abs(D - 90) < 0.5;
        if (isReal) {
          targetSensorMat.color.setHex(inGoal ? 0x22c55e : 0x475569);
          targetSensorMat.emissive.setHex(inGoal ? 0x16a34a : 0x0f172a);
          targetSensorMat.emissiveIntensity = inGoal ? 1.2 : 0.25;
        }
        lblAngles.setText(
          inGoal ? `PERISCOPE 90° OK · i=r=45° · D=90°` : `i = ${iDeg}° · r = ${iDeg}° · D = ${D}°`,
          inGoal ? '#4ade80' : '#34d399'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 5. LORENTZ CHARGED PARTICLE — Bobines de Helmholtz en cuivre, écran phosphore
  //    quadrillé, impact lumineux & trajectoire 3D luminescente
  // ==========================================================================
  const scene = createBaseLabScene();
  scene.add(createLabTable(9.2, 4.8));
  const tableY = 0.16;
  const planeY = tableY + 0.92;

  const chamberW = 5.4;
  const chamberH = 1.68;
  const chamberD = 3.4;
  const chamberCenterX = 0.35;

  // Translucent vacuum chamber glass
  const chamberGlass = new THREE.Mesh(
    new THREE.BoxGeometry(chamberW, chamberH, chamberD),
    createGlassMaterial(1.5, 0xbae6fd, 0.12)
  );
  chamberGlass.position.set(chamberCenterX, tableY + chamberH / 2 + 0.08, 0);
  scene.add(chamberGlass);

  // Anodized base plate under chamber
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.76, roughness: 0.3 });
  const botPlate = new THREE.Mesh(new THREE.BoxGeometry(chamberW + 0.18, 0.09, chamberD + 0.18), poleMat);
  botPlate.position.set(chamberCenterX, tableY + 0.045, 0);
  botPlate.receiveShadow = true;
  scene.add(botPlate);

  // Iconic Copper-Wound Helmholtz Coil Rings (top & bottom) around the magnetic chamber
  const copperTex = createCopperWindingTexture();
  textures.push(copperTex);
  const copperMat = new THREE.MeshStandardMaterial({
    map: copperTex,
    color: 0xf97316,
    metalness: 0.84,
    roughness: 0.26,
  });
  const bobbinMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    metalness: 0.8,
    roughness: 0.28,
  });

  const coilRadius = 2.15;
  const coilYs = [tableY + 0.2, tableY + chamberH + 0.08];
  coilYs.forEach((cy) => {
    // Copper-wound torus coil
    const coil = new THREE.Mesh(new THREE.TorusGeometry(coilRadius, 0.13, 18, 56), copperMat);
    coil.rotation.x = Math.PI / 2;
    coil.position.set(chamberCenterX, cy, 0);
    coil.castShadow = true;
    scene.add(coil);

    // Upper & lower machined aluminum bobbin flanges
    [-0.12, 0.12].forEach((fy) => {
      const flange = new THREE.Mesh(new THREE.TorusGeometry(coilRadius, 0.03, 10, 56), bobbinMat);
      flange.rotation.x = Math.PI / 2;
      flange.position.set(chamberCenterX, cy + fy, 0);
      scene.add(flange);
    });
  });

  // 4 vertical brass/aluminum spacer pillars linking Helmholtz coils
  const pillarMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.24 });
  [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((ang) => {
    const px = chamberCenterX + Math.cos(ang + Math.PI / 4) * coilRadius;
    const pz = Math.sin(ang + Math.PI / 4) * coilRadius;
    const pillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, coilYs[1] - coilYs[0], 12),
      pillarMat
    );
    pillar.position.set(px, (coilYs[0] + coilYs[1]) / 2, pz);
    pillar.castShadow = true;
    scene.add(pillar);
  });

  // Uniform vertical magnetic field B arrows (3 x 3 cyan arrows inside chamber)
  const bArrows: { arrow: ReturnType<typeof createVectorArrow>; x: number; z: number }[] = [];
  for (let ix = -1; ix <= 1; ix++) {
    for (let iz = -1; iz <= 1; iz++) {
      const a = createVectorArrow(0x22d3ee, 0.022, 0.062, 0.16);
      scene.add(a.group);
      bArrows.push({ arrow: a, x: chamberCenterX + ix * 1.4, z: iz * 1.0 });
    }
  }

  // Ion gun / accelerator on the left edge of the chamber
  const entryX = chamberCenterX - chamberW / 2;
  const entryZ = -1.25;
  const gun = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.22, 1.15, 20),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.8, roughness: 0.26 })
  );
  gun.rotation.z = Math.PI / 2;
  gun.position.set(entryX - 0.6, planeY, entryZ);
  gun.castShadow = true;
  scene.add(gun);

  // Phosphor Detector Screen with glowing calibration grid along left wall
  const phosphorTex = createPhosphorGridTexture();
  textures.push(phosphorTex);
  const detectorPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 0.72, 3.16),
    [
      new THREE.MeshStandardMaterial({
        map: phosphorTex,
        emissive: 0x16a34a,
        emissiveMap: phosphorTex,
        emissiveIntensity: 0.65,
        roughness: 0.3,
      }),
      poleMat,
      poleMat,
      poleMat,
      poleMat,
      poleMat,
    ]
  );
  detectorPlate.position.set(entryX - 0.05, planeY, 0.05);
  scene.add(detectorPlate);

  // Real-world spectrometer target zone on phosphor screen (R in [2.5, 3.2] cm)
  const rScale = 0.22;
  const targetMinZ = entryZ + 2 * 2.5 * rScale;
  const targetMaxZ = entryZ + 2 * 3.2 * rScale;
  const targetZoneMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.65,
    transparent: true,
    opacity: 0.72,
  });
  const targetZone = new THREE.Mesh(
    new THREE.BoxGeometry(0.05, 0.56, targetMaxZ - targetMinZ),
    targetZoneMat
  );
  targetZone.position.set(entryX + 0.04, planeY, (targetMinZ + targetMaxZ) / 2);
  targetZone.visible = isReal;
  scene.add(targetZone);

  // Luminous 3D particle trajectory curve (TubeGeometry updated only when params change)
  const trajMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.88,
  });
  const trajGlowMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.26,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
  let trajMesh: THREE.Mesh | null = null;
  let trajGlowMesh: THREE.Mesh | null = null;
  let lastTrajKey = '';

  const rebuildTrajectory = (R_vis: number, hexColor: number) => {
    const pts: THREE.Vector3[] = [];
    const centerZ = entryZ + R_vis;
    const segs = 48;
    for (let i = 0; i <= segs; i++) {
      const phi = -Math.PI / 2 + (i / segs) * Math.PI;
      const px = Math.min(chamberCenterX + chamberW / 2 - 0.08, entryX + Math.cos(phi) * R_vis);
      const pz = Math.min(chamberD / 2 - 0.08, centerZ + Math.sin(phi) * R_vis);
      pts.push(new THREE.Vector3(px, planeY, pz));
    }
    const curve = new THREE.CatmullRomCurve3(pts);

    if (trajMesh) {
      trajMesh.geometry.dispose();
      trajMesh.geometry = new THREE.TubeGeometry(curve, 56, 0.022, 8, false);
    } else {
      trajMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 56, 0.022, 8, false), trajMat);
      scene.add(trajMesh);
    }
    if (trajGlowMesh) {
      trajGlowMesh.geometry.dispose();
      trajGlowMesh.geometry = new THREE.TubeGeometry(curve, 56, 0.058, 8, false);
    } else {
      trajGlowMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 56, 0.058, 8, false), trajGlowMat);
      scene.add(trajGlowMesh);
    }
    trajMat.color.setHex(hexColor);
    trajGlowMat.color.setHex(hexColor);
  };

  // Animated glowing particle + velocity & Lorentz force vectors
  const particleMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.25,
    roughness: 0.15,
  });
  const particleMesh = new THREE.Mesh(new THREE.SphereGeometry(0.115, 20, 20), particleMat);
  scene.add(particleMesh);

  const velArrow = createVectorArrow(0x34d399, 0.024, 0.07, 0.16);
  const lorentzArrow = createVectorArrow(0xf43f5e, 0.024, 0.07, 0.16);
  scene.add(velArrow.group, lorentzArrow.group);

  // Phosphor glowing impact spot (bright core + soft pulsing halo)
  const impactGroup = new THREE.Group();
  const impactCore = new THREE.Mesh(
    new THREE.CircleGeometry(0.085, 20),
    new THREE.MeshBasicMaterial({ color: 0xfef08a, side: THREE.DoubleSide })
  );
  impactCore.rotation.y = Math.PI / 2;
  const impactHaloMat = new THREE.MeshBasicMaterial({
    color: 0x4ade80,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const impactHalo = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.24, 24), impactHaloMat);
  impactHalo.rotation.y = Math.PI / 2;
  impactHalo.position.x = 0.004;
  impactGroup.add(impactCore, impactHalo);
  scene.add(impactGroup);

  // Dynamic labels (scale.x >= 1.1)
  const lblMain = createDynamicLabel('Proton H+ · R = 2.09 cm', '#38bdf8');
  lblMain.sprite.scale.set(2.35, 0.4, 1);
  lblMain.sprite.position.set(chamberCenterX, tableY + chamberH + 0.72, 0);
  const lblB = createDynamicLabel('B = 0.20 T', '#22d3ee');
  lblB.sprite.scale.set(1.45, 0.34, 1);
  lblB.sprite.position.set(chamberCenterX + 1.95, tableY + chamberH + 0.38, -1.15);
  const lblImpact = createDynamicLabel('D = 2R = 4.18 cm', '#fbbf24');
  lblImpact.sprite.scale.set(1.85, 0.36, 1);
  scene.add(lblMain.sprite, lblB.sprite, lblImpact.sprite);

  let animU = 0;
  const partPos = new THREE.Vector3();
  const velDir = new THREE.Vector3();
  const forceDir = new THREE.Vector3();

  return {
    scene,
    cameraPos: [0.4, 4.4, 6.5] as [number, number, number],
    targetPos: [0.1, 0.95, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const vScale = Math.max(1, params.v ?? 4);
      const B = Math.max(0.05, params.B ?? 0.2);
      const pIdx = Math.round(params.particle ?? 0);
      const pMeta = LORENTZ_META[pIdx] ?? LORENTZ_META[0];

      const vSI = vScale * 1e5;
      const qSI = pMeta.qMult * E_CHARGE;
      const R_cm = ((pMeta.mass * vSI) / (qSI * B)) * 100;

      const R_vis = Math.min(2.45, Math.max(0.28, R_cm * rScale));
      const maxZ = entryZ + 2 * R_vis;
      const clampedEndZ = Math.min(chamberD / 2 - 0.1, maxZ);

      const bLen = 0.55 + (B / 0.5) * 0.85;
      bArrows.forEach(({ arrow, x, z }) => {
        arrow.setVector(new THREE.Vector3(x, tableY + 0.24, z), UP_VEC, bLen);
      });

      const trajKey = `${R_vis.toFixed(3)}_${pMeta.color}`;
      if (trajKey !== lastTrajKey) {
        lastTrajKey = trajKey;
        rebuildTrajectory(R_vis, pMeta.color);
      }

      particleMat.color.setHex(pMeta.color);
      particleMat.emissive.setHex(pMeta.color);

      if (playing) {
        animU = (animU + dt * (0.35 + vScale * 0.05)) % 1;
      }
      const centerZ = entryZ + R_vis;
      const phiNow = -Math.PI / 2 + animU * Math.PI;
      const curX = Math.min(chamberCenterX + chamberW / 2 - 0.08, entryX + Math.cos(phiNow) * R_vis);
      const curZ = Math.min(chamberD / 2 - 0.08, centerZ + Math.sin(phiNow) * R_vis);
      partPos.set(curX, planeY, curZ);
      particleMesh.position.copy(partPos);

      velDir.set(-Math.sin(phiNow), 0, Math.cos(phiNow));
      forceDir.set(-Math.cos(phiNow), 0, -Math.sin(phiNow));
      velArrow.setVector(partPos, velDir, 0.55);
      lorentzArrow.setVector(partPos, forceDir, 0.48);

      // Phosphor impact glow spot
      const hitsDetector = maxZ <= chamberD / 2 - 0.05;
      impactGroup.visible = hitsDetector;
      if (hitsDetector) {
        impactGroup.position.set(entryX + 0.03, planeY, clampedEndZ);
        const glowPulse = 1 + 0.16 * Math.sin(elapsed * 6.5);
        impactHalo.scale.setScalar(glowPulse);
      }

      const inGoal = isReal && pIdx === 0 && R_cm >= 2.5 && R_cm <= 3.2;
      if (isReal) {
        targetZoneMat.color.setHex(inGoal ? 0x22c55e : 0xf59e0b);
        targetZoneMat.emissive.setHex(inGoal ? 0x16a34a : 0xd97706);
        targetZoneMat.emissiveIntensity = inGoal ? 1.15 : 0.45;
      }

      lblMain.setText(
        inGoal
          ? `SPECTROMETRE OK · R = ${R_cm.toFixed(2)} cm`
          : `${pMeta.label} · R = ${R_cm.toFixed(2)} cm`,
        inGoal ? '#4ade80' : '#38bdf8'
      );
      lblB.setText(`B = ${B.toFixed(2)} T`, '#22d3ee');
      lblImpact.sprite.position.set(entryX - 0.15, planeY + 0.68, clampedEndZ);
      lblImpact.setText(`D = 2R = ${(2 * R_cm).toFixed(2)} cm`, '#fbbf24');
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
