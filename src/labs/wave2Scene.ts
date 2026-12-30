import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createTextSprite,
  createWire,
  disposeScene,
  makeSeeThrough,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';

/** Adds laboratory bench with warm wood surface overlay and brushed-aluminum trim */
function addRealisticLabBench(scene: THREE.Scene, width: number, depth: number, opacity = 1): void {
  scene.add(createLabTable(width, depth, opacity));
  const woodTex = createLabWoodTexture('#463223', '#291c12');
  const woodTop = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.08, 0.014, depth - 0.08),
    new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.54, metalness: 0.08 })
  );
  woodTop.position.y = 0.165;
  woodTop.receiveShadow = true;
  if (opacity < 1) makeSeeThrough(woodTop, opacity);
  scene.add(woodTop);

  const brushedTex = createBrushedMetalTexture('#94a3b8');
  const trimMat = new THREE.MeshStandardMaterial({
    map: brushedTex,
    color: 0xb8c4d4,
    metalness: 0.85,
    roughness: 0.22,
  });
  const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 0.06, 0.06), trimMat);
  frontTrim.position.set(0, 0.145, depth / 2 + 0.015);
  frontTrim.castShadow = true;
  frontTrim.receiveShadow = true;
  scene.add(frontTrim);
}

/** Places a soft ambient-occlusion contact shadow disc on the benchtop */
function addContactShadow(
  scene: THREE.Scene,
  x: number,
  z: number,
  radius: number,
  opacity = 0.4,
  y = 0.175
): void {
  const shadow = createSoftContactShadow(radius, opacity);
  shadow.position.set(x, y, z);
  scene.add(shadow);
}

/** Enables castShadow and receiveShadow on solid apparatus meshes across the scene */
function enableSceneApparatusShadows(scene: THREE.Scene): void {
  scene.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const gType = obj.geometry.type;
    if (gType === 'PlaneGeometry' || gType === 'CircleGeometry' || gType === 'RingGeometry') return;
    const mat = Array.isArray(obj.material) ? obj.material[0] : obj.material;
    if (mat instanceof THREE.ShaderMaterial || mat instanceof THREE.MeshBasicMaterial) return;
    if (mat instanceof THREE.Material && mat.transparent && mat.opacity < 0.55) {
      obj.receiveShadow = true;
      return;
    }
    obj.castShadow = true;
    obj.receiveShadow = true;
  });
}

const UP_VEC = new THREE.Vector3(0, 1, 0);
const G_ACCEL = 9.81;
const M_CUSO4_5H2O = 249.7; // g/mol (CuSO4·5H2O, exact match with wave2Labs)

// ============================================================================
// SHARED PROCEDURAL HELPERS
// ============================================================================

/** Wide live-updating label sprite (512px canvas with maxWidth guard so multi-value labels never clip) */
function createWideDynamicLabel(
  initialText: string,
  initialColor = '#e2e8f0',
  bg = 'rgba(11,16,32,0.92)'
): { sprite: THREE.Sprite; setText: (text: string, color?: string) => void } {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 76;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);

  let lastText = '';
  let lastColor = '';

  const draw = (text: string, color = initialColor) => {
    if (text === lastText && color === lastColor) return;
    lastText = text;
    lastColor = color;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(6, 8, 500, 60, 14);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.8;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = 'bold 26px Inter, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 39, 476);
    tex.needsUpdate = true;
  };

  draw(initialText, initialColor);
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(2.35, 0.38, 1);
  return { sprite, setText: draw };
}

/** 3D vector arrow whose shaft scales cleanly without distorting the arrowhead */
function createVectorArrow(
  color: number,
  shaftRadius = 0.042,
  headRadius = 0.115,
  headLength = 0.27
): {
  group: THREE.Group;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.28,
    metalness: 0.15,
  });

  const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 12);
  shaftGeo.translate(0, 0.5, 0);
  const shaft = new THREE.Mesh(shaftGeo, mat);

  const headGeo = new THREE.ConeGeometry(headRadius, headLength, 14);
  headGeo.translate(0, headLength / 2, 0);
  const head = new THREE.Mesh(headGeo, mat);

  group.add(shaft, head);
  addHiddenArrowGhost(group);

  const tmpDir = new THREE.Vector3();
  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => {
    if (length < 0.06 || dir.lengthSq() < 1e-8) {
      group.visible = false;
      return;
    }
    group.visible = true;
    group.position.copy(origin);
    tmpDir.copy(dir).normalize();
    group.quaternion.setFromUnitVectors(UP_VEC, tmpDir);

    const shaftLen = Math.max(0.04, length - headLength);
    shaft.scale.set(1, shaftLen, 1);
    head.position.set(0, shaftLen, 0);
  };

  return { group, setVector };
}

/** Realistic laboratory digital electronic balance with brushed pan & live LCD readout */
function createDigitalBalance(
  position: [number, number, number],
  title = 'BALANCE 0.1 g'
): {
  group: THREE.Group;
  panTopY: number;
  setReading: (valueStr: string, accent?: string) => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  // Dark housing body
  const baseMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.35 });
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.26, 1.48), baseMat);
  body.position.y = 0.13;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Sloped front panel
  const frontSlope = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.24, 0.34),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.3 })
  );
  frontSlope.position.set(0, 0.13, 0.72);
  frontSlope.rotation.x = -0.35;
  group.add(frontSlope);

  // LCD canvas screen
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.21), new THREE.MeshBasicMaterial({ map: tex }));
  lcd.position.set(-0.14, 0.165, 0.885);
  lcd.rotation.x = -0.35;
  group.add(lcd);

  // Tare / On buttons
  const btnGeo = new THREE.CylinderGeometry(0.045, 0.045, 0.03, 12);
  const tareBtn = new THREE.Mesh(btnGeo, new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35 }));
  tareBtn.rotation.x = Math.PI / 2 - 0.35;
  tareBtn.position.set(0.55, 0.17, 0.87);
  const pwrBtn = new THREE.Mesh(btnGeo, new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.35 }));
  pwrBtn.rotation.x = Math.PI / 2 - 0.35;
  pwrBtn.position.set(0.55, 0.08, 0.91);
  group.add(tareBtn, pwrBtn);

  // Pedestal & stainless weighing pan
  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.22, 0.09, 18),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.3 })
  );
  stem.position.set(0, 0.295, -0.06);
  group.add(stem);

  const pan = new THREE.Mesh(
    new THREE.CylinderGeometry(0.62, 0.6, 0.06, 28),
    new THREE.MeshStandardMaterial({
      map: createBrushedMetalTexture('#dbeafe'),
      color: 0xe2e8f0,
      metalness: 0.88,
      roughness: 0.18,
    })
  );
  pan.position.set(0, 0.35, -0.06);
  pan.castShadow = true;
  pan.receiveShadow = true;
  group.add(pan);

  let lastStr = '';
  const setReading = (valueStr: string, accent = '#4ade80') => {
    if (valueStr === lastStr) return;
    lastStr = valueStr;
    ctx.fillStyle = '#061510';
    ctx.fillRect(0, 0, 256, 96);
    ctx.strokeStyle = '#15803d';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 92);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 16px Inter, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(title, 12, 22);
    ctx.fillStyle = accent;
    ctx.font = 'bold 40px JetBrains Mono, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(valueStr, 242, 74);
    tex.needsUpdate = true;
  };
  setReading('0.0 g');

  return { group, panTopY: position[1] + 0.38, setReading };
}

/** Procedural starry night sky background for astronomical real-world mode */
function createStarfield(count = 520, radius = 38): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const palette = [
    new THREE.Color(0xf8fafc),
    new THREE.Color(0xbae6fd),
    new THREE.Color(0xfef08a),
    new THREE.Color(0xe0f2fe),
  ];
  for (let i = 0; i < count; i++) {
    // Deterministic pseudo-random distribution
    const u = ((i * 2654435761) % 10000) / 10000;
    const v = ((i * 1597334677) % 10000) / 10000;
    const theta = u * Math.PI * 2;
    const phi = Math.acos(2 * v - 1);
    const r = radius * (0.78 + 0.22 * ((i * 7919) % 100) / 100);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = Math.abs(r * Math.cos(phi)) + 1.2;
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const col = palette[i % palette.length];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  const mat = new THREE.PointsMaterial({
    size: 0.16,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true,
  });
  return new THREE.Points(geo, mat);
}

/** Procedural Sun granulation texture */
function createSunTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, '#fef08a');
  grad.addColorStop(0.5, '#f59e0b');
  grad.addColorStop(1, '#ea580c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 160; i++) {
    const x = ((i * 97) % 512);
    const y = ((i * 53) % 256);
    const r = 8 + (i % 18);
    ctx.fillStyle = i % 2 === 0 ? 'rgba(254, 249, 195, 0.34)' : 'rgba(220, 38, 38, 0.24)';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/** Procedural Earth texture for eclipse real mode */
function createEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const ocean = ctx.createLinearGradient(0, 0, 0, 256);
  ocean.addColorStop(0, '#0c2340');
  ocean.addColorStop(0.5, '#0369a1');
  ocean.addColorStop(1, '#0c2340');
  ctx.fillStyle = ocean;
  ctx.fillRect(0, 0, 512, 256);

  const drawContinent = (pts: [number, number][], color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    pts.forEach(([x, y], idx) => (idx === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
    ctx.closePath();
    ctx.fill();
  };
  // Stylized Africa + Europe + Eurasia + Americas
  drawContinent(
    [
      [230, 96],
      [284, 96],
      [295, 134],
      [274, 198],
      [252, 200],
      [240, 152],
      [220, 128],
    ],
    '#22c55e'
  );
  drawContinent(
    [
      [228, 92],
      [285, 86],
      [295, 58],
      [250, 52],
      [224, 70],
    ],
    '#16a34a'
  );
  drawContinent(
    [
      [295, 54],
      [410, 58],
      [428, 118],
      [370, 138],
      [310, 118],
    ],
    '#4ade80'
  );
  drawContinent(
    [
      [74, 52],
      [148, 56],
      [135, 116],
      [112, 126],
      [82, 92],
    ],
    '#22c55e'
  );
  drawContinent(
    [
      [124, 128],
      [164, 140],
      [152, 208],
      [132, 204],
      [118, 160],
    ],
    '#16a34a'
  );
  // Sahara ochre accent
  drawContinent(
    [
      [224, 102],
      [282, 102],
      [284, 126],
      [224, 124],
    ],
    '#ca8a04'
  );
  // Polar ice caps
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 512, 18);
  ctx.fillRect(0, 238, 512, 18);
  // Clouds
  ctx.fillStyle = 'rgba(248, 250, 252, 0.25)';
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.ellipse((i * 73 + 25) % 512, 42 + ((i * 39) % 172), 28, 7, 0.15, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  return tex;
}

/** Procedural projection screen texture (lab calibration rings or lunar craters in real mode) */
function createProjectionScreenTexture(isReal: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = isReal ? '#d6d3d1' : '#f8fafc';
  ctx.fillRect(0, 0, 512, 512);

  if (isReal) {
    // Lunar regolith texture for lunar eclipse screen
    for (let i = 0; i < 65; i++) {
      const x = (i * 89 + 41) % 512;
      const y = (i * 61 + 29) % 512;
      const r = 8 + (i % 24);
      ctx.fillStyle = i % 3 === 0 ? 'rgba(120,113,108,0.22)' : 'rgba(168,162,158,0.18)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  } else {
    // Concentric radius target grid on lab screen
    ctx.strokeStyle = 'rgba(100,116,139,0.28)';
    ctx.lineWidth = 1.5;
    for (let r = 40; r <= 220; r += 40) {
      ctx.beginPath();
      ctx.arc(256, 256, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(100,116,139,0.38)';
    ctx.beginPath();
    ctx.moveTo(0, 256);
    ctx.lineTo(512, 256);
    ctx.moveTo(256, 0);
    ctx.lineTo(256, 512);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural radial glow texture for Sun corona / lamp halo */
function createGlowSpriteTexture(innerColor: string, outerColor: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 124);
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.35, outerColor);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

/** Procedural graduated cylinder scale texture (0 to maxVol mL) */
function createCylinderScaleTexture(maxVol = 250): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 512);

  // Draw ticks on the front strip (centered around u = 0.5)
  ctx.strokeStyle = 'rgba(241, 245, 249, 0.92)';
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 20px JetBrains Mono, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const padBot = 24;
  const padTop = 36;
  const usableH = 512 - padBot - padTop;
  const step = maxVol <= 300 ? 5 : 10;
  const majorStep = maxVol <= 300 ? 50 : 100;
  const midStep = majorStep / 2;
  for (let v = 0; v <= maxVol; v += step) {
    const frac = v / maxVol;
    const y = 512 - padBot - frac * usableH;
    const isMajor = v % majorStep === 0;
    const isMid = v % midStep === 0;
    const w = isMajor ? 52 : isMid ? 34 : 18;
    ctx.lineWidth = isMajor ? 3 : isMid ? 2 : 1.3;
    ctx.beginPath();
    ctx.moveTo(212, y);
    ctx.lineTo(212 + w, y);
    ctx.stroke();
    if (isMajor && v > 0) {
      ctx.fillText(`${v} mL`, 270, y);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural wood grain texture for Bois specimen */
function createWoodTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#92400e';
  ctx.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 6) {
    ctx.strokeStyle = y % 12 === 0 ? 'rgba(69, 26, 3, 0.45)' : 'rgba(180, 83, 9, 0.35)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(85, y + Math.sin(y * 0.1) * 5, 170, y - Math.cos(y * 0.08) * 5, 256, y);
    ctx.stroke();
  }
  return new THREE.CanvasTexture(canvas);
}

/** Stylized Archimedes crown 3D mesh group sharing a single updatable material */
function createCrownGroup(mat: THREE.MeshStandardMaterial): THREE.Group {
  const group = new THREE.Group();
  const baseBand = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.27, 0.22, 24, 1, true), mat);
  baseBand.position.y = -0.11;
  const baseBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.06, 24), mat);
  baseBottom.position.y = -0.21;
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.036, 10, 24), mat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.0;
  group.add(baseBand, baseBottom, rim);

  const gemMat = new THREE.MeshStandardMaterial({
    color: 0xe11d48,
    emissive: 0x9f1239,
    emissiveIntensity: 0.45,
    roughness: 0.15,
    metalness: 0.3,
  });
  const spikes = 6;
  for (let i = 0; i < spikes; i++) {
    const ang = (i / spikes) * Math.PI * 2;
    const spike = new THREE.Mesh(new THREE.ConeGeometry(0.085, 0.28, 6), mat);
    spike.position.set(Math.cos(ang) * 0.29, 0.14, Math.sin(ang) * 0.29);
    spike.rotation.z = -Math.cos(ang) * 0.16;
    spike.rotation.x = Math.sin(ang) * 0.16;
    const pearl = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), i % 2 === 0 ? mat : gemMat);
    pearl.position.set(Math.cos(ang) * 0.31, 0.28, Math.sin(ang) * 0.31);
    group.add(spike, pearl);
  }
  return group;
}

/** Universal pH indicator color interpolation (0..14) */
function phToHex(pH: number): number {
  const stops: [number, number][] = [
    [0.0, 0xb91c1c], // strong acid crimson
    [1.5, 0xef4444], // bright red
    [3.0, 0xf97316], // orange
    [4.5, 0xfbbf24], // amber-yellow
    [5.8, 0xeab308], // yellow
    [6.5, 0x84cc16], // yellow-green
    [7.0, 0x22c55e], // neutral emerald green
    [8.0, 0x14b8a6], // teal
    [9.2, 0x0ea5e9], // sky blue
    [10.5, 0x2563eb], // royal blue
    [12.0, 0x4f46e5], // indigo
    [14.0, 0x7c3aed], // strong base violet
  ];
  const clamped = THREE.MathUtils.clamp(pH, 0, 14);
  const c1 = new THREE.Color();
  const c2 = new THREE.Color();
  for (let i = 0; i < stops.length - 1; i++) {
    const [pA, hexA] = stops[i];
    const [pB, hexB] = stops[i + 1];
    if (clamped >= pA && clamped <= pB) {
      const t = (clamped - pA) / Math.max(pB - pA, 1e-6);
      c1.setHex(hexA);
      c2.setHex(hexB);
      c1.lerp(c2, t);
      return c1.getHex();
    }
  }
  return 0x22c55e;
}

/** Procedural universal pH color chart reference card (1..14) */
function createPhScaleCardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 512, 160);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 508, 156);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 20px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('ÉCHELLE UNIVERSELLE DE pH (1 → 14)', 256, 28);

  const bw = 32;
  const startX = 32;
  for (let i = 1; i <= 14; i++) {
    const hex = phToHex(i);
    ctx.fillStyle = `#${hex.toString(16).padStart(6, '0')}`;
    ctx.fillRect(startX + (i - 1) * bw, 46, bw - 3, 66);
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 16px JetBrains Mono, monospace';
    ctx.fillText(String(i), startX + (i - 1) * bw + (bw - 3) / 2, 134);
  }
  return new THREE.CanvasTexture(canvas);
}

/** Procedural GHS05 Corrosive Warning Sign texture */
function createCorrosiveSignTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // Red diamond hazard border
  ctx.save();
  ctx.translate(128, 114);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(-74, -74, 148, 148);
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 16;
  ctx.strokeRect(-74, -74, 148, 148);
  ctx.restore();

  // Simplified GHS05 corrosive symbol (test tubes pouring drops onto bar & hand)
  ctx.fillStyle = '#0f172a';
  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 5;
  // Left tube
  ctx.save();
  ctx.translate(96, 80);
  ctx.rotate(-0.65);
  ctx.strokeRect(-14, -7, 32, 14);
  ctx.restore();
  // Right tube
  ctx.save();
  ctx.translate(160, 80);
  ctx.rotate(0.65);
  ctx.strokeRect(-18, -7, 32, 14);
  ctx.restore();
  // Drops
  ctx.fillStyle = '#dc2626';
  ctx.beginPath();
  ctx.arc(92, 108, 4.5, 0, Math.PI * 2);
  ctx.arc(164, 108, 4.5, 0, Math.PI * 2);
  ctx.fill();
  // Corroded metal bar & stylized hand block
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(68, 128, 48, 14);
  ctx.fillRect(140, 128, 46, 14);
  // Exclamation label at bottom
  ctx.fillStyle = '#dc2626';
  ctx.fillRect(28, 214, 200, 34);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 22px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⚠ CORROSIF !', 128, 232);

  return new THREE.CanvasTexture(canvas);
}

/** Procedural vertical centimeter ruler texture for Hooke's law */
function createVerticalRulerTexture(maxCm = 40): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 160, 0);
  grad.addColorStop(0, '#f8fafc');
  grad.addColorStop(0.5, '#e2e8f0');
  grad.addColorStop(1, '#cbd5e1');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 160, 1024);

  ctx.strokeStyle = '#0f172a';
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 24px JetBrains Mono, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  const topPad = 48;
  const botPad = 48;
  const span = 1024 - topPad - botPad;

  for (let cm = 0; cm <= maxCm; cm++) {
    const y = topPad + (cm / maxCm) * span;
    const isMajor = cm % 5 === 0;
    const tickW = isMajor ? 56 : 28;
    ctx.lineWidth = isMajor ? 3.5 : 1.8;
    ctx.beginPath();
    ctx.moveTo(160, y);
    ctx.lineTo(160 - tickW, y);
    ctx.stroke();
    if (isMajor) {
      ctx.fillText(`${cm}`, 24, y);
    }
  }
  ctx.fillStyle = '#0284c7';
  ctx.font = 'bold 22px Inter, sans-serif';
  ctx.fillText('cm', 24, 22);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural calibrated spring-scale (peson) face texture for Hooke real mode */
function createDynamometerFaceTexture(maxN = 20): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 180;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 180, 512);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(82, 34, 16, 444); // center slot

  ctx.strokeStyle = '#0f172a';
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 20px JetBrains Mono, monospace';
  ctx.textBaseline = 'middle';

  for (let n = 0; n <= maxN; n++) {
    const y = 44 + (n / maxN) * 424;
    const isMajor = n % 5 === 0;
    const w = isMajor ? 34 : 18;
    ctx.lineWidth = isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(80, y);
    ctx.lineTo(80 - w, y);
    ctx.moveTo(100, y);
    ctx.lineTo(100 + w, y);
    ctx.stroke();
    if (isMajor) {
      ctx.textAlign = 'right';
      ctx.fillText(`${n}`, 42, y);
      ctx.textAlign = 'left';
      ctx.fillText('N', 138, y);
    }
  }
  return new THREE.CanvasTexture(canvas);
}

/** Build a realistic 3D metallic helical spring geometry of given vertical span (0 down to -length) */
function buildHelicalSpringGeometry(length: number, radius = 0.2, turns = 13, wireRadius = 0.026): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const topHook = 0.14;
  const botHook = 0.14;
  const coilLen = Math.max(0.24, length - topHook - botHook);
  pts.push(new THREE.Vector3(0, 0, 0));
  pts.push(new THREE.Vector3(0, -topHook * 0.7, 0));
  const steps = turns * 12;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const ang = u * turns * Math.PI * 2;
    const taper = i < 4 ? i / 4 : i > steps - 4 ? (steps - i) / 4 : 1;
    const r = radius * taper;
    pts.push(new THREE.Vector3(Math.cos(ang) * r, -topHook - u * coilLen, Math.sin(ang) * r));
  }
  pts.push(new THREE.Vector3(0, -length + botHook * 0.3, 0));
  pts.push(new THREE.Vector3(0, -length, 0));
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, Math.min(220, steps + 24), wireRadius, 8, false);
}

/** Radius profile r(y) of a realistic conical volumetric flask (fiole jaugée), height 0..2.75 */
function flaskInnerRadius(y: number): number {
  if (y <= 0.04) return 0.78;
  if (y <= 0.22) {
    // Rounded bottom heel
    const t = (y - 0.04) / 0.18;
    return 0.78 + Math.sin(t * Math.PI * 0.5) * 0.14;
  }
  if (y <= 1.25) {
    // Conical/pear body tapering smoothly to narrow neck
    const t = (y - 0.22) / 1.03;
    const ease = t * t * (3 - 2 * t);
    return THREE.MathUtils.lerp(0.92, 0.155, ease);
  }
  if (y <= 2.65) {
    // Long slender calibrated neck
    return 0.155;
  }
  // Flared top lip
  const t = (y - 2.65) / 0.14;
  return 0.155 + t * 0.055;
}

/** Build outer glass volumetric flask LatheGeometry */
function buildVolumetricFlaskGlassGeometry(): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0), new THREE.Vector2(0.81, 0)];
  const steps = 42;
  for (let i = 0; i <= steps; i++) {
    const y = (i / steps) * 2.79;
    pts.push(new THREE.Vector2(flaskInnerRadius(y) + 0.032, y));
  }
  return new THREE.LatheGeometry(pts, 36);
}

/** Build internal liquid LatheGeometry inside volumetric flask up to height fillY */
function buildVolumetricLiquidGeometry(fillY: number): THREE.LatheGeometry {
  const h = THREE.MathUtils.clamp(fillY, 0.18, 2.25);
  const pts: THREE.Vector2[] = [new THREE.Vector2(0, 0.03)];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const y = 0.03 + (i / steps) * (h - 0.03);
    pts.push(new THREE.Vector2(Math.max(0.02, flaskInnerRadius(y) - 0.012), y));
  }
  pts.push(new THREE.Vector2(0, h));
  return new THREE.LatheGeometry(pts, 32);
}

/** Material catalog for density-buoyancy (supports both 0..5 select indices and direct rho values) */
interface DensityMaterialSpec {
  name: string;
  rho: number; // g/cm³
  color: number;
  metalness: number;
  roughness: number;
  transparent?: boolean;
  opacity?: number;
  isWood?: boolean;
}

const DENSITY_MATERIALS: DensityMaterialSpec[] = [
  { name: 'Bois', rho: 0.65, color: 0x92400e, metalness: 0.04, roughness: 0.82, isWood: true },
  { name: 'Glace', rho: 0.92, color: 0xbae6fd, metalness: 0.08, roughness: 0.12, transparent: true, opacity: 0.78 },
  { name: 'Aluminium', rho: 2.7, color: 0xcbd5e1, metalness: 0.85, roughness: 0.24 },
  { name: 'Fer', rho: 7.87, color: 0x64748b, metalness: 0.88, roughness: 0.34 },
  { name: 'Cuivre', rho: 8.96, color: 0xd97706, metalness: 0.88, roughness: 0.22 },
  { name: 'Or', rho: 19.3, color: 0xfacc15, metalness: 0.96, roughness: 0.13 },
];

function resolveDensityMaterial(val: number): DensityMaterialSpec {
  // Support 0..5 discrete indices
  if (Number.isInteger(val) && val >= 0 && val < DENSITY_MATERIALS.length) {
    return DENSITY_MATERIALS[val];
  }
  // Support direct density value in g/cm³
  const rho = Math.max(0.1, val);
  let best = DENSITY_MATERIALS[0];
  let bestDiff = Math.abs(rho - best.rho);
  for (const m of DENSITY_MATERIALS) {
    const d = Math.abs(rho - m.rho);
    if (d < bestDiff) {
      bestDiff = d;
      best = m;
    }
  }
  return { ...best, rho };
}

/** Sample catalog for solutions-ph-scale (supports both 0..5/6 indices and direct pH0 values) */
interface PhSampleSpec {
  name: string;
  shortLabel: string;
  pH0: number;
  bottleColor: number;
  labelBg: string;
  labelFg: string;
}

const PH_SAMPLES: PhSampleSpec[] = [
  { name: 'Jus de citron', shortLabel: 'CITRON', pH0: 2.4, bottleColor: 0xeab308, labelBg: '#facc15', labelFg: '#422006' },
  { name: 'Vinaigre', shortLabel: 'VINAIGRE', pH0: 3.0, bottleColor: 0xd97706, labelBg: '#fef3c7', labelFg: '#92400e' },
  { name: 'Eau pure', shortLabel: 'EAU PURE', pH0: 7.0, bottleColor: 0x38bdf8, labelBg: '#e0f2fe', labelFg: '#0369a1' },
  { name: 'Eau de mer', shortLabel: 'EAU DE MER', pH0: 8.2, bottleColor: 0x0d9488, labelBg: '#ccfbf1', labelFg: '#115e59' },
  { name: 'Eau de Javel', shortLabel: 'JAVEL', pH0: 11.5, bottleColor: 0x0284c7, labelBg: '#fef08a', labelFg: '#1e3a8a' },
  { name: 'Soude (NaOH)', shortLabel: 'SOUDE NaOH', pH0: 13.0, bottleColor: 0x4c1d95, labelBg: '#7c3aed', labelFg: '#ffffff' },
];

function resolvePhSample(val: number): PhSampleSpec {
  if (Number.isInteger(val) && val >= 0 && val < PH_SAMPLES.length) {
    return PH_SAMPLES[val];
  }
  const pH0 = THREE.MathUtils.clamp(val, 0.5, 13.8);
  if (pH0 < 2.7) return { ...PH_SAMPLES[0], pH0 };
  if (pH0 < 5.5) return { ...PH_SAMPLES[1], pH0 };
  if (pH0 <= 7.5) return { ...PH_SAMPLES[2], pH0 };
  if (pH0 < 10.0) return { ...PH_SAMPLES[3], pH0 };
  if (pH0 < 12.2) return { ...PH_SAMPLES[4], pH0 };
  return { ...PH_SAMPLES[5], pH0 };
}

/** Compute diluted pH approaching 7.0 (exact match with wave2Labs) */
function computeDilutedPh(pH0: number, dilution: number): number {
  const d = Math.max(1, dilution);
  if (pH0 < 7) {
    return Math.min(6.95, pH0 + Math.log10(d));
  }
  if (pH0 > 7) {
    return Math.max(7.05, pH0 - Math.log10(d));
  }
  return 7.0;
}

// ============================================================================
// MAIN FACTORY: 6 WAVE-2 3D SCENES
// ============================================================================

export function createWave2Scene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // --------------------------------------------------------------------------
  // 1. LIGHT-SHADOWS — Banc optique, propagation rectiligne, Thalès & Éclipses
  // --------------------------------------------------------------------------
  if (labId === 'light-shadows') {
    const y0 = 1.8;

    if (isReal) {
      // Deep space background & starfield for astronomical eclipse mode
      scene.background = new THREE.Color(0x030712);
      scene.fog = new THREE.Fog(0x030712, 24, 58);
      scene.add(createStarfield(550, 36));
    }

    // Dark anodized optical bench (subtle orbital rail in real mode)
    const benchCanvas = document.createElement('canvas');
    benchCanvas.width = 512;
    benchCanvas.height = 64;
    const bCtx = benchCanvas.getContext('2d')!;
    bCtx.fillStyle = isReal ? '#0f172a' : '#1e293b';
    bCtx.fillRect(0, 0, 512, 64);
    bCtx.strokeStyle = isReal ? 'rgba(56,189,248,0.35)' : 'rgba(226,232,240,0.45)';
    for (let i = 0; i <= 64; i++) {
      const x = (i / 64) * 512;
      const h = i % 8 === 0 ? 28 : i % 4 === 0 ? 18 : 10;
      bCtx.beginPath();
      bCtx.moveTo(x, 0);
      bCtx.lineTo(x, h);
      bCtx.stroke();
    }
    const benchTex = new THREE.CanvasTexture(benchCanvas);
    const benchRail = new THREE.Mesh(
      new THREE.BoxGeometry(10.6, 0.24, 0.85),
      new THREE.MeshStandardMaterial({
        map: benchTex,
        color: isReal ? 0x1e293b : 0x334155,
        metalness: 0.65,
        roughness: 0.35,
      })
    );
    benchRail.position.set(0, 0.12, 0);
    benchRail.receiveShadow = true;
    scene.add(benchRail);

    // Optical axis dashed line
    const axisLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-4.6, y0, 0),
        new THREE.Vector3(4.6, y0, 0),
      ]),
      new THREE.LineDashedMaterial({ color: 0x64748b, dashSize: 0.18, gapSize: 0.12 })
    );
    axisLine.computeLineDistances();
    scene.add(axisLine);

    // Left: Point Light Source (Lab) OR Glowing Sun (Real)
    const sourceGroup = new THREE.Group();
    const xSource = -4.05;
    sourceGroup.position.set(xSource, 0, 0);

    let sunMesh: THREE.Mesh | null = null;
    if (isReal) {
      const sunTex = createSunTexture();
      sunMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.56, 28, 28),
        new THREE.MeshBasicMaterial({ map: sunTex })
      );
      sunMesh.position.y = y0;
      sourceGroup.add(sunMesh);

      const corona = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowSpriteTexture('rgba(254,249,195,0.95)', 'rgba(249,115,22,0.45)'),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      corona.position.y = y0;
      corona.scale.set(2.35, 2.35, 1);
      sourceGroup.add(corona);

      const sunLabel = createTextSprite('Soleil (Source S)', '#fde047', 'rgba(120,53,15,0.85)');
      sunLabel.position.set(0, y0 + 1.02, 0);
      sourceGroup.add(sunLabel);
    } else {
      // Optical rider + lamp post + dark anodized housing + glowing filament aperture
      const rider = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.24, 0.94),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6, roughness: 0.4 })
      );
      rider.position.y = 0.26;
      const rod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, y0 - 0.45, 12),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 })
      );
      rod.position.y = 0.35 + (y0 - 0.45) / 2;
      const housing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.28, 0.65, 20),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.45 })
      );
      housing.rotation.z = Math.PI / 2;
      housing.position.set(-0.22, y0, 0);
      const aperture = new THREE.Mesh(
        new THREE.SphereGeometry(0.11, 18, 18),
        new THREE.MeshStandardMaterial({
          color: 0xfef9c3,
          emissive: 0xfde047,
          emissiveIntensity: 2.2,
          roughness: 0.1,
        })
      );
      aperture.position.set(0.0, y0, 0);
      const halo = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: createGlowSpriteTexture('rgba(254,249,195,0.9)', 'rgba(250,204,21,0.3)'),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        })
      );
      halo.position.set(0.04, y0, 0);
      halo.scale.set(0.85, 0.85, 1);
      sourceGroup.add(rider, rod, housing, aperture, halo);

      const sLabel = createTextSprite('Source S', '#fde047');
      sLabel.scale.set(1.1, 0.3, 1);
      sLabel.position.set(-0.1, y0 + 0.65, 0);
      sourceGroup.add(sLabel);
    }

    const sourceLight = new THREE.PointLight(0xfef08a, isReal ? 3.2 : 2.2, 14);
    sourceLight.position.set(0.15, y0, 0);
    sourceGroup.add(sourceLight);
    scene.add(sourceGroup);

    // Middle: Opaque Sphere (Lab) OR Earth (Real)
    const objGroup = new THREE.Group();
    const objRider = new THREE.Mesh(
      new THREE.BoxGeometry(0.5, 0.24, 0.94),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.6, roughness: 0.4 })
    );
    objRider.position.y = 0.26;
    const objRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, y0 - 0.35, 10),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 })
    );
    objRod.position.y = 0.35 + (y0 - 0.35) / 2;
    if (!isReal) {
      objGroup.add(objRider, objRod);
    }

    const sphereMat = isReal
      ? new THREE.MeshStandardMaterial({
          map: createEarthTexture(),
          roughness: 0.65,
          metalness: 0.05,
        })
      : new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          roughness: 0.48,
          metalness: 0.25,
        });
    const obstacleSphere = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), sphereMat);
    obstacleSphere.position.y = y0;
    obstacleSphere.castShadow = true;
    objGroup.add(obstacleSphere);

    // Back hemisphere dark cap visually highlighting "ombre propre" (self-shadow)
    const selfShadowCap = new THREE.Mesh(
      new THREE.SphereGeometry(1.015, 28, 28, -Math.PI / 2, Math.PI, 0, Math.PI),
      new THREE.MeshBasicMaterial({ color: 0x020617, transparent: true, opacity: 0.72 })
    );
    selfShadowCap.position.y = y0;
    objGroup.add(selfShadowCap);

    const objLabel = createTextSprite(isReal ? 'Terre (Obstacle)' : 'Objet opaque', '#38bdf8');
    objLabel.scale.set(1.3, 0.32, 1);
    objLabel.position.set(0, y0 + 0.95, 0);
    objGroup.add(objLabel);
    scene.add(objGroup);

    // Right: Vertical Projection Screen + Dynamic Cast Shadow Disc
    const screenGroup = new THREE.Group();
    const screenSize = 3.3;
    const screenTex = createProjectionScreenTexture(isReal);
    const screenFaceMat = new THREE.MeshStandardMaterial({
      map: screenTex,
      roughness: 0.9,
      metalness: 0.02,
    });
    const screenSideMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.45 });
    const screenBoard = new THREE.Mesh(new THREE.BoxGeometry(0.1, screenSize, screenSize), [
      screenFaceMat, // +X translucent back face (visible from 3/4 right camera)
      screenFaceMat, // -X face facing the light source
      screenSideMat,
      screenSideMat,
      screenSideMat,
      screenSideMat,
    ]);
    screenBoard.position.y = y0;
    screenBoard.receiveShadow = true;
    screenGroup.add(screenBoard);

    // Metallic screen frame
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.35 });
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, screenSize + 0.16), frameMat);
    topBar.position.y = y0 + screenSize / 2 + 0.04;
    const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, screenSize + 0.16), frameMat);
    botBar.position.y = y0 - screenSize / 2 - 0.04;
    const scrRider = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.24, 0.98), frameMat);
    scrRider.position.y = 0.26;
    screenGroup.add(topBar, botBar, scrRider);

    // Crisp black cast shadow disc (Ombre portée) visible on both faces of the translucent screen
    const shadowDiscMat = new THREE.MeshBasicMaterial({ color: 0x020617, side: THREE.DoubleSide });
    const shadowDisc = new THREE.Mesh(new THREE.CircleGeometry(1, 48), shadowDiscMat);
    shadowDisc.rotation.y = -Math.PI / 2;
    shadowDisc.position.set(-0.056, y0, 0);
    const shadowDiscBack = new THREE.Mesh(new THREE.CircleGeometry(1, 48), shadowDiscMat);
    shadowDiscBack.rotation.y = Math.PI / 2;
    shadowDiscBack.position.set(0.056, y0, 0);
    screenGroup.add(shadowDisc, shadowDiscBack);

    // Subtle soft ring around cast shadow edge for optical polish
    const shadowRimMat = new THREE.MeshBasicMaterial({
      color: 0x0f172a,
      transparent: true,
      opacity: 0.38,
      side: THREE.DoubleSide,
    });
    const shadowRim = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.07, 48), shadowRimMat);
    shadowRim.rotation.y = -Math.PI / 2;
    shadowRim.position.set(-0.055, y0, 0);
    const shadowRimBack = new THREE.Mesh(new THREE.RingGeometry(0.98, 1.07, 48), shadowRimMat);
    shadowRimBack.rotation.y = Math.PI / 2;
    shadowRimBack.position.set(0.055, y0, 0);
    screenGroup.add(shadowRim, shadowRimBack);

    const screenTitle = createTextSprite(isReal ? 'Lune / Écran d’éclipse' : 'Écran (Ombre portée)', '#e2e8f0');
    screenTitle.position.set(0, y0 + screenSize / 2 + 0.42, 0);
    screenGroup.add(screenTitle);
    scene.add(screenGroup);

    // Dynamic translucent light cone (Source -> Sphere) & shadow cone (Sphere -> Screen)
    // Pre-allocated frustum BufferGeometries (0 allocation per frame!)
    const segs = 36;
    const buildFrustumBuffers = () => {
      const positions = new Float32Array((segs + 1) * 2 * 3);
      const indices: number[] = [];
      for (let i = 0; i < segs; i++) {
        const a = i * 2;
        const b = a + 1;
        const c = (i + 1) * 2;
        const d = c + 1;
        indices.push(a, c, b, b, c, d);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setIndex(indices);
      return { geo, positions };
    };

    const lightConeBuf = buildFrustumBuffers();
    const lightConeMesh = new THREE.Mesh(
      lightConeBuf.geo,
      new THREE.MeshBasicMaterial({
        color: 0xfef08a,
        transparent: true,
        opacity: 0.13,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    scene.add(lightConeMesh);

    const shadowConeBuf = buildFrustumBuffers();
    const shadowConeMesh = new THREE.Mesh(
      shadowConeBuf.geo,
      new THREE.MeshBasicMaterial({
        color: 0x0f172a,
        transparent: true,
        opacity: 0.44,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    scene.add(shadowConeMesh);

    const updateFrustum = (
      buf: { geo: THREE.BufferGeometry; positions: Float32Array },
      x1: number,
      r1: number,
      x2: number,
      r2: number
    ) => {
      const p = buf.positions;
      for (let i = 0; i <= segs; i++) {
        const ang = (i / segs) * Math.PI * 2;
        const cy = Math.cos(ang);
        const cz = Math.sin(ang);
        const idx = i * 6;
        p[idx] = x1;
        p[idx + 1] = y0 + cy * r1;
        p[idx + 2] = cz * r1;
        p[idx + 3] = x2;
        p[idx + 4] = y0 + cy * r2;
        p[idx + 5] = cz * r2;
      }
      (buf.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    };

    // 2 bright yellow tangent light rays (Source -> sphere tangent -> screen)
    const makeRay = () => {
      const arr = new Float32Array(9);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      const line = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: 0xfde047 }));
      return { line, arr, geo };
    };
    const topRay = makeRay();
    const botRay = makeRay();
    scene.add(topRay.line, botRay.line);

    // Live Thales labels
    const rShadowLabel = createDynamicLabel('R_ombre = 0.50 m', '#fde047');
    rShadowLabel.sprite.scale.set(1.9, 0.42, 1);
    rShadowLabel.sprite.position.set(2.5, y0 + 2.25, 0);
    scene.add(rShadowLabel.sprite);

    const distLabel = createWideDynamicLabel('d₁ = 1.5 m  |  d₂ = 1.5 m', '#7dd3fc');
    distLabel.sprite.scale.set(2.35, 0.36, 1);
    distLabel.sprite.position.set(0, 0.62, 0.85);
    scene.add(distLabel.sprite);

    return {
      scene,
      cameraPos: [3.4, 2.9, 8.4] as [number, number, number],
      targetPos: [0.2, 1.4, 0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const dSource = Math.max(0.15, params.dSource ?? 1.5);
        const dScreen = Math.max(0.15, params.dScreen ?? 1.5);
        const rObj = Math.max(0.03, params.rObj ?? 0.25);

        // Exact Thales theorem: R_ombre = r_obj * (d_source + d_screen) / d_source
        const rShadow = rObj * ((dSource + dScreen) / dSource);

        // Map longitudinal positions while strictly preserving ratio (dSource + dScreen) / dSource
        const totalD = dSource + dScreen;
        const benchSpan = Math.min(8.1, Math.max(3.8, totalD * 1.45));
        const xObj = xSource + (dSource / totalD) * benchSpan;
        const xScreen = xSource + benchSpan;

        objGroup.position.x = xObj;
        screenGroup.position.x = xScreen;

        // Constant radial scale so shadow growth/shrinkage matches R_ombre proportionally
        const radScale = 1.18;
        const rObj3D = THREE.MathUtils.clamp(rObj * radScale, 0.11, 0.68);
        const rShadow3D = rObj3D * ((dSource + dScreen) / dSource);
        const maxDiscR = screenSize * 0.48;
        const clampedDiscR = Math.min(rShadow3D, maxDiscR);

        obstacleSphere.scale.setScalar(rObj3D);
        selfShadowCap.scale.setScalar(rObj3D);
        objLabel.position.y = y0 + rObj3D + 0.45;

        shadowDisc.scale.setScalar(clampedDiscR);
        shadowDiscBack.scale.setScalar(clampedDiscR);
        shadowRim.scale.setScalar(clampedDiscR);
        shadowRimBack.scale.setScalar(clampedDiscR);

        // Update light cone (source -> sphere) & shadow cone (sphere -> screen)
        updateFrustum(lightConeBuf, xSource, isReal ? 0.08 : 0.04, xObj, rObj3D);
        updateFrustum(shadowConeBuf, xObj, rObj3D, xScreen - 0.06, clampedDiscR);

        // Update 2 yellow tangent rays passing strictly through top/bottom of sphere to screen
        const rayEndYTop = y0 + clampedDiscR;
        const rayEndYBot = y0 - clampedDiscR;
        topRay.arr[0] = xSource;
        topRay.arr[1] = y0;
        topRay.arr[2] = 0;
        topRay.arr[3] = xObj;
        topRay.arr[4] = y0 + rObj3D;
        topRay.arr[5] = 0;
        topRay.arr[6] = xScreen - 0.06;
        topRay.arr[7] = rayEndYTop;
        topRay.arr[8] = 0;
        (topRay.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

        botRay.arr[0] = xSource;
        botRay.arr[1] = y0;
        botRay.arr[2] = 0;
        botRay.arr[3] = xObj;
        botRay.arr[4] = y0 - rObj3D;
        botRay.arr[5] = 0;
        botRay.arr[6] = xScreen - 0.06;
        botRay.arr[7] = rayEndYBot;
        botRay.arr[8] = 0;
        (botRay.geo.attributes.position as THREE.BufferAttribute).needsUpdate = true;

        // Gentle planetary rotation in real eclipse mode
        if (isReal && playing) {
          obstacleSphere.rotation.y += dt * 0.45;
          if (sunMesh) sunMesh.rotation.y += dt * 0.18;
        }

        rShadowLabel.sprite.position.set(xScreen - 0.15, y0 + screenSize / 2 + 0.88, 0);
        rShadowLabel.setText(`R_ombre = ${rShadow.toFixed(2)} m`, '#fde047');
        distLabel.setText(`d_source = ${dSource.toFixed(2)} m  |  d_écran = ${dScreen.toFixed(2)} m`, '#7dd3fc');
      },
      dispose: () => disposeScene(scene),
    };
  }

  // --------------------------------------------------------------------------
  // 2. DENSITY-BUOYANCY — Éprouvette graduée, flottaison, volume déplacé & balance
  // --------------------------------------------------------------------------
  if (labId === 'density-buoyancy') {
    addRealisticLabBench(scene, 8.8, 4.4, 0.4);

    const cylX = -1.25;
    const cylBaseY = 0.24;
    const cylHeight = 3.25;
    const cylRadius = 0.72;
    const maxVol = 250; // mL (tailored to vol 10..100 cm³ for crisp reading!)
    const v0 = 100; // initial water volume in mL
    const waterInnerR = cylRadius - 0.05;

    addContactShadow(scene, cylX, 0, 1.18, 0.44);
    addContactShadow(scene, 2.05, 0.1, 1.15, 0.42);

    // Hexagonal borosilicate foot
    const cylFoot = new THREE.Mesh(
      new THREE.CylinderGeometry(1.02, 1.08, 0.14, 6),
      createGlassMaterial(1.52, 0xeef8ff, 0.45)
    );
    cylFoot.position.set(cylX, cylBaseY, 0);
    scene.add(cylFoot);

    // Transparent glass cylinder wall (borosilicate PBR IOR 1.52)
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    const cylWall = new THREE.Mesh(
      new THREE.CylinderGeometry(cylRadius, cylRadius, cylHeight, 32, 1, true),
      glassMat
    );
    cylWall.position.set(cylX, cylBaseY + 0.07 + cylHeight / 2, 0);
    scene.add(cylWall);

    // Top pouring rim
    const cylRim = new THREE.Mesh(
      new THREE.TorusGeometry(cylRadius, 0.032, 10, 32),
      createGlassMaterial(1.52, 0xf1f5f9, 0.52)
    );
    cylRim.rotation.x = Math.PI / 2;
    cylRim.position.set(cylX, cylBaseY + 0.07 + cylHeight, 0);
    scene.add(cylRim);

    // Printed mL graduation sleeve
    const scaleTex = createCylinderScaleTexture(maxVol);
    const scaleSleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(cylRadius + 0.012, cylRadius + 0.012, cylHeight, 32, 1, true),
      new THREE.MeshBasicMaterial({ map: scaleTex, transparent: true, depthWrite: false, side: THREE.DoubleSide })
    );
    scaleSleeve.rotation.y = Math.PI; // align ticks to face camera (+Z)
    scaleSleeve.position.set(cylX, cylBaseY + 0.07 + cylHeight / 2, 0);
    scene.add(scaleSleeve);

    // Realistic PBR water column (IOR 1.333, clearcoat 1.0, transmission)
    const waterGeo = new THREE.CylinderGeometry(waterInnerR, waterInnerR, 1, 32);
    waterGeo.translate(0, 0.5, 0);
    const waterMat = createRealisticWaterMaterial(0x0ea5e9, 0.62);
    waterMat.depthWrite = false;
    const waterMesh = new THREE.Mesh(waterGeo, waterMat);
    const waterBottomY = cylBaseY + 0.09;
    waterMesh.position.set(cylX, waterBottomY, 0);
    scene.add(waterMesh);

    // Animated GLSL water top surface (gentle slosh mode 2)
    const waterTopMat = createWaterWaveShaderMaterial({
      deepColor: 0x0369a1,
      shallowColor: 0x7dd3fc,
      opacity: 0.86,
      mode: 2,
    });
    waterTopMat.uniforms.uAmplitude.value = 0.012;
    const waterTopMesh = new THREE.Mesh(new THREE.CircleGeometry(waterInnerR - 0.008, 32), waterTopMat);
    waterTopMesh.rotation.x = -Math.PI / 2;
    waterTopMesh.position.set(cylX, waterBottomY + 0.5, 0);
    scene.add(waterTopMesh);

    // Concave specular meniscus ring clinging to inner cylinder wall
    const meniscus = new THREE.Mesh(
      new THREE.TorusGeometry(waterInnerR - 0.014, 0.024, 12, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.88,
        roughness: 0.04,
        ior: 1.333,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
      })
    );
    meniscus.rotation.x = Math.PI / 2;
    scene.add(meniscus);

    // Initial water level V0 indicator ring (subtle amber reference)
    const volToY = (ml: number) => waterBottomY + (THREE.MathUtils.clamp(ml, 0, maxVol) / maxVol) * (cylHeight - 0.24);
    const v0Ring = new THREE.Mesh(
      new THREE.TorusGeometry(cylRadius + 0.03, 0.016, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    v0Ring.rotation.x = Math.PI / 2;
    v0Ring.position.set(cylX, volToY(v0), 0);
    scene.add(v0Ring);

    const v0Tag = createTextSprite(`V₀ = ${v0} mL`, '#fbbf24');
    v0Tag.scale.set(1.2, 0.3, 1);
    v0Tag.position.set(cylX + 1.32, volToY(v0), 0.15);
    scene.add(v0Tag);

    // Specimen inside graduated cylinder (Block/cylinder in lab mode, Archimedes Crown in real mode)
    const woodTex = createWoodTexture();
    const specMat = new THREE.MeshStandardMaterial({
      color: 0x92400e,
      metalness: 0.1,
      roughness: 0.7,
    });
    const specimenHolder = new THREE.Group();
    if (isReal) {
      specimenHolder.add(createCrownGroup(specMat));
    } else {
      const block = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.56, 24), specMat);
      block.castShadow = true;
      specimenHolder.add(block);
    }
    specimenHolder.position.set(cylX, waterBottomY + 0.5, 0);
    scene.add(specimenHolder);

    // Digital balance on the right with matching sample copy on its pan
    const balance = createDigitalBalance([2.05, 0.16, 0.1], 'BALANCE');
    scene.add(balance.group);

    const panSpecimen = new THREE.Group();
    if (isReal) {
      panSpecimen.add(createCrownGroup(specMat));
    } else {
      const panBlock = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.48, 24), specMat);
      panBlock.castShadow = true;
      panSpecimen.add(panBlock);
    }
    panSpecimen.position.set(2.05, balance.panTopY + 0.24, 0.04);
    scene.add(panSpecimen);

    // Buoyancy & weight arrows, drawn just in front of the glass: inside, the water made them unreadable
    const arrowZ = cylRadius + 0.12;
    const weightArrow = createVectorArrow(0xf43f5e, 0.032, 0.09, 0.18);
    const buoyArrow = createVectorArrow(0x34d399, 0.032, 0.09, 0.18);
    scene.add(weightArrow.group, buoyArrow.group);

    // Live labels
    const mainLabel = createWideDynamicLabel('ρ = 2.70 g/cm³ | m = 108.0 g', '#38bdf8');
    mainLabel.sprite.scale.set(2.6, 0.42, 1);
    mainLabel.sprite.position.set(0.35, 4.15, 0);
    scene.add(mainLabel.sprite);

    const stateLabel = createWideDynamicLabel('Coule — ΔV = 40 cm³', '#fbbf24');
    stateLabel.sprite.scale.set(2.45, 0.36, 1);
    stateLabel.sprite.position.set(cylX, 3.72, 0);
    scene.add(stateLabel.sprite);

    if (isReal) {
      const archiBadge = createWideDynamicLabel('Cible : Or (19.3 g/cm³)', '#facc15', 'rgba(113,63,18,0.9)').sprite;
      archiBadge.scale.set(2.35, 0.38, 1);
      archiBadge.position.set(0.35, 4.62, 0);
      scene.add(archiBadge);
    }

    let currentSpecY = waterBottomY + 0.5;
    let currentWaterH = volToY(v0) - waterBottomY;
    let lastMatName = '';
    const tmpOrigin = new THREE.Vector3();
    const downDir = new THREE.Vector3(0, -1, 0);

    enableSceneApparatusShadows(scene);

    return {
      scene,
      cameraPos: [0.35, 3.3, 8.2] as [number, number, number],
      targetPos: [0.25, 1.95, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const matSpec = resolveDensityMaterial(params.material ?? 2);
        const vol = Math.max(5, params.vol ?? 40); // cm³ (= mL)
        const rho = matSpec.rho;
        const mass = rho * vol; // g
        const floats = rho < 1.0;

        // Update material visual appearance when changed
        if (matSpec.name !== lastMatName) {
          lastMatName = matSpec.name;
          specMat.color.setHex(matSpec.color);
          specMat.metalness = matSpec.metalness;
          specMat.roughness = matSpec.roughness;
          specMat.transparent = Boolean(matSpec.transparent);
          specMat.opacity = matSpec.opacity ?? 1.0;
          specMat.map = matSpec.isWood ? woodTex : null;
          specMat.needsUpdate = true;
        }

        // Volume scaling: cube-root proportional to vol (10..100 cm³)
        const volScale = THREE.MathUtils.clamp(Math.cbrt(vol / 45), 0.62, 1.32);
        specimenHolder.scale.setScalar(volScale);
        panSpecimen.scale.setScalar(volScale * 0.9);
        const objHalfH = (isReal ? 0.25 : 0.28) * volScale;
        panSpecimen.position.y = balance.panTopY + objHalfH * 0.9;

        // Displaced volume: if floats, submerged volume = rho * vol; if sinks, full vol
        const displacedVol = floats ? rho * vol : vol;
        const vFinal = Math.min(maxVol, v0 + displacedVol);
        const targetWaterY = volToY(vFinal);
        const targetWaterH = Math.max(0.15, targetWaterY - waterBottomY);

        currentWaterH += (targetWaterH - currentWaterH) * Math.min(1, dt * 8);
        waterMesh.scale.y = currentWaterH;
        const surfY = waterBottomY + currentWaterH;
        meniscus.position.set(cylX, surfY + 0.008, 0);
        waterTopMesh.position.set(cylX, surfY, 0);
        if (playing) {
          waterTopMat.uniforms.uTime.value = elapsed;
        }
        waterTopMat.uniforms.uAmplitude.value = floats ? 0.016 : 0.009;

        // Physics vertical placement:
        // Float: submerged fraction = rho -> center sits at surfY + (0.5 - rho) * (2 * objHalfH)
        // Sink: rests at bottom of graduated cylinder
        const bob = floats && playing ? Math.sin(elapsed * 2.6) * 0.024 : 0;
        const targetSpecY = floats
          ? surfY + (0.5 - rho) * (2 * objHalfH) + bob
          : waterBottomY + objHalfH + 0.015;
        currentSpecY += (targetSpecY - currentSpecY) * Math.min(1, dt * 7);
        specimenHolder.position.set(cylX, currentSpecY, 0);

        if (isReal && playing) {
          panSpecimen.rotation.y += dt * 0.5;
          specimenHolder.rotation.y += dt * (floats ? 0.35 : 0.08);
        }

        // Weight & Buoyancy force vectors (subtle scaled indicators)
        const baseLen = 0.55;
        const pLen = THREE.MathUtils.clamp(baseLen * Math.min(2.2, Math.sqrt(rho)), 0.32, 1.05);
        const faLen = floats ? pLen : THREE.MathUtils.clamp(baseLen * 0.72, 0.32, pLen * 0.8);
        tmpOrigin.set(cylX + 0.16, currentSpecY, arrowZ);
        weightArrow.setVector(tmpOrigin, downDir, pLen);
        tmpOrigin.set(cylX - 0.16, currentSpecY, arrowZ);
        buoyArrow.setVector(tmpOrigin, UP_VEC, faLen);

        // Balance & live labels
        balance.setReading(`${mass.toFixed(1)} g`, matSpec.rho > 15 ? '#facc15' : '#4ade80');
        mainLabel.setText(
          `ρ = ${rho.toFixed(2)} g/cm³ | m = ${mass.toFixed(1)} g`,
          floats ? '#38bdf8' : rho > 15 ? '#facc15' : '#fb923c'
        );
        stateLabel.setText(
          floats
            ? `${matSpec.name} FLOTTE (${Math.round(rho * 100)}% imm.) | ΔV = ${displacedVol.toFixed(1)} cm³`
            : `${matSpec.name} COULE | V₁ = ${vFinal.toFixed(0)} mL (ΔV = +${displacedVol.toFixed(0)} cm³)`,
          floats ? '#34d399' : '#fbbf24'
        );
      },
      dispose: () => disposeScene(scene),
    };
  }

  // --------------------------------------------------------------------------
  // 3. SOLUTIONS-PH-SCALE — Échelle pH universelle, sonde, papier pH, pissette
  // --------------------------------------------------------------------------
  if (labId === 'solutions-ph-scale') {
    addRealisticLabBench(scene, 9.2, 4.4);

    const beakerX = 0.0;
    const beakerBaseY = 0.17;
    addContactShadow(scene, beakerX, 0, 1.05, 0.44);
    addContactShadow(scene, 2.45, 0.1, 1.02, 0.42);
    addContactShadow(scene, 1.22, 1.15, 0.52, 0.34);
    addContactShadow(scene, -1.82, 0.1, 0.5, 0.34);
    if (isReal) addContactShadow(scene, -3.25, 0.15, 0.62, 0.38);

    // Glass Beaker (borosilicate PBR IOR 1.52)
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    const beakerWall = new THREE.Mesh(new THREE.CylinderGeometry(0.86, 0.8, 1.65, 32, 1, true), glassMat);
    beakerWall.position.set(beakerX, beakerBaseY + 0.825, 0);
    const beakerBottom = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 0.05, 32), glassMat);
    beakerBottom.position.set(beakerX, beakerBaseY + 0.025, 0);
    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.86, 0.028, 10, 32),
      createGlassMaterial(1.52, 0xf1f5f9, 0.52)
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(beakerX, beakerBaseY + 1.65, 0);
    scene.add(beakerWall, beakerBottom, beakerRim);

    // Solution liquid inside beaker (realistic PBR IOR 1.333, clearcoat 1.0, transmission)
    const solGeo = new THREE.CylinderGeometry(0.79, 0.76, 1.0, 32);
    solGeo.translate(0, 0.5, 0);
    const solMat = createRealisticWaterMaterial(0x22c55e, 0.78);
    const solMesh = new THREE.Mesh(solGeo, solMat);
    solMesh.position.set(beakerX, beakerBaseY + 0.05, 0);
    scene.add(solMesh);

    // Animated GLSL top liquid surface (mode 2 slosh) synced with live universal pH color
    const solTopMat = createWaterWaveShaderMaterial({
      deepColor: 0x15803d,
      shallowColor: 0x4ade80,
      opacity: 0.84,
      mode: 2,
    });
    solTopMat.uniforms.uAmplitude.value = 0.011;
    const solTopMesh = new THREE.Mesh(new THREE.CircleGeometry(0.775, 32), solTopMat);
    solTopMesh.rotation.x = -Math.PI / 2;
    solTopMesh.position.set(beakerX, beakerBaseY + 0.67, 0);
    scene.add(solTopMesh);

    // Concave specular meniscus ring clinging to inner beaker wall
    const solMeniscusMat = new THREE.MeshPhysicalMaterial({
      color: 0x4ade80,
      transparent: true,
      opacity: 0.86,
      roughness: 0.04,
      ior: 1.333,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    });
    const solMeniscus = new THREE.Mesh(new THREE.TorusGeometry(0.772, 0.022, 12, 36), solMeniscusMat);
    solMeniscus.rotation.x = Math.PI / 2;
    solMeniscus.position.set(beakerX, beakerBaseY + 0.68, 0);
    scene.add(solMeniscus);

    // Expanding surface ripple ring when distilled water pours in
    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.55,
      side: THREE.DoubleSide,
    });
    const rippleRing = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.16, 24), rippleMat);
    rippleRing.rotation.x = -Math.PI / 2;
    rippleRing.position.set(beakerX - 0.15, beakerBaseY + 0.8, 0);
    scene.add(rippleRing);

    // Digital pH-meter box + live LCD + probe dipped into solution
    const phMeterX = 2.45;
    const meterBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.85, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.4 })
    );
    meterBody.position.set(phMeterX, 0.585, 0.1);
    meterBody.castShadow = true;
    scene.add(meterBody);

    const phLcdCanvas = document.createElement('canvas');
    phLcdCanvas.width = 256;
    phLcdCanvas.height = 128;
    const phLcdCtx = phLcdCanvas.getContext('2d')!;
    const phLcdTex = new THREE.CanvasTexture(phLcdCanvas);
    const phLcd = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.52), new THREE.MeshBasicMaterial({ map: phLcdTex }));
    phLcd.position.set(phMeterX, 0.64, 0.585);
    scene.add(phLcd);

    // Probe holder arm + glass pH electrode dipped in beaker
    const probeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.052, 1.55, 14),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.45 })
    );
    probeBody.position.set(beakerX + 0.46, 1.48, 0.14);
    probeBody.rotation.z = -0.14;
    const probeBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.062, 14, 14),
      createGlassMaterial(1.52, 0x7dd3fc, 0.8)
    );
    probeBulb.position.set(beakerX + 0.35, 0.72, 0.14);
    scene.add(probeBody, probeBulb);

    scene.add(
      createWire(
        [
          [beakerX + 0.57, 2.22, 0.14],
          [1.35, 2.42, 0.14],
          [phMeterX - 0.35, 1.0, 0.12],
        ],
        0x334155,
        0.028
      )
    );

    // pH Paper Strip on white porcelain dish + Universal pH Color Chart beside beaker
    const dish = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.34, 0.08, 22),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
    );
    dish.position.set(1.22, 0.2, 1.15);
    scene.add(dish);

    // Dry top half (yellowish filter paper) + dipped wet half (colored by pH!)
    const stripDry = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.015, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.85 })
    );
    stripDry.position.set(1.22, 0.255, 1.29);
    const stripWetMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.55 });
    const stripWet = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.016, 0.32), stripWetMat);
    stripWet.position.set(1.22, 0.256, 0.97);
    scene.add(stripDry, stripWet);

    const paperTag = createTextSprite('Papier pH', '#fde68a');
    paperTag.scale.set(1.15, 0.28, 1);
    paperTag.position.set(1.22, 0.52, 1.15);
    scene.add(paperTag);

    // Universal pH reference card propped behind the dish
    const chartCard = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 0.64, 0.05),
      new THREE.MeshBasicMaterial({ map: createPhScaleCardTexture() })
    );
    chartCard.position.set(2.45, 1.56, -0.55);
    chartCard.rotation.x = -0.12;
    scene.add(chartCard);

    // Distilled water wash bottle (Pissette d'eau distillée) on upper-left
    const pissetteGroup = new THREE.Group();
    const pissetteRestPos = new THREE.Vector3(-1.82, 0.16, 0.1);
    const pissettePourPos = new THREE.Vector3(-1.42, 1.85, 0.0);
    pissetteGroup.position.copy(pissetteRestPos);

    const pBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.34, 1.05, 22),
      new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.72, roughness: 0.25 })
    );
    pBody.position.y = 0.525;
    const pWater = new THREE.Mesh(
      new THREE.CylinderGeometry(0.29, 0.31, 0.72, 20),
      createRealisticWaterMaterial(0x38bdf8, 0.52)
    );
    pWater.position.y = 0.38;
    const pCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.15, 0.18, 0.2, 16),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
    );
    pCap.position.y = 1.14;
    // Curved spout tube pointing toward beaker
    const spoutCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 1.24, 0),
      new THREE.Vector3(0.08, 1.52, 0),
      new THREE.Vector3(0.45, 1.62, 0),
      new THREE.Vector3(0.68, 1.48, 0),
    ]);
    const pSpout = new THREE.Mesh(
      new THREE.TubeGeometry(spoutCurve, 18, 0.026, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xe0f2fe, roughness: 0.2 })
    );
    pissetteGroup.add(pBody, pWater, pCap, pSpout);

    const pTag = createTextSprite('H₂O distillée', '#7dd3fc');
    pTag.scale.set(1.15, 0.26, 1);
    pTag.position.set(0, 0.55, 0.42);
    pissetteGroup.add(pTag);
    scene.add(pissetteGroup);

    // Animated water droplets streaming from wash bottle into beaker when dilution > 1
    const dropGeo = new THREE.SphereGeometry(0.042, 10, 10);
    const dropMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.88,
    });
    const streamDrops: THREE.Mesh[] = [];
    for (let i = 0; i < 10; i++) {
      const d = new THREE.Mesh(dropGeo, dropMat);
      d.visible = false;
      scene.add(d);
      streamDrops.push(d);
    }

    // Real mode: Domestic household bottle + GHS05 Corrosive Warning Sign (pH < 3 or pH > 11)
    let bottleBodyMat: THREE.MeshStandardMaterial | null = null;
    let bottleLabelCtx: CanvasRenderingContext2D | null = null;
    let bottleLabelTex: THREE.CanvasTexture | null = null;
    let corrosiveSign: THREE.Group | null = null;
    let corrosiveLight: THREE.PointLight | null = null;

    if (isReal) {
      const hBottle = new THREE.Group();
      hBottle.position.set(-3.25, 0.16, 0.15);
      bottleBodyMat = new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.32, metalness: 0.08 });
      const bMain = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 1.38, 22), bottleBodyMat);
      bMain.position.y = 0.69;
      bMain.castShadow = true;
      const bShoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.42, 0.34, 22), bottleBodyMat);
      bShoulder.position.y = 1.55;
      const bCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.17, 0.17, 0.2, 16),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.4 })
      );
      bCap.position.y = 1.82;

      const lblCanvas = document.createElement('canvas');
      lblCanvas.width = 256;
      lblCanvas.height = 128;
      bottleLabelCtx = lblCanvas.getContext('2d')!;
      bottleLabelTex = new THREE.CanvasTexture(lblCanvas);
      const bLabel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.452, 0.462, 0.68, 24, 1, true, -Math.PI * 0.45, Math.PI * 0.9),
        new THREE.MeshBasicMaterial({ map: bottleLabelTex })
      );
      bLabel.position.y = 0.72;
      hBottle.add(bMain, bShoulder, bCap, bLabel);
      scene.add(hBottle);

      // GHS05 Corrosive Warning Sign mounted on stand (cleanly separated from household bottle)
      corrosiveSign = new THREE.Group();
      corrosiveSign.position.set(2.45, 2.68, -0.55);
      const signFace = new THREE.Mesh(
        new THREE.PlaneGeometry(1.06, 1.06),
        new THREE.MeshBasicMaterial({ map: createCorrosiveSignTexture(), transparent: true, side: THREE.DoubleSide })
      );
      const signPost = new THREE.Mesh(
        new THREE.CylinderGeometry(0.035, 0.045, 2.5, 10),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65 })
      );
      signPost.position.y = -1.26;
      corrosiveSign.add(signFace, signPost);
      corrosiveLight = new THREE.PointLight(0xef4444, 0, 3.8);
      corrosiveLight.position.set(0, 0, 0.45);
      corrosiveSign.add(corrosiveLight);
      corrosiveSign.visible = false;
      scene.add(corrosiveSign);
    }

    // Main live dynamic pH label
    const phMainLabel = createWideDynamicLabel('pH = 7.00 — Neutre', '#4ade80');
    phMainLabel.sprite.scale.set(2.35, 0.42, 1);
    phMainLabel.sprite.position.set(0.0, 2.85, 0);
    scene.add(phMainLabel.sprite);

    const dilLabel = createWideDynamicLabel('Solution mère (×1)', '#94a3b8');
    dilLabel.sprite.scale.set(2.0, 0.34, 1);
    dilLabel.sprite.position.set(-1.7, 3.3, 0);
    scene.add(dilLabel.sprite);

    let lastLcdKey = '';
    let lastBottleName = '';
    const targetColor = new THREE.Color();
    const shallowColor = new THREE.Color();

    enableSceneApparatusShadows(scene);

    return {
      scene,
      cameraPos: [0.3, 3.15, 7.6] as [number, number, number],
      targetPos: [0.15, 1.45, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const sample = resolvePhSample(params.sample ?? 0);
        const dilution = Math.max(1, params.dilution ?? 1);
        const pH = computeDilutedPh(sample.pH0, dilution);

        // Universal pH color for beaker liquid, animated top surface, meniscus & dipped pH paper
        const hex = phToHex(pH);
        targetColor.setHex(hex);
        solMat.color.lerp(targetColor, Math.min(1, dt * 8));
        solMat.attenuationColor.copy(solMat.color);
        stripWetMat.color.lerp(targetColor, Math.min(1, dt * 8));
        solMeniscusMat.color.copy(solMat.color).lerp(new THREE.Color(0xffffff), 0.28);
        shallowColor.copy(solMat.color).lerp(new THREE.Color(0xffffff), 0.36);
        (solTopMat.uniforms.uDeepColor.value as THREE.Color).copy(solMat.color).multiplyScalar(0.75);
        (solTopMat.uniforms.uShallowColor.value as THREE.Color).copy(shallowColor);

        // Liquid height increases gently with dilution factor (D = 1..100)
        const dilFrac = Math.min(1, Math.log10(dilution) / 2);
        const liqH = 0.62 + dilFrac * 0.76;
        solMesh.scale.y += (liqH - solMesh.scale.y) * Math.min(1, dt * 6);

        // Zone classification & dynamic label color
        let zone = 'Neutre';
        let zoneColor = '#4ade80';
        if (pH < 6.5) {
          zone = pH < 3 ? 'Acide fort' : 'Acide';
          zoneColor = pH < 3 ? '#f87171' : '#fb923c';
        } else if (pH > 7.5) {
          zone = pH > 11 ? 'Base forte' : 'Basique';
          zoneColor = pH > 11 ? '#a78bfa' : '#60a5fa';
        }

        phMainLabel.setText(`pH = ${pH.toFixed(2)} — ${zone}`, zoneColor);
        dilLabel.setText(
          dilution > 1 ? `Dilution ×${dilution.toFixed(0)} (Ajout H₂O)` : `${sample.name} (×1)`,
          dilution > 1 ? '#38bdf8' : '#cbd5e1'
        );

        // Update digital pH-meter LCD screen
        const lcdKey = `${pH.toFixed(2)}-${zone}`;
        if (lcdKey !== lastLcdKey) {
          lastLcdKey = lcdKey;
          phLcdCtx.fillStyle = '#041219';
          phLcdCtx.fillRect(0, 0, 256, 128);
          phLcdCtx.strokeStyle = zoneColor;
          phLcdCtx.lineWidth = 4;
          phLcdCtx.strokeRect(3, 3, 250, 122);
          phLcdCtx.fillStyle = '#94a3b8';
          phLcdCtx.font = 'bold 18px Inter, sans-serif';
          phLcdCtx.textAlign = 'left';
          phLcdCtx.fillText('pH-MÈTRE  25°C', 14, 26);
          phLcdCtx.fillStyle = zoneColor;
          phLcdCtx.font = 'bold 48px JetBrains Mono, monospace';
          phLcdCtx.textAlign = 'center';
          phLcdCtx.fillText(pH.toFixed(2), 128, 78);
          phLcdCtx.font = 'bold 18px Inter, sans-serif';
          phLcdCtx.fillText(zone.toUpperCase(), 128, 110);
          phLcdTex.needsUpdate = true;
        }

        // Wash bottle pouring animation when dilution > 1
        const isPouring = dilution > 1.01;
        const targetPos = isPouring ? pissettePourPos : pissetteRestPos;
        const targetTilt = isPouring ? -0.46 : 0;
        pissetteGroup.position.lerp(targetPos, Math.min(1, dt * 6));
        pissetteGroup.rotation.z += (targetTilt - pissetteGroup.rotation.z) * Math.min(1, dt * 6);

        const liqSurfaceY = beakerBaseY + 0.05 + solMesh.scale.y;
        solTopMesh.position.y = liqSurfaceY;
        solMeniscus.position.y = liqSurfaceY + 0.008;
        if (playing) {
          solTopMat.uniforms.uTime.value = elapsed;
        }
        solTopMat.uniforms.uAmplitude.value = isPouring ? 0.022 : 0.008;
        streamDrops.forEach((d, idx) => {
          d.visible = isPouring;
          if (!isPouring) return;
          const phase = ((playing ? elapsed : 0.4) * 1.9 + idx / streamDrops.length) % 1;
          // Parabolic water arc from tilted nozzle into beaker
          const sx = -0.58;
          const sy = 2.62;
          const ex = -0.12;
          const ey = liqSurfaceY;
          d.position.set(
            THREE.MathUtils.lerp(sx, ex, phase),
            THREE.MathUtils.lerp(sy, ey, phase * phase),
            Math.sin(phase * Math.PI * 2 + idx) * 0.015
          );
        });

        rippleRing.visible = isPouring;
        if (isPouring) {
          const rp = ((playing ? elapsed : 0.3) * 1.5) % 1;
          const rs = 0.6 + rp * 3.0;
          rippleRing.scale.set(rs, rs, 1);
          rippleRing.position.y = liqSurfaceY + 0.01;
          rippleMat.opacity = (1 - rp) * 0.65;
        }

        // Real mode: update household bottle label & corrosive hazard sign (pH < 3 or pH > 11)
        if (isReal && bottleBodyMat && bottleLabelCtx && bottleLabelTex) {
          if (sample.name !== lastBottleName) {
            lastBottleName = sample.name;
            bottleBodyMat.color.setHex(sample.bottleColor);
            bottleLabelCtx.fillStyle = sample.labelBg;
            bottleLabelCtx.fillRect(0, 0, 256, 128);
            bottleLabelCtx.strokeStyle = sample.labelFg;
            bottleLabelCtx.lineWidth = 6;
            bottleLabelCtx.strokeRect(6, 6, 244, 116);
            bottleLabelCtx.fillStyle = sample.labelFg;
            bottleLabelCtx.font = 'bold 34px Inter, sans-serif';
            bottleLabelCtx.textAlign = 'center';
            bottleLabelCtx.textBaseline = 'middle';
            bottleLabelCtx.fillText(sample.shortLabel, 128, 52);
            bottleLabelCtx.font = 'bold 20px JetBrains Mono, monospace';
            bottleLabelCtx.fillText(`pH₀ ≈ ${sample.pH0.toFixed(1)}`, 128, 94);
            bottleLabelTex.needsUpdate = true;
          }
        }

        if (corrosiveSign && corrosiveLight) {
          const isCorrosive = pH < 3.0 || pH > 11.0;
          corrosiveSign.visible = isCorrosive;
          if (isCorrosive) {
            const pulse = 0.5 + 0.5 * Math.sin(elapsed * 5.5);
            corrosiveLight.intensity = 1.2 + pulse * 1.8;
            corrosiveSign.scale.setScalar(1.0 + pulse * 0.05);
          } else {
            corrosiveLight.intensity = 0;
          }
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // --------------------------------------------------------------------------
  // 4. HOOKE-EQUILIBRIUM — Potence, règle cm, ressort 3D, masse laiton, P & T
  // --------------------------------------------------------------------------
  if (labId === 'hooke-equilibrium') {
    addRealisticLabBench(scene, 8.4, 4.2, 0.4);
    addContactShadow(scene, -0.65, 0, 1.48, 0.44);

    const anchorX = 0.15;
    const anchorY = 4.85;
    const l0Visual = 0.92; // natural unstretched spring length in 3D units
    const cmTo3D = 0.042; // 1 cm = 0.042 world units (60 cm = 2.52 units)
    const maxRulerCm = 60;

    // Retort Stand (Potence de labo)
    const standBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.18, 1.55),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.55 })
    );
    standBase.position.set(-0.65, 0.25, 0);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    scene.add(standBase);

    const standRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.068, 4.75, 16),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 })
    );
    standRod.position.set(-1.35, 2.68, 0);
    standRod.castShadow = true;
    scene.add(standRod);

    // Top horizontal arm + bosshead clamp
    const clampBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.26, 0.26),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3 })
    );
    clampBlock.position.set(-1.35, anchorY + 0.08, 0);
    const topArm = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.12, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.26 })
    );
    topArm.position.set(-0.55, anchorY + 0.08, 0);
    const hookRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.07, 0.02, 10, 18),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.15 })
    );
    hookRing.position.set(anchorX, anchorY, 0);
    scene.add(clampBlock, topArm, hookRing);

    // Vertical graduated ruler in cm mounted beside the spring (separated from peson housing)
    const rulerHeight = maxRulerCm * cmTo3D + 0.22;
    const zeroMarkY = anchorY - l0Visual;
    const rulerBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, rulerHeight, 0.06),
      new THREE.MeshStandardMaterial({ map: createVerticalRulerTexture(maxRulerCm), roughness: 0.4 })
    );
    // Align 0 cm tick (48/1024 from top) right with zeroMarkY
    const rulerCenterY = zeroMarkY - (maxRulerCm * cmTo3D) / 2;
    rulerBoard.position.set(anchorX - 0.78, rulerCenterY, -0.14);
    scene.add(rulerBoard);

    // Horizontal golden l0 reference marker line
    const l0RefLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(anchorX - 1.12, zeroMarkY, 0.02),
        new THREE.Vector3(anchorX + 0.45, zeroMarkY, 0.02),
      ]),
      new THREE.LineDashedMaterial({ color: 0xfbbf24, dashSize: 0.1, gapSize: 0.07 })
    );
    l0RefLine.computeLineDistances();
    scene.add(l0RefLine);

    const l0Tag = createTextSprite('ℓ₀ (0 cm)', '#fbbf24');
    l0Tag.scale.set(1.15, 0.28, 1);
    l0Tag.position.set(anchorX - 1.62, zeroMarkY, 0.1);
    scene.add(l0Tag);

    // Real mode: Calibrated spring-scale housing (boîtier peson calibré)
    let pesonNeedle: THREE.Mesh | null = null;
    if (isReal) {
      const pesonGroup = new THREE.Group();
      const caseMat = new THREE.MeshStandardMaterial({ color: 0x0f766e, metalness: 0.55, roughness: 0.32 });
      const housing = new THREE.Mesh(new THREE.BoxGeometry(0.68, 2.35, 0.36), caseMat);
      housing.position.set(anchorX, anchorY - 1.25, -0.16);
      housing.castShadow = true;

      const facePlate = new THREE.Mesh(
        new THREE.PlaneGeometry(0.58, 2.15),
        new THREE.MeshBasicMaterial({ map: createDynamometerFaceTexture(20) })
      );
      facePlate.position.set(anchorX, anchorY - 1.25, 0.025);

      pesonNeedle = new THREE.Mesh(
        new THREE.BoxGeometry(0.32, 0.045, 0.06),
        new THREE.MeshBasicMaterial({ color: 0xef4444 })
      );
      pesonNeedle.position.set(anchorX, anchorY - 0.3, 0.05);

      const pesonTag = createTextSprite('Peson calibré (0–20 N)', '#5eead4', 'rgba(15,118,110,0.88)');
      pesonTag.scale.set(1.85, 0.32, 1);
      pesonTag.position.set(anchorX + 1.45, anchorY - 0.15, 0);
      pesonGroup.add(housing, facePlate, pesonNeedle, pesonTag);
      scene.add(pesonGroup);
    }

    // Real 3D Metallic Helical Spring (rebuilt cleanly only when length changes)
    const springMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.18,
    });
    const springMesh = new THREE.Mesh(buildHelicalSpringGeometry(l0Visual), springMat);
    springMesh.position.set(anchorX, anchorY, isReal ? 0.18 : 0);
    springMesh.castShadow = true;
    scene.add(springMesh);

    // Horizontal cyan pointer arrow attached to bottom of spring pointing at cm ruler
    const pointerNeedle = new THREE.Mesh(
      new THREE.BoxGeometry(0.52, 0.032, 0.032),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    pointerNeedle.position.set(anchorX - 0.26, zeroMarkY, 0.04);
    scene.add(pointerNeedle);

    // Suspended Brass Slotted Mass (Masse marquée en laiton)
    const massGroup = new THREE.Group();
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      metalness: 0.86,
      roughness: 0.22,
    });
    const massHook = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.02, 10, 18), brassMat);
    massHook.position.y = -0.06;
    const massStem = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.14, 12), brassMat);
    massStem.position.y = -0.14;
    const massCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.31, 0.52, 26), brassMat);
    massCyl.position.y = -0.44;
    massCyl.castShadow = true;
    const massBand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.305, 0.305, 0.06, 26),
      new THREE.MeshStandardMaterial({ color: 0xca8a04, metalness: 0.9, roughness: 0.16 })
    );
    massBand.position.y = -0.44;
    massGroup.add(massHook, massStem, massCyl, massBand);
    massGroup.position.set(anchorX, zeroMarkY, isReal ? 0.18 : 0);
    scene.add(massGroup);

    // Equal & Opposite Force Vector Arrows: Weight P (rose DOWN) & Tension T (emerald UP)
    const arrowP = createVectorArrow(0xf43f5e, 0.042, 0.115, 0.25);
    const arrowT = createVectorArrow(0x10b981, 0.042, 0.115, 0.25);
    scene.add(arrowP.group, arrowT.group);

    const pVecTag = createTextSprite('P', '#fb7185', 'rgba(136,19,55,0.85)');
    pVecTag.scale.set(1.15, 0.27, 1);
    const tVecTag = createTextSprite('T', '#34d399', 'rgba(6,78,59,0.85)');
    tVecTag.scale.set(1.15, 0.27, 1);
    scene.add(pVecTag, tVecTag);

    // Live labels: Δℓ = ... cm and T = P = ... N
    const dlLabel = createDynamicLabel('Δℓ = 9.8 cm', '#38bdf8');
    dlLabel.sprite.scale.set(1.65, 0.38, 1);
    dlLabel.sprite.position.set(anchorX - 1.55, 2.5, 0.2);
    scene.add(dlLabel.sprite);

    const forceLabel = createDynamicLabel('T = P = 3.92 N', '#34d399');
    forceLabel.sprite.scale.set(1.85, 0.4, 1);
    forceLabel.sprite.position.set(anchorX + 1.75, 2.5, 0.2);
    scene.add(forceLabel.sprite);

    const massValLabel = createDynamicLabel('m = 0.40 kg', '#facc15');
    massValLabel.sprite.scale.set(1.3, 0.32, 1);
    massValLabel.sprite.position.set(anchorX + 1.25, 1.5, 0.2);
    scene.add(massValLabel.sprite);

    let smoothedDL = 0.1;
    let lastSpringMeshLen = l0Visual;
    const pOrigin = new THREE.Vector3();
    const tOrigin = new THREE.Vector3();
    const downDir = new THREE.Vector3(0, -1, 0);

    enableSceneApparatusShadows(scene);

    return {
      scene,
      cameraPos: [0.4, 3.0, 7.6] as [number, number, number],
      targetPos: [0.0, 2.45, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const mRaw = Math.max(0.01, params.m ?? 0.5);
        // Support kg (standard) or g if > 10
        const mKg = mRaw > 10 ? mRaw / 1000 : mRaw;
        const k = Math.max(5, params.k ?? 25);

        // Hooke's law equilibrium: P = T = m*g, Δℓ = m*g / k
        const forceN = mKg * G_ACCEL;
        const dlMeters = forceN / k;
        const dlCm = dlMeters * 100;

        // 0..60 cm maps 1:1 on the graduated ruler; extreme elongations compress gently without clipping bench
        const targetVisualDL =
          dlCm <= maxRulerCm
            ? dlCm * cmTo3D
            : maxRulerCm * cmTo3D + Math.min(0.45, ((dlCm - maxRulerCm) / 140) * 0.45);
        smoothedDL += (targetVisualDL - smoothedDL) * Math.min(1, dt * 10);
        const microOsc = playing ? Math.sin(elapsed * 4.5) * 0.006 : 0;
        const springLen = l0Visual + smoothedDL + microOsc;

        // Rebuild 3D spring coil geometry cleanly only when elongation shifts visibly
        if (Math.abs(springLen - lastSpringMeshLen) > 0.004) {
          lastSpringMeshLen = springLen;
          springMesh.geometry.dispose();
          springMesh.geometry = buildHelicalSpringGeometry(springLen);
        }

        const bottomY = anchorY - springLen;
        const zOff = isReal ? 0.18 : 0;
        massGroup.position.set(anchorX, bottomY, zOff);

        // Scale brass mass slightly with mKg
        const mScale = THREE.MathUtils.clamp(0.75 + Math.cbrt(mKg) * 0.42, 0.72, 1.35);
        massCyl.scale.set(mScale, mScale, mScale);
        massBand.scale.set(mScale, 1, mScale);

        // Pointer needle reads Δℓ on cm ruler
        pointerNeedle.position.set(anchorX - 0.26, bottomY, 0.06);

        // Real mode calibrated dynamometer needle
        if (pesonNeedle) {
          const fracN = THREE.MathUtils.clamp(forceN / 20, 0, 1);
          pesonNeedle.position.y = anchorY - 0.34 - fracN * 1.82;
        }

        // Equal & opposite force vectors P (down) and T (up)
        const arrowLen = THREE.MathUtils.clamp(0.38 + forceN * 0.11, 0.38, 1.65);
        const massCenterY = bottomY - 0.44 * mScale;
        pOrigin.set(anchorX + 0.56, massCenterY, zOff + 0.12);
        tOrigin.set(anchorX + 0.56, bottomY - 0.04, zOff + 0.12);
        arrowP.setVector(pOrigin, downDir, arrowLen);
        arrowT.setVector(tOrigin, UP_VEC, arrowLen);

        pVecTag.position.set(anchorX + 1.08, massCenterY - arrowLen * 0.65, zOff + 0.15);
        tVecTag.position.set(anchorX + 1.08, bottomY - 0.04 + arrowLen * 0.65, zOff + 0.15);

        dlLabel.sprite.position.y = Math.max(0.85, bottomY);
        dlLabel.setText(`Δℓ = ${dlCm.toFixed(1)} cm`, '#38bdf8');
        forceLabel.sprite.position.y = Math.max(1.15, bottomY + 0.25);
        forceLabel.setText(`T = P = ${forceN.toFixed(2)} N`, '#34d399');
        massValLabel.sprite.position.y = Math.max(0.55, massCenterY - 0.15);
        massValLabel.setText(`m = ${mKg.toFixed(2)} kg`, '#facc15');
      },
      dispose: () => disposeScene(scene),
    };
  }

  // --------------------------------------------------------------------------
  // 5. MOLAR-CONCENTRATION — Fiole jaugée CuSO4, balance + cristaux, pulvérisateur
  // --------------------------------------------------------------------------
  if (labId === 'molar-concentration') {
    addRealisticLabBench(scene, 9.2, 4.4);

    const flaskX = 0.25;
    const flaskBaseY = 0.16;
    addContactShadow(scene, flaskX, 0, 1.05, 0.44);
    addContactShadow(scene, -2.35, 0.05, 1.15, 0.42);
    addContactShadow(scene, flaskX + 1.18, 0.55, 0.26, 0.3);
    if (isReal) addContactShadow(scene, 2.45, 0.0, 0.85, 0.42);

    // Realistic 3D Volumetric Flask (Fiole jaugée) via LatheGeometry (borosilicate PBR IOR 1.52)
    const flaskGlassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    const flaskGlass = new THREE.Mesh(buildVolumetricFlaskGlassGeometry(), flaskGlassMat);
    flaskGlass.position.set(flaskX, flaskBaseY, 0);
    scene.add(flaskGlass);

    // Crisp white calibration mark (trait de jauge blanc) around the long slender neck
    const gaugeY = 2.02;
    const gaugeLine = new THREE.Mesh(
      new THREE.TorusGeometry(0.19, 0.015, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    gaugeLine.rotation.x = Math.PI / 2;
    gaugeLine.position.set(flaskX, flaskBaseY + gaugeY, 0);
    scene.add(gaugeLine);

    const gaugeTag = createTextSprite('Trait de jauge', '#f8fafc');
    gaugeTag.scale.set(1.25, 0.26, 1);
    gaugeTag.position.set(flaskX + 1.02, flaskBaseY + gaugeY, 0);
    scene.add(gaugeTag);

    // Internal CuSO4 blue solution (realistic PBR IOR 1.333, clearcoat 1.0, transmission)
    const cuSolMat = createRealisticWaterMaterial(0x0284c7, 0.68);
    cuSolMat.side = THREE.DoubleSide;
    const cuSolMesh = new THREE.Mesh(buildVolumetricLiquidGeometry(1.65), cuSolMat);
    cuSolMesh.position.set(flaskX, flaskBaseY, 0);
    scene.add(cuSolMesh);

    // Animated GLSL top liquid surface inside volumetric flask (mode 2)
    const cuTopMat = createWaterWaveShaderMaterial({
      deepColor: 0x0369a1,
      shallowColor: 0x38bdf8,
      opacity: 0.86,
      mode: 2,
    });
    cuTopMat.uniforms.uAmplitude.value = 0.009;
    const initSurfR = Math.max(0.05, flaskInnerRadius(1.65) - 0.015);
    const cuTopMesh = new THREE.Mesh(new THREE.CircleGeometry(1, 32), cuTopMat);
    cuTopMesh.rotation.x = -Math.PI / 2;
    cuTopMesh.scale.set(initSurfR, initSurfR, 1);
    cuTopMesh.position.set(flaskX, flaskBaseY + 1.65, 0);
    scene.add(cuTopMesh);

    // Concave specular meniscus ring tracking the flask neck/body wall
    const cuMeniscusMat = new THREE.MeshPhysicalMaterial({
      color: 0x7dd3fc,
      transparent: true,
      opacity: 0.9,
      roughness: 0.04,
      ior: 1.333,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
    });
    const cuMeniscus = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 10, 32), cuMeniscusMat);
    cuMeniscus.rotation.x = Math.PI / 2;
    cuMeniscus.scale.set(initSurfR, initSurfR, 0.28);
    cuMeniscus.position.set(flaskX, flaskBaseY + 1.655, 0);
    scene.add(cuMeniscus);

    // Glass stopper resting next to the flask
    const stopper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.11, 0.34, 16),
      createGlassMaterial(1.52, 0xf1f5f9, 0.52)
    );
    stopper.position.set(flaskX + 1.18, 0.33, 0.55);
    stopper.rotation.z = 0.22;
    scene.add(stopper);

    // Electronic Balance on the left with weighing boat & blue CuSO4 crystals proportional to mSolute
    const balance = createDigitalBalance([-2.35, 0.16, 0.05], 'CuSO₄·5H₂O');
    scene.add(balance.group);

    // White weighing boat (coupelle)
    const boat = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.32, 0.11, 20),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    boat.position.set(-2.35, balance.panTopY + 0.055, -0.01);
    scene.add(boat);

    // Cluster of glistening blue CuSO4 crystals inside the weighing boat
    const crystalGroup = new THREE.Group();
    crystalGroup.position.set(-2.35, balance.panTopY + 0.1, -0.01);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0x0ea5e9,
      emissive: 0x0369a1,
      emissiveIntensity: 0.32,
      roughness: 0.18,
      metalness: 0.15,
    });
    const crystalGeo = new THREE.OctahedronGeometry(0.068, 0);
    const crystals: THREE.Mesh[] = [];
    for (let i = 0; i < 24; i++) {
      const c = new THREE.Mesh(crystalGeo, crystalMat);
      const ring = Math.floor(i / 8);
      const ang = (i % 8) * (Math.PI / 4) + ring * 0.4;
      const rad = ring === 0 ? 0.06 + (i % 2) * 0.05 : ring === 1 ? 0.16 : 0.24;
      c.position.set(
        Math.cos(ang) * rad,
        ring === 0 ? 0.08 : ring === 1 ? 0.05 : 0.02,
        Math.sin(ang) * rad
      );
      c.rotation.set(i * 0.7, i * 1.1, i * 0.5);
      c.scale.setScalar(0.75 + (i % 4) * 0.18);
      crystalGroup.add(c);
      crystals.push(c);
    }
    scene.add(crystalGroup);

    const crystalTag = createTextSprite('Cristaux CuSO₄', '#38bdf8');
    crystalTag.scale.set(1.3, 0.28, 1);
    crystalTag.position.set(-2.35, 1.38, 0);
    scene.add(crystalTag);

    // Real mode: Agricultural Sprayer (Pulvérisateur agricole — Bouillie bordelaise) on right
    let sprayerLiquidMat: THREE.MeshPhysicalMaterial | null = null;
    let mistPoints: THREE.Points | null = null;
    let mistPositions: Float32Array | null = null;
    const sprX = 2.45;

    if (isReal) {
      const sprayerGroup = new THREE.Group();
      sprayerGroup.position.set(sprX, 0.16, 0.0);

      // Translucent agricultural tank
      const tankShell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.56, 0.58, 1.55, 22),
        new THREE.MeshPhysicalMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.42, roughness: 0.25 })
      );
      tankShell.position.y = 0.78;
      sprayerLiquidMat = createRealisticWaterMaterial(0x0284c7, 0.78);
      const tankLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.51, 0.53, 1.05, 20), sprayerLiquidMat);
      tankLiquid.position.y = 0.56;

      // Green agricultural cap + pump T-handle
      const greenMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.4 });
      const tankTop = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.56, 0.24, 22), greenMat);
      tankTop.position.y = 1.66;
      const pumpShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.42, 10),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8 })
      );
      pumpShaft.position.y = 1.94;
      const pumpHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.48, 12), greenMat);
      pumpHandle.rotation.z = Math.PI / 2;
      pumpHandle.position.y = 2.15;

      // Brass spray lance
      const lance = new THREE.Mesh(
        new THREE.CylinderGeometry(0.024, 0.028, 1.25, 10),
        new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 })
      );
      lance.position.set(-0.72, 1.48, 0.35);
      lance.rotation.z = 0.95;

      sprayerGroup.add(tankShell, tankLiquid, tankTop, pumpShaft, pumpHandle, lance);
      scene.add(sprayerGroup);

      // Hose from tank to lance
      scene.add(
        createWire(
          [
            [sprX - 0.5, 0.55, 0.15],
            [sprX - 0.95, 0.72, 0.45],
            [sprX - 1.15, 1.22, 0.35],
          ],
          0x1e293b,
          0.032
        )
      );

      // Animated fine Bordeaux mixture mist droplets
      const mistCount = 45;
      mistPositions = new Float32Array(mistCount * 3);
      const mistGeo = new THREE.BufferGeometry();
      mistGeo.setAttribute('position', new THREE.BufferAttribute(mistPositions, 3));
      mistPoints = new THREE.Points(
        mistGeo,
        new THREE.PointsMaterial({ color: 0x38bdf8, size: 0.08, transparent: true, opacity: 0.72 })
      );
      scene.add(mistPoints);

      const sprBadge = createTextSprite('Pulvérisateur — Bouillie bordelaise', '#4ade80', 'rgba(20,83,45,0.88)');
      sprBadge.scale.set(2.15, 0.34, 1);
      sprBadge.position.set(sprX - 0.15, 2.75, 0);
      scene.add(sprBadge);
    }

    // Live Concentration Labels
    const cLabel = createDynamicLabel('C = 0.125 mol/L', '#38bdf8');
    cLabel.sprite.scale.set(1.9, 0.4, 1);
    cLabel.sprite.position.set(flaskX, 3.68, 0);
    scene.add(cLabel.sprite);

    const cmLabel = createDynamicLabel('Cm = 20.0 g/L', '#fbbf24');
    cmLabel.sprite.scale.set(1.75, 0.38, 1);
    cmLabel.sprite.position.set(flaskX, 3.22, 0);
    scene.add(cmLabel.sprite);

    const volLabel = createDynamicLabel('V = 0.25 L', '#cbd5e1');
    volLabel.sprite.scale.set(1.3, 0.3, 1);
    volLabel.sprite.position.set(flaskX, 0.65, 0.98);
    scene.add(volLabel.sprite);

    let lastFillY = 1.65;
    const paleBlue = new THREE.Color(0xe0f2fe);
    const midBlue = new THREE.Color(0x0284c7);
    const deepRoyalBlue = new THREE.Color(0x1d4ed8);
    const tmpCol = new THREE.Color();
    const cuShallowCol = new THREE.Color();

    enableSceneApparatusShadows(scene);

    return {
      scene,
      cameraPos: (isReal ? [0.15, 3.1, 8.6] : [0.3, 3.05, 7.6]) as [number, number, number],
      targetPos: [0.1, 1.55, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const mSolute = Math.max(0.1, params.mSolute ?? 8.0); // g (CuSO4·5H2O)
        const vRaw = Math.max(0.02, params.V ?? 0.25);
        // Handle L (standard 0.1..1.0) or mL (> 5)
        const volL = vRaw > 5 ? vRaw / 1000 : vRaw;

        const cm = mSolute / volL; // g/L
        const cMol = cm / M_CUSO4_5H2O; // mol/L (M = 249.7 g/mol)

        // Beer-Lambert visual color saturation directly proportional to C
        const intensity = 1 - Math.exp(-cMol * 4.5); // smooth 0..1 curve
        if (intensity < 0.45) {
          tmpCol.copy(paleBlue).lerp(midBlue, intensity / 0.45);
        } else {
          tmpCol.copy(midBlue).lerp(deepRoyalBlue, (intensity - 0.45) / 0.55);
        }
        cuSolMat.color.lerp(tmpCol, Math.min(1, dt * 8));
        cuSolMat.attenuationColor.copy(cuSolMat.color);
        cuSolMat.opacity = THREE.MathUtils.lerp(0.32, 0.92, intensity);
        cuMeniscusMat.color.copy(cuSolMat.color).lerp(new THREE.Color(0xffffff), 0.35);
        cuShallowCol.copy(cuSolMat.color).lerp(new THREE.Color(0xffffff), 0.35);
        (cuTopMat.uniforms.uDeepColor.value as THREE.Color).copy(cuSolMat.color).multiplyScalar(0.76);
        (cuTopMat.uniforms.uShallowColor.value as THREE.Color).copy(cuShallowCol);
        if (sprayerLiquidMat) {
          sprayerLiquidMat.color.copy(cuSolMat.color);
          sprayerLiquidMat.attenuationColor.copy(cuSolMat.color);
        }

        // Liquid height inside volumetric flask tracks V (up toward white gauge mark)
        const volFrac = THREE.MathUtils.clamp((volL - 0.1) / 0.9, 0.05, 1.0);
        const targetFillY = THREE.MathUtils.lerp(0.68, gaugeY + 0.02, volFrac);
        if (Math.abs(targetFillY - lastFillY) > 0.015) {
          lastFillY = targetFillY;
          cuSolMesh.geometry.dispose();
          cuSolMesh.geometry = buildVolumetricLiquidGeometry(targetFillY);
        }
        const surfR = Math.max(0.05, flaskInnerRadius(targetFillY) - 0.015);
        cuTopMesh.position.set(flaskX, flaskBaseY + targetFillY, 0);
        cuTopMesh.scale.set(surfR, surfR, 1);
        cuMeniscus.position.set(flaskX, flaskBaseY + targetFillY + 0.005, 0);
        cuMeniscus.scale.set(surfR, surfR, 0.25);
        if (playing) {
          cuTopMat.uniforms.uTime.value = elapsed;
        }

        // Scale crystal mound & visible count proportionally to mSolute (1..30 g)
        const visibleCount = Math.max(2, Math.min(crystals.length, Math.round((mSolute / 30) * crystals.length)));
        const moundScale = THREE.MathUtils.clamp(0.52 + Math.cbrt(mSolute / 15) * 0.58, 0.52, 1.38);
        crystalGroup.scale.set(moundScale, moundScale, moundScale);
        crystals.forEach((c, idx) => {
          c.visible = idx < visibleCount;
        });

        // Animate agricultural mist cone in real mode
        if (mistPoints && mistPositions) {
          const tBase = playing ? elapsed : 0.5;
          for (let i = 0; i < mistPositions.length / 3; i++) {
            const p = (tBase * 1.4 + (i * 0.173) % 1) % 1;
            const spread = p * 0.55;
            const ang = i * 2.399;
            mistPositions[i * 3] = sprX - 1.25 - p * 0.85;
            mistPositions[i * 3 + 1] = 1.85 + Math.cos(ang) * spread * 0.5 - p * 0.35;
            mistPositions[i * 3 + 2] = 0.35 + Math.sin(ang) * spread;
          }
          (mistPoints.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
          (mistPoints.material as THREE.PointsMaterial).color.copy(cuSolMat.color);
        }

        balance.setReading(`${mSolute.toFixed(1)} g`, '#38bdf8');
        cLabel.setText(`C = ${cMol.toFixed(3)} mol/L`, '#38bdf8');
        cmLabel.setText(`Cm = ${cm.toFixed(1)} g/L`, '#fbbf24');
        volLabel.setText(volL < 1 ? `V = ${(volL * 1000).toFixed(0)} mL` : `V = ${volL.toFixed(2)} L`, '#e2e8f0');
      },
      dispose: () => disposeScene(scene),
    };
  }

  // --------------------------------------------------------------------------
  // 6. ESTERIFICATION-HYDROLYSIS — Chauffage à reflux 3D, réfrigérant à boules, H2SO4
  // --------------------------------------------------------------------------
  addRealisticLabBench(scene, 9.4, 4.6);

  const rxX = 0.0;
  addContactShadow(scene, -0.75, -0.1, 1.38, 0.44);
  addContactShadow(scene, rxX, 0, 0.92, 0.42);
  addContactShadow(scene, 2.45, 0.3, 0.52, 0.38);
  if (isReal) addContactShadow(scene, -2.35, 0.25, 0.72, 0.4);

  // Retort stand (Potence) holding flask neck & bulb condenser
  const rBase = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.16, 1.5),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.45 })
  );
  rBase.position.set(-0.75, 0.24, -0.1);
  const rRod = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 5.1, 14),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 })
  );
  rRod.position.set(-1.45, 2.84, -0.1);
  scene.add(rBase, rRod);

  // Two clamp arms (one on flask neck, one on vertical condenser)
  [2.28, 3.92].forEach((cy) => {
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(1.42, 0.08, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.72, roughness: 0.3 })
    );
    arm.position.set(-0.74, cy, -0.1);
    const collar = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.032, 8, 20),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7 })
    );
    collar.rotation.x = Math.PI / 2;
    collar.position.set(rxX, cy, 0);
    scene.add(arm, collar);
  });

  // Lab scissor jack (Élévateur) under heating mantle
  const jackMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.35 });
  const jackBot = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 1.05), jackMat);
  jackBot.position.set(rxX, 0.2, 0);
  const jackTop = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 1.05), jackMat);
  jackTop.position.set(rxX, 0.56, 0);
  const strut1 = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.06, 0.06), jackMat);
  strut1.position.set(rxX, 0.38, 0.38);
  strut1.rotation.z = 0.45;
  const strut2 = strut1.clone();
  strut2.rotation.z = -0.45;
  scene.add(jackBot, jackTop, strut1, strut2);

  // Electric Heating Mantle (Chauffe-ballon électrique) glowing red with temp
  const mantleShell = new THREE.Mesh(
    new THREE.CylinderGeometry(0.76, 0.84, 0.72, 28),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.55, roughness: 0.42 })
  );
  mantleShell.position.set(rxX, 0.96, 0);
  mantleShell.castShadow = true;
  scene.add(mantleShell);

  // Glowing inner heating element ring & bowl
  const heaterMat = new THREE.MeshStandardMaterial({
    color: 0x475569,
    emissive: 0xef4444,
    emissiveIntensity: 0.0,
    roughness: 0.4,
  });
  const heaterRing = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.075, 12, 28), heaterMat);
  heaterRing.rotation.x = Math.PI / 2;
  heaterRing.position.set(rxX, 1.28, 0);
  scene.add(heaterRing);

  const heaterLight = new THREE.PointLight(0xff4500, 0, 3.6);
  heaterLight.position.set(rxX, 1.38, 0.25);
  scene.add(heaterLight);

  // Thermostat dial & indicator LED on front of mantle
  const knob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.12, 0.1, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
  );
  knob.rotation.x = Math.PI / 2;
  knob.position.set(rxX - 0.28, 0.88, 0.82);
  const heatLedMat = new THREE.MeshStandardMaterial({
    color: 0xef4444,
    emissive: 0xef4444,
    emissiveIntensity: 0.4,
  });
  const heatLed = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), heatLedMat);
  heatLed.position.set(rxX + 0.32, 0.88, 0.82);
  scene.add(knob, heatLed);

  // Round-Bottom Flask (Ballon à fond rond — borosilicate PBR IOR 1.52)
  const rxGlassMat = createGlassMaterial(1.52, 0xeef8ff, 0.26);
  const flaskCenterY = 1.62;
  const flaskR = 0.66;
  const flaskBody = new THREE.Mesh(new THREE.SphereGeometry(flaskR, 28, 28), rxGlassMat);
  flaskBody.position.set(rxX, flaskCenterY, 0);
  const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.56, 20, 1, true), rxGlassMat);
  flaskNeck.position.set(rxX, flaskCenterY + 0.78, 0);
  scene.add(flaskBody, flaskNeck);

  // Liquid reaction mixture inside lower hemisphere of round-bottom flask (realistic PBR IOR 1.333)
  const rxLiquidMat = createRealisticWaterMaterial(0xfde68a, 0.78);
  const rxLiquid = new THREE.Mesh(
    new THREE.SphereGeometry(flaskR - 0.045, 24, 20, 0, Math.PI * 2, Math.PI * 0.46, Math.PI * 0.54),
    rxLiquidMat
  );
  rxLiquid.position.set(rxX, flaskCenterY, 0);

  // Animated boiling/simmering GLSL top liquid surface (mode 2)
  const rxSurfaceMat = createWaterWaveShaderMaterial({
    deepColor: 0xd97706,
    shallowColor: 0xfef08a,
    opacity: 0.86,
    mode: 2,
  });
  rxSurfaceMat.uniforms.uAmplitude.value = 0.012;
  const rxSurface = new THREE.Mesh(new THREE.CircleGeometry(flaskR - 0.052, 32), rxSurfaceMat);
  rxSurface.rotation.x = -Math.PI / 2;
  rxSurface.position.set(rxX, flaskCenterY + 0.06, 0);

  // Concave specular meniscus ring inside round-bottom flask
  const rxMeniscusMat = new THREE.MeshPhysicalMaterial({
    color: 0xfef08a,
    transparent: true,
    opacity: 0.86,
    roughness: 0.04,
    ior: 1.333,
    clearcoat: 1.0,
    clearcoatRoughness: 0.03,
  });
  const rxMeniscus = new THREE.Mesh(new THREE.TorusGeometry(flaskR - 0.056, 0.018, 10, 32), rxMeniscusMat);
  rxMeniscus.rotation.x = Math.PI / 2;
  rxMeniscus.position.set(rxX, flaskCenterY + 0.066, 0);
  scene.add(rxLiquid, rxSurface, rxMeniscus);

  // Boiling bubbles inside liquid (animated when temp >= 70 °C)
  const bubbleGeo = new THREE.SphereGeometry(0.036, 8, 8);
  const bubbleMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xfef3c7,
    emissiveIntensity: 0.35,
    transparent: true,
    opacity: 0.8,
  });
  const boilBubbles: { mesh: THREE.Mesh; phase: number; angle: number; rad: number; speed: number }[] = [];
  for (let i = 0; i < 24; i++) {
    const b = new THREE.Mesh(bubbleGeo, bubbleMat);
    b.visible = false;
    scene.add(b);
    boilBubbles.push({
      mesh: b,
      phase: (i * 0.137) % 1,
      angle: i * 2.1,
      rad: 0.08 + ((i * 37) % 100) / 100 * 0.38,
      speed: 0.7 + (i % 5) * 0.22,
    });
  }

  // Vertical Bulb Condenser (Réfrigérant à boules / Allihn condenser — borosilicate PBR IOR 1.52)
  const condBotY = 2.66;
  const condHeight = 2.25;
  const condJacket = new THREE.Mesh(
    new THREE.CylinderGeometry(0.26, 0.26, condHeight, 24, 1, true),
    createGlassMaterial(1.52, 0xdbeafe, 0.26)
  );
  condJacket.position.set(rxX, condBotY + condHeight / 2, 0);
  scene.add(condJacket);

  // 4 realistic inner glass condensation bulbs (boules)
  const innerTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, condHeight + 0.28, 16, 1, true),
    rxGlassMat
  );
  innerTube.position.set(rxX, condBotY + condHeight / 2, 0);
  scene.add(innerTube);

  const condBulbMat = createGlassMaterial(1.52, 0xe0f2fe, 0.36);
  for (let i = 0; i < 4; i++) {
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.155, 18, 16),
      condBulbMat
    );
    bulb.scale.set(1, 1.12, 1);
    bulb.position.set(rxX, condBotY + 0.34 + i * 0.52, 0);
    scene.add(bulb);
  }

  // Cooling water tubing: Cold water IN at BOTTOM, warm water OUT at TOP, connected down to benchtop
  scene.add(
    createWire(
      [
        [rxX + 0.25, condBotY + 0.22, 0],
        [rxX + 0.95, condBotY + 0.14, 0.18],
        [rxX + 1.45, 0.17, 0.35],
      ],
      0x0284c7,
      0.032
    )
  );
  scene.add(
    createWire(
      [
        [rxX + 0.25, condBotY + condHeight - 0.22, 0],
        [rxX + 1.02, condBotY + condHeight - 0.18, -0.15],
        [rxX + 1.55, 0.17, -0.25],
      ],
      0x38bdf8,
      0.032
    )
  );

  // Benchtop water tap / drain connectors grounding the condenser hoses
  const fittingMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.75, roughness: 0.28 });
  const inFitting = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.12, 16), fittingMat);
  inFitting.position.set(rxX + 1.45, 0.22, 0.35);
  const outFitting = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.12, 16), fittingMat);
  outFitting.position.set(rxX + 1.55, 0.22, -0.25);
  scene.add(inFitting, outFitting);

  const inTag = createTextSprite('Entrée eau froide', '#38bdf8');
  inTag.scale.set(1.35, 0.26, 1);
  inTag.position.set(rxX + 1.15, condBotY + 0.38, 0.25);
  const outTag = createTextSprite('Sortie eau tiède', '#7dd3fc');
  outTag.scale.set(1.32, 0.26, 1);
  outTag.position.set(rxX + 1.18, condBotY + condHeight - 0.08, 0);
  scene.add(inTag, outTag);

  // Falling condensation reflux droplets inside bulb condenser
  const condDrops: { mesh: THREE.Mesh; phase: number; xOff: number }[] = [];
  const condDropGeo = new THREE.SphereGeometry(0.038, 10, 10);
  const condDropMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.45,
    roughness: 0.15,
  });
  for (let i = 0; i < 8; i++) {
    const cd = new THREE.Mesh(condDropGeo, condDropMat);
    cd.visible = false;
    scene.add(cd);
    condDrops.push({ mesh: cd, phase: i / 8, xOff: ((i % 3) - 1) * 0.045 });
  }

  // H2SO4 Catalyst Dropper Bottle on the right (glows when catalyst === 1!)
  const catX = 2.45;
  const catGroup = new THREE.Group();
  catGroup.position.set(catX, 0.16, 0.3);

  const catBottleMat = new THREE.MeshStandardMaterial({
    color: 0x78350f,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.0,
    roughness: 0.28,
    metalness: 0.15,
  });
  const catBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.92, 20), catBottleMat);
  catBody.position.y = 0.46;
  catBody.castShadow = true;
  const catCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.16, 0.18, 0.18, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4 })
  );
  catCap.position.y = 1.01;
  const catBulb = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.09, 0.16, 8, 12),
    new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 })
  );
  catBulb.position.y = 1.24;

  // Glowing catalyst base aura ring (visible when catalyst === 1)
  const catAuraMat = new THREE.MeshBasicMaterial({
    color: 0xfacc15,
    transparent: true,
    opacity: 0.0,
    side: THREE.DoubleSide,
  });
  const catAura = new THREE.Mesh(new THREE.RingGeometry(0.38, 0.56, 28), catAuraMat);
  catAura.rotation.x = -Math.PI / 2;
  catAura.position.y = 0.02;
  const catLight = new THREE.PointLight(0xfbbf24, 0, 3.2);
  catLight.position.set(0, 0.8, 0.3);

  catGroup.add(catBody, catCap, catBulb, catAura, catLight);
  scene.add(catGroup);

  const catLabel = createDynamicLabel('H₂SO₄ (cat.) : OFF', '#94a3b8');
  catLabel.sprite.scale.set(1.55, 0.32, 1);
  catLabel.sprite.position.set(catX, 1.82, 0.3);
  scene.add(catLabel.sprite);

  // Real mode: Golden Banana Aroma Flacon (Arôme banane — Éthanoate d'isoamyle) on left
  let aromaLiquidMat: THREE.MeshStandardMaterial | null = null;
  if (isReal) {
    const arX = -2.35;
    const aromaGroup = new THREE.Group();
    aromaGroup.position.set(arX, 0.16, 0.25);

    const flaconGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.48, 1.08, 8),
      createGlassMaterial(1.52, 0xfef9c3, 0.34)
    );
    flaconGlass.position.y = 0.54;
    aromaLiquidMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xeab308,
      emissiveIntensity: 0.45,
      roughness: 0.15,
    });
    const flaconLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.43, 0.78, 8), aromaLiquidMat);
    flaconLiquid.position.y = 0.42;
    const flaconNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.18, 0.28, 14),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 })
    );
    flaconNeck.position.y = 1.22;
    const flaconCork = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.14, 0.22, 14),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.75 })
    );
    flaconCork.position.y = 1.44;

    // Stylized curved golden banana prop beside the flacon
    const bananaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, 0.08, 0.65),
      new THREE.Vector3(-0.08, 0.12, 0.78),
      new THREE.Vector3(0.24, 0.14, 0.72),
      new THREE.Vector3(0.48, 0.2, 0.52),
    ]);
    const banana = new THREE.Mesh(
      new THREE.TubeGeometry(bananaCurve, 18, 0.085, 10, false),
      new THREE.MeshStandardMaterial({ color: 0xfde047, roughness: 0.4 })
    );
    aromaGroup.add(flaconGlass, flaconLiquid, flaconNeck, flaconCork, banana);
    scene.add(aromaGroup);

    const aromaTag = createTextSprite('Arôme Banane ★ Ester', '#fde047', 'rgba(113,63,18,0.88)');
    aromaTag.scale.set(1.85, 0.34, 1);
    aromaTag.position.set(arX + 0.1, 2.02, 0.25);
    scene.add(aromaTag);
  }

  // Live Yield & Temperature Labels
  const yieldLabel = createWideDynamicLabel('Rendement r = 66.7 %', '#fbbf24');
  yieldLabel.sprite.scale.set(2.35, 0.42, 1);
  yieldLabel.sprite.position.set(0.0, 5.42, 0);
  scene.add(yieldLabel.sprite);

  const tempLabel = createWideDynamicLabel('T = 75 °C | t1/2 = 30.0 min', '#fb7185');
  tempLabel.sprite.scale.set(2.35, 0.36, 1);
  tempLabel.sprite.position.set(1.95, 3.65, 0);
  scene.add(tempLabel.sprite);

  const paleMixCol = new THREE.Color(0xfef9c3);
  const goldEsterCol = new THREE.Color(0xf59e0b);
  const tmpMixCol = new THREE.Color();
  const rxShallowCol = new THREE.Color();

  enableSceneApparatusShadows(scene);

  return {
    scene,
    cameraPos: (isReal ? [0.05, 3.35, 9.0] : [0.45, 3.35, 8.2]) as [number, number, number],
    targetPos: [0.0, 2.55, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const nAcid = Math.max(0.1, params.nAcid ?? 1.0);
      const nAlcohol = Math.max(0.1, params.nAlcohol ?? 1.0);
      const temp = params.temp ?? 75;
      const catalyst = Math.round(params.catalyst ?? 0);

      // Exact primary alcohol esterification equilibrium (K = 4):
      // x_eq^2 / ((nA - x_eq)(nB - x_eq)) = 4 => 3 x^2 - 4(nA+nB)x + 4 nA nB = 0
      const disc = Math.max(0, nAcid * nAcid - nAcid * nAlcohol + nAlcohol * nAlcohol);
      const xEq = (2 * (nAcid + nAlcohol) - 2 * Math.sqrt(disc)) / 3;
      const nLim = Math.min(nAcid, nAlcohol);
      const yieldPct = Math.min(99.9, (xEq / Math.max(nLim, 1e-6)) * 100);

      // Kinetics half-time (matches wave2Labs)
      const catFactor = catalyst === 1 ? 4 : 1;
      const tempFactor = Math.pow(2, (temp - 25) / 15);
      const tHalf = 240 / (catFactor * tempFactor);

      // Heating mantle glow intensity scales with temperature (25..90 °C)
      const heatFrac = THREE.MathUtils.clamp((temp - 25) / 65, 0, 1);
      heaterMat.emissiveIntensity = heatFrac * 2.5;
      heaterMat.color.setHex(heatFrac > 0.3 ? 0x991b1b : 0x475569);
      heaterLight.intensity = heatFrac * 3.4;
      heatLedMat.emissiveIntensity = 0.25 + heatFrac * 1.4;
      knob.rotation.y = heatFrac * Math.PI * 1.3;

      // Reaction liquid becomes richer golden-amber as yield increases
      const yFrac = THREE.MathUtils.clamp((yieldPct - 50) / 48, 0, 1);
      tmpMixCol.copy(paleMixCol).lerp(goldEsterCol, yFrac);
      rxLiquidMat.color.lerp(tmpMixCol, Math.min(1, dt * 6));
      rxLiquidMat.attenuationColor.copy(rxLiquidMat.color);
      rxMeniscusMat.color.copy(rxLiquidMat.color).lerp(new THREE.Color(0xffffff), 0.25);
      rxShallowCol.copy(rxLiquidMat.color).lerp(new THREE.Color(0xffffff), 0.32);
      (rxSurfaceMat.uniforms.uDeepColor.value as THREE.Color).copy(rxLiquidMat.color).multiplyScalar(0.78);
      (rxSurfaceMat.uniforms.uShallowColor.value as THREE.Color).copy(rxShallowCol);
      if (playing) {
        rxSurfaceMat.uniforms.uTime.value = elapsed * (temp >= 70 ? 2.1 : 1.0);
      }
      rxSurfaceMat.uniforms.uAmplitude.value = temp >= 70 ? 0.022 + ((temp - 70) / 20) * 0.016 : 0.008;
      if (aromaLiquidMat) {
        aromaLiquidMat.emissiveIntensity = 0.25 + yFrac * 0.95;
      }

      // Boiling bubbles inside flask when temp >= 70 °C
      const isBoiling = temp >= 70;
      const boilSpeed = 0.75 + ((temp - 70) / 20) * 1.4 + (catalyst === 1 ? 0.35 : 0);
      boilBubbles.forEach((b) => {
        b.mesh.visible = isBoiling;
        if (!isBoiling) return;
        if (playing) {
          b.phase = (b.phase + dt * b.speed * boilSpeed) % 1;
        }
        const y = flaskCenterY - 0.52 + b.phase * 0.58;
        const spread = Math.sin(b.phase * Math.PI) * 0.04;
        b.mesh.position.set(
          rxX + Math.cos(b.angle + elapsed * 2) * b.rad + spread,
          y,
          Math.sin(b.angle + elapsed * 2) * b.rad
        );
        b.mesh.scale.setScalar(0.55 + b.phase * 0.7);
      });

      // Falling reflux condensation droplets inside vertical bulb condenser
      const isRefluxing = temp >= 65;
      const dropSpeed = 0.45 + THREE.MathUtils.clamp((temp - 65) / 25, 0, 1) * 0.85;
      condDrops.forEach((d) => {
        d.mesh.visible = isRefluxing;
        if (!isRefluxing) return;
        if (playing) {
          d.phase = (d.phase + dt * dropSpeed) % 1;
        }
        const y = condBotY + condHeight - 0.15 - d.phase * (condHeight + 0.55);
        d.mesh.position.set(rxX + d.xOff, y, 0.02);
      });

      // H2SO4 Catalyst bottle glow when catalyst === 1
      const catOn = catalyst === 1;
      const catPulse = 0.65 + 0.35 * Math.sin(elapsed * 4.2);
      catBottleMat.emissiveIntensity = catOn ? 0.65 * catPulse : 0;
      catAuraMat.opacity = catOn ? 0.55 * catPulse : 0;
      catLight.intensity = catOn ? 2.1 * catPulse : 0;
      catLabel.setText(catOn ? 'H₂SO₄ (cat.) : ACTIF ★' : 'H₂SO₄ (cat.) : SANS', catOn ? '#facc15' : '#94a3b8');

      // Yield label turns emerald green when r >= 88 %!
      const yieldColor = yieldPct >= 88 ? '#34d399' : yieldPct >= 75 ? '#38bdf8' : '#fbbf24';
      yieldLabel.setText(`Rendement r = ${yieldPct.toFixed(1)} %`, yieldColor);
      tempLabel.setText(
        isBoiling
          ? `T = ${temp.toFixed(0)} °C (Reflux) · t1/2 = ${tHalf.toFixed(1)} min`
          : `T = ${temp.toFixed(0)} °C · t1/2 = ${tHalf.toFixed(1)} min`,
        isBoiling ? '#fb7185' : '#94a3b8'
      );
    },
    dispose: () => disposeScene(scene),
  };
}
