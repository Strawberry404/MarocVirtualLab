import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createTextSprite,
  disposeScene,
} from './sceneHelpers';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const G_ACCEL = 9.81;

// ============================================================================
// SHARED PROCEDURAL TEXTURES & HELPERS
// ============================================================================

/** Soft radial contact shadow decal to ground apparatus naturally on the bench */
function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 8, 64, 64, 62);
  grad.addColorStop(0, 'rgba(2, 6, 23, 0.58)');
  grad.addColorStop(0.55, 'rgba(2, 6, 23, 0.24)');
  grad.addColorStop(1, 'rgba(2, 6, 23, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

function createContactShadow(
  tex: THREE.CanvasTexture,
  w: number,
  d: number,
  x: number,
  y: number,
  z: number,
  opacity = 0.85
): THREE.Mesh {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(w, d),
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity,
      depthWrite: false,
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, y, z);
  return mesh;
}

/** Warm natural wood grain texture for benches, wooden crates, resonance boxes & stands */
function createWoodTexture(baseHex = '#925224', grainHex = '#6c3814'): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 256);

  // Organic wood fibers & subtle plank lines
  for (let i = 0; i < 65; i++) {
    const y = (i / 65) * 256;
    ctx.strokeStyle = i % 5 === 0 ? grainHex : 'rgba(255, 232, 195, 0.08)';
    ctx.lineWidth = i % 7 === 0 ? 2.4 : 1.1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 32) {
      const wave = Math.sin(x * 0.018 + i * 0.6) * 3.2 + Math.cos(x * 0.007 + i) * 1.8;
      ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Enhanced laboratory workbench with warm oak (real) or brushed slate (lab) trim & corner clamps */
function createEnhancedBench(
  width: number,
  depth: number,
  isReal: boolean,
  textures: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();
  const baseTable = createLabTable(width, depth);
  group.add(baseTable);

  // Warm wood overlay slab in real mode for a tactile classroom/workshop feel
  if (isReal) {
    const woodTex = createWoodTexture('#7c4a26', '#563015');
    textures.push(woodTex);
    const woodTop = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, 0.018, depth - 0.08),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.68, metalness: 0.06 })
    );
    woodTop.position.y = 0.162;
    woodTop.receiveShadow = true;
    group.add(woodTop);
  }

  // Brushed metallic corner edge brackets & subtle bench clamps
  const bracketMat = new THREE.MeshStandardMaterial({
    color: isReal ? 0xb45309 : 0x64748b,
    metalness: 0.78,
    roughness: 0.28,
  });
  const hw = width / 2;
  const hd = depth / 2;
  [
    [-hw + 0.06, -hd + 0.06],
    [hw - 0.06, -hd + 0.06],
    [-hw + 0.06, hd - 0.06],
    [hw - 0.06, hd - 0.06],
  ].forEach(([cx, cz]) => {
    const cap = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), bracketMat);
    cap.position.set(cx, 0.085, cz);
    group.add(cap);
  });

  // Back anodized splash-guard rail
  const backRail = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.09, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.3 })
  );
  backRail.position.set(0, 0.18, -hd + 0.03);
  group.add(backRail);

  return group;
}

/** 3D directional arrow whose shaft scales cleanly without distorting its cone tip */
function createForceArrow(
  color: number,
  shaftRadius = 0.052,
  headRadius = 0.135,
  headLength = 0.3
): {
  group: THREE.Group;
  setArrow: (origin: THREE.Vector3, dir: THREE.Vector3, length: number, hexColor?: number) => void;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.28,
    metalness: 0.18,
  });

  const shaftGeo = new THREE.CylinderGeometry(shaftRadius, shaftRadius, 1, 14);
  shaftGeo.translate(0, 0.5, 0);
  const shaft = new THREE.Mesh(shaftGeo, mat);

  const headGeo = new THREE.ConeGeometry(headRadius, headLength, 16);
  headGeo.translate(0, headLength / 2, 0);
  const head = new THREE.Mesh(headGeo, mat);

  group.add(shaft, head);
  addHiddenArrowGhost(group);

  const tmpDir = new THREE.Vector3();
  const setArrow = (origin: THREE.Vector3, dir: THREE.Vector3, length: number, hexColor?: number) => {
    if (!Number.isFinite(length) || length < 0.08 || dir.lengthSq() < 1e-8) {
      group.visible = false;
      return;
    }
    group.visible = true;
    if (hexColor !== undefined) {
      mat.color.setHex(hexColor);
      mat.emissive.setHex(hexColor);
    }
    group.position.copy(origin);
    tmpDir.copy(dir).normalize();
    group.quaternion.setFromUnitVectors(UP_VEC, tmpDir);
    const shaftLen = Math.max(0.05, length - headLength);
    shaft.scale.set(1, shaftLen, 1);
    head.position.set(0, shaftLen, 0);
  };

  return { group, setArrow };
}

/** Procedural graduated aluminum meter-stick rail texture for push-pull-gravity */
function createGraduatedRailTexture(isReal: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;

  // Brushed metallic aluminum deck
  const bg = ctx.createLinearGradient(0, 0, 0, 160);
  bg.addColorStop(0, isReal ? '#475569' : '#334155');
  bg.addColorStop(0.5, isReal ? '#64748b' : '#475569');
  bg.addColorStop(1, isReal ? '#334155' : '#1e293b');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 1024, 160);

  // Subtle brushed aluminum streaks
  ctx.strokeStyle = 'rgba(255,255,255,0.05)';
  ctx.lineWidth = 1;
  for (let y = 4; y < 160; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  // Machined wheel grooves
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(0, 18, 1024, 14);
  ctx.fillRect(0, 128, 1024, 14);

  // Delivery zone stripe on the right in real mode
  if (isReal) {
    ctx.fillStyle = 'rgba(16,185,129,0.28)';
    ctx.fillRect(740, 34, 268, 92);
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 4;
    ctx.strokeRect(742, 36, 264, 88);
  }

  // Crisp meter-stick yellow/ivory graduation strip along front groove
  ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
  ctx.fillRect(16, 78, 992, 48);

  // Ruler ticks (-3 m to +3 m, with 25 cm minor ticks)
  ctx.font = 'bold 22px Inter, monospace';
  ctx.textAlign = 'center';
  for (let i = 0; i <= 48; i++) {
    const x = 32 + (i / 48) * 960;
    const isMeter = i % 8 === 0;
    const isHalf = i % 4 === 0;
    ctx.strokeStyle = isMeter ? '#fbbf24' : '#cbd5e1';
    ctx.lineWidth = isMeter ? 3 : isHalf ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(x, 126);
    ctx.lineTo(x, isMeter ? 94 : isHalf ? 106 : 115);
    ctx.stroke();
    if (isMeter) {
      const mVal = -3 + i / 8;
      const label = mVal === 0 ? '0 m' : `${mVal > 0 ? '+' : ''}${mVal} m`;
      ctx.fillStyle = mVal === 0 ? '#fbbf24' : '#f8fafc';
      ctx.fillText(label, x, 74);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural vertical height scale strip (0.0 m .. 2.0 m) for drop stand */
function createHeightScaleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#fef3c7';
  ctx.fillRect(0, 0, 128, 512);
  ctx.strokeStyle = '#92400e';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 124, 508);

  ctx.font = 'bold 20px Inter, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  for (let i = 0; i <= 20; i++) {
    const frac = i / 20;
    const y = 486 - frac * 460;
    const isMajor = i % 5 === 0;
    ctx.strokeStyle = isMajor ? '#78350f' : '#b45309';
    ctx.lineWidth = isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(6, y);
    ctx.lineTo(isMajor ? 46 : 28, y);
    ctx.stroke();
    if (isMajor) {
      ctx.fillStyle = '#451a03';
      ctx.fillText(`${(i * 0.1).toFixed(1)}m`, 52, y);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural vertical °C thermometer scale plate (-10..80 °C) with metallic look */
function createThermometerScaleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const gradBg = ctx.createLinearGradient(0, 0, 256, 0);
  gradBg.addColorStop(0, '#e2e8f0');
  gradBg.addColorStop(0.5, '#f8fafc');
  gradBg.addColorStop(1, '#cbd5e1');
  ctx.fillStyle = gradBg;
  ctx.fillRect(0, 0, 256, 512);
  ctx.strokeStyle = '#64748b';
  ctx.lineWidth = 6;
  ctx.strokeRect(3, 3, 250, 506);

  // Colored temperature zone strip on right side
  const grad = ctx.createLinearGradient(0, 470, 0, 40);
  grad.addColorStop(0.0, '#38bdf8'); // -10 °C
  grad.addColorStop(0.14, '#7dd3fc'); // 0 °C
  grad.addColorStop(0.45, '#34d399'); // 30 °C
  grad.addColorStop(0.68, '#f59e0b'); // 50 °C
  grad.addColorStop(1.0, '#ef4444'); // 80 °C
  ctx.fillStyle = grad;
  ctx.fillRect(216, 40, 22, 430);

  // Ticks from -10 to 80 °C
  ctx.font = 'bold 26px Inter, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  for (let t = -10; t <= 80; t += 5) {
    const frac = (t + 10) / 90;
    const y = 470 - frac * 430;
    const isMajor = t % 10 === 0;
    ctx.strokeStyle = t === 0 ? '#0284c7' : t >= 50 ? '#dc2626' : '#1e293b';
    ctx.lineWidth = t === 0 ? 4 : isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(20, y);
    ctx.lineTo(isMajor ? 76 : 50, y);
    ctx.stroke();
    if (isMajor) {
      ctx.fillStyle = t === 0 ? '#0284c7' : t >= 50 ? '#dc2626' : '#0f172a';
      ctx.fillText(`${t}°C`, 86, y);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Transparent white-enamel borosilicate beaker graduation lines (50..250 mL) */
function createBeakerGradTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 512, 256);

  // Place graduation ladder on front face (center of UV wrap)
  const cx = 256;
  ctx.strokeStyle = 'rgba(248, 250, 252, 0.9)';
  ctx.fillStyle = 'rgba(248, 250, 252, 0.92)';
  ctx.font = 'bold 20px Inter, monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';

  // Vertical spine
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(cx - 26, 38);
  ctx.lineTo(cx - 26, 224);
  ctx.stroke();

  const marks = [50, 100, 150, 200, 250];
  marks.forEach((ml, idx) => {
    const y = 216 - idx * 42;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx - 26, y);
    ctx.lineTo(cx + 14, y);
    ctx.stroke();
    ctx.fillText(`${ml} mL`, cx + 22, y);

    if (idx < marks.length - 1) {
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 26, y - 21);
      ctx.lineTo(cx - 4, y - 21);
      ctx.stroke();
    }
  });

  ctx.font = 'bold 16px Inter, sans-serif';
  ctx.fillStyle = 'rgba(226, 232, 240, 0.78)';
  ctx.fillText('BORO 3.3', cx - 108, 60);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural Moroccan Bendir goatskin drumhead texture with organic grain & geometric motif */
function createBendirTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Warm stretched parchment/goatskin radial gradient
  const grad = ctx.createRadialGradient(256, 256, 24, 256, 256, 252);
  grad.addColorStop(0, '#fef3c7');
  grad.addColorStop(0.55, '#f4d392');
  grad.addColorStop(0.84, '#d9a45b');
  grad.addColorStop(1, '#a96e2c');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle organic goat-skin grain & mottled parchment pores
  for (let i = 0; i < 650; i++) {
    const px = ((i * 97 + 31) % 500) + 6;
    const py = ((i * 53 + 17) % 500) + 6;
    const r = 1.2 + (i % 5) * 0.9;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(120, 53, 15, 0.055)' : 'rgba(255, 251, 235, 0.09)';
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle warm concentric tension sheen
  ctx.strokeStyle = 'rgba(146, 64, 14, 0.12)';
  ctx.lineWidth = 2;
  for (let r = 60; r <= 170; r += 36) {
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Traditional Moroccan / Amazigh geometric decorative ring
  ctx.strokeStyle = '#9a3412';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(256, 256, 214, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = '#b45309';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(256, 256, 188, 0, Math.PI * 2);
  ctx.stroke();

  // Geometric diamond motif around circumference
  const petals = 16;
  for (let i = 0; i < petals; i++) {
    const a = (i / petals) * Math.PI * 2;
    const cx = 256 + Math.cos(a) * 201;
    const cy = 256 + Math.sin(a) * 201;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(a);
    ctx.fillStyle = i % 2 === 0 ? '#b91c1c' : '#0f766e';
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.lineTo(10, 0);
    ctx.lineTo(0, 10);
    ctx.lineTo(-10, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Subtle gut snare strings shadow visible beneath skin across diameter
  ctx.strokeStyle = 'rgba(92, 38, 12, 0.24)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(36, 248);
  ctx.lineTo(476, 248);
  ctx.moveTo(36, 264);
  ctx.lineTo(476, 264);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Helical brass bumper spring mesh oriented along X */
function createBrassSpring(length = 0.26, radius = 0.065, turns = 5): THREE.Mesh {
  const pts: THREE.Vector3[] = [];
  const segs = turns * 10;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    const ang = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(t * length, Math.cos(ang) * radius, Math.sin(ang) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, segs, 0.015, 8, false);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.88,
    roughness: 0.22,
  });
  return new THREE.Mesh(geo, mat);
}

// ============================================================================
// MAIN SCENE FACTORY
// ============================================================================

export function createWave3PrimaireScene(labId: string, labMode: LabMode = 'lab') {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];
  const shadowTex = createContactShadowTexture();
  textures.push(shadowTex);

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // --------------------------------------------------------------------------
  // 1. PUSH-PULL-GRAVITY — Chariot sur rail gradué + Tour de chute libre
  // --------------------------------------------------------------------------
  if (labId === 'push-pull-gravity') {
    const bench = createEnhancedBench(9.2, 4.4, isReal, textures);
    scene.add(bench);
    const tableTopY = isReal ? 0.171 : 0.16;

    // Graduated horizontal aluminum track
    const railGroup = new THREE.Group();
    const railTex = createGraduatedRailTexture(isReal);
    textures.push(railTex);
    const railSideMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.34,
      metalness: 0.72,
    });
    const railTopMat = new THREE.MeshStandardMaterial({
      map: railTex,
      roughness: 0.45,
      metalness: 0.28,
    });
    const railMesh = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.12, 1.38), [
      railSideMat,
      railSideMat,
      railTopMat,
      railSideMat,
      railSideMat,
      railSideMat,
    ]);
    railMesh.position.set(0, tableTopY + 0.06, 0.25);
    railMesh.receiveShadow = true;
    railMesh.castShadow = true;
    railGroup.add(railMesh);

    // Metallic rail clamp mounts securing track to bench
    const clampMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.78,
      roughness: 0.28,
    });
    const boltMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.22,
    });
    [-3.1, 0, 3.1].forEach((cx) => {
      [-0.76, 0.76].forEach((czOff) => {
        const clamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.18), clampMat);
        clamp.position.set(cx, tableTopY + 0.07, 0.25 + czOff);
        clamp.castShadow = true;
        const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.06, 8), boltMat);
        bolt.position.set(cx, tableTopY + 0.16, 0.25 + czOff);
        railGroup.add(clamp, bolt);
      });
    });

    // End bumper blocks + realistic helical brass bumper springs
    const bumperMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.65 });
    const padMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85, metalness: 0.05 });
    [-3.76, 3.76].forEach((bx) => {
      const sign = bx < 0 ? 1 : -1;
      const bumper = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.36, 1.34), bumperMat);
      bumper.position.set(bx, tableTopY + 0.22, 0.25);
      bumper.castShadow = true;
      railGroup.add(bumper);

      // Twin helical brass springs facing inward
      [-0.28, 0.28].forEach((sz) => {
        const spring = createBrassSpring(0.24, 0.055, 5);
        if (sign < 0) spring.rotation.y = Math.PI;
        spring.position.set(bx + sign * 0.06, tableTopY + 0.28, 0.25 + sz);
        railGroup.add(spring);

        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.04, 14), padMat);
        cap.rotation.z = Math.PI / 2;
        cap.position.set(bx + sign * 0.31, tableTopY + 0.28, 0.25 + sz);
        railGroup.add(cap);
      });
    });

    railGroup.add(createContactShadow(shadowTex, 8.1, 1.9, 0, tableTopY + 0.004, 0.25, 0.6));
    scene.add(railGroup);

    // Dynamics Trolley (or wooden delivery crate on trolley in real mode)
    const cartGroup = new THREE.Group();
    const railSurfaceY = tableTopY + 0.12;
    const wheelR = 0.19;

    const chassisMat = new THREE.MeshStandardMaterial({
      color: isReal ? 0x475569 : 0x0284c7,
      roughness: 0.3,
      metalness: 0.55,
    });
    const chassis = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.16, 0.88), chassisMat);
    chassis.position.y = wheelR + 0.11;
    chassis.castShadow = true;
    chassis.receiveShadow = true;
    cartGroup.add(chassis);

    // Brushed aluminum side deck trim
    const deckTrim = new THREE.Mesh(
      new THREE.BoxGeometry(1.46, 0.045, 0.92),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.82, roughness: 0.25 })
    );
    deckTrim.position.y = wheelR + 0.2;
    cartGroup.add(deckTrim);

    // Cargo block / textured wooden crate
    const crateTex = createWoodTexture('#b06c35', '#783f15');
    textures.push(crateTex);
    const cargoMat = isReal
      ? new THREE.MeshStandardMaterial({ map: crateTex, roughness: 0.72, metalness: 0.05 })
      : new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.36, metalness: 0.18 });
    const cargo = new THREE.Mesh(new THREE.BoxGeometry(1.04, 0.68, 0.74), cargoMat);
    cargo.position.y = wheelR + 0.56;
    cargo.castShadow = true;
    cartGroup.add(cargo);

    // Straps / calibrated brass badge
    const strapMat = new THREE.MeshStandardMaterial({
      color: isReal ? 0x1e293b : 0xfacc15,
      roughness: 0.35,
      metalness: isReal ? 0.75 : 0.25,
    });
    [-0.34, 0.34].forEach((sx) => {
      const strap = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.7, 0.77), strapMat);
      strap.position.set(sx, wheelR + 0.56, 0);
      cartGroup.add(strap);
    });

    // Front & rear brass bumper springs on trolley
    const frontSpring = createBrassSpring(0.18, 0.042, 4);
    frontSpring.position.set(0.71, wheelR + 0.12, 0);
    cartGroup.add(frontSpring);

    // 4 realistic spoked rubberized wheels
    const wheels: THREE.Group[] = [];
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.88, metalness: 0.04 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.22, metalness: 0.85 });
    const axleMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.25, metalness: 0.88 });
    const wheelOffsets: [number, number][] = [
      [-0.46, 0.46],
      [0.46, 0.46],
      [-0.46, -0.46],
      [0.46, -0.46],
    ];
    wheelOffsets.forEach(([wx, wz]) => {
      const wg = new THREE.Group();
      wg.position.set(wx, wheelR, wz);

      // Rubber tire (torus + inner cylinder)
      const tire = new THREE.Mesh(new THREE.TorusGeometry(wheelR - 0.032, 0.038, 12, 24), tireMat);
      tire.castShadow = true;
      wg.add(tire);

      // Metallic rim ring
      const rim = new THREE.Mesh(new THREE.TorusGeometry(wheelR - 0.068, 0.016, 10, 24), rimMat);
      wg.add(rim);

      // 6 radial spokes
      for (let s = 0; s < 3; s++) {
        const spoke = new THREE.Mesh(new THREE.BoxGeometry(wheelR * 1.4, 0.022, 0.032), rimMat);
        spoke.rotation.z = (s * Math.PI) / 3;
        wg.add(spoke);
      }

      // Brass axle cap
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.095, 14), axleMat);
      hub.rotation.x = Math.PI / 2;
      wg.add(hub);

      cartGroup.add(wg);
      wheels.push(wg);
    });

    // Pull hook (left)
    const hook = new THREE.Mesh(
      new THREE.TorusGeometry(0.09, 0.024, 10, 18),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 })
    );
    hook.position.set(-0.78, wheelR + 0.14, 0);
    cartGroup.add(hook);

    // Contact shadow under cart
    cartGroup.add(createContactShadow(shadowTex, 1.75, 1.15, 0, 0.008, 0, 0.72));

    cartGroup.position.set(0, railSurfaceY, 0.25);
    scene.add(cartGroup);

    // Animated Force Vector Arrow
    const forceArrow = createForceArrow(0x10b981);
    scene.add(forceArrow.group);

    // Drop Tower & Bouncing Ball for action === 2 (Lâcher / Chute ↓)
    const dropGroup = new THREE.Group();
    const towerX = 0;
    const towerZ = 0.25;
    const towerHeight = 3.15;

    // Weighted wooden/steel base plate for drop stand
    const standBaseWoodTex = createWoodTexture('#783f15', '#4c260a');
    textures.push(standBaseWoodTex);
    const dropBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.14, 1.25),
      isReal
        ? new THREE.MeshStandardMaterial({ map: standBaseWoodTex, roughness: 0.68, metalness: 0.06 })
        : new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.6 })
    );
    dropBase.position.set(towerX - 0.3, tableTopY + 0.07, towerZ);
    dropBase.castShadow = true;
    dropBase.receiveShadow = true;
    dropGroup.add(dropBase);

    // Vertical brushed-steel drop rod
    const poleMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.84, roughness: 0.22 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, towerHeight, 16), poleMat);
    pole.position.set(towerX - 0.92, tableTopY + 0.14 + towerHeight / 2, towerZ);
    pole.castShadow = true;
    dropGroup.add(pole);

    // Graduated height scale board next to vertical steel rod
    const hScaleTex = createHeightScaleTexture();
    textures.push(hScaleTex);
    const hScaleBoard = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 2.55, 0.05),
      [
        new THREE.MeshStandardMaterial({ color: 0x78350f }),
        new THREE.MeshStandardMaterial({ color: 0x78350f }),
        new THREE.MeshStandardMaterial({ color: 0x78350f }),
        new THREE.MeshStandardMaterial({ color: 0x78350f }),
        new THREE.MeshStandardMaterial({ map: hScaleTex, roughness: 0.55 }),
        new THREE.MeshStandardMaterial({ color: 0x78350f }),
      ]
    );
    hScaleBoard.position.set(towerX - 0.62, tableTopY + 1.56, towerZ - 0.08);
    hScaleBoard.castShadow = true;
    dropGroup.add(hScaleBoard);

    // Brass clamp collar + horizontal release arm
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.22, 16), boltMat);
    collar.position.set(towerX - 0.92, tableTopY + towerHeight - 0.04, towerZ);
    dropGroup.add(collar);

    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.09, 0.14), poleMat);
    arm.position.set(towerX - 0.42, tableTopY + towerHeight - 0.04, towerZ);
    arm.castShadow = true;
    dropGroup.add(arm);

    const releaseHead = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.09, 0.16, 16), clampMat);
    releaseHead.position.set(towerX, tableTopY + towerHeight - 0.14, towerZ);
    dropGroup.add(releaseHead);

    // Cushioned rubberized landing pad with target ring
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.62, 0.08, 28),
      new THREE.MeshStandardMaterial({ color: 0x0f766e, roughness: 0.78, metalness: 0.08 })
    );
    pad.position.set(towerX, tableTopY + 0.18, towerZ);
    pad.receiveShadow = true;
    dropGroup.add(pad);

    const padRing = new THREE.Mesh(
      new THREE.RingGeometry(0.32, 0.38, 28),
      new THREE.MeshBasicMaterial({ color: 0x34d399, side: THREE.DoubleSide })
    );
    padRing.rotation.x = -Math.PI / 2;
    padRing.position.set(towerX, tableTopY + 0.224, towerZ);
    dropGroup.add(padRing);

    const ballShadow = createContactShadow(shadowTex, 0.72, 0.72, towerX, tableTopY + 0.226, towerZ, 0.8);
    dropGroup.add(ballShadow);

    const ballR = 0.27;
    const ball = new THREE.Mesh(
      new THREE.SphereGeometry(ballR, 28, 28),
      new THREE.MeshPhysicalMaterial({
        color: 0xf43f5e,
        roughness: 0.18,
        metalness: 0.12,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
        emissive: 0x881337,
        emissiveIntensity: 0.12,
      })
    );
    const ballTopY = tableTopY + towerHeight - 0.44;
    const ballBottomY = tableTopY + 0.22 + ballR;
    ball.position.set(towerX, ballTopY, towerZ);
    ball.castShadow = true;
    dropGroup.add(ball);

    const gravityArrow = createForceArrow(0xf43f5e, 0.045, 0.12, 0.26);
    dropGroup.add(gravityArrow.group);
    dropGroup.visible = false;
    scene.add(dropGroup);

    // Dynamic Labels (all scale.x >= 1.1)
    const actionLabel = createDynamicLabel('Pousser → · F = 5 N', '#34d399');
    actionLabel.sprite.scale.set(2.15, 0.42, 1);
    actionLabel.sprite.position.set(0, 2.55, 0.25);
    scene.add(actionLabel.sprite);

    const posLabel = createDynamicLabel('x = 0.00 m', '#e2e8f0');
    posLabel.sprite.scale.set(1.65, 0.36, 1);
    posLabel.sprite.position.set(0, 1.85, 0.25);
    scene.add(posLabel.sprite);

    if (isReal) {
      const zoneLbl = createTextSprite('Zone Livraison →', '#34d399');
      zoneLbl.scale.set(1.75, 0.36, 1);
      zoneLbl.position.set(2.75, 0.95, 0.25);
      scene.add(zoneLbl);
    }

    let cartCycleT = 0;
    let dropCycleT = 0;
    let prevCartX = 0;
    let lastAction = -1;
    let lastForce = -1;

    const arrowOrigin = new THREE.Vector3();
    const arrowDir = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0.2, 3.1, 7.6] as [number, number, number],
      targetPos: [0, 1.25, 0.2] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const action = Math.max(0, Math.min(2, Math.round(params.action ?? 0)));
        const force = Math.max(1, Math.min(10, Number.isFinite(params.force) ? params.force : 5));

        if (action !== lastAction || force !== lastForce) {
          cartCycleT = 0;
          dropCycleT = 0;
          prevCartX = 0;
          lastAction = action;
          lastForce = force;
        }

        const isDrop = action === 2;
        railGroup.visible = !isDrop;
        cartGroup.visible = !isDrop;
        forceArrow.group.visible = !isDrop;
        dropGroup.visible = isDrop;

        if (isDrop) {
          if (playing) {
            dropCycleT = (dropCycleT + dt) % 2.4;
          }
          const fallHeight = ballTopY - ballBottomY;
          const tHit = Math.sqrt((2 * fallHeight) / (G_ACCEL * 0.55));
          let y = ballTopY;
          if (dropCycleT < 0.25) {
            y = ballTopY;
          } else {
            const t = dropCycleT - 0.25;
            if (t <= tHit) {
              y = Math.max(ballBottomY, ballTopY - 0.5 * (G_ACCEL * 0.55) * t * t);
            } else {
              const tb = t - tHit;
              const vBounce = 2.6;
              const bounceY = vBounce * tb - 0.5 * (G_ACCEL * 0.65) * tb * tb;
              y = ballBottomY + Math.max(0, bounceY);
            }
          }
          ball.position.y = y;

          // Dynamic soft contact shadow on pad reacts to height
          const hFrac = THREE.MathUtils.clamp((y - ballBottomY) / Math.max(0.01, fallHeight), 0, 1);
          const shScale = 0.65 + (1 - hFrac) * 0.55;
          ballShadow.scale.set(shScale, shScale, 1);
          (ballShadow.material as THREE.MeshBasicMaterial).opacity = 0.22 + (1 - hFrac) * 0.62;

          arrowOrigin.set(towerX + 0.52, y + 0.2, towerZ);
          arrowDir.set(0, -1, 0);
          gravityArrow.setArrow(arrowOrigin, arrowDir, 0.92, 0xf43f5e);

          const hMeters = Math.max(0, hFrac * 2.0);
          actionLabel.setText('Lâcher (Chute libre ↓) · Gravité', '#fb7185');
          actionLabel.sprite.position.set(0, 3.68, 0.25);
          posLabel.setText(`h = ${hMeters.toFixed(2)} m`, '#fda4af');
          posLabel.sprite.position.set(1.25, Math.max(0.9, y), 0.25);
          return;
        }

        // Horizontal push (0) or pull (1)
        const isPush = action === 0;
        const dirSign = isPush ? 1 : -1;
        const fFriction = 1.962;
        const fNet = Math.max(0, force - fFriction);
        const targetDist = fNet <= 0 ? 0 : Math.min(2.85, (fNet / 8.0) * 2.85);

        if (playing) {
          cartCycleT = (cartCycleT + dt) % 3.2;
        }

        const moveDur = 1.55;
        let progress = 0;
        if (cartCycleT < moveDur) {
          const u = cartCycleT / moveDur;
          progress = 1 - Math.pow(1 - u, 2.4);
        } else if (cartCycleT < 2.75) {
          progress = 1;
        } else {
          const u = (cartCycleT - 2.75) / 0.45;
          progress = 1 - u;
        }

        const cartX = dirSign * targetDist * progress;
        const dx = cartX - prevCartX;
        prevCartX = cartX;

        cartGroup.position.x = cartX;
        wheels.forEach((w) => {
          w.rotation.z -= dx / wheelR;
        });

        // Animated force arrow attached to cart
        const pulse = 1 + 0.08 * Math.sin(elapsed * 6);
        const arrowLen = (0.55 + (force / 10) * 1.15) * pulse;
        if (isPush) {
          arrowOrigin.set(cartX - 0.82 - arrowLen, railSurfaceY + 0.56, 0.25);
          arrowDir.set(1, 0, 0);
          forceArrow.setArrow(arrowOrigin, arrowDir, arrowLen, 0x10b981);
        } else {
          arrowOrigin.set(cartX - 0.82, railSurfaceY + 0.56, 0.25);
          arrowDir.set(-1, 0, 0);
          forceArrow.setArrow(arrowOrigin, arrowDir, arrowLen, 0x38bdf8);
        }

        actionLabel.sprite.position.set(0, 2.45, 0.25);
        actionLabel.setText(
          isPush ? `Pousser → · F = ${force.toFixed(0)} N` : `Tirer ← · F = ${force.toFixed(0)} N`,
          isPush ? '#34d399' : '#38bdf8'
        );
        posLabel.sprite.position.set(cartX, 1.74, 0.25);
        posLabel.setText(
          fNet <= 0 ? 'Immobile (F trop faible)' : `x = ${cartX >= 0 ? '+' : ''}${cartX.toFixed(2)} m`,
          fNet <= 0 ? '#fbbf24' : '#e2e8f0'
        );
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 2. HOT-COLD-STATES — Thermomètre verre/alcool, bécher borosilicate PBR,
  //    glaçons scintillants, bulles + vapeur, roche et tasse de thé
  // --------------------------------------------------------------------------
  if (labId === 'hot-cold-states') {
    const bench = createEnhancedBench(8.6, 4.4, isReal, textures);
    scene.add(bench);
    const tableTopY = isReal ? 0.171 : 0.16;

    // Left: Realistic Glass Thermometer with red alcohol bulb & metallic scale plate
    const thermoGroup = new THREE.Group();
    thermoGroup.position.set(-2.25, tableTopY, 0.1);

    const standBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.64, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.65 })
    );
    standBase.position.y = 0.07;
    standBase.castShadow = true;
    thermoGroup.add(standBase);
    thermoGroup.add(createContactShadow(shadowTex, 1.55, 1.55, 0, 0.005, 0, 0.72));

    // Metallic scale plate behind glass tube
    const scaleTex = createThermometerScaleTexture();
    textures.push(scaleTex);
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.28 });
    const scaleBoard = new THREE.Mesh(new THREE.BoxGeometry(0.92, 2.72, 0.07), [
      frameMat,
      frameMat,
      frameMat,
      frameMat,
      new THREE.MeshStandardMaterial({ map: scaleTex, roughness: 0.35, metalness: 0.18 }),
      frameMat,
    ]);
    scaleBoard.position.set(0.28, 1.62, -0.04);
    scaleBoard.castShadow = true;
    thermoGroup.add(scaleBoard);

    // Metallic mounting clips holding the glass stem
    const clipMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    [0.85, 2.35].forEach((cy) => {
      const clip = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.018, 10, 20), clipMat);
      clip.rotation.x = Math.PI / 2;
      clip.position.set(-0.22, cy, 0.06);
      thermoGroup.add(clip);
    });

    // Borosilicate glass thermometer tube + rounded top cap
    const thermoGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf0f9ff,
      transmission: 0.82,
      opacity: 1,
      transparent: true,
      ior: 1.52,
      thickness: 0.12,
      roughness: 0.05,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false,
    });
    const outerTube = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.105, 2.58, 20), thermoGlassMat);
    outerTube.position.set(-0.22, 1.65, 0.06);
    const tubeCap = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), thermoGlassMat);
    tubeCap.position.set(-0.22, 2.94, 0.06);
    thermoGroup.add(outerTube, tubeCap);

    // Red alcohol bulb & inner capillary column
    const alcoholMat = new THREE.MeshPhysicalMaterial({
      color: 0xdc2626,
      emissive: 0x991b1b,
      emissiveIntensity: 0.35,
      roughness: 0.15,
      clearcoat: 0.8,
    });
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 24), alcoholMat);
    bulb.position.set(-0.22, 0.38, 0.06);
    thermoGroup.add(bulb);

    const colGeo = new THREE.CylinderGeometry(0.048, 0.048, 1, 16);
    colGeo.translate(0, 0.5, 0);
    const colMesh = new THREE.Mesh(colGeo, alcoholMat);
    colMesh.position.set(-0.22, 0.46, 0.06);
    thermoGroup.add(colMesh);

    scene.add(thermoGroup);

    // Center-Right: Laboratory Thermal Hotplate
    const stageX = 0.85;
    const stageZ = 0.15;

    const hotplateBody = new THREE.Mesh(
      new THREE.CylinderGeometry(1.46, 1.56, 0.22, 36),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.38, metalness: 0.65 })
    );
    hotplateBody.position.set(stageX, tableTopY + 0.11, stageZ);
    hotplateBody.receiveShadow = true;
    hotplateBody.castShadow = true;
    scene.add(hotplateBody);
    scene.add(createContactShadow(shadowTex, 3.45, 3.45, stageX, tableTopY + 0.005, stageZ, 0.72));

    // Front rotary dial knob on hotplate
    const dialKnob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.12, 0.09, 18),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 })
    );
    dialKnob.rotation.x = Math.PI / 2;
    dialKnob.position.set(stageX + 0.55, tableTopY + 0.11, stageZ + 1.48);
    scene.add(dialKnob);

    const glowRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.8,
      roughness: 0.25,
    });
    const glowRing = new THREE.Mesh(new THREE.TorusGeometry(1.36, 0.045, 12, 42), glowRingMat);
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(stageX, tableTopY + 0.225, stageZ);
    scene.add(glowRing);

    const plateTopY = tableTopY + 0.22;

    // --- Object 0: Borosilicate PBR Beaker with Graduated Lines + Sparkling Ice Cubes + Water ---
    const iceGroup = new THREE.Group();
    iceGroup.position.set(stageX, plateTopY, stageZ);

    const beakerR = 0.94;
    const beakerH = 1.52;
    const boroGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe8f6ff,
      transmission: 0.76,
      ior: 1.52,
      thickness: 0.24,
      roughness: 0.06,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      transparent: true,
      opacity: 1,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR, beakerR * 0.95, beakerH, 36, 1, true),
      boroGlassMat
    );
    beakerWall.position.y = beakerH / 2 + 0.02;
    iceGroup.add(beakerWall);

    const beakerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR * 0.95, beakerR * 0.95, 0.045, 36),
      boroGlassMat
    );
    beakerBase.position.y = 0.024;
    iceGroup.add(beakerBase);

    // Rolled glass pouring lip rim
    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(beakerR, 0.028, 12, 40),
      boroGlassMat
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.y = beakerH + 0.02;
    iceGroup.add(beakerRim);

    // Crisp white-enamel graduated volume lines overlay
    const gradTex = createBeakerGradTexture();
    textures.push(gradTex);
    const beakerGradMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR + 0.006, beakerR * 0.95 + 0.006, beakerH * 0.88, 36, 1, true),
      new THREE.MeshBasicMaterial({
        map: gradTex,
        transparent: true,
        depthWrite: false,
        side: THREE.FrontSide,
      })
    );
    beakerGradMesh.position.y = beakerH / 2 + 0.02;
    iceGroup.add(beakerGradMesh);

    // Sparkling translucent ice cubes cluster (3 cubes with frost clearcoat specular)
    const iceMat = new THREE.MeshPhysicalMaterial({
      color: 0xdcf4ff,
      transmission: 0.52,
      ior: 1.31,
      thickness: 0.4,
      transparent: true,
      opacity: 0.86,
      roughness: 0.08,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.08,
    });
    const frostCoreMat = new THREE.MeshStandardMaterial({
      color: 0xf0f9ff,
      roughness: 0.55,
      transparent: true,
      opacity: 0.45,
    });

    const iceCluster = new THREE.Group();
    const cubeSpecs: [number, number, number, number, number][] = [
      [-0.22, 0.28, 0.08, 0.52, 0.35],
      [0.24, 0.25, -0.1, 0.46, -0.5],
      [0.02, 0.62, 0.02, 0.42, 0.9],
    ];
    cubeSpecs.forEach(([ix, iy, iz, sz, rot]) => {
      const cube = new THREE.Mesh(new THREE.BoxGeometry(sz, sz, sz), iceMat);
      cube.position.set(ix, iy, iz);
      cube.rotation.set(rot * 0.25, rot, rot * 0.15);
      cube.castShadow = true;
      const frostCore = new THREE.Mesh(new THREE.BoxGeometry(sz * 0.58, sz * 0.58, sz * 0.58), frostCoreMat);
      cube.add(frostCore);
      iceCluster.add(cube);
    });
    iceGroup.add(iceCluster);

    // Glossy PBR melted water column inside beaker
    const puddleMat = createLiquidMaterial(0x0ea5e9, 0.76, 0.05);
    const puddleGeo = new THREE.CylinderGeometry(beakerR * 0.9, beakerR * 0.88, 0.92, 32);
    puddleGeo.translate(0, 0.46, 0);
    const puddleMesh = new THREE.Mesh(puddleGeo, puddleMat);
    puddleMesh.position.set(0, 0.048, 0);
    iceGroup.add(puddleMesh);

    scene.add(iceGroup);

    // --- Object 1: Roche solide invariable ---
    const rockGroup = new THREE.Group();
    rockGroup.position.set(stageX, plateTopY, stageZ);
    const rockMat = new THREE.MeshStandardMaterial({
      color: 0x78716c,
      roughness: 0.92,
      metalness: 0.08,
      flatShading: true,
    });
    const rockMain = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68, 1), rockMat);
    rockMain.scale.set(1.18, 0.78, 0.96);
    rockMain.position.set(0, 0.52, 0);
    rockMain.castShadow = true;
    rockMain.receiveShadow = true;
    const rockSide = new THREE.Mesh(new THREE.DodecahedronGeometry(0.32, 0), rockMat);
    rockSide.position.set(0.62, 0.25, 0.28);
    rockSide.castShadow = true;
    rockGroup.add(rockMain, rockSide);
    rockGroup.visible = false;
    scene.add(rockGroup);

    // --- Object 2: Tasse de thé (Moroccan ornate tea glass in real mode / ceramic mug in lab) ---
    const teaGroup = new THREE.Group();
    teaGroup.position.set(stageX, plateTopY, stageZ);

    const saucer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.86, 0.62, 0.07, 32),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0xd97706 : 0xe2e8f0,
        metalness: isReal ? 0.78 : 0.12,
        roughness: 0.26,
      })
    );
    saucer.position.y = 0.035;
    saucer.receiveShadow = true;
    teaGroup.add(saucer);

    const cupBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.48, 0.4, 0.98, 28, 1, true),
      isReal
        ? createGlassMaterial(1.52, 0xfef3c7, 0.34)
        : new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, side: THREE.DoubleSide })
    );
    cupBody.position.y = 0.56;
    cupBody.castShadow = true;
    teaGroup.add(cupBody);

    if (isReal) {
      const goldMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.88, roughness: 0.18 });
      [0.24, 0.88].forEach((gy) => {
        const band = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.022, 10, 32), goldMat);
        band.rotation.x = Math.PI / 2;
        band.position.y = gy;
        teaGroup.add(band);
      });
    } else {
      const handle = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.055, 10, 20, Math.PI),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.24 })
      );
      handle.rotation.z = -Math.PI / 2;
      handle.position.set(0.46, 0.58, 0);
      teaGroup.add(handle);
    }

    const teaLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.44, 0.38, 0.78, 24),
      createLiquidMaterial(0xb45309, 0.88, 0.08)
    );
    teaLiquid.position.y = 0.46;
    teaGroup.add(teaLiquid);

    const mintLeaf = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 12, 10),
      new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.65 })
    );
    mintLeaf.scale.set(1.4, 0.25, 0.85);
    mintLeaf.position.set(0.08, 0.86, 0.05);
    teaGroup.add(mintLeaf);

    teaGroup.visible = false;
    scene.add(teaGroup);

    // Animated rising bubbles inside hot liquid
    const bubbles: { mesh: THREE.Mesh; phase: number; angle: number; rad: number }[] = [];
    const bubbleGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.72,
      roughness: 0.08,
      clearcoat: 1.0,
    });
    for (let i = 0; i < 16; i++) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      scene.add(m);
      bubbles.push({
        mesh: m,
        phase: i / 16,
        angle: i * 1.85,
        rad: 0.1 + (i % 4) * 0.13,
      });
    }

    // Animated rising wispy steam puffs (shared for hot water & hot tea)
    const steamPuffs: { mesh: THREE.Mesh; phase: number; angle: number; rad: number }[] = [];
    const steamGeo = new THREE.SphereGeometry(0.18, 12, 12);
    for (let i = 0; i < 14; i++) {
      const mat = new THREE.MeshBasicMaterial({
        color: 0xf1f5f9,
        transparent: true,
        opacity: 0.32,
        depthWrite: false,
      });
      const m = new THREE.Mesh(steamGeo, mat);
      scene.add(m);
      steamPuffs.push({
        mesh: m,
        phase: i / 14,
        angle: (i * 2.1) % (Math.PI * 2),
        rad: 0.08 + (i % 3) * 0.1,
      });
    }

    // Dynamic Labels (scale.x >= 1.1)
    const tempLabel = createDynamicLabel('T = 20 °C · Tiède', '#34d399');
    tempLabel.sprite.scale.set(2.1, 0.42, 1);
    tempLabel.sprite.position.set(-2.0, 3.35, 0.15);
    scene.add(tempLabel.sprite);

    const stateLabel = createDynamicLabel('État : Liquide (Eau)', '#38bdf8');
    stateLabel.sprite.scale.set(2.2, 0.42, 1);
    stateLabel.sprite.position.set(stageX, 2.55, stageZ);
    scene.add(stateLabel.sprite);

    const coldColor = new THREE.Color(0x38bdf8);
    const warmColor = new THREE.Color(0x34d399);
    const hotColor = new THREE.Color(0xef4444);
    const tmpCol = new THREE.Color();

    return {
      scene,
      cameraPos: [0.1, 2.85, 7.1] as [number, number, number],
      targetPos: [-0.35, 1.38, 0.1] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const temp = Math.max(-10, Math.min(80, Number.isFinite(params.temp) ? params.temp : 20));
        const obj = Math.max(0, Math.min(2, Math.round(params.object ?? 0)));

        // Update thermometer alcohol height & hotplate glow color
        const tFrac = THREE.MathUtils.clamp((temp + 10) / 90, 0, 1);
        const colHeight = 0.25 + tFrac * 2.15;
        colMesh.scale.set(1, colHeight, 1);
        dialKnob.rotation.z = -tFrac * Math.PI * 1.4;

        if (tFrac < 0.45) {
          tmpCol.copy(coldColor).lerp(warmColor, tFrac / 0.45);
        } else {
          tmpCol.copy(warmColor).lerp(hotColor, (tFrac - 0.45) / 0.55);
        }
        glowRingMat.color.copy(tmpCol);
        glowRingMat.emissive.copy(tmpCol);
        glowRingMat.emissiveIntensity = temp > 50 ? 1.1 + 0.5 * Math.sin(elapsed * 7) : 0.65;
        alcoholMat.emissiveIntensity = 0.25 + tFrac * 0.55;

        // Toggle active object
        iceGroup.visible = obj === 0;
        rockGroup.visible = obj === 1;
        teaGroup.visible = obj === 2;

        // Update ice melting transition (0 °C .. 25 °C)
        let liquidTopH = 0.92;
        if (obj === 0) {
          const meltFrac = THREE.MathUtils.clamp(temp / 25, 0, 1);
          const iceScale = Math.max(0.001, 1 - meltFrac);
          iceCluster.visible = meltFrac < 0.98;
          iceCluster.scale.setScalar(iceScale);
          iceCluster.position.y = 0.05 + meltFrac * 0.35;
          iceCluster.rotation.y = meltFrac > 0 ? Math.sin(elapsed * 1.2) * 0.1 : 0;

          const puddleScaleY = Math.max(0.001, meltFrac);
          puddleMesh.visible = meltFrac > 0.02;
          puddleMesh.scale.set(1, puddleScaleY, 1);
          liquidTopH = 0.92 * puddleScaleY;
        }

        // Animated rising bubbles at high temperature
        const showBubbles = (obj === 0 && temp >= 50) || (obj === 2 && temp >= 55);
        const boilIntensity = THREE.MathUtils.clamp((temp - 48) / 32, 0, 1);
        const maxRad = obj === 2 ? 0.32 : 0.68;
        const maxH = obj === 2 ? 0.76 : Math.max(0.25, liquidTopH - 0.06);
        bubbles.forEach((b) => {
          b.mesh.visible = showBubbles;
          if (!showBubbles) return;
          if (playing) {
            b.phase = (b.phase + dt * (0.45 + boilIntensity * 1.15)) % 1;
          }
          const r = Math.min(maxRad, b.rad);
          const wobble = Math.sin(elapsed * 6 + b.angle) * 0.03;
          b.mesh.position.set(
            stageX + Math.cos(b.angle) * r + wobble,
            plateTopY + 0.08 + b.phase * maxH,
            stageZ + Math.sin(b.angle) * r
          );
          const sc = 0.55 + b.phase * 0.85;
          b.mesh.scale.setScalar(sc);
        });

        // Update wispy steam puffs when hot liquid is present
        const showSteam = (obj === 2 && temp >= 45) || (obj === 0 && temp >= 55);
        const steamIntensity = THREE.MathUtils.clamp((temp - 40) / 40, 0, 1);
        const steamBaseY = obj === 2 ? plateTopY + 0.96 : plateTopY + 1.05;
        steamPuffs.forEach((p) => {
          p.mesh.visible = showSteam;
          if (!showSteam) return;
          if (playing) {
            p.phase = (p.phase + dt * (0.36 + steamIntensity * 0.44)) % 1;
          }
          const rise = p.phase * 1.55;
          const sway = Math.sin(elapsed * 2.4 + p.angle) * 0.14 * p.phase;
          p.mesh.position.set(
            stageX + Math.cos(p.angle) * p.rad + sway,
            steamBaseY + rise,
            stageZ + Math.sin(p.angle) * p.rad
          );
          const s = 0.42 + p.phase * 1.2;
          p.mesh.scale.set(s * 1.15, s * 0.85, s * 1.15);
          const m = p.mesh.material as THREE.MeshBasicMaterial;
          m.opacity = Math.sin(p.phase * Math.PI) * 0.34 * steamIntensity;
        });

        // Update labels
        const sensTxt =
          temp <= 5 ? 'Froid' : temp <= 35 ? 'Tiède' : temp <= 50 ? 'Chaud' : '⚠ BRÛLANT !';
        const sensHex =
          temp <= 5 ? '#38bdf8' : temp <= 35 ? '#34d399' : temp <= 50 ? '#fbbf24' : '#fb7185';
        tempLabel.setText(`T = ${temp.toFixed(0)} °C · ${sensTxt}`, sensHex);

        if (obj === 0) {
          const st =
            temp < 0 ? 'Solide (Glace)' : temp < 25 ? 'Fusion (Glace → Eau)' : 'Liquide (Eau)';
          stateLabel.setText(`État : ${st}`, temp < 0 ? '#7dd3fc' : '#38bdf8');
        } else if (obj === 1) {
          stateLabel.setText('Roche : Solide invariable', '#fbbf24');
        } else {
          const st = temp <= 0 ? 'Thé glacé' : temp > 50 ? 'Thé brûlant + Vapeur' : 'Thé liquide';
          stateLabel.setText(st, temp > 50 ? '#fb7185' : '#f59e0b');
        }
      },
      dispose: disposeAll,
    };
  }

  // --------------------------------------------------------------------------
  // 3. SOUND-VIBRATIONS — Diapason métallique sur caisse de résonance bois
  //    (ou Bendir marocain peau de chèvre + clous laiton en mode real)
  //    + Anneaux d'ondes concentriques + Sonomètre LED
  // --------------------------------------------------------------------------
  const bench = createEnhancedBench(8.8, 4.4, isReal, textures);
  scene.add(bench);
  const tableTopY = isReal ? 0.171 : 0.16;

  const sourceX = -1.75;
  const sourceY = tableTopY + 1.35;
  const sourceZ = 0.15;

  const sourceGroup = new THREE.Group();
  sourceGroup.position.set(sourceX, tableTopY, sourceZ);
  sourceGroup.add(createContactShadow(shadowTex, 1.9, 1.35, 0, 0.005, 0, 0.72));

  let prongLeft: THREE.Mesh | null = null;
  let prongRight: THREE.Mesh | null = null;
  let bendirMembrane: THREE.Mesh | null = null;
  let bendirDrumGroup: THREE.Group | null = null;

  const woodTex = createWoodTexture('#9a5824', '#63330f');
  textures.push(woodTex);

  if (isReal) {
    // Authentic Moroccan Bendir frame drum on carved wooden cradle
    const standMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.68, metalness: 0.05 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.14, 0.9), standMat);
    base.position.y = 0.07;
    base.castShadow = true;
    const cradleL = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.78, 0.22), standMat);
    cradleL.position.set(0, 0.48, -0.36);
    cradleL.castShadow = true;
    const cradleR = cradleL.clone();
    cradleR.position.z = 0.36;
    sourceGroup.add(base, cradleL, cradleR);

    bendirDrumGroup = new THREE.Group();
    bendirDrumGroup.position.set(0, 1.38, 0);

    // Circular wooden hoop rim facing +X
    const rimMat = new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.56, metalness: 0.08 });
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.92, 0.92, 0.28, 42, 1, true), rimMat);
    rim.rotation.z = Math.PI / 2;
    rim.castShadow = true;
    bendirDrumGroup.add(rim);

    const rimEdge = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.045, 12, 42), rimMat);
    rimEdge.rotation.y = Math.PI / 2;
    rimEdge.position.x = 0.14;
    const rimEdgeBack = rimEdge.clone();
    rimEdgeBack.position.x = -0.14;
    bendirDrumGroup.add(rimEdge, rimEdgeBack);

    // 24 gleaming brass tacks around the wooden hoop rim
    const tackMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.9,
      roughness: 0.2,
    });
    const tackGeo = new THREE.SphereGeometry(0.026, 10, 10);
    for (let i = 0; i < 24; i++) {
      const ang = (i / 24) * Math.PI * 2;
      const tack = new THREE.Mesh(tackGeo, tackMat);
      tack.position.set(0.08, Math.cos(ang) * 0.93, Math.sin(ang) * 0.93);
      bendirDrumGroup.add(tack);
    }

    // Vibrating goatskin drumhead with procedural grain & Moroccan geometric motif
    const skinTex = createBendirTexture();
    textures.push(skinTex);
    const skinMat = new THREE.MeshStandardMaterial({
      map: skinTex,
      roughness: 0.65,
      metalness: 0.03,
      side: THREE.DoubleSide,
    });
    bendirMembrane = new THREE.Mesh(new THREE.CircleGeometry(0.9, 42), skinMat);
    bendirMembrane.rotation.y = Math.PI / 2;
    bendirMembrane.position.x = 0.132;
    bendirDrumGroup.add(bendirMembrane);

    sourceGroup.add(bendirDrumGroup);
  } else {
    // Brushed-steel Tuning Fork (Diapason) mounted on warm wooden resonance box
    const boxWoodTex = createWoodTexture('#b87435', '#7e4819');
    textures.push(boxWoodTex);
    const boxMat = new THREE.MeshStandardMaterial({ map: boxWoodTex, roughness: 0.56, metalness: 0.06 });
    const resBox = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.54, 0.9), boxMat);
    resBox.position.y = 0.3;
    resBox.castShadow = true;
    resBox.receiveShadow = true;
    sourceGroup.add(resBox);

    // 4 rubber isolation feet under resonance box
    const footMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
    [
      [-0.6, -0.34],
      [0.6, -0.34],
      [-0.6, 0.34],
      [0.6, 0.34],
    ].forEach(([fx, fz]) => {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.05, 12), footMat);
      foot.position.set(fx, 0.025, fz);
      sourceGroup.add(foot);
    });

    // Dark acoustic opening on +X face with wooden bevel frame
    const hole = new THREE.Mesh(
      new THREE.PlaneGeometry(0.66, 0.34),
      new THREE.MeshBasicMaterial({ color: 0x140f0c })
    );
    hole.rotation.y = Math.PI / 2;
    hole.position.set(0.755, 0.3, 0);
    sourceGroup.add(hole);

    // Brass ferrule socket on top of resonance box
    const ferrule = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 0.1, 18),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.22 })
    );
    ferrule.position.y = 0.61;
    sourceGroup.add(ferrule);

    // Brushed-steel tuning fork
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.92,
      roughness: 0.18,
    });
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.068, 0.52, 16), steelMat);
    stem.position.y = 0.86;
    stem.castShadow = true;
    sourceGroup.add(stem);

    const uBase = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.055, 14, 28, Math.PI), steelMat);
    uBase.rotation.z = Math.PI;
    uBase.position.y = 1.32;
    uBase.castShadow = true;
    sourceGroup.add(uBase);

    const prongGeo = new THREE.CylinderGeometry(0.05, 0.054, 1.36, 16);
    prongGeo.translate(0, 0.68, 0);
    prongLeft = new THREE.Mesh(prongGeo, steelMat);
    prongLeft.position.set(-0.28, 1.3, 0);
    prongLeft.castShadow = true;

    prongRight = new THREE.Mesh(prongGeo, steelMat);
    prongRight.position.set(0.28, 1.3, 0);
    prongRight.castShadow = true;

    sourceGroup.add(prongLeft, prongRight);
  }
  scene.add(sourceGroup);

  // Concentric 3D Sound Wave Rings propagating rightward (+X)
  const WAVE_COUNT = 10;
  const waveRings: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; idx: number }[] = [];
  const ringGeo = new THREE.TorusGeometry(0.65, 0.03, 10, 40);
  for (let i = 0; i < WAVE_COUNT; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.75,
      transparent: true,
      opacity: 0.75,
      roughness: 0.25,
    });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.rotation.y = Math.PI / 2;
    mesh.position.set(sourceX + 0.5, sourceY, sourceZ);
    scene.add(mesh);
    waveRings.push({ mesh, mat, idx: i });
  }

  // Right: 3D Acoustic Receiver & LED Decibel Meter (x = +2.65)
  const meterGroup = new THREE.Group();
  meterGroup.position.set(2.65, tableTopY, sourceZ);
  meterGroup.add(createContactShadow(shadowTex, 1.35, 1.35, 0, 0.005, 0, 0.7));

  const meterBody = new THREE.Mesh(
    new THREE.BoxGeometry(0.84, 2.16, 0.94),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.55 })
  );
  meterBody.position.y = 1.08;
  meterBody.castShadow = true;
  meterGroup.add(meterBody);

  // Brushed aluminum front bezel
  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1.94, 0.04),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.3 })
  );
  bezel.position.set(0, 1.08, 0.46);
  meterGroup.add(bezel);

  // Microphone dish facing -X (toward sound waves) with metallic windscreen grille
  const micCone = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.14, 0.28, 24),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.24 })
  );
  micCone.rotation.z = Math.PI / 2;
  micCone.position.set(-0.52, 1.35, 0);
  meterGroup.add(micCone);

  const micCap = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 12),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.35 })
  );
  micCap.scale.set(0.45, 1, 1);
  micCap.position.set(-0.64, 1.35, 0);
  meterGroup.add(micCap);

  // 8 LED volume level bars on the front (+Z) face
  const ledBars: THREE.MeshStandardMaterial[] = [];
  for (let i = 0; i < 8; i++) {
    const barColor = i < 5 ? 0x22c55e : i < 6 ? 0xf59e0b : 0xef4444;
    const m = new THREE.MeshStandardMaterial({
      color: barColor,
      emissive: barColor,
      emissiveIntensity: 0.1,
      roughness: 0.28,
    });
    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.14, 0.05), m);
    bar.position.set(0, 0.38 + i * 0.21, 0.49);
    meterGroup.add(bar);
    ledBars.push(m);
  }
  scene.add(meterGroup);

  // Dynamic Labels (scale.x >= 1.1; keep sourceLabel.sprite.position.y <= 2.82)
  const sourceLabel = createDynamicLabel(isReal ? 'Bendir · 400 Hz' : 'Diapason · 400 Hz', '#38bdf8');
  sourceLabel.sprite.scale.set(2.1, 0.42, 1);
  sourceLabel.sprite.position.set(sourceX, 2.8, sourceZ);
  scene.add(sourceLabel.sprite);

  const meterLabel = createDynamicLabel('60 dB · Confortable', '#34d399');
  meterLabel.sprite.scale.set(2.15, 0.42, 1);
  meterLabel.sprite.position.set(2.55, 2.75, sourceZ);
  scene.add(meterLabel.sprite);

  let wavePhase = 0;

  return {
    scene,
    cameraPos: [0.35, 2.9, 7.6] as [number, number, number],
    targetPos: [0.25, 1.4, 0.15] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const freq = Math.max(100, Math.min(1000, Number.isFinite(params.freq) ? params.freq : 400));
      const volume = Math.max(20, Math.min(100, Number.isFinite(params.volume) ? params.volume : 60));

      const freqNorm = (freq - 100) / 900;
      const volNorm = (volume - 20) / 80;

      // Visual vibration oscillation of source
      const visOmega = 14 + freqNorm * 38;
      const vibAmp = playing ? 0.025 + volNorm * 0.085 : 0;
      const osc = Math.sin(elapsed * visOmega);

      if (prongLeft && prongRight) {
        prongLeft.rotation.z = osc * vibAmp * 1.4;
        prongRight.rotation.z = -osc * vibAmp * 1.4;
      }
      if (bendirMembrane && bendirDrumGroup) {
        bendirMembrane.position.x = 0.132 + osc * vibAmp * 0.85;
        bendirDrumGroup.scale.set(1 + osc * vibAmp * 0.35, 1, 1);
      }

      // Advance wave propagation
      const speed = 0.35 + freqNorm * 0.65;
      if (playing) {
        wavePhase = (wavePhase + dt * speed) % 1;
      }

      const waveHex =
        volume > 85 ? 0xf43f5e : freq >= 700 ? 0xf59e0b : freq < 300 ? 0x38bdf8 : 0x34d399;

      const activeSpan = 3.8;
      waveRings.forEach((r) => {
        const u = (wavePhase + r.idx / WAVE_COUNT) % 1;
        const skipLowFreq = freq < 300 && r.idx % 2 === 1;
        r.mesh.visible = !skipLowFreq;
        if (skipLowFreq) return;

        r.mesh.position.x = sourceX + 0.45 + u * activeSpan;
        const radiusScale = 0.45 + u * (0.85 + volNorm * 0.65);
        const thicknessScale = 0.6 + volNorm * 1.25;
        r.mesh.scale.set(radiusScale, radiusScale, thicknessScale);
        r.mat.color.setHex(waveHex);
        r.mat.emissive.setHex(waveHex);
        r.mat.opacity = Math.sin(u * Math.PI) * (0.35 + volNorm * 0.62);
      });

      const litCount = Math.max(1, Math.min(8, Math.round(1 + volNorm * 7)));
      ledBars.forEach((m, idx) => {
        const active = idx < litCount;
        m.emissiveIntensity = active ? 1.15 : 0.04;
        m.opacity = active ? 1 : 0.35;
      });

      const pitchStr = freq < 300 ? 'Grave' : freq < 700 ? 'Médium' : 'Aigu';
      const comfortStr = volume <= 70 ? 'Confortable' : volume <= 85 ? 'Fort' : '⚠ BRUIT !';
      const comfortHex = volume <= 70 ? '#34d399' : volume <= 85 ? '#fbbf24' : '#fb7185';

      sourceLabel.setText(
        `${isReal ? 'Bendir' : 'Diapason'} · ${freq.toFixed(0)} Hz (${pitchStr})`,
        `#${waveHex.toString(16).padStart(6, '0')}`
      );
      meterLabel.setText(`${volume.toFixed(0)} dB · ${comfortStr}`, comfortHex);
    },
    dispose: disposeAll,
  };
}
