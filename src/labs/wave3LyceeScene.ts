import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  disposeScene,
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

/** Procedural Earth-like planet texture */
function createPlanetTexture(isEarth: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;

  if (isEarth) {
    const grad = ctx.createLinearGradient(0, 0, 0, 256);
    grad.addColorStop(0, '#1e3a8a');
    grad.addColorStop(0.5, '#0284c7');
    grad.addColorStop(1, '#1e3a8a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 256);

    // Stylized continents
    ctx.fillStyle = '#15803d';
    const blobs = [
      [110, 95, 58, 36],
      [160, 145, 36, 42],
      [275, 88, 72, 34],
      [310, 140, 48, 38],
      [415, 118, 52, 32],
    ];
    blobs.forEach(([x, y, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, 0.25, 0, Math.PI * 2);
      ctx.fill();
    });

    // Desert/ochre highlights & polar caps
    ctx.fillStyle = '#ca8a04';
    ctx.beginPath();
    ctx.ellipse(275, 112, 28, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(241, 245, 249, 0.85)';
    ctx.fillRect(0, 0, 512, 16);
    ctx.fillRect(0, 240, 512, 16);

    // Subtle cloud bands
    ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
    for (let i = 0; i < 12; i++) {
      ctx.beginPath();
      ctx.ellipse((i * 47) % 512, 42 + (i % 5) * 38, 42, 7, 0.1, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Moon regolith + craters
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(0, 0, 512, 256);
    for (let i = 0; i < 34; i++) {
      const cx = ((i * 73 + 29) % 480) + 16;
      const cy = ((i * 53 + 19) % 216) + 20;
      const r = 6 + (i % 6) * 4;
      ctx.fillStyle = i % 2 === 0 ? '#64748b' : '#cbd5e1';
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(15, 23, 42, 0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

export function createWave3LyceeScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';

  // ==========================================================================
  // 1. UNIVERSAL GRAVITATION — 2 astres texturés dans l'espace étoilé + F_A/B, F_B/A
  // ==========================================================================
  if (labId === 'universal-gravitation') {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030712);

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.8);
    scene.add(hemi);
    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
    sunLight.position.set(8, 9, 10);
    scene.add(sunLight);
    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.55);
    rimLight.position.set(-9, -4, -6);
    scene.add(rimLight);

    // Starfield background
    const starCount = 450;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      const theta = ((i * 137.508) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / starCount);
      const r = 18 + (i % 7) * 2.2;
      starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i * 3 + 1] = r * Math.cos(phi);
      starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.14, transparent: true, opacity: 0.85 });
    scene.add(new THREE.Points(starGeo, starMat));

    // Planet A (Earth-like) & Body B (Moon-like)
    const bodyA = new THREE.Mesh(
      new THREE.SphereGeometry(0.85, 36, 36),
      new THREE.MeshStandardMaterial({
        map: createPlanetTexture(true),
        roughness: 0.55,
        metalness: 0.08,
      })
    );
    const atmoA = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 32, 32),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.14, side: THREE.BackSide })
    );
    bodyA.add(atmoA);

    const bodyB = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 32, 32),
      new THREE.MeshStandardMaterial({
        map: createPlanetTexture(false),
        roughness: 0.85,
        metalness: 0.05,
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
    const arrowBA = createVectorArrow(0x38bdf8, 0.045, 0.12, 0.28); // F_{B/A} applied on A toward B
    const arrowAB = createVectorArrow(0x34d399, 0.045, 0.12, 0.28); // F_{A/B} applied on B toward A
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
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const m1 = Math.max(1, params.m1 ?? 6);
        const m2 = Math.max(1, params.m2 ?? 7);
        const d = Math.max(2, params.d ?? 4);

        const F20 = (G_CONST * m1 * 1e24 * m2 * 1e22) / Math.pow(d * 1e8, 2) / 1e20;

        // Visual scaling
        const sA = 0.72 + (m1 / 10) * 0.48;
        const sB = 0.7 + (m2 / 10) * 0.55;
        bodyA.scale.setScalar(sA);
        bodyB.scale.setScalar(sB);

        const halfSep = 1.45 + ((d - 2) / 6) * 2.55; // 1.45 .. 4.0
        bodyA.position.set(-halfSep, 0, 0);
        bodyB.position.set(halfSep, 0, 0);

        if (playing) {
          bodyA.rotation.y += dt * 0.35;
          bodyB.rotation.y += dt * 0.55;
        }

        // Update dashed distance line
        const posAttr = distLineGeo.getAttribute('position') as THREE.BufferAttribute;
        posAttr.setXYZ(0, -halfSep, -1.25, 0);
        posAttr.setXYZ(1, halfSep, -1.25, 0);
        posAttr.needsUpdate = true;
        distLine.computeLineDistances();

        // Force arrow length proportional to F20 (clamped cleanly so arrows never collide)
        const maxArrowLen = Math.max(0.55, halfSep - 0.85 * sA * 0.5 - 0.25);
        const arrowLen = Math.min(maxArrowLen, Math.max(0.42, 0.35 + Math.sqrt(F20) * 0.78));

        originA.set(-halfSep + 0.85 * sA, 0, 0);
        originB.set(halfSep - 0.45 * sB, 0, 0);
        arrowBA.setVector(originA, dirRight, arrowLen);
        arrowAB.setVector(originB, dirLeft, arrowLen);

        lblA.sprite.position.set(-halfSep, 0.85 * sA + 0.55, 0);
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
      dispose: () => disposeScene(scene),
    };
  }

  // ==========================================================================
  // 2. ELECTROSTATIC FIELD — 2 sphères chargées + grille de 12 flèches 3D de champ E
  // ==========================================================================
  if (labId === 'electrostatic-field') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(8.8, 4.4));
    const tableY = 0.16;
    const chargeY = tableY + 1.55;

    const glassPedMat = createGlassMaterial(1.5, 0xdbeafe, 0.35);
    const baseMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 });

    const createChargeStand = () => {
      const g = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.36, 0.1, 20), baseMat);
      base.position.y = tableY + 0.05;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.3, 14), glassPedMat);
      rod.position.y = tableY + 0.72;
      const sphereMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xef4444,
        emissiveIntensity: 0.45,
        roughness: 0.25,
        metalness: 0.35,
      });
      const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.32, 28, 28), sphereMat);
      sphere.position.y = chargeY;
      sphere.castShadow = true;
      g.add(base, rod, sphere);
      return { group: g, sphereMat };
    };

    const stand1 = createChargeStand();
    const stand2 = createChargeStand();
    scene.add(stand1.group, stand2.group);

    // Coulomb force arrows on q1 and q2
    const force1 = createVectorArrow(0xfbbf24, 0.04, 0.105, 0.24);
    const force2 = createVectorArrow(0xfbbf24, 0.04, 0.105, 0.24);
    scene.add(force1.group, force2.group);

    // Grid of 12 dynamic 3D electric field arrows (4 columns x 3 rows)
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

    const styleCharge = (mat: THREE.MeshStandardMaterial, q: number) => {
      if (q > 0) {
        mat.color.setHex(0xef4444);
        mat.emissive.setHex(0xdc2626);
        mat.emissiveIntensity = 0.25 + (Math.abs(q) / 10) * 0.55;
      } else if (q < 0) {
        mat.color.setHex(0x3b82f6);
        mat.emissive.setHex(0x2563eb);
        mat.emissiveIntensity = 0.25 + (Math.abs(q) / 10) * 0.55;
      } else {
        mat.color.setHex(0x64748b);
        mat.emissive.setHex(0x1e293b);
        mat.emissiveIntensity = 0.08;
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

        const halfSep = 0.85 + ((dCm - 10) / 40) * 1.45; // 0.85 .. 2.30
        stand1.group.position.x = -halfSep;
        stand2.group.position.x = halfSep;

        styleCharge(stand1.sphereMat, q1);
        styleCharge(stand2.sphereMat, q2);

        const dSI = dCm / 100;
        const F = (K_COULOMB * Math.abs(q1 * q2) * 1e-12) / (dSI * dSI);
        const EmidMV = (4 * K_COULOMB * Math.abs(q1 - q2) * 1e-6) / (dSI * dSI) / 1e6;

        p1.set(-halfSep, chargeY, 0);
        p2.set(halfSep, chargeY, 0);

        // Coulomb force arrows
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
          force1.setVector(new THREE.Vector3(-halfSep + (isAttr ? 0.34 : -0.34), chargeY, 0), dir1, fLen * pulse);
          force2.setVector(new THREE.Vector3(halfSep + (isAttr ? -0.34 : 0.34), chargeY, 0), dir2, fLen * pulse);
        }

        // Update 12 electric field arrows dynamically using E = E1 + E2
        fieldArrows.forEach(({ arrow, pos }) => {
          eTotal.set(0, 0, 0);
          // Contribution from q1
          rVec.subVectors(pos, p1);
          const d1Sq = Math.max(0.28, rVec.lengthSq());
          eTotal.addScaledVector(rVec.normalize(), q1 / d1Sq);
          // Contribution from q2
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

        lblQ1.sprite.position.set(-halfSep, chargeY - 0.58, 0.35);
        lblQ2.sprite.position.set(halfSep, chargeY - 0.58, 0.35);
        lblQ1.setText(`q1 = ${q1 > 0 ? '+' : ''}${q1} µC`, q1 > 0 ? '#f87171' : q1 < 0 ? '#60a5fa' : '#94a3b8');
        lblQ2.setText(`q2 = ${q2 > 0 ? '+' : ''}${q2} µC`, q2 > 0 ? '#f87171' : q2 < 0 ? '#60a5fa' : '#94a3b8');
        lblMid.setText(`E_mid = ${EmidMV.toFixed(2)} MV/m`, '#38bdf8');

        const nat = prod < 0 ? 'Attraction' : prod > 0 ? 'Repulsion' : 'Nulle';
        const inGoal = isReal && prod < 0 && F >= 4.0 && F <= 6.0;
        lblForce.setText(
          inGoal ? `OK · F = ${F.toFixed(2)} N (Attraction)` : `F = ${F.toFixed(2)} N (${nat})`,
          inGoal ? '#4ade80' : prod < 0 ? '#34d399' : '#fbbf24'
        );
      },
      dispose: () => disposeScene(scene),
    };
  }

  // ==========================================================================
  // 3. THERMAL ENERGY — Calorimètre 3D + résistance chauffante + liquide PBR + thermomètre
  // ==========================================================================
  if (labId === 'thermal-energy') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(8.4, 4.4));
    const tableY = 0.16;

    // Calorimeter outer insulating jacket (cutaway 250 deg so interior is clearly visible!)
    const jacketMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.55,
      roughness: 0.42,
      side: THREE.DoubleSide,
    });
    const jacket = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.18, 2.25, 36, 1, true, Math.PI * 0.25, Math.PI * 1.5),
      jacketMat
    );
    jacket.position.set(0, tableY + 1.15, 0);
    scene.add(jacket);

    const calBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.22, 1.26, 0.16, 32),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.25 })
    );
    calBase.position.set(0, tableY + 0.08, 0);
    scene.add(calBase);

    // Insulating lid ring
    const lidMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.3 });
    const lid = new THREE.Mesh(new THREE.TorusGeometry(1.14, 0.09, 12, 36), lidMat);
    lid.rotation.x = Math.PI / 2;
    lid.position.set(0, tableY + 2.28, 0);
    scene.add(lid);

    // Inner borosilicate glass vessel
    const innerGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 0.95, 2.02, 32, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.24)
    );
    innerGlass.position.set(0, tableY + 1.16, 0);
    scene.add(innerGlass);

    // PBR Liquid cylinder (for Eau & Huile)
    const liquidMat = createLiquidMaterial(0x0ea5e9, 0.72, 0.08);
    const liquidGeo = new THREE.CylinderGeometry(0.91, 0.91, 1.0, 32);
    liquidGeo.translate(0, 0.5, 0);
    const liquidMesh = new THREE.Mesh(liquidGeo, liquidMat);
    liquidMesh.position.set(0, tableY + 0.18, 0);
    scene.add(liquidMesh);

    // Solid metallic block (for Aluminium & Cuivre)
    const solidMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.25,
    });
    const solidGeo = new THREE.CylinderGeometry(0.72, 0.72, 1.0, 28);
    solidGeo.translate(0, 0.5, 0);
    const solidMesh = new THREE.Mesh(solidGeo, solidMat);
    solidMesh.position.set(0, tableY + 0.18, 0);
    solidMesh.visible = false;
    scene.add(solidMesh);

    // Helical heating resistor coil inside calorimeter
    const coilPts: THREE.Vector3[] = [];
    const turns = 5.5;
    for (let i = 0; i <= 90; i++) {
      const t = i / 90;
      const ang = t * turns * Math.PI * 2;
      coilPts.push(new THREE.Vector3(Math.cos(ang) * 0.34 - 0.18, tableY + 0.32 + t * 1.15, Math.sin(ang) * 0.34));
    }
    const coilCurve = new THREE.CatmullRomCurve3(coilPts);
    const coilMat = new THREE.MeshStandardMaterial({
      color: 0x7f1d1d,
      emissive: 0xff4500,
      emissiveIntensity: 0.8,
      roughness: 0.35,
      metalness: 0.55,
    });
    const coilMesh = new THREE.Mesh(new THREE.TubeGeometry(coilCurve, 96, 0.035, 10, false), coilMat);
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

    // Thermometer (glass tube + rising red column)
    const thermoX = 0.48;
    const thermoGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 2.75, 16),
      createGlassMaterial(1.5, 0xffffff, 0.38)
    );
    thermoGlass.position.set(thermoX, tableY + 1.85, 0.25);
    const thermoBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.4 })
    );
    thermoBulb.position.set(thermoX, tableY + 0.45, 0.25);
    const mercuryGeo = new THREE.CylinderGeometry(0.028, 0.028, 1.0, 12);
    mercuryGeo.translate(0, 0.5, 0);
    const mercuryCol = new THREE.Mesh(
      mercuryGeo,
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.55 })
    );
    mercuryCol.position.set(thermoX, tableY + 0.5, 0.25);
    scene.add(thermoGlass, thermoBulb, mercuryCol);

    // Side Joule energy supply unit
    const psu = new THREE.Mesh(
      new THREE.BoxGeometry(1.35, 0.85, 0.95),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.5 })
    );
    psu.position.set(-2.45, tableY + 0.425, 0);
    psu.castShadow = true;
    scene.add(psu);

    // Dynamic labels (scale.x >= 1.1)
    const lblQ = createDynamicLabel('Q = 125.6 kJ', '#fb7185');
    lblQ.sprite.scale.set(2.05, 0.4, 1);
    lblQ.sprite.position.set(0, tableY + 3.45, 0);
    const lblTemp = createDynamicLabel('Tf = 50 °C (+30°C)', '#fbbf24');
    lblTemp.sprite.scale.set(1.9, 0.36, 1);
    lblTemp.sprite.position.set(1.75, tableY + 2.45, 0.25);
    const lblMat = createDynamicLabel('Eau · c = 4185', '#38bdf8');
    lblMat.sprite.scale.set(1.9, 0.36, 1);
    lblMat.sprite.position.set(-2.45, tableY + 1.25, 0);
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
        const fillH = 0.42 + (m / 2.0) * 1.28; // 0.55 .. 1.70

        if (meta.isLiquid) {
          liquidMesh.visible = true;
          solidMesh.visible = false;
          liquidMesh.scale.y = fillH;
          liquidMat.color.setHex(meta.color);
        } else {
          liquidMesh.visible = false;
          solidMesh.visible = true;
          solidMesh.scale.y = fillH * 0.85;
          solidMat.color.setHex(meta.color);
        }

        // Heating coil glow proportional to dT
        const heatNorm = dT / 80;
        const pulse = playing ? 0.15 * Math.sin(elapsed * 6) : 0;
        coilMat.emissiveIntensity = 0.35 + heatNorm * 2.1 + pulse;

        // Thermometer column height synced to Tf (20..100 °C)
        mercuryCol.scale.y = 0.35 + (dT / 80) * 2.15;

        // Animate bubbles inside liquid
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
      dispose: () => disposeScene(scene),
    };
  }

  // ==========================================================================
  // 4. PLANE MIRROR — Miroir argenté + laser orientable + normale + image virtuelle symétrique
  // ==========================================================================
  if (labId === 'plane-mirror') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(8.8, 4.6));
    const tableY = 0.16;
    const beamY = tableY + 0.95;

    // Plane mirror standing along X-axis at z = 0 (reflecting face toward +Z)
    const mirrorGroup = new THREE.Group();
    const mirrorSurface = new THREE.Mesh(
      new THREE.BoxGeometry(3.8, 1.9, 0.05),
      new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.96,
        roughness: 0.05,
      })
    );
    mirrorSurface.position.set(0, tableY + 0.98, 0);
    const mirrorGlass = new THREE.Mesh(
      new THREE.BoxGeometry(3.82, 1.92, 0.08),
      createGlassMaterial(1.52, 0xe0f2fe, 0.22)
    );
    mirrorGlass.position.set(0, tableY + 0.98, 0.02);
    const mirrorBack = new THREE.Mesh(
      new THREE.BoxGeometry(3.92, 2.02, 0.06),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.5, metalness: 0.5 })
    );
    mirrorBack.position.set(0, tableY + 0.98, -0.05);
    mirrorGroup.add(mirrorSurface, mirrorGlass, mirrorBack);
    scene.add(mirrorGroup);

    // Protractor arc on bench around incidence point (0, tableY+0.02, 0)
    const arcPts: THREE.Vector3[] = [];
    for (let deg = -90; deg <= 90; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      arcPts.push(new THREE.Vector3(Math.sin(rad) * 1.45, tableY + 0.03, Math.cos(rad) * 1.45));
    }
    const arcLine = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(arcPts),
      new THREE.LineBasicMaterial({ color: 0x64748b })
    );
    scene.add(arcLine);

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

    // Laser emitter housing
    const laserBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 0.55, 16),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.75, roughness: 0.3 })
    );
    laserBody.geometry.rotateX(Math.PI / 2);
    scene.add(laserBody);

    // Incident & reflected laser beams (unit cylinders stretched via setBeamBetween)
    const beamGeo = new THREE.CylinderGeometry(0.028, 0.028, 1, 10);
    const incidentBeam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({ color: 0xf43f5e })
    );
    const reflectedBeam = new THREE.Mesh(
      beamGeo,
      new THREE.MeshBasicMaterial({ color: 0x34d399 })
    );
    scene.add(incidentBeam, reflectedBeam);

    // Virtual ray extension behind mirror (dashed)
    const virtRayGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(0, beamY, 0),
      new THREE.Vector3(-1, beamY, -1),
    ]);
    const virtRayLine = new THREE.Line(
      virtRayGeo,
      new THREE.LineDashedMaterial({ color: 0x34d399, dashSize: 0.14, gapSize: 0.12, transparent: true, opacity: 0.65 })
    );
    scene.add(virtRayLine);

    // Real luminous object A (in front of mirror at +Z) & symmetric virtual image A' (behind mirror at -Z)
    const createOpticPin = (virtual: boolean) => {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: virtual ? 0x38bdf8 : 0xfbbf24,
        emissive: virtual ? 0x0284c7 : 0xd97706,
        emissiveIntensity: virtual ? 0.45 : 0.7,
        transparent: virtual,
        opacity: virtual ? 0.42 : 1.0,
        roughness: 0.3,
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

    const hitPt = new THREE.Vector3(0, beamY, 0.04);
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

        laserBody.position.copy(laserPt);
        laserBody.lookAt(hitPt);

        setBeamBetween(incidentBeam, laserPt, hitPt);
        setBeamBetween(reflectedBeam, hitPt, reflEnd);

        // Update virtual ray extension behind mirror
        const vPos = virtRayGeo.getAttribute('position') as THREE.BufferAttribute;
        vPos.setXYZ(0, 0, beamY, 0);
        vPos.setXYZ(1, -Math.sin(iRad) * 1.85, beamY, -Math.cos(iRad) * 1.85);
        vPos.needsUpdate = true;
        virtRayLine.computeLineDistances();

        // Real object & symmetric virtual image positions
        const zObj = 0.45 + ((dObj - 10) / 40) * 1.45; // 0.45 .. 1.90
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
      dispose: () => disposeScene(scene),
    };
  }

  // ==========================================================================
  // 5. LORENTZ CHARGED PARTICLE — Chambre magnétique B + canon à ions + trajectoire semi-circulaire + détecteur
  // ==========================================================================
  const scene = createBaseLabScene();
  scene.add(createLabTable(9.2, 4.8));
  const tableY = 0.16;
  const planeY = tableY + 0.85;

  // Translucent magnetic chamber box
  const chamberW = 5.4;
  const chamberH = 1.65;
  const chamberD = 3.4;
  const chamberCenterX = 0.35;
  const chamberGlass = new THREE.Mesh(
    new THREE.BoxGeometry(chamberW, chamberH, chamberD),
    createGlassMaterial(1.5, 0xbae6fd, 0.14)
  );
  chamberGlass.position.set(chamberCenterX, tableY + chamberH / 2 + 0.04, 0);
  scene.add(chamberGlass);

  // Metallic magnet frame poles (top & bottom rims)
  const poleMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.32 });
  const botPlate = new THREE.Mesh(new THREE.BoxGeometry(chamberW + 0.12, 0.08, chamberD + 0.12), poleMat);
  botPlate.position.set(chamberCenterX, tableY + 0.04, 0);
  scene.add(botPlate);

  // Uniform vertical magnetic field B arrows (3 x 3 cyan vertical arrows inside chamber)
  const bArrows: { arrow: ReturnType<typeof createVectorArrow>; x: number; z: number }[] = [];
  for (let ix = -1; ix <= 1; ix++) {
    for (let iz = -1; iz <= 1; iz++) {
      const a = createVectorArrow(0x22d3ee, 0.022, 0.062, 0.16);
      scene.add(a.group);
      bArrows.push({ arrow: a, x: chamberCenterX + ix * 1.45, z: iz * 1.05 });
    }
  }

  // Ion gun / accelerator on the left edge of the chamber (injects along +X at z = -1.25)
  const entryX = chamberCenterX - chamberW / 2; // -2.35
  const entryZ = -1.25;
  const gun = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.22, 1.1, 18),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.78, roughness: 0.28 })
  );
  gun.rotation.z = Math.PI / 2;
  gun.position.set(entryX - 0.58, planeY, entryZ);
  scene.add(gun);

  // Linear detector plate along left wall (x = entryX, z from -1.4 to +1.55)
  const detectorPlate = new THREE.Mesh(
    new THREE.BoxGeometry(0.12, 0.65, 3.1),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.55 })
  );
  detectorPlate.position.set(entryX - 0.04, planeY, 0.05);
  scene.add(detectorPlate);

  // Real-world spectrometer target zone on detector plate (R in [2.5, 3.2] cm => D = 2R)
  const rScale = 0.22; // 1 cm -> 0.22 world units (so R=3 cm -> R_w=0.66, D_w=1.32)
  const targetMinZ = entryZ + 2 * 2.5 * rScale;
  const targetMaxZ = entryZ + 2 * 3.2 * rScale;
  const targetZoneMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.55,
  });
  const targetZone = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.5, targetMaxZ - targetMinZ),
    targetZoneMat
  );
  targetZone.position.set(entryX + 0.02, planeY, (targetMinZ + targetMaxZ) / 2);
  targetZone.visible = isReal;
  scene.add(targetZone);

  // Semi-circular glowing trajectory line (64 segments)
  const trajSegs = 64;
  const trajPositions = new Float32Array((trajSegs + 1) * 3);
  const trajGeo = new THREE.BufferGeometry();
  trajGeo.setAttribute('position', new THREE.BufferAttribute(trajPositions, 3));
  const trajMat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
  const trajLine = new THREE.Line(trajGeo, trajMat);
  scene.add(trajLine);

  // Animated glowing particle + velocity & Lorentz force vectors
  const particleMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x38bdf8,
    emissiveIntensity: 1.1,
    roughness: 0.2,
  });
  const particleMesh = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 20), particleMat);
  scene.add(particleMesh);

  const velArrow = createVectorArrow(0x34d399, 0.024, 0.07, 0.16);
  const lorentzArrow = createVectorArrow(0xf43f5e, 0.024, 0.07, 0.16);
  scene.add(velArrow.group, lorentzArrow.group);

  // Impact marker ring on detector
  const impactRingMat = new THREE.MeshBasicMaterial({ color: 0xfbbf24, side: THREE.DoubleSide });
  const impactRing = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.16, 20), impactRingMat);
  impactRing.rotation.y = Math.PI / 2;
  scene.add(impactRing);

  // Dynamic labels (scale.x >= 1.1)
  const lblMain = createDynamicLabel('Proton H+ · R = 2.09 cm', '#38bdf8');
  lblMain.sprite.scale.set(2.35, 0.4, 1);
  lblMain.sprite.position.set(chamberCenterX, tableY + chamberH + 0.62, 0);
  const lblB = createDynamicLabel('B = 0.20 T', '#22d3ee');
  lblB.sprite.scale.set(1.45, 0.34, 1);
  lblB.sprite.position.set(chamberCenterX + 1.9, tableY + chamberH + 0.2, -1.1);
  const lblImpact = createDynamicLabel('D = 2R = 4.18 cm', '#fbbf24');
  lblImpact.sprite.scale.set(1.85, 0.36, 1);
  scene.add(lblMain.sprite, lblB.sprite, lblImpact.sprite);

  let animU = 0;
  const partPos = new THREE.Vector3();
  const velDir = new THREE.Vector3();
  const forceDir = new THREE.Vector3();

  return {
    scene,
    cameraPos: [0.4, 4.4, 6.4] as [number, number, number],
    targetPos: [0.1, 0.9, 0] as [number, number, number],
    update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
      const vScale = Math.max(1, params.v ?? 4);
      const B = Math.max(0.05, params.B ?? 0.2);
      const pIdx = Math.round(params.particle ?? 0);
      const pMeta = LORENTZ_META[pIdx] ?? LORENTZ_META[0];

      const vSI = vScale * 1e5;
      const qSI = pMeta.qMult * E_CHARGE;
      const R_cm = ((pMeta.mass * vSI) / (qSI * B)) * 100;

      // Visual radius clamped inside chamber width/depth while preserving proportional feel
      const R_vis = Math.min(2.45, Math.max(0.28, R_cm * rScale));
      const maxZ = entryZ + 2 * R_vis;
      const clampedEndZ = Math.min(chamberD / 2 - 0.1, maxZ);

      // Update B field arrows length with B
      const bLen = 0.55 + (B / 0.5) * 0.85;
      bArrows.forEach(({ arrow, x, z }) => {
        arrow.setVector(new THREE.Vector3(x, tableY + 0.2, z), UP_VEC, bLen);
      });

      // Update semi-circular trajectory (center at (entryX, planeY, entryZ + R_vis))
      const centerZ = entryZ + R_vis;
      const posAttr = trajGeo.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i <= trajSegs; i++) {
        const phi = -Math.PI / 2 + (i / trajSegs) * Math.PI; // -pi/2 -> +pi/2
        const px = entryX + Math.cos(phi) * R_vis;
        const pz = centerZ + Math.sin(phi) * R_vis;
        posAttr.setXYZ(i, Math.min(chamberCenterX + chamberW / 2 - 0.08, px), planeY, Math.min(chamberD / 2 - 0.08, pz));
      }
      posAttr.needsUpdate = true;

      trajMat.color.setHex(pMeta.color);
      particleMat.color.setHex(pMeta.color);
      particleMat.emissive.setHex(pMeta.color);

      if (playing) {
        animU = (animU + dt * (0.35 + vScale * 0.05)) % 1;
      }
      const phiNow = -Math.PI / 2 + animU * Math.PI;
      const curX = Math.min(chamberCenterX + chamberW / 2 - 0.08, entryX + Math.cos(phiNow) * R_vis);
      const curZ = Math.min(chamberD / 2 - 0.08, centerZ + Math.sin(phiNow) * R_vis);
      partPos.set(curX, planeY, curZ);
      particleMesh.position.copy(partPos);

      // Tangent velocity vector & centripetal Lorentz force vector
      velDir.set(-Math.sin(phiNow), 0, Math.cos(phiNow));
      forceDir.set(-Math.cos(phiNow), 0, -Math.sin(phiNow));
      velArrow.setVector(partPos, velDir, 0.55);
      lorentzArrow.setVector(partPos, forceDir, 0.48);

      // Impact ring on detector plate
      const hitsDetector = maxZ <= chamberD / 2 - 0.05;
      impactRing.visible = hitsDetector;
      impactRing.position.set(entryX + 0.06, planeY, clampedEndZ);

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
      lblImpact.sprite.position.set(entryX - 0.15, planeY + 0.65, clampedEndZ);
      lblImpact.setText(`D = 2R = ${(2 * R_cm).toFixed(2)} cm`, '#fbbf24');
    },
    dispose: () => disposeScene(scene),
  };
}
