import * as THREE from 'three';
import type { CreatedScene } from '../components/LabViewport';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createMultimeter,
  createRealisticGenerator,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createLabWoodTexture,
  createSoftContactShadow,
} from './realisticShaders';
import {
  AMMETER_CALIBRES_9C,
  CIRCLE_RADIUS_9C,
  computeDcCurrentElectrons,
  computeMechanicalActions,
  computeMotionTrajectories,
  computeObjectVisibility,
  computeVoltageOscilloscope,
  evalArcMotion,
} from './wave9C_Labs';

export type LabSceneController = CreatedScene;

// ============================================================================
// SHARED PROCEDURAL HELPERS — WAVE 9C
// ============================================================================

function createBench(
  width: number,
  depth: number,
  isReal: boolean,
  textures: THREE.Texture[]
): THREE.Group {
  const group = new THREE.Group();
  group.add(createLabTable(width, depth));
  if (isReal) {
    const woodTex = createLabWoodTexture('#4c331e', '#2d1c0f');
    textures.push(woodTex);
    const slab = new THREE.Mesh(
      new THREE.BoxGeometry(width - 0.08, 0.018, depth - 0.08),
      new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.68, metalness: 0.04 })
    );
    slab.position.y = 0.162;
    slab.receiveShadow = true;
    group.add(slab);
  }
  return group;
}

/** Crisp 3D vector arrow with x-ray ghosting so it never disappears inside geometry */
function createVectorArrow(
  colorHex: number,
  radius = 0.036
): {
  group: THREE.Group;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.15,
  });

  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, 1, 12), mat);
  shaft.position.y = 0.5;
  const head = new THREE.Mesh(new THREE.ConeGeometry(radius * 2.5, 0.24, 14), mat);
  head.position.y = 1.0;

  group.add(shaft, head);
  addHiddenArrowGhost(group, 0.45);

  const up = new THREE.Vector3(0, 1, 0);
  const unitDir = new THREE.Vector3();

  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => {
    if (!Number.isFinite(length) || length < 0.04 || dir.lengthSq() < 1e-8) {
      group.visible = false;
      return;
    }
    group.visible = true;
    group.position.copy(origin);
    unitDir.copy(dir).normalize();
    group.quaternion.setFromUnitVectors(up, unitDir);

    const headLen = Math.min(0.26, length * 0.36);
    const shaftLen = Math.max(0.02, length - headLen);
    shaft.scale.set(1, shaftLen, 1);
    shaft.position.y = shaftLen / 2;
    head.scale.set(1, headLen / 0.24, 1);
    head.position.y = shaftLen + headLen / 2;
  };

  return { group, setVector };
}

function createProtractorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 256);

  // Quarter-circle brass/slate protractor centered at bottom-left (20, 236)
  const cx = 24;
  const cy = 232;
  const rOut = 206;
  const rIn = 152;

  ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
  ctx.beginPath();
  ctx.moveTo(cx, cy);
  ctx.arc(cx, cy, rOut, -Math.PI / 2, 0);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, rOut, -Math.PI / 2, 0);
  ctx.stroke();

  ctx.font = 'bold 18px Inter, monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let deg = 0; deg <= 45; deg += 5) {
    const rad = -(deg * Math.PI) / 180;
    const isMajor = deg % 10 === 0;
    const r0 = isMajor ? rOut - 26 : rOut - 15;
    ctx.strokeStyle = isMajor ? '#f8fafc' : '#94a3b8';
    ctx.lineWidth = isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(rad) * r0, cy + Math.sin(rad) * r0);
    ctx.lineTo(cx + Math.cos(rad) * rOut, cy + Math.sin(rad) * rOut);
    ctx.stroke();

    if (isMajor && deg <= 40) {
      ctx.fillStyle = '#fde68a';
      ctx.fillText(
        `${deg}°`,
        cx + Math.cos(rad) * rIn,
        cy + Math.sin(rad) * rIn
      );
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createRoadAsphaltTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1f2937';
  ctx.fillRect(0, 0, 512, 256);

  // Subtle asphalt grain
  for (let i = 0; i < 1200; i++) {
    const x = (i * 73) % 512;
    const y = (i * 139) % 256;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.16)';
    ctx.fillRect(x, y, 2, 2);
  }
  // Yellow shoulder lines & dashed white center line
  ctx.fillStyle = '#facc15';
  ctx.fillRect(0, 16, 512, 8);
  ctx.fillRect(0, 232, 512, 8);
  ctx.fillStyle = '#f8fafc';
  for (let x = 16; x < 512; x += 64) {
    ctx.fillRect(x, 122, 36, 12);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createAirTableSurfaceTexture(isReal: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  if (isReal) {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, 512, 256);
    // Subtle ballast/road grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    // Railway track sleepers along center
    ctx.fillStyle = '#475569';
    for (let x = 12; x < 512; x += 18) {
      ctx.fillRect(x, 108, 6, 40);
    }
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 114, 512, 4);
    ctx.fillRect(0, 138, 512, 4);
  } else {
    ctx.fillStyle = '#162133';
    ctx.fillRect(0, 0, 512, 256);
    // Air-cushion micro-perforation holes & cm grid
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.14)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }
    for (let y = 0; y <= 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(148, 163, 184, 0.35)';
    for (let x = 16; x < 512; x += 24) {
      for (let y = 16; y < 256; y += 24) {
        ctx.beginPath();
        ctx.arc(x, y, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

function createAmmeterFaceTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, 512, 320);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 8;
  ctx.strokeRect(4, 4, 504, 312);

  const cx = 256;
  const cy = 288;
  const rOut = 215;
  const rIn = 180;

  // Normal arc (0..100) from -145° to -35° (span 110°)
  const startAng = (-145 * Math.PI) / 180;
  const endAng = (-35 * Math.PI) / 180;
  const overloadAng = (-26 * Math.PI) / 180;

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(cx, cy, rOut, startAng, endAng);
  ctx.stroke();

  // Overload red danger arc
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(cx, cy, rOut, endAng, overloadAng);
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let div = 0; div <= 100; div += 5) {
    const frac = div / 100;
    const ang = startAng + frac * (endAng - startAng);
    const isMajor = div % 20 === 0;
    const isMid = div % 10 === 0;
    const r0 = isMajor ? rIn : isMid ? rIn + 12 : rIn + 20;

    ctx.strokeStyle = div >= 90 ? '#b91c1c' : '#0f172a';
    ctx.lineWidth = isMajor ? 4 : 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(ang) * r0, cy + Math.sin(ang) * r0);
    ctx.lineTo(cx + Math.cos(ang) * rOut, cy + Math.sin(ang) * rOut);
    ctx.stroke();

    if (isMajor) {
      ctx.fillStyle = '#0f172a';
      ctx.font = 'bold 26px Inter, monospace';
      ctx.fillText(
        `${div}`,
        cx + Math.cos(ang) * (rIn - 24),
        cy + Math.sin(ang) * (rIn - 24)
      );
    }
  }

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 46px Inter, sans-serif';
  ctx.fillText('A', cx, 192);
  ctx.fillStyle = '#475569';
  ctx.font = 'bold 18px Inter, monospace';
  ctx.fillText('DC · n₀ = 100 div · Cl. 1.5', cx, 232);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 9C (5 OFFICIAL TC & 1BAC PHYSICS LABS)
// ============================================================================

export function createWave9CScene(
  labId: string,
  labMode: LabMode = 'lab'
): LabSceneController {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  const disposeAll = () => {
    textures.forEach((t) => t.dispose());
    disposeScene(scene);
  };

  // ==========================================================================
  // 1. MECHANICAL-ACTIONS-TYPES — Adjustable Inclined Plane & Force Vectors
  // ==========================================================================
  if (labId === 'mechanical-actions-types') {
    const tableY = 0.16;
    scene.add(createBench(9.4, 4.8, isReal, textures));

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);
    const roadTex = isReal ? createRoadAsphaltTexture() : null;
    if (roadTex) textures.push(roadTex);

    const hingeX = -2.45;
    const hingeY = tableY + 0.18;
    const rampLen = 5.4;

    // Base rail under ramp
    const baseTrack = new THREE.Mesh(
      new THREE.BoxGeometry(5.6, 0.12, 1.85),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.45 })
    );
    baseTrack.position.set(0.25, tableY + 0.06, 0);
    baseTrack.receiveShadow = true;
    scene.add(baseTrack);

    const shadow = createSoftContactShadow(2.8, 0.36);
    shadow.position.set(0.2, tableY + 0.005, 0);
    scene.add(shadow);

    // Hinge bracket & steel axle
    const hingeMat = new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.8, roughness: 0.25 });
    const hingePin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.0, 16), hingeMat);
    hingePin.rotation.x = Math.PI / 2;
    hingePin.position.set(hingeX, hingeY, 0);
    scene.add(hingePin);

    // Protractor plate at hinge
    const protTex = createProtractorTexture();
    textures.push(protTex);
    const protractor = new THREE.Mesh(
      new THREE.PlaneGeometry(1.55, 1.55),
      new THREE.MeshBasicMaterial({ map: protTex, transparent: true, side: THREE.DoubleSide })
    );
    protractor.position.set(hingeX + 0.62, hingeY + 0.62, 0.96);
    scene.add(protractor);

    // Telescopic elevation jack supporting the right side of the ramp
    const jackRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.075, 1.0, 14),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.72, roughness: 0.28 })
    );
    scene.add(jackRod);

    const jackBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.14, 16),
      hingeMat
    );
    jackBase.position.set(hingeX + 4.4, tableY + 0.14, 0);
    scene.add(jackBase);

    // Pivoting Ramp Group
    const rampPivot = new THREE.Group();
    rampPivot.position.set(hingeX, hingeY, 0);
    scene.add(rampPivot);

    const rampTopMat = isReal && roadTex
      ? new THREE.MeshStandardMaterial({ map: roadTex, roughness: 0.82, metalness: 0.05 })
      : new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.34, metalness: 0.65 });
    const rampSideMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 });
    const rampSlab = new THREE.Mesh(new THREE.BoxGeometry(rampLen, 0.14, 1.72), [
      rampSideMat,
      rampSideMat,
      rampTopMat,
      rampSideMat,
      rampSideMat,
      rampSideMat,
    ]);
    rampSlab.position.set(rampLen / 2, 0.07, 0);
    rampSlab.castShadow = true;
    rampSlab.receiveShadow = true;
    rampPivot.add(rampSlab);

    // End bumper stop at bottom of ramp
    const bumper = new THREE.Mesh(
      new THREE.BoxGeometry(0.12, 0.3, 1.74),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.5 })
    );
    bumper.position.set(0.08, 0.24, 0);
    rampPivot.add(bumper);

    // Friction roughness overlay strip (subtly tinted by μ)
    const gripMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.9,
      metalness: 0.1,
      transparent: true,
      opacity: 0.25,
    });
    const gripStrip = new THREE.Mesh(new THREE.BoxGeometry(rampLen - 0.3, 0.012, 1.2), gripMat);
    gripStrip.position.set(rampLen / 2 + 0.05, 0.146, 0);
    rampPivot.add(gripStrip);

    // Block / Mountain Truck Group positioned in ramp local coords
    const blockGroup = new THREE.Group();
    rampPivot.add(blockGroup);

    if (isReal) {
      // Stylized Atlas Mountain Cargo Truck facing downhill (-X)
      const chassis = new THREE.Mesh(
        new THREE.BoxGeometry(1.18, 0.14, 0.72),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 })
      );
      chassis.position.set(0, 0.22, 0);
      chassis.castShadow = true;

      const cargo = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.52, 0.7),
        new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.42, metalness: 0.2 })
      );
      cargo.position.set(0.18, 0.54, 0);
      cargo.castShadow = true;

      const cab = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 0.42, 0.64),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.25 })
      );
      cab.position.set(-0.38, 0.48, 0);
      cab.castShadow = true;

      const windshield = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.2, 0.54),
        createGlassMaterial(1.52, 0xbae6fd, 0.55)
      );
      windshield.position.set(-0.55, 0.54, 0);

      const wheelGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.12, 18);
      wheelGeo.rotateX(Math.PI / 2);
      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.9 });
      [
        [-0.36, 0.15, 0.36],
        [-0.36, 0.15, -0.36],
        [0.32, 0.15, 0.36],
        [0.32, 0.15, -0.36],
      ].forEach(([wx, wy, wz]) => {
        const w = new THREE.Mesh(wheelGeo, wheelMat);
        w.position.set(wx, wy, wz);
        blockGroup.add(w);
      });
      blockGroup.add(chassis, cargo, cab, windshield);
    } else {
      // Wooden & Steel Laboratory Friction Block with brass weight handle
      const woodTex = createLabWoodTexture('#b47b43', '#7c4d21');
      textures.push(woodTex);
      const blockMesh = new THREE.Mesh(
        new THREE.BoxGeometry(0.95, 0.52, 0.72),
        new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.58, metalness: 0.08 })
      );
      blockMesh.position.y = 0.26;
      blockMesh.castShadow = true;
      blockMesh.receiveShadow = true;

      const steelCap = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.08, 0.5),
        new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.28, metalness: 0.78 })
      );
      steelCap.position.y = 0.56;
      steelCap.castShadow = true;

      const hookRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.08, 0.022, 10, 18),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.22 })
      );
      hookRing.position.set(0.51, 0.26, 0);
      blockGroup.add(blockMesh, steelCap, hookRing);
    }

    // Center-of-mass dot G
    const comDot = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 14, 14),
      new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfbbf24, emissiveIntensity: 0.8 })
    );
    scene.add(comDot);

    // 4 Crisp 3D Force Vector Arrows (world coordinates)
    const arrowP = createVectorArrow(0xef4444, 0.042); // Weight P (red)
    const arrowRN = createVectorArrow(0x38bdf8, 0.036); // Normal reaction R_N (cyan)
    const arrowRT = createVectorArrow(0xf59e0b, 0.036); // Friction R_T (amber)
    const arrowR = createVectorArrow(0x10b981, 0.044); // Total reaction R (emerald)
    scene.add(arrowP.group, arrowRN.group, arrowRT.group, arrowR.group);

    // Vector parallelogram dashed helper lines (R_N -> R and R_T -> R)
    const paraGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ]);
    const paraLines = new THREE.LineSegments(
      paraGeo,
      new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.65 })
    );
    scene.add(paraLines);

    // Dynamic labels kept well below top 12% of viewport (scale.x >= 1.1)
    const statusLbl = createDynamicLabel('α = 20° · φ = 19.8° · GLISSEMENT', '#fb7185');
    statusLbl.sprite.position.set(0.2, 2.72, 0.25);
    statusLbl.sprite.scale.set(2.85, 0.44, 1);
    scene.add(statusLbl.sprite);

    const pLbl = createDynamicLabel('P = 19.6 N', '#f87171');
    pLbl.sprite.scale.set(1.32, 0.28, 1);
    const rLbl = createDynamicLabel('R = 19.6 N', '#34d399');
    rLbl.sprite.scale.set(1.35, 0.28, 1);
    const rnLbl = createDynamicLabel('R_N = 18.4 N', '#38bdf8');
    rnLbl.sprite.scale.set(1.38, 0.28, 1);
    const rtLbl = createDynamicLabel('R_T = 6.6 N', '#fbbf24');
    rtLbl.sprite.scale.set(1.35, 0.28, 1);
    scene.add(pLbl.sprite, rLbl.sprite, rnLbl.sprite, rtLbl.sprite);

    const originG = new THREE.Vector3();
    const contactPt = new THREE.Vector3();
    const downDir = new THREE.Vector3(0, -1, 0);
    const normalDir = new THREE.Vector3();
    const upSlopeDir = new THREE.Vector3();
    const totalRDir = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0.3, 2.9, 7.6] as [number, number, number],
      targetPos: [0.2, 1.35, 0] as [number, number, number],
      update: (_dt, elapsed, params) => {
        const res = computeMechanicalActions(params);
        rampPivot.rotation.z = res.angleRad;

        // Update telescopic jack height
        const jackAttachX = 4.4;
        const jackTopX = hingeX + jackAttachX * Math.cos(res.angleRad);
        const jackTopY = hingeY + jackAttachX * Math.sin(res.angleRad);
        const jackH = Math.max(0.12, jackTopY - (tableY + 0.14));
        jackRod.scale.set(1, jackH, 1);
        jackRod.position.set(jackTopX, tableY + 0.14 + jackH / 2, 0);
        jackBase.position.x = jackTopX;

        // Friction visual cue on ramp strip
        gripMat.opacity = 0.08 + (res.mu / 0.8) * 0.48;
        gripMat.color.setHex(res.mu < 0.05 ? 0x38bdf8 : 0x78350f);

        // Scale block subtly with mass
        const massScale = 0.84 + ((res.mass - 0.5) / 4.5) * 0.34;
        blockGroup.scale.setScalar(massScale);

        // Deterministic sliding animation strictly from elapsed
        const startPos = 3.55;
        const minPos = 0.85;
        const maxTravel = startPos - minPos;
        let localX = 2.75;
        if (res.isSliding && res.accel > 0.01) {
          const tTravel = Math.sqrt((2 * maxTravel) / Math.max(res.accel * 0.45, 0.2));
          const cycle = tTravel + 0.75;
          const tMod = ((elapsed % cycle) + cycle) % cycle;
          const tClamped = Math.min(tMod, tTravel);
          const dist = 0.5 * (res.accel * 0.45) * tClamped * tClamped;
          localX = Math.max(minPos, startPos - dist);
        }

        blockGroup.position.set(localX, 0.14, 0);

        // Compute world coordinates of contact point & center of mass G
        const c = Math.cos(res.angleRad);
        const s = Math.sin(res.angleRad);
        const comLocalY = 0.14 + 0.32 * massScale;
        contactPt.set(
          hingeX + localX * c - 0.14 * s,
          hingeY + localX * s + 0.14 * c,
          0
        );
        originG.set(
          hingeX + localX * c - comLocalY * s,
          hingeY + localX * s + comLocalY * c,
          0
        );
        comDot.position.copy(originG);

        // Force arrow scale (readable across 0.5..5 kg)
        const fScale = 1.65 / Math.max(res.weight, 10);
        const lenP = Math.max(0.55, Math.min(1.9, res.weight * fScale));
        const lenRN = lenP * (res.rn / Math.max(res.weight, 1e-4));
        const lenRT = lenP * (res.rt / Math.max(res.weight, 1e-4));
        const lenR = lenP * (res.rTotal / Math.max(res.weight, 1e-4));

        normalDir.set(-s, c, 0);
        upSlopeDir.set(c, s, 0);
        totalRDir
          .copy(normalDir)
          .multiplyScalar(res.rn)
          .addScaledVector(upSlopeDir, res.rt)
          .normalize();

        arrowP.setVector(originG, downDir, lenP);
        arrowRN.setVector(contactPt, normalDir, lenRN);
        arrowRT.setVector(contactPt, upSlopeDir, lenRT);
        arrowR.setVector(contactPt, totalRDir, lenR);

        // Parallelogram dashed connectors
        const rnTip = contactPt.clone().addScaledVector(normalDir, lenRN);
        const rtTip = contactPt.clone().addScaledVector(upSlopeDir, lenRT);
        const rTip = contactPt.clone().addScaledVector(totalRDir, lenR);
        const pArr = paraGeo.attributes.position as THREE.BufferAttribute;
        pArr.setXYZ(0, rnTip.x, rnTip.y, rnTip.z);
        pArr.setXYZ(1, rTip.x, rTip.y, rTip.z);
        pArr.setXYZ(2, rtTip.x, rtTip.y, rtTip.z);
        pArr.setXYZ(3, rTip.x, rTip.y, rTip.z);
        pArr.needsUpdate = true;
        paraLines.visible = lenRT > 0.06;

        // Position vector labels cleanly
        pLbl.setText(`P = ${res.weight.toFixed(1)} N`, '#f87171');
        pLbl.sprite.position.set(originG.x + 0.55, Math.max(0.45, originG.y - lenP * 0.72), 0.55);

        rnLbl.setText(`R_N = ${res.rn.toFixed(1)} N`, '#38bdf8');
        rnLbl.sprite.position.set(rnTip.x - 0.65, Math.min(2.45, rnTip.y + 0.12), 0.45);

        rtLbl.sprite.visible = lenRT > 0.06;
        rtLbl.setText(`R_T = ${res.rt.toFixed(1)} N`, '#fbbf24');
        rtLbl.sprite.position.set(rtTip.x + 0.52, rtTip.y + 0.14, 0.45);

        rLbl.setText(`R = ${res.rTotal.toFixed(1)} N (φ=${res.phiDeg.toFixed(1)}°)`, '#34d399');
        rLbl.sprite.position.set(rTip.x + 0.52, Math.min(2.5, rTip.y + 0.28), 0.5);

        statusLbl.setText(
          res.isSliding
            ? `GLISSEMENT : α=${res.angleDeg.toFixed(0)}° > φ=${res.phiDeg.toFixed(1)}° (a=${res.accel.toFixed(2)} m/s²)`
            : `ÉQUILIBRE : α=${res.angleDeg.toFixed(0)}° ≤ φ=${res.phiDeg.toFixed(1)}° (μ=${res.mu.toFixed(2)})`,
          res.isSliding ? '#fb7185' : '#34d399'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 2. MOTION-TRAJECTORIES-TC — Air-Cushion Table & Stroboscopic Puck
  // ==========================================================================
  if (labId === 'motion-trajectories-tc') {
    const tableY = 0.16;
    scene.add(createBench(9.4, 5.2, isReal, textures));

    const surfTex = createAirTableSurfaceTexture(isReal);
    textures.push(surfTex);

    const airTableY = tableY + 0.24;
    const airTableW = 6.8;
    const airTableD = 3.4;

    // Air-cushion table body
    const tableFrame = new THREE.Mesh(
      new THREE.BoxGeometry(airTableW + 0.16, 0.22, airTableD + 0.16),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.65 })
    );
    tableFrame.position.set(0, tableY + 0.11, 0);
    tableFrame.castShadow = true;
    tableFrame.receiveShadow = true;
    scene.add(tableFrame);

    const tableTop = new THREE.Mesh(
      new THREE.PlaneGeometry(airTableW, airTableD),
      new THREE.MeshStandardMaterial({ map: surfTex, roughness: 0.45, metalness: 0.25 })
    );
    tableTop.rotation.x = -Math.PI / 2;
    tableTop.position.set(0, airTableY + 0.005, 0);
    tableTop.receiveShadow = true;
    scene.add(tableTop);

    // Overhead Strobe Lamp Bar (two pillars + LED strobe bar)
    const pillarMat = new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 });
    [-3.15, 3.15].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 1.9, 12), pillarMat);
      post.position.set(px, airTableY + 0.95, -1.65);
      scene.add(post);
    });
    const strobeBar = new THREE.Mesh(
      new THREE.BoxGeometry(6.5, 0.11, 0.16),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.5 })
    );
    strobeBar.position.set(0, airTableY + 1.88, -1.65);
    scene.add(strobeBar);

    const strobeLedMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.6,
    });
    const strobeLed = new THREE.Mesh(new THREE.BoxGeometry(5.9, 0.04, 0.06), strobeLedMat);
    strobeLed.position.set(0, airTableY + 1.82, -1.6);
    scene.add(strobeLed);

    // Circular reference guide ring (shown in mode = 1)
    const orbitRadiusWorld = 1.22;
    const circleGuide = new THREE.Mesh(
      new THREE.RingGeometry(orbitRadiusWorld - 0.025, orbitRadiusWorld + 0.025, 64),
      new THREE.MeshBasicMaterial({
        color: isReal ? 0xfacc15 : 0x38bdf8,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.55,
      })
    );
    circleGuide.rotation.x = -Math.PI / 2;
    circleGuide.position.set(0, airTableY + 0.012, 0);
    scene.add(circleGuide);

    // Center island / pivot post for circular mode
    const centerIsland = new THREE.Mesh(
      new THREE.CylinderGeometry(isReal ? 0.52 : 0.14, isReal ? 0.56 : 0.16, 0.14, 24),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x15803d : 0x94a3b8,
        roughness: 0.5,
        metalness: isReal ? 0.1 : 0.75,
      })
    );
    centerIsland.position.set(0, airTableY + 0.07, 0);
    scene.add(centerIsland);

    // Linear guide rail line (shown in mode = 0)
    const linearGuide = new THREE.Mesh(
      new THREE.PlaneGeometry(6.0, 0.045),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.45 })
    );
    linearGuide.rotation.x = -Math.PI / 2;
    linearGuide.position.set(0, airTableY + 0.012, 0);
    scene.add(linearGuide);

    // Moving Self-Recording Puck (or sleek Al Boraq train nose in 'real' mode)
    const puckGroup = new THREE.Group();
    scene.add(puckGroup);
    if (isReal) {
      const noseBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.22, 0.26),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.28, metalness: 0.35 })
      );
      noseBody.position.y = 0.14;
      noseBody.castShadow = true;
      const stripe = new THREE.Mesh(
        new THREE.BoxGeometry(0.7, 0.06, 0.27),
        new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, emissiveIntensity: 0.3 })
      );
      stripe.position.y = 0.11;
      const glass = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.09, 0.24),
        createGlassMaterial(1.52, 0x0ea5e9, 0.65)
      );
      glass.position.set(0.18, 0.22, 0);
      puckGroup.add(noseBody, stripe, glass);
    } else {
      const puckBase = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.26, 0.14, 24),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.65, roughness: 0.25 })
      );
      puckBase.position.y = 0.09;
      puckBase.castShadow = true;
      const puckCap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.16, 0.1, 20),
        new THREE.MeshStandardMaterial({ color: 0x0284c7, emissive: 0x0369a1, emissiveIntensity: 0.45 })
      );
      puckCap.position.y = 0.2;
      const airGlow = new THREE.Mesh(
        new THREE.RingGeometry(0.22, 0.3, 24),
        new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.5, side: THREE.DoubleSide })
      );
      airGlow.rotation.x = -Math.PI / 2;
      airGlow.position.y = 0.018;
      puckGroup.add(puckBase, puckCap, airGlow);
    }

    // 9 Stroboscopic Markers M_0..M_8 & Velocity Vector Arrows v_1..v_7
    const markerMeshes: THREE.Mesh[] = [];
    const markerMats: THREE.MeshStandardMaterial[] = [];
    for (let i = 0; i <= 8; i++) {
      const mat = new THREE.MeshStandardMaterial({
        color: i === 2 ? 0xfbbf24 : i === 4 ? 0xf472b6 : 0x34d399,
        emissive: i === 2 ? 0xf59e0b : i === 4 ? 0xec4899 : 0x10b981,
        emissiveIntensity: 0.85,
        roughness: 0.25,
      });
      const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 18), mat);
      dot.position.y = airTableY + 0.025;
      scene.add(dot);
      markerMeshes.push(dot);
      markerMats.push(mat);
    }

    const velArrows = Array.from({ length: 7 }, (_, idx) => {
      const col = idx === 1 ? 0xfbbf24 : idx === 3 ? 0xf472b6 : 0x38bdf8;
      const arr = createVectorArrow(col, 0.026);
      scene.add(arr.group);
      return arr;
    });

    // Dynamic labels safely below top 12%
    const headLbl = createDynamicLabel('MRU · v_m = 2.00 m/s · τ = 80 ms', '#38bdf8');
    headLbl.sprite.position.set(0, 2.52, -0.8);
    headLbl.sprite.scale.set(2.85, 0.42, 1);
    scene.add(headLbl.sprite);

    const m2Lbl = createDynamicLabel('M₂ : v₂ = 2.16 m/s', '#fbbf24');
    m2Lbl.sprite.scale.set(1.55, 0.3, 1);
    const m4Lbl = createDynamicLabel('M₄ : v₄ = 2.32 m/s', '#f472b6');
    m4Lbl.sprite.scale.set(1.55, 0.3, 1);
    scene.add(m2Lbl.sprite, m4Lbl.sprite);

    const tmpOrig = new THREE.Vector3();
    const tmpDir = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0, 3.65, 6.9] as [number, number, number],
      targetPos: [0, 0.65, 0.05] as [number, number, number],
      update: (_dt, elapsed, params) => {
        const res = computeMotionTrajectories(params);
        const isCirc = res.mode === 1;

        circleGuide.visible = isCirc;
        centerIsland.visible = isCirc;
        linearGuide.visible = !isCirc;

        // Map curvilinear positions cleanly onto table coordinates
        const maxS = Math.max(res.totalDist, 0.5);
        const rectScale = Math.min(2.1, 5.4 / maxS);
        const rectStartX = -2.75;

        const mapPoint = (s: number): { wx: number; wz: number; tx: number; tz: number } => {
          if (!isCirc) {
            return { wx: rectStartX + s * rectScale, wz: 0, tx: 1, tz: 0 };
          }
          const theta = -Math.PI * 0.78 + s / CIRCLE_RADIUS_9C;
          return {
            wx: orbitRadiusWorld * Math.cos(theta),
            wz: orbitRadiusWorld * Math.sin(theta),
            tx: -Math.sin(theta),
            tz: Math.cos(theta),
          };
        };

        // Deterministic animation cycle driven purely by elapsed
        const simDuration = Math.max(0.32, res.totalTime);
        const slowFactor = 0.28; // Slow-motion playback so students see each strobe flash clearly
        const cycleReal = simDuration / slowFactor + 0.9;
        const phaseReal = ((elapsed % cycleReal) + cycleReal) % cycleReal;
        const tPlay = Math.min(simDuration, phaseReal * slowFactor);

        // Strobe bar LED flashes at multiples of tau
        const strobePhase = (tPlay / res.tauS) % 1;
        const flashIntensity = tPlay < simDuration && strobePhase < 0.22 ? 2.4 : 0.35;
        strobeLedMat.emissiveIntensity = flashIntensity;

        // Position moving puck
        const cur = evalArcMotion(res.v0, res.accel, tPlay);
        const pMap = mapPoint(cur.s);
        puckGroup.position.set(pMap.wx, airTableY + 0.01, pMap.wz);
        puckGroup.rotation.y = Math.atan2(-pMap.tz, pMap.tx);

        // Update 9 stroboscopic markers M_0..M_8
        for (let i = 0; i <= 8; i++) {
          const pt = res.points[i];
          const mp = mapPoint(pt.s);
          const dot = markerMeshes[i];
          dot.position.set(mp.wx, airTableY + 0.03, mp.wz);
          const passed = tPlay >= pt.t - 1e-4;
          markerMats[i].emissiveIntensity = passed ? 1.1 : 0.2;
          dot.scale.setScalar(passed ? 1.0 : 0.55);
        }

        // Update velocity arrows v_1..v_7 at M_1..M_7
        const maxV = Math.max(res.v0, res.vInst4, 1.5);
        for (let k = 0; k < 7; k++) {
          const idx = k + 1;
          const pt = res.points[idx];
          const vEnc = (res.points[idx + 1].s - res.points[idx - 1].s) / (2 * res.tauS);
          const mp = mapPoint(pt.s);
          tmpOrig.set(mp.wx, airTableY + 0.14, mp.wz);
          tmpDir.set(mp.tx, 0, mp.tz);
          const arrowLen = Math.min(1.05, (vEnc / maxV) * 0.85);
          velArrows[k].setVector(tmpOrig, tmpDir, tPlay >= pt.t - 1e-4 ? arrowLen : 0);
        }

        // Labels at M2 and M4
        const m2Pos = mapPoint(res.points[2].s);
        const m4Pos = mapPoint(res.points[4].s);
        m2Lbl.setText(`M₂ : v₂ = ${res.vInst2.toFixed(2)} m/s`, '#fbbf24');
        m2Lbl.sprite.position.set(m2Pos.wx, airTableY + 0.62, m2Pos.wz + 0.45);
        m4Lbl.setText(`M₄ : v₄ = ${res.vInst4.toFixed(2)} m/s`, '#f472b6');
        m4Lbl.sprite.position.set(m4Pos.wx, airTableY + 0.62, m4Pos.wz - 0.52);

        const natTag =
          res.nature === 'uniform'
            ? isCirc
              ? 'MCU'
              : 'MRU'
            : res.nature === 'accelerated'
            ? 'ACCÉLÉRÉ (a>0)'
            : 'RETARDÉ (a<0)';
        headLbl.setText(
          `${natTag} · v_m = ${res.vMean.toFixed(2)} m/s · τ = ${res.tauMs.toFixed(0)} ms`,
          res.nature === 'uniform' ? '#34d399' : res.nature === 'accelerated' ? '#38bdf8' : '#fbbf24'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 3. DC-CURRENT-ELECTRONS-TC — Magnifying Copper Tube + Analog Ammeter
  // ==========================================================================
  if (labId === 'dc-current-electrons-tc') {
    const tableY = 0.16;
    scene.add(createBench(9.4, 4.8, isReal, textures));

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);

    // Left: DC Generator
    const gen = createRealisticGenerator([-3.15, tableY, -0.35]);
    scene.add(gen.group);

    // Optional Smartphone Battery display in 'real' mode next to generator
    let phoneCtx: CanvasRenderingContext2D | null = null;
    let phoneTex: THREE.CanvasTexture | null = null;
    if (isReal) {
      const phoneGroup = new THREE.Group();
      phoneGroup.position.set(-3.15, tableY + 0.1, 1.15);
      const phoneBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.85, 0.1, 1.45),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3, metalness: 0.7 })
      );
      phoneBody.castShadow = true;
      const pCanvas = document.createElement('canvas');
      pCanvas.width = 160;
      pCanvas.height = 256;
      phoneCtx = pCanvas.getContext('2d')!;
      phoneTex = new THREE.CanvasTexture(pCanvas);
      textures.push(phoneTex);
      const pScreen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.74, 1.3),
        new THREE.MeshBasicMaterial({ map: phoneTex })
      );
      pScreen.rotation.x = -Math.PI / 2;
      pScreen.position.y = 0.056;
      phoneGroup.add(phoneBody, pScreen);
      scene.add(phoneGroup);
    }

    // Center: Magnifying Transparent Copper Conductor Tube
    const tubeGroup = new THREE.Group();
    tubeGroup.position.set(-0.2, tableY + 1.02, 0.25);
    scene.add(tubeGroup);

    const tubeLen = 3.1;
    const tubeRadius = 0.42;

    // Two support stands under the glass tube
    const standMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 });
    [-1.4, 1.4].forEach((sx) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.95, 14), standMat);
      post.position.set(sx, -0.52, 0);
      const foot = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.08, 0.65), standMat);
      foot.position.set(sx, -0.98, 0);
      tubeGroup.add(post, foot);
    });

    // Copper terminal collars (+ on left, - on right)
    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.26,
    });
    const capLeft = new THREE.Mesh(new THREE.CylinderGeometry(tubeRadius + 0.05, tubeRadius + 0.05, 0.24, 24), copperMat);
    capLeft.rotation.z = Math.PI / 2;
    capLeft.position.x = -tubeLen / 2;
    const capRight = capLeft.clone();
    capRight.position.x = tubeLen / 2;
    tubeGroup.add(capLeft, capRight);

    // Glass magnifying cylinder — ALWAYS createGlassMaterial(1.52, tint, opacity)
    const glassTube = new THREE.Mesh(
      new THREE.CylinderGeometry(tubeRadius, tubeRadius, tubeLen - 0.2, 28, 1, true),
      createGlassMaterial(1.52, 0xdbeafe, 0.24)
    );
    glassTube.rotation.z = Math.PI / 2;
    tubeGroup.add(glassTube);

    // Subtle magnifying lens brass ring around center
    const lensRing = new THREE.Mesh(
      new THREE.TorusGeometry(tubeRadius + 0.07, 0.032, 12, 32),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.82, roughness: 0.22 })
    );
    lensRing.rotation.y = Math.PI / 2;
    tubeGroup.add(lensRing);

    // Fixed copper lattice ions inside the tube (2 rows × 5)
    const ionGeo = new THREE.SphereGeometry(0.075, 12, 12);
    const ionMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      metalness: 0.55,
      roughness: 0.38,
      transparent: true,
      opacity: 0.52,
    });
    for (let ix = -2; ix <= 2; ix++) {
      for (const iy of [-0.15, 0.15]) {
        const ion = new THREE.Mesh(ionGeo, ionMat);
        ion.position.set(ix * 0.55, iy, ((ix + 2) % 2 === 0 ? 1 : -1) * 0.12);
        tubeGroup.add(ion);
      }
    }

    // 28 Animated Free Electrons (glowing blue spheres drifting RIGHT -> LEFT, i.e. - to +)
    const ELECTRON_COUNT = 28;
    const electronGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const electronMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.25,
      roughness: 0.15,
    });
    const electrons: THREE.Mesh[] = [];
    const electronSeeds: { phase: number; y: number; z: number; jitter: number }[] = [];
    for (let i = 0; i < ELECTRON_COUNT; i++) {
      const m = new THREE.Mesh(electronGeo, electronMat);
      tubeGroup.add(m);
      electrons.push(m);
      const ang = i * 2.39996;
      const rad = 0.08 + ((i * 37) % 100) / 100 * 0.24;
      electronSeeds.push({
        phase: i / ELECTRON_COUNT,
        y: Math.cos(ang) * rad,
        z: Math.sin(ang) * rad,
        jitter: (i % 7) * 0.9,
      });
    }

    // 5 Red Conventional Current Arrows (+ -> - i.e. LEFT -> RIGHT) above the tube
    const I_ARROW_COUNT = 5;
    const iConeGeo = new THREE.ConeGeometry(0.075, 0.22, 12);
    iConeGeo.rotateZ(-Math.PI / 2); // points along +X
    const iConeMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 0.9,
      roughness: 0.3,
    });
    const iArrows: THREE.Mesh[] = [];
    for (let i = 0; i < I_ARROW_COUNT; i++) {
      const c = new THREE.Mesh(iConeGeo, iConeMat);
      c.position.y = tubeRadius + 0.22;
      tubeGroup.add(c);
      iArrows.push(c);
    }

    // Right: Analog Needle Ammeter + Digital Q & N Counter
    const ammeterGroup = new THREE.Group();
    ammeterGroup.position.set(2.95, tableY, -0.1);
    ammeterGroup.rotation.y = -0.22;
    scene.add(ammeterGroup);

    const ammBody = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 1.85, 1.25),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 })
    );
    ammBody.position.y = 0.925;
    ammBody.castShadow = true;
    ammBody.receiveShadow = true;
    ammeterGroup.add(ammBody);

    // Analog scale dial face
    const faceTex = createAmmeterFaceTexture();
    textures.push(faceTex);
    const dialFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.86, 1.15),
      new THREE.MeshBasicMaterial({ map: faceTex })
    );
    dialFace.position.set(0, 1.18, 0.635);
    ammeterGroup.add(dialFace);

    // Glass meter cover
    const meterGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(1.88, 1.17),
      createGlassMaterial(1.52, 0xf8fafc, 0.16)
    );
    meterGlass.position.set(0, 1.18, 0.66);
    ammeterGroup.add(meterGlass);

    // Rotating Red Analog Needle pivoted near bottom of dial
    const needlePivot = new THREE.Group();
    needlePivot.position.set(0, 0.72, 0.648);
    const needleBar = new THREE.Mesh(
      new THREE.BoxGeometry(0.028, 0.78, 0.014),
      new THREE.MeshBasicMaterial({ color: 0xdc2626 })
    );
    needleBar.position.y = 0.39;
    const needleCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.03, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.7, roughness: 0.3 })
    );
    needleCap.rotation.x = Math.PI / 2;
    needlePivot.add(needleBar, needleCap);
    ammeterGroup.add(needlePivot);

    // Overload Warning LED Beacon
    const warnLedMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      emissive: 0xef4444,
      emissiveIntensity: 0,
    });
    const warnLed = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), warnLedMat);
    warnLed.position.set(0.75, 0.35, 0.65);
    ammeterGroup.add(warnLed);

    // Rotary Calibre Selector Knob
    const calKnob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.2, 0.14, 20),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.65, roughness: 0.3 })
    );
    calKnob.rotation.x = Math.PI / 2;
    calKnob.position.set(-0.52, 0.34, 0.68);
    const calPointer = new THREE.Mesh(
      new THREE.BoxGeometry(0.035, 0.15, 0.025),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24 })
    );
    calPointer.position.set(0, 0.06, 0.08);
    calKnob.add(calPointer);
    ammeterGroup.add(calKnob);

    // Live Digital Q & N Counter OLED Panel on front bench
    const qCanvas = document.createElement('canvas');
    qCanvas.width = 320;
    qCanvas.height = 128;
    const qCtx = qCanvas.getContext('2d')!;
    const qTex = new THREE.CanvasTexture(qCanvas);
    textures.push(qTex);
    const qCounterBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.56, 0.4),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.5 })
    );
    qCounterBox.position.set(2.85, tableY + 0.28, 1.38);
    qCounterBox.rotation.y = -0.22;
    const qScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.58, 0.46),
      new THREE.MeshBasicMaterial({ map: qTex })
    );
    qScreen.position.set(0, 0.02, 0.206);
    qCounterBox.add(qScreen);
    scene.add(qCounterBox);

    // Insulated Circuit Wires
    scene.add(
      createWire(
        [
          gen.posTerminal,
          [-2.6, tableY + 0.55, 0.35],
          [-1.78, tableY + 1.02, 0.25],
        ],
        0xef4444
      ),
      createWire(
        [
          [1.38, tableY + 1.02, 0.25],
          [1.85, tableY + 0.72, 0.45],
          [2.15, tableY + 0.42, 0.48],
        ],
        0xf59e0b
      ),
      createWire(
        [
          [2.95, tableY + 0.28, -0.75],
          [0.2, tableY + 0.22, -1.35],
          [-2.5, tableY + 0.28, -1.05],
          gen.negTerminal,
        ],
        0x1e293b
      )
    );

    // Dynamic labels safely below top 12%
    const dirLbl = createDynamicLabel('I (+ → −)  |  Électrons e⁻ (− → +)', '#38bdf8');
    dirLbl.sprite.position.set(-0.2, 2.28, 0.25);
    dirLbl.sprite.scale.set(2.65, 0.4, 1);
    scene.add(dirLbl.sprite);

    const ammLbl = createDynamicLabel('C = 1.0 A · n = 75.0 / 100 div', '#34d399');
    ammLbl.sprite.position.set(2.85, 2.42, 0.0);
    ammLbl.sprite.scale.set(2.35, 0.38, 1);
    scene.add(ammLbl.sprite);

    let lastQStr = '';

    return {
      scene,
      cameraPos: [0.15, 2.75, 7.6] as [number, number, number],
      targetPos: [0.15, 1.05, 0.1] as [number, number, number],
      update: (_dt, elapsed, params) => {
        const res = computeDcCurrentElectrons(params);
        gen.setVoltage(res.current, 'A');

        // Animate free electrons drifting RIGHT -> LEFT (-X) strictly from elapsed
        const driftSpeed = 0.22 + res.current * 0.78;
        const innerSpan = tubeLen - 0.36;
        for (let i = 0; i < ELECTRON_COUNT; i++) {
          const seed = electronSeeds[i];
          const u = (((seed.phase - elapsed * driftSpeed * 0.45) % 1) + 1) % 1;
          const ex = -innerSpan / 2 + u * innerSpan;
          const thermal = Math.sin(elapsed * 6.5 + seed.jitter) * 0.02;
          electrons[i].position.set(ex, seed.y + thermal, seed.z);
        }

        // Animate red conventional current arrows LEFT -> RIGHT (+X) strictly from elapsed
        for (let i = 0; i < I_ARROW_COUNT; i++) {
          const u = (((i / I_ARROW_COUNT + elapsed * driftSpeed * 0.38) % 1) + 1) % 1;
          iArrows[i].position.x = -innerSpan / 2 + u * innerSpan;
        }

        // Rotate Analog Ammeter Needle (0..100 div -> +55° to -55° in Three.js Z)
        const clampedDiv = Math.min(108, res.nDivisions);
        const targetZ = ((55 - (clampedDiv / 100) * 110) * Math.PI) / 180;
        const overloadShake = res.isOverload ? Math.sin(elapsed * 32) * 0.035 : 0;
        needlePivot.rotation.z = targetZ + overloadShake;

        // Warning LED flash on overload
        if (res.isOverload) {
          const pulse = 0.5 + 0.5 * Math.sin(elapsed * 14);
          warnLedMat.color.setHex(0xef4444);
          warnLedMat.emissiveIntensity = 0.6 + pulse * 1.8;
        } else {
          warnLedMat.color.setHex(0x16a34a);
          warnLedMat.emissiveIntensity = 0.25;
        }

        // Calibre knob rotation
        calKnob.rotation.z = (-0.9 + res.calibreIdx * 0.6);

        // Update OLED Q & N counter canvas
        const qKey = `${res.chargeC.toFixed(1)}|${res.nElectrons19.toFixed(2)}|${res.mAhEquivalent.toFixed(1)}`;
        if (qKey !== lastQStr) {
          lastQStr = qKey;
          qCtx.fillStyle = '#04121f';
          qCtx.fillRect(0, 0, 320, 128);
          qCtx.strokeStyle = '#0ea5e9';
          qCtx.lineWidth = 4;
          qCtx.strokeRect(2, 2, 316, 124);
          qCtx.fillStyle = '#38bdf8';
          qCtx.font = 'bold 30px JetBrains Mono, monospace';
          qCtx.fillText(`Q = ${res.chargeC.toFixed(1)} C`, 18, 46);
          qCtx.fillStyle = '#fbbf24';
          qCtx.font = 'bold 24px JetBrains Mono, monospace';
          qCtx.fillText(`N = ${res.nElectrons19.toFixed(2)}×10¹⁹ e⁻`, 18, 92);
          qTex.needsUpdate = true;

          if (isReal && phoneCtx && phoneTex) {
            const pct = Math.min(100, Math.round(15 + (res.chargeC / 150) * 85));
            phoneCtx.fillStyle = '#020617';
            phoneCtx.fillRect(0, 0, 160, 256);
            phoneCtx.strokeStyle = '#34d399';
            phoneCtx.lineWidth = 4;
            phoneCtx.strokeRect(32, 60, 96, 140);
            const fillH = Math.round((pct / 100) * 130);
            phoneCtx.fillStyle = res.isOverload ? '#ef4444' : '#22c55e';
            phoneCtx.fillRect(37, 195 - fillH, 86, fillH);
            phoneCtx.fillStyle = '#f8fafc';
            phoneCtx.font = 'bold 26px Inter, monospace';
            phoneCtx.textAlign = 'center';
            phoneCtx.fillText(`${pct}%`, 80, 42);
            phoneCtx.font = 'bold 18px Inter, monospace';
            phoneCtx.fillStyle = '#38bdf8';
            phoneCtx.fillText(`${res.mAhEquivalent.toFixed(1)} mAh`, 80, 234);
            phoneTex.needsUpdate = true;
          }
        }

        ammLbl.setText(
          res.isOverload
            ? `SURCHARGE ! I > C (${AMMETER_CALIBRES_9C[res.calibreIdx].toFixed(1)} A)`
            : `C = ${res.calibreA.toFixed(1)} A · n = ${res.nDivisions.toFixed(1)}/100`,
          res.isOverload ? '#fb7185' : res.isOptimalCalibre ? '#34d399' : '#fbbf24'
        );
        dirLbl.setText(
          `I = ${res.current.toFixed(2)} A (+→−) | e⁻ (−→+)`,
          '#38bdf8'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 4. VOLTAGE-OSCILLOSCOPE-TC — Authentic 3D CRT Oscilloscope + GBF + Voltmeter
  // ==========================================================================
  if (labId === 'voltage-oscilloscope-tc') {
    const tableY = 0.16;
    scene.add(createBench(9.4, 4.8, isReal, textures));

    const metalTex = createBrushedMetalTexture('#94a3b8');
    textures.push(metalTex);

    // Hero 3D CRT Oscilloscope (Center-Right)
    const scopeGroup = new THREE.Group();
    scopeGroup.position.set(1.15, tableY, -0.2);
    scopeGroup.rotation.y = -0.1;
    scene.add(scopeGroup);

    const scopeChassis = new THREE.Mesh(
      new THREE.BoxGeometry(3.85, 2.25, 1.85),
      new THREE.MeshStandardMaterial({ color: 0x263248, roughness: 0.44, metalness: 0.48 })
    );
    scopeChassis.position.y = 1.125;
    scopeChassis.castShadow = true;
    scopeChassis.receiveShadow = true;
    scopeGroup.add(scopeChassis);

    const scopeFrontBezel = new THREE.Mesh(
      new THREE.BoxGeometry(3.72, 2.1, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.55, metalness: 0.3 })
    );
    scopeFrontBezel.position.set(0, 1.125, 0.92);
    scopeGroup.add(scopeFrontBezel);

    // High-resolution CRT Phosphor Green Canvas Screen (10 x 8 graticule)
    const crtCanvas = document.createElement('canvas');
    crtCanvas.width = 512;
    crtCanvas.height = 410;
    const crtCtx = crtCanvas.getContext('2d')!;
    const crtTex = new THREE.CanvasTexture(crtCanvas);
    textures.push(crtTex);

    const crtScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(2.38, 1.82),
      new THREE.MeshBasicMaterial({ map: crtTex })
    );
    crtScreen.position.set(-0.52, 1.14, 0.97);
    scopeGroup.add(crtScreen);

    // Recessed CRT hood glass
    const crtGlass = new THREE.Mesh(
      new THREE.PlaneGeometry(2.42, 1.86),
      createGlassMaterial(1.52, 0xdcfce7, 0.14)
    );
    crtGlass.position.set(-0.52, 1.14, 0.99);
    scopeGroup.add(crtGlass);

    // Right Control Panel: Rotatable 3D Knobs for S_v and S_h
    const makeScopeKnob = (x: number, y: number, accentHex: number) => {
      const kGroup = new THREE.Group();
      kGroup.position.set(x, y, 1.0);
      const body = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.25, 0.16, 22),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.28 })
      );
      body.rotation.x = Math.PI / 2;
      const cap = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.15, 0.18, 18),
        new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.35, metalness: 0.25 })
      );
      cap.rotation.x = Math.PI / 2;
      const ptr = new THREE.Mesh(
        new THREE.BoxGeometry(0.036, 0.16, 0.03),
        new THREE.MeshBasicMaterial({ color: 0xf8fafc })
      );
      ptr.position.set(0, 0.06, 0.095);
      kGroup.add(body, cap, ptr);
      scopeGroup.add(kGroup);
      return kGroup;
    };

    const knobSv = makeScopeKnob(1.22, 1.56, 0x0284c7); // Vertical Sensitivity S_v
    const knobSh = makeScopeKnob(1.22, 0.88, 0xd97706); // Horizontal Sweep S_h

    // CH1 BNC Connector Jack & Power LED
    const bncJack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 0.18, 16),
      new THREE.MeshStandardMaterial({ map: metalTex, metalness: 0.88, roughness: 0.2 })
    );
    bncJack.rotation.x = Math.PI / 2;
    bncJack.position.set(0.95, 0.34, 1.02);
    const scopeLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.4 })
    );
    scopeLed.position.set(1.52, 1.94, 0.98);
    scopeGroup.add(bncJack, scopeLed);

    // Left: GBF Function Generator (or ONEE 50 Hz Adapter Box in 'real' mode)
    const gbfGroup = new THREE.Group();
    gbfGroup.position.set(-2.75, tableY, -0.45);
    gbfGroup.rotation.y = 0.18;
    scene.add(gbfGroup);

    const gbfChassis = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 1.25, 1.25),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x1e3a5f : 0x334155,
        roughness: 0.42,
        metalness: 0.5,
      })
    );
    gbfChassis.position.y = 0.625;
    gbfChassis.castShadow = true;
    gbfGroup.add(gbfChassis);

    const gbfCanvas = document.createElement('canvas');
    gbfCanvas.width = 256;
    gbfCanvas.height = 128;
    const gbfCtx = gbfCanvas.getContext('2d')!;
    const gbfTex = new THREE.CanvasTexture(gbfCanvas);
    textures.push(gbfTex);
    const gbfScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.56, 0.74),
      new THREE.MeshBasicMaterial({ map: gbfTex })
    );
    gbfScreen.position.set(0, 0.72, 0.635);
    gbfGroup.add(gbfScreen);

    // Front-Left: Digital AC Voltmeter showing U_eff
    const voltmeter = createMultimeter([-2.35, tableY, 1.22], 'VOLTMÈTRE AC');
    voltmeter.group.rotation.y = 0.2;
    scene.add(voltmeter.group);

    // Coaxial BNC Probe Cables
    scene.add(
      createWire(
        [
          [-2.05, tableY + 0.3, 0.18],
          [-0.95, tableY + 0.18, 0.95],
          [0.95, tableY + 0.26, 1.15],
          [2.0, tableY + 0.34, 0.85],
        ],
        0x111827,
        0.036
      ),
      createWire(
        [
          [-2.45, tableY + 0.28, 0.18],
          [-2.45, tableY + 0.24, 0.9],
          [-2.52, tableY + 0.26, 1.55],
        ],
        0xef4444,
        0.028
      ),
      createWire(
        [
          [-2.1, tableY + 0.28, 0.18],
          [-2.05, tableY + 0.24, 0.9],
          [-2.12, tableY + 0.26, 1.55],
        ],
        0x334155,
        0.028
      )
    );

    // Dynamic labels safely below top 12%
    const scopeLbl = createDynamicLabel('S_v = 2.0 V/div · S_h = 5.0 ms/div', '#4ade80');
    scopeLbl.sprite.position.set(1.0, 2.66, 0.15);
    scopeLbl.sprite.scale.set(2.7, 0.42, 1);
    scene.add(scopeLbl.sprite);

    const gbfLbl = createDynamicLabel('GBF : U_m = 6.0 V · f = 50 Hz', '#38bdf8');
    gbfLbl.sprite.position.set(-2.65, 1.85, -0.2);
    gbfLbl.sprite.scale.set(2.3, 0.38, 1);
    scene.add(gbfLbl.sprite);

    let lastGbfKey = '';

    return {
      scene,
      cameraPos: [-0.25, 2.55, 7.35] as [number, number, number],
      targetPos: [-0.15, 1.1, 0.05] as [number, number, number],
      update: (_dt, elapsed, params) => {
        const res = computeVoltageOscilloscope(params);

        // Rotate knobs proportionally to S_v (1..5) and S_h (1..10)
        knobSv.rotation.z = 1.2 - ((res.sv - 1) / 4) * 2.4;
        knobSh.rotation.z = 1.2 - ((res.sh - 1) / 9) * 2.4;

        // Voltmeter reads U_eff
        voltmeter.setReading(`${res.uEff.toFixed(2)} V`, '#38bdf8');

        // GBF LCD readout
        const gKey = `${res.uMax.toFixed(1)}|${res.freq.toFixed(0)}|${isReal}`;
        if (gKey !== lastGbfKey) {
          lastGbfKey = gKey;
          gbfCtx.fillStyle = '#04121f';
          gbfCtx.fillRect(0, 0, 256, 128);
          gbfCtx.strokeStyle = isReal ? '#f59e0b' : '#38bdf8';
          gbfCtx.lineWidth = 4;
          gbfCtx.strokeRect(2, 2, 252, 124);
          gbfCtx.fillStyle = '#94a3b8';
          gbfCtx.font = 'bold 18px Inter, sans-serif';
          gbfCtx.fillText(isReal ? 'ONEE ADAPTATEUR AC' : 'GBF SINUSOÏDAL', 16, 28);
          gbfCtx.fillStyle = '#38bdf8';
          gbfCtx.font = 'bold 30px JetBrains Mono, monospace';
          gbfCtx.fillText(`${res.freq.toFixed(0)} Hz`, 16, 72);
          gbfCtx.fillStyle = '#fbbf24';
          gbfCtx.font = 'bold 24px JetBrains Mono, monospace';
          gbfCtx.fillText(`U_m=${res.uMax.toFixed(1)}V`, 16, 108);
          gbfTex.needsUpdate = true;
        }

        // Draw Live CRT Phosphor Graticule + Sine Wave (10 x 8 div)
        const W = 512;
        const H = 410;
        const padX = 26;
        const padY = 25;
        const gridW = W - padX * 2;
        const gridH = H - padY * 2;
        const divX = gridW / 10;
        const divY = gridH / 8;
        const midY = padY + gridH / 2;

        crtCtx.fillStyle = '#03150e';
        crtCtx.fillRect(0, 0, W, H);

        // 10 x 8 phosphor grid
        crtCtx.strokeStyle = 'rgba(74, 222, 128, 0.22)';
        crtCtx.lineWidth = 1;
        for (let ix = 0; ix <= 10; ix++) {
          const x = padX + ix * divX;
          crtCtx.beginPath();
          crtCtx.moveTo(x, padY);
          crtCtx.lineTo(x, padY + gridH);
          crtCtx.stroke();
        }
        for (let iy = 0; iy <= 8; iy++) {
          const y = padY + iy * divY;
          crtCtx.beginPath();
          crtCtx.moveTo(padX, y);
          crtCtx.lineTo(padX + gridW, y);
          crtCtx.stroke();
        }

        // Central axes + subtle sub-ticks
        crtCtx.strokeStyle = 'rgba(134, 239, 172, 0.55)';
        crtCtx.lineWidth = 2;
        crtCtx.beginPath();
        crtCtx.moveTo(padX, midY);
        crtCtx.lineTo(padX + gridW, midY);
        crtCtx.moveTo(padX + gridW / 2, padY);
        crtCtx.lineTo(padX + gridW / 2, padY + gridH);
        crtCtx.stroke();

        // Plot exact sine wave scaled by S_v and S_h
        const tWindowS = (10 * res.sh) / 1000;
        const waveColor = res.isSaturated ? '#fb7185' : '#4ade80';
        crtCtx.save();
        crtCtx.beginPath();
        crtCtx.rect(padX, padY, gridW, gridH);
        crtCtx.clip();

        crtCtx.strokeStyle = waveColor;
        crtCtx.shadowColor = waveColor;
        crtCtx.shadowBlur = 10;
        crtCtx.lineWidth = 4;
        crtCtx.beginPath();
        const N = 220;
        for (let i = 0; i <= N; i++) {
          const frac = i / N;
          const tS = frac * tWindowS;
          const uVal = res.uMax * Math.sin(2 * Math.PI * res.freq * tS);
          const yDiv = uVal / res.sv;
          const px = padX + frac * gridW;
          const py = midY - yDiv * divY;
          if (i === 0) crtCtx.moveTo(px, py);
          else crtCtx.lineTo(px, py);
        }
        crtCtx.stroke();

        // Glowing sweeping electron beam spot strictly from elapsed
        const spotFrac = ((elapsed * 0.65) % 1 + 1) % 1;
        const spotTS = spotFrac * tWindowS;
        const spotY = midY - ((res.uMax * Math.sin(2 * Math.PI * res.freq * spotTS)) / res.sv) * divY;
        crtCtx.fillStyle = '#ffffff';
        crtCtx.beginPath();
        crtCtx.arc(padX + spotFrac * gridW, Math.max(padY + 4, Math.min(padY + gridH - 4, spotY)), 5, 0, Math.PI * 2);
        crtCtx.fill();
        crtCtx.restore();

        // Corner OSD readout
        crtCtx.fillStyle = '#86efac';
        crtCtx.font = 'bold 17px JetBrains Mono, monospace';
        crtCtx.fillText(`Sv=${res.sv.toFixed(1)}V/div  Sh=${res.sh.toFixed(1)}ms/div`, padX + 8, padY + 20);
        crtCtx.fillStyle = res.isSaturated ? '#fb7185' : '#fde047';
        crtCtx.fillText(
          res.isSaturated
            ? `SATURÉ! Ym=${res.yMaxDiv.toFixed(1)}div`
            : `Ym=${res.yMaxDiv.toFixed(2)}div  X=${res.xPeriodDiv.toFixed(2)}div`,
          padX + 8,
          padY + gridH - 10
        );
        crtTex.needsUpdate = true;

        scopeLbl.setText(
          res.isSaturated
            ? `ÉCRÊTAGE (Y_m=${res.yMaxDiv.toFixed(1)} div) · Augmente S_v`
            : `Y_m=${res.yMaxDiv.toFixed(2)} div · X=${res.xPeriodDiv.toFixed(2)} div · U_eff=${res.uEff.toFixed(2)} V`,
          res.isSaturated ? '#fb7185' : '#4ade80'
        );
        gbfLbl.setText(
          `${isReal ? 'ONEE' : 'GBF'} : U_m=${res.uMax.toFixed(1)} V · f=${res.freq.toFixed(0)} Hz`,
          '#38bdf8'
        );
      },
      dispose: disposeAll,
    };
  }

  // ==========================================================================
  // 5. OBJECT-VISIBILITY-CONES — Optical Bench, Diaphragm Slit & Visibility Cone
  // ==========================================================================
  const tableY = 0.16;
  scene.add(createBench(9.8, 4.8, isReal, textures));

  const metalTex = createBrushedMetalTexture('#94a3b8');
  textures.push(metalTex);

  const axisY = tableY + 1.18;
  const cmToWorldX = 0.062; // 40 cm -> 2.48 world units
  const cmToWorldZ = 0.115; // 15 cm -> 1.725 world units
  const screenX = 0.15;
  const objX = screenX + 40 * cmToWorldX; // +2.63

  // Optical Bench Rail along X
  const rail = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.14, 0.42),
    new THREE.MeshStandardMaterial({ map: metalTex, roughness: 0.34, metalness: 0.72 })
  );
  rail.position.set(-0.2, tableY + 0.07, 0);
  rail.receiveShadow = true;
  scene.add(rail);

  // Target Object Track along Z at x = objX
  const objTrack = new THREE.Mesh(
    new THREE.BoxGeometry(0.28, 0.08, 3.85),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 })
  );
  objTrack.position.set(objX, tableY + 0.04, 0);
  scene.add(objTrack);

  // --- Opaque Diaphragm Screen with Variable Slit Aperture at x = screenX ---
  const baffleMat = new THREE.MeshStandardMaterial({
    color: isReal ? 0x1e293b : 0x0f172a,
    roughness: 0.72,
    metalness: 0.28,
  });
  const baffleW = 0.14;
  const baffleH = 1.68;
  const baffleHalfLen = 1.55;

  const bafflePosZ = new THREE.Mesh(new THREE.BoxGeometry(baffleW, baffleH, baffleHalfLen), baffleMat);
  bafflePosZ.castShadow = true;
  const baffleNegZ = new THREE.Mesh(new THREE.BoxGeometry(baffleW, baffleH, baffleHalfLen), baffleMat);
  baffleNegZ.castShadow = true;

  // Metallic aperture caliper trim edges
  const edgeMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.75, roughness: 0.28 });
  const edgePos = new THREE.Mesh(new THREE.BoxGeometry(0.18, baffleH + 0.04, 0.05), edgeMat);
  const edgeNeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, baffleH + 0.04, 0.05), edgeMat);

  // Top & bottom frame bars uniting the diaphragm screen
  const frameTop = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 3.7), baffleMat);
  frameTop.position.set(screenX, axisY + baffleH / 2 + 0.06, 0);
  const frameBot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 3.7), baffleMat);
  frameBot.position.set(screenX, tableY + 0.22, 0);
  scene.add(bafflePosZ, baffleNegZ, edgePos, edgeNeg, frameTop, frameBot);

  // --- Left: 3D Anatomical Eye Receiver sliding along X as eyeDist changes ---
  const eyeGroup = new THREE.Group();
  scene.add(eyeGroup);

  const eyeStand = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.09, axisY - tableY - 0.22, 14),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.3 })
  );
  eyeStand.position.y = -(axisY - tableY) / 2 - 0.06;
  const eyeRider = new THREE.Mesh(
    new THREE.BoxGeometry(0.45, 0.16, 0.56),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.4 })
  );
  eyeRider.position.y = -(axisY - tableY) + 0.08;

  const sclera = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.22, metalness: 0.05 })
  );
  const irisMat = new THREE.MeshStandardMaterial({
    color: 0x0ea5e9,
    emissive: 0x0284c7,
    emissiveIntensity: 0.35,
    roughness: 0.25,
  });
  const iris = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.05, 20), irisMat);
  iris.rotation.z = Math.PI / 2;
  iris.position.x = 0.285;
  const pupil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.075, 0.075, 0.06, 18),
    new THREE.MeshBasicMaterial({ color: 0x020617 })
  );
  pupil.rotation.z = Math.PI / 2;
  pupil.position.x = 0.295;

  // Glossy cornea dome — ALWAYS createGlassMaterial(1.52, tint, opacity)
  const cornea = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 18, 14, 0, Math.PI * 2, 0, Math.PI / 2),
    createGlassMaterial(1.52, 0xe0f2fe, 0.32)
  );
  cornea.rotation.z = -Math.PI / 2;
  cornea.position.x = 0.24;

  const eyeStatusRingMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x10b981,
    emissiveIntensity: 0.9,
  });
  const eyeStatusRing = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.025, 10, 28), eyeStatusRingMat);
  eyeStatusRing.rotation.y = Math.PI / 2;
  eyeGroup.add(eyeStand, eyeRider, sclera, iris, pupil, cornea, eyeStatusRing);

  // --- Right: Target Object & Studio Lamp ---
  const objGroup = new THREE.Group();
  scene.add(objGroup);

  const objMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xf97316,
    emissiveIntensity: 0.5,
    roughness: 0.32,
    metalness: 0.18,
  });
  if (isReal) {
    // Traffic cone / pedestrian safety beacon silhouette
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.56, 18), objMat);
    cone.position.y = 0.0;
    const stripe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.125, 0.12, 18),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, emissive: 0xf8fafc, emissiveIntensity: 0.3 })
    );
    stripe.position.y = 0.04;
    const pedBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.36, 0.08, 0.36),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    pedBase.position.y = -0.3;
    objGroup.add(cone, stripe, pedBase);
  } else {
    // Luminous Optical Target Object A (glowing sphere + arrow pointer)
    const objStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.06, axisY - tableY - 0.18, 12),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
    );
    objStem.position.y = -(axisY - tableY) / 2 - 0.08;
    const objBulb = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 20), objMat);
    objGroup.add(objStem, objBulb);
  }

  // Overhead Lamp Fixture & Local PointLight
  const lampGroup = new THREE.Group();
  lampGroup.position.set(objX + 0.25, axisY + 1.05, 0);
  const lampShade = new THREE.Mesh(
    new THREE.ConeGeometry(0.24, 0.3, 18, 1, true),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.7, roughness: 0.3, side: THREE.DoubleSide })
  );
  const lampBulbMat = new THREE.MeshStandardMaterial({
    color: 0xfef08a,
    emissive: 0xfacc15,
    emissiveIntensity: 1.8,
  });
  const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), lampBulbMat);
  lampBulb.position.y = -0.12;
  const lampLight = new THREE.PointLight(0xfef08a, 2.2, 6.5);
  lampLight.position.y = -0.22;
  lampGroup.add(lampShade, lampBulb, lampLight);
  scene.add(lampGroup);

  // Volumetric Visibility Cone (horizontal Thales fan mesh in XZ plane at y = axisY)
  const coneGeo = new THREE.BufferGeometry();
  const conePos = new Float32Array(18); // 2 triangles forming the cone fan
  coneGeo.setAttribute('position', new THREE.BufferAttribute(conePos, 3));
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0x34d399,
    transparent: true,
    opacity: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const coneMesh = new THREE.Mesh(coneGeo, coneMat);
  scene.add(coneMesh);

  // Cone boundary lines (eye -> slit edges -> object plane limits)
  const boundGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
  ]);
  const boundLines = new THREE.LineSegments(
    boundGeo,
    new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.85 })
  );
  scene.add(boundLines);

  // 3 Primary Light Rays from Object A toward Eye (either green reaching eye, or red blocked on screen)
  const rayMat = new THREE.MeshBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.9 });
  const rayMeshes: THREE.Mesh[] = [];
  for (let i = 0; i < 3; i++) {
    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1, 8), rayMat);
    scene.add(cyl);
    rayMeshes.push(cyl);
  }

  // Animated Photon Pulses traveling from Object -> Eye (or stopping at screen!)
  const photonMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
  const photons: THREE.Mesh[] = [];
  for (let i = 0; i < 4; i++) {
    const sp = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), photonMat);
    scene.add(sp);
    photons.push(sp);
  }

  // Red impact spot on opaque screen when rays are blocked
  const impactDot = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 14, 14),
    new THREE.MeshBasicMaterial({ color: 0xf43f5e })
  );
  scene.add(impactDot);

  // Dynamic labels safely below top 12%
  const verdictLbl = createDynamicLabel('VISIBLE · L_vis = 12.0 cm · θ = 11.4°', '#34d399');
  verdictLbl.sprite.position.set(0.15, 2.55, -0.35);
  verdictLbl.sprite.scale.set(2.85, 0.44, 1);
  scene.add(verdictLbl.sprite);

  const slitLbl = createDynamicLabel('Fente a = 4.0 cm', '#fbbf24');
  slitLbl.sprite.position.set(screenX, 2.15, 0.95);
  slitLbl.sprite.scale.set(1.65, 0.34, 1);
  scene.add(slitLbl.sprite);

  const upAxis = new THREE.Vector3(0, 1, 0);
  const pStart = new THREE.Vector3();
  const pEnd = new THREE.Vector3();
  const rayDelta = new THREE.Vector3();

  const placeRay = (mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) => {
    rayDelta.subVectors(b, a);
    const len = rayDelta.length();
    if (len < 1e-4) {
      mesh.visible = false;
      return;
    }
    mesh.visible = true;
    mesh.position.addVectors(a, b).multiplyScalar(0.5);
    mesh.scale.set(1, len, 1);
    mesh.quaternion.setFromUnitVectors(upAxis, rayDelta.normalize());
  };

  return {
    scene,
    cameraPos: [0.15, 3.85, 6.95] as [number, number, number],
    targetPos: [0.15, 0.95, 0.0] as [number, number, number],
    update: (_dt, elapsed, params) => {
      const res = computeObjectVisibility(params);

      // Position Eye at x = screenX - eyeDist * cmToWorldX
      const eyeX = screenX - res.eyeDist * cmToWorldX;
      const pupilX = eyeX + 0.3;
      eyeGroup.position.set(eyeX, axisY, 0);

      // Position Diaphragm Baffles for exact slit aperture a
      const halfApertureW = (res.aperture * cmToWorldZ) / 2;
      bafflePosZ.position.set(screenX, axisY, halfApertureW + baffleHalfLen / 2);
      baffleNegZ.position.set(screenX, axisY, -(halfApertureW + baffleHalfLen / 2));
      edgePos.position.set(screenX, axisY, halfApertureW + 0.025);
      edgeNeg.position.set(screenX, axisY, -(halfApertureW + 0.025));

      // Position Target Object along Z
      const objZ = res.objOffset * cmToWorldZ;
      objGroup.position.set(objX, axisY, objZ);
      lampGroup.position.z = objZ * 0.5;

      // Lamp ON / OFF lighting ambiance
      if (res.lampOn) {
        scene.background = new THREE.Color(0x0b1121);
        lampLight.intensity = 2.4;
        lampBulbMat.emissiveIntensity = 1.9;
        objMat.emissiveIntensity = 0.55;
      } else {
        scene.background = new THREE.Color(0x03050a);
        lampLight.intensity = 0.0;
        lampBulbMat.emissiveIntensity = 0.0;
        objMat.emissiveIntensity = 0.0;
      }

      // Eye status ring color
      const eyeCol = !res.lampOn ? 0x475569 : res.isVisible ? 0x10b981 : 0xf43f5e;
      eyeStatusRingMat.color.setHex(eyeCol);
      eyeStatusRingMat.emissive.setHex(eyeCol);
      eyeStatusRingMat.emissiveIntensity = res.lampOn ? 0.9 : 0.15;

      // Rebuild Thales Volumetric Visibility Cone geometry
      const halfLVisW = Math.min(2.35, (res.lVis * cmToWorldZ) / 2);
      const posAttr = coneGeo.attributes.position as THREE.BufferAttribute;
      // Triangle 1: pupil -> (+halfLVisW) -> (-halfLVisW)
      posAttr.setXYZ(0, pupilX, axisY, 0);
      posAttr.setXYZ(1, objX, axisY, halfLVisW);
      posAttr.setXYZ(2, objX, axisY, -halfLVisW);
      // Slight vertical slab copy so cone is crisp from any orbit angle
      posAttr.setXYZ(3, pupilX, axisY + 0.03, 0);
      posAttr.setXYZ(4, objX, axisY + 0.03, -halfLVisW);
      posAttr.setXYZ(5, objX, axisY + 0.03, halfLVisW);
      posAttr.needsUpdate = true;

      coneMat.opacity = res.lampOn ? (res.isVisible ? 0.24 : 0.14) : 0.04;
      coneMat.color.setHex(res.isVisible ? 0x34d399 : 0x38bdf8);

      // Update cone boundary lines
      const bAttr = boundGeo.attributes.position as THREE.BufferAttribute;
      bAttr.setXYZ(0, pupilX, axisY + 0.02, 0);
      bAttr.setXYZ(1, objX, axisY + 0.02, halfLVisW);
      bAttr.setXYZ(2, pupilX, axisY + 0.02, 0);
      bAttr.setXYZ(3, objX, axisY + 0.02, -halfLVisW);
      bAttr.needsUpdate = true;
      (boundLines.material as THREE.LineBasicMaterial).opacity = res.lampOn ? 0.85 : 0.2;

      // Update Light Rays & Photon Pulses (strictly from elapsed)
      if (!res.lampOn) {
        rayMeshes.forEach((m) => (m.visible = false));
        photons.forEach((p) => (p.visible = false));
        impactDot.visible = false;
      } else if (res.inCone) {
        rayMat.color.setHex(0x34d399);
        photonMat.color.setHex(0x86efac);
        impactDot.visible = false;

        // 3 rays from object through slit to eye
        const yOffsets = [0, 0.1, -0.1];
        for (let i = 0; i < 3; i++) {
          pStart.set(objX, axisY + yOffsets[i], objZ);
          pEnd.set(pupilX, axisY + yOffsets[i] * 0.2, 0);
          placeRay(rayMeshes[i], pStart, pEnd);
        }

        // Photons gliding from Object -> Eye
        pStart.set(objX, axisY, objZ);
        pEnd.set(pupilX, axisY, 0);
        for (let i = 0; i < photons.length; i++) {
          const u = ((elapsed * 0.75 + i / photons.length) % 1 + 1) % 1;
          photons[i].visible = true;
          photons[i].position.lerpVectors(pStart, pEnd, u);
        }
      } else {
        // Blocked by opaque screen! Rays terminate on screen at yAtScreen
        rayMat.color.setHex(0xf43f5e);
        photonMat.color.setHex(0xfda4af);
        const hitZ = res.yAtScreen * cmToWorldZ;
        impactDot.visible = true;
        impactDot.position.set(screenX + 0.08, axisY, hitZ);

        const yOffsets = [0, 0.1, -0.1];
        for (let i = 0; i < 3; i++) {
          pStart.set(objX, axisY + yOffsets[i], objZ);
          pEnd.set(screenX + 0.07, axisY + yOffsets[i] * 0.5, hitZ);
          placeRay(rayMeshes[i], pStart, pEnd);
        }

        pStart.set(objX, axisY, objZ);
        pEnd.set(screenX + 0.07, axisY, hitZ);
        for (let i = 0; i < photons.length; i++) {
          const u = ((elapsed * 0.85 + i / photons.length) % 1 + 1) % 1;
          photons[i].visible = true;
          photons[i].position.lerpVectors(pStart, pEnd, u);
        }
      }

      slitLbl.setText(`a = ${res.aperture.toFixed(1)} cm · d₁ = ${res.eyeDist.toFixed(0)} cm`, '#fbbf24');
      verdictLbl.setText(
        !res.lampOn
          ? 'INVISIBLE (Obscurité — Lampe OFF)'
          : res.isVisible
          ? `VISIBLE · L_vis = ${res.lVis.toFixed(1)} cm (±${res.yMax.toFixed(1)} cm)`
          : `HORS CHAMP · |y|=${Math.abs(res.objOffset).toFixed(1)} > ${res.yMax.toFixed(1)} cm`,
        !res.lampOn ? '#94a3b8' : res.isVisible ? '#34d399' : '#fb7185'
      );
    },
    dispose: disposeAll,
  };
}
