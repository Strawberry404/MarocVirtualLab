import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  disposeScene,
} from './sceneHelpers';
import {
  createCausticFloorShaderMaterial,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';

const UP_VEC = new THREE.Vector3(0, 1, 0);
const WHITE_COL = new THREE.Color(0xffffff);
const DEEP_COL = new THREE.Color(0x041224);
const TMP_C1 = new THREE.Color();
const TMP_C2 = new THREE.Color();
const TMP_C3 = new THREE.Color();

/** Subdivided circular disc in XY plane so GLSL wave vertices & normals shimmer smoothly across liquid caps */
function createLiquidCapGeometry(radius: number, radialSegments = 28, rings = 6): THREE.BufferGeometry {
  const positions: number[] = [0, 0, 0];
  const uvs: number[] = [0.5, 0.5];
  const indices: number[] = [];
  for (let r = 1; r <= rings; r++) {
    const rad = radius * (r / rings);
    for (let s = 0; s < radialSegments; s++) {
      const theta = (s / radialSegments) * Math.PI * 2;
      const x = Math.cos(theta) * rad;
      const y = Math.sin(theta) * rad;
      positions.push(x, y, 0);
      uvs.push(0.5 + 0.5 * (x / radius), 0.5 + 0.5 * (y / radius));
    }
  }
  for (let s = 0; s < radialSegments; s++) {
    indices.push(0, 1 + s, 1 + ((s + 1) % radialSegments));
  }
  for (let r = 1; r < rings; r++) {
    const innerStart = 1 + (r - 1) * radialSegments;
    const outerStart = 1 + r * radialSegments;
    for (let s = 0; s < radialSegments; s++) {
      const next = (s + 1) % radialSegments;
      const a = innerStart + s;
      const b = innerStart + next;
      const c = outerStart + s;
      const d = outerStart + next;
      indices.push(a, c, d, a, d, b);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/** Bright specular concave meniscus torus material */
function createMeniscusMaterial(colorHex: number, opacity = 0.8): THREE.MeshPhysicalMaterial {
  const c = new THREE.Color(colorHex).lerp(WHITE_COL, 0.48);
  return new THREE.MeshPhysicalMaterial({
    color: c,
    transparent: true,
    opacity,
    roughness: 0.02,
    metalness: 0.04,
    ior: 1.333,
    clearcoat: 1.0,
    clearcoatRoughness: 0.02,
    reflectivity: 1.0,
    depthWrite: false,
  });
}

interface LiquidVolumeController {
  group: THREE.Group;
  bodyMat: THREE.MeshPhysicalMaterial;
  capMat: THREE.ShaderMaterial;
  meniscusMat: THREE.MeshPhysicalMaterial;
  causticMat?: THREE.ShaderMaterial;
  setHeight: (h: number) => void;
  setColor: (color: number | THREE.Color, opacity?: number) => void;
  updateTime: (elapsed: number, waveAmp?: number) => void;
}

/** Photorealistic liquid volume: PBR translucent body + animated GLSL wave cap + specular concave meniscus + optional caustics */
function createRealisticLiquidVolume(
  radiusTop: number,
  radiusBottom: number,
  initialHeight: number,
  colorHex: number,
  opacity = 0.74,
  options?: { caustics?: boolean; waveAmp?: number; radialSegs?: number }
): LiquidVolumeController {
  const group = new THREE.Group();
  const segs = options?.radialSegs ?? 32;
  const baseAmp = options?.waveAmp ?? Math.min(0.018, radiusTop * 0.022);

  const bodyGeo = new THREE.CylinderGeometry(radiusTop, radiusBottom, 1, segs, 1, true);
  bodyGeo.translate(0, 0.5, 0);
  const bodyMat = createRealisticWaterMaterial(colorHex, opacity);
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  bodyMesh.receiveShadow = true;
  group.add(bodyMesh);

  const baseCol = new THREE.Color(colorHex);
  const deepHex = TMP_C1.copy(baseCol).lerp(DEEP_COL, 0.34).getHex();
  const shallowHex = TMP_C2.copy(baseCol).lerp(WHITE_COL, 0.38).getHex();
  const capMat = createWaterWaveShaderMaterial({
    mode: 2,
    deepColor: deepHex,
    shallowColor: shallowHex,
    opacity: Math.min(0.92, opacity + 0.1),
  });
  capMat.uniforms.uAmplitude.value = baseAmp;
  capMat.uniforms.uWavelength.value = Math.max(0.45, radiusTop * 1.25);
  capMat.uniforms.uFrequency.value = 1.4;
  const capMesh = new THREE.Mesh(createLiquidCapGeometry(radiusTop * 0.996, segs, 6), capMat);
  capMesh.rotation.x = -Math.PI / 2;
  group.add(capMesh);

  const meniscusMat = createMeniscusMaterial(colorHex, Math.min(0.9, opacity + 0.12));
  const tubeRad = Math.max(0.008, Math.min(0.022, radiusTop * 0.025));
  const meniscusMesh = new THREE.Mesh(new THREE.TorusGeometry(radiusTop - tubeRad * 0.35, tubeRad, 10, segs), meniscusMat);
  meniscusMesh.rotation.x = Math.PI / 2;
  group.add(meniscusMesh);

  let causticMat: THREE.ShaderMaterial | undefined;
  if (options?.caustics) {
    causticMat = createCausticFloorShaderMaterial(deepHex);
    causticMat.uniforms.uIntensity.value = 0.48;
    const causticDisc = new THREE.Mesh(new THREE.CircleGeometry(radiusBottom * 0.96, segs), causticMat);
    causticDisc.rotation.x = -Math.PI / 2;
    causticDisc.position.y = 0.012;
    group.add(causticDisc);
  }

  const setHeight = (h: number) => {
    const safeH = Math.max(0.02, h);
    bodyMesh.scale.y = safeH;
    capMesh.position.y = safeH;
    meniscusMesh.position.y = safeH + tubeRad * 0.25;
  };

  const setColor = (col: number | THREE.Color, newOpacity?: number) => {
    if (typeof col === 'number') TMP_C3.setHex(col);
    else TMP_C3.copy(col);
    bodyMat.color.copy(TMP_C3);
    bodyMat.attenuationColor.copy(TMP_C3);
    if (newOpacity !== undefined) {
      bodyMat.opacity = newOpacity;
      capMat.uniforms.uOpacity.value = Math.min(0.92, newOpacity + 0.1);
    }
    TMP_C1.copy(TMP_C3).lerp(DEEP_COL, 0.34);
    TMP_C2.copy(TMP_C3).lerp(WHITE_COL, 0.38);
    (capMat.uniforms.uDeepColor.value as THREE.Color).copy(TMP_C1);
    (capMat.uniforms.uShallowColor.value as THREE.Color).copy(TMP_C2);
    meniscusMat.color.copy(TMP_C3).lerp(WHITE_COL, 0.5);
    if (causticMat) {
      (causticMat.uniforms.uBaseColor.value as THREE.Color).copy(TMP_C3).lerp(DEEP_COL, 0.52);
      (causticMat.uniforms.uCausticColor.value as THREE.Color).copy(TMP_C3).lerp(WHITE_COL, 0.65);
    }
  };

  const updateTime = (elapsed: number, waveAmp?: number) => {
    capMat.uniforms.uTime.value = elapsed;
    if (waveAmp !== undefined) capMat.uniforms.uAmplitude.value = waveAmp;
    if (causticMat) causticMat.uniforms.uTime.value = elapsed;
  };

  setHeight(initialHeight);
  return { group, bodyMat, capMat, meniscusMat, causticMat, setHeight, setColor, updateTime };
}

/** Warm laboratory wood bench inlay + optional shadow enablement helper */
function addLabWoodDeck(scene: THREE.Scene, width: number, depth: number, topY = 0.16): void {
  const woodTex = createLabWoodTexture('#3b2c20', '#241911');
  const deck = new THREE.Mesh(
    new THREE.BoxGeometry(width - 0.12, 0.012, depth - 0.12),
    new THREE.MeshStandardMaterial({ map: woodTex, roughness: 0.62, metalness: 0.06 })
  );
  deck.position.set(0, topY + 0.004, 0);
  deck.receiveShadow = true;
  scene.add(deck);
}

function enableShadows(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
}

interface SceneController {
  scene: THREE.Scene;
  cameraPos: [number, number, number];
  targetPos: [number, number, number];
  update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => void;
  dispose: () => void;
}

/** 3D vector arrow whose shaft scales cleanly without distorting the cone head */
function createVectorArrow(
  color: number,
  shaftRadius = 0.04,
  headRadius = 0.11,
  headLength = 0.26
): {
  group: THREE.Group;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number, newColor?: number) => void;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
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
  const setVector = (origin: THREE.Vector3, dir: THREE.Vector3, length: number, newColor?: number) => {
    if (newColor !== undefined) {
      mat.color.setHex(newColor);
      mat.emissive.setHex(newColor);
    }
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

/** Realistic painted bar magnet (Red N half on +X, Blue S half on -X) with crisp N/S decals */
function createBarMagnet(): THREE.Group {
  const group = new THREE.Group();

  const makeHalfTex = (bg: string, letter: string) => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 128, 128);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 72px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(letter, 64, 66);
    return new THREE.CanvasTexture(c);
  };

  const redTex = makeHalfTex('#dc2626', 'N');
  const blueTex = makeHalfTex('#2563eb', 'S');
  const redSide = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35, metalness: 0.25 });
  const redFace = new THREE.MeshStandardMaterial({ map: redTex, roughness: 0.35, metalness: 0.2 });
  const blueSide = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.25 });
  const blueFace = new THREE.MeshStandardMaterial({ map: blueTex, roughness: 0.35, metalness: 0.2 });

  const northMesh = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 0.44), [
    redSide,
    redSide,
    redFace,
    redSide,
    redFace,
    redFace,
  ]);
  northMesh.position.x = 0.375;
  northMesh.castShadow = true;
  northMesh.receiveShadow = true;

  const southMesh = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.32, 0.44), [
    blueSide,
    blueSide,
    blueFace,
    blueSide,
    blueFace,
    blueFace,
  ]);
  southMesh.position.x = -0.375;
  southMesh.castShadow = true;
  southMesh.receiveShadow = true;

  const divider = new THREE.Mesh(
    new THREE.BoxGeometry(0.04, 0.33, 0.45),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.8, roughness: 0.2 })
  );

  group.add(northMesh, southMesh, divider);
  return group;
}

/** Realistic PBR borosilicate glass beaker with rim, shadows, and graduation marks */
function createGlassBeaker(radius: number, height: number): THREE.Group {
  const group = new THREE.Group();
  const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
  glassMat.transmission = 0.84;
  glassMat.thickness = 0.14;
  glassMat.clearcoat = 1.0;
  glassMat.clearcoatRoughness = 0.03;
  glassMat.roughness = 0.04;

  const wall = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius * 0.96, height, 32, 1, true), glassMat);
  wall.position.y = height / 2;
  wall.castShadow = true;
  wall.receiveShadow = true;
  group.add(wall);

  const bottom = new THREE.Mesh(new THREE.CircleGeometry(radius * 0.96, 32), glassMat);
  bottom.rotation.x = -Math.PI / 2;
  bottom.position.y = 0.015;
  bottom.receiveShadow = true;
  group.add(bottom);

  const rim = new THREE.Mesh(new THREE.TorusGeometry(radius, 0.025, 10, 32), glassMat);
  rim.rotation.x = Math.PI / 2;
  rim.position.y = height;
  rim.castShadow = true;
  group.add(rim);

  // Subtle white graduation rings on front wall
  const markMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.45 });
  for (let i = 1; i <= 4; i++) {
    const y = (i / 5) * height;
    const tick = new THREE.Mesh(new THREE.BoxGeometry(i % 2 === 0 ? 0.26 : 0.14, 0.014, 0.01), markMat);
    tick.position.set(0, y, radius + 0.004);
    group.add(tick);
  }

  return group;
}

const ATOM_INFO = [
  { z: 1, a: 1, sym: 'H', name: 'Hydrogène' },
  { z: 2, a: 4, sym: 'He', name: 'Hélium' },
  { z: 3, a: 7, sym: 'Li', name: 'Lithium' },
  { z: 4, a: 9, sym: 'Be', name: 'Béryllium' },
  { z: 5, a: 11, sym: 'B', name: 'Bore' },
  { z: 6, a: 12, sym: 'C', name: 'Carbone' },
  { z: 7, a: 14, sym: 'N', name: 'Azote' },
  { z: 8, a: 16, sym: 'O', name: 'Oxygène' },
  { z: 9, a: 19, sym: 'F', name: 'Fluor' },
  { z: 10, a: 20, sym: 'Ne', name: 'Néon' },
  { z: 11, a: 23, sym: 'Na', name: 'Sodium' },
  { z: 12, a: 24, sym: 'Mg', name: 'Magnésium' },
  { z: 13, a: 27, sym: 'Al', name: 'Aluminium' },
  { z: 14, a: 28, sym: 'Si', name: 'Silicium' },
  { z: 15, a: 31, sym: 'P', name: 'Phosphore' },
  { z: 16, a: 32, sym: 'S', name: 'Soufre' },
  { z: 17, a: 35, sym: 'Cl', name: 'Chlore' },
  { z: 18, a: 40, sym: 'Ar', name: 'Argon' },
] as const;

export function createCompleteAScene(labId: string, labMode: LabMode = 'lab'): SceneController {
  const scene = createBaseLabScene();
  const isReal = labMode === 'real';

  // =========================================================================
  // 1. MAGNET-PROPERTIES — 2 aimants droits N/S sur rail + boussole 3D
  // =========================================================================
  if (labId === 'magnet-properties') {
    const table = createLabTable(9.2, 4.8);
    scene.add(table);
    const topY = 0.16;
    addLabWoodDeck(scene, 9.2, 4.8, topY);

    const railShadow = createSoftContactShadow(2.2, 0.34);
    railShadow.scale.set(1.75, 0.42, 1);
    railShadow.position.set(0, topY + 0.012, -0.35);
    const compassShadow = createSoftContactShadow(0.88, 0.4);
    compassShadow.position.set(0, topY + 0.012, 1.15);
    scene.add(railShadow, compassShadow);

    // Graduated aluminum track rail
    const rail = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.12, 0.68),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.72, roughness: 0.3 })
    );
    rail.position.set(0, topY + 0.07, -0.35);
    rail.castShadow = true;
    rail.receiveShadow = true;
    scene.add(rail);

    // Two bar magnets
    const leftMagnet = createBarMagnet();
    const rightMagnet = createBarMagnet();
    leftMagnet.position.set(-1.4, topY + 0.28, -0.35);
    rightMagnet.position.set(1.4, topY + 0.28, -0.35);
    scene.add(leftMagnet, rightMagnet);

    // Force arrows above magnets
    const arrowL = createVectorArrow(0x34d399, 0.04, 0.11, 0.24);
    const arrowR = createVectorArrow(0x34d399, 0.04, 0.11, 0.24);
    scene.add(arrowL.group, arrowR.group);

    // 5 dynamic magnetic field arcs between magnets
    const fieldLines: THREE.Line[] = [];
    const fieldLineMat = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.75 });
    for (let i = 0; i < 5; i++) {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-0.5, topY + 0.28, -0.35),
        new THREE.Vector3(0, topY + 0.6, -0.35),
        new THREE.Vector3(0.5, topY + 0.28, -0.35),
      ]);
      const line = new THREE.Line(geo, fieldLineMat);
      scene.add(line);
      fieldLines.push(line);
    }

    // Realistic 3D Compass in front of rail
    const compassGroup = new THREE.Group();
    compassGroup.position.set(0, topY, 1.15);
    const bezel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.74, 0.18, 32),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.78, roughness: 0.25 })
    );
    bezel.position.y = 0.09;
    bezel.castShadow = true;
    compassGroup.add(bezel);

    // Compass dial texture
    const dialCanvas = document.createElement('canvas');
    dialCanvas.width = 256;
    dialCanvas.height = 256;
    const dCtx = dialCanvas.getContext('2d')!;
    dCtx.fillStyle = '#0f172a';
    dCtx.fillRect(0, 0, 256, 256);
    dCtx.strokeStyle = '#64748b';
    dCtx.lineWidth = 4;
    dCtx.beginPath();
    dCtx.arc(128, 128, 114, 0, Math.PI * 2);
    dCtx.stroke();
    dCtx.fillStyle = '#f87171';
    dCtx.font = 'bold 30px Inter, sans-serif';
    dCtx.textAlign = 'center';
    dCtx.textBaseline = 'middle';
    dCtx.fillText('N', 128, 34);
    dCtx.fillStyle = '#cbd5e1';
    dCtx.fillText('S', 128, 224);
    dCtx.fillText('E', 222, 128);
    dCtx.fillText('O', 34, 128);

    const dial = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 32),
      new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(dialCanvas), roughness: 0.5 })
    );
    dial.rotation.x = -Math.PI / 2;
    dial.position.y = 0.185;
    compassGroup.add(dial);

    // Compass rotating needle (Red tip pointing +Z / North)
    const needlePivot = new THREE.Group();
    needlePivot.position.y = 0.22;
    const redNeedle = new THREE.Mesh(
      new THREE.ConeGeometry(0.075, 0.48, 4),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.35 })
    );
    redNeedle.rotation.x = -Math.PI / 2;
    redNeedle.position.z = -0.24;
    const whiteNeedle = new THREE.Mesh(
      new THREE.ConeGeometry(0.075, 0.48, 4),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.3 })
    );
    whiteNeedle.rotation.x = Math.PI / 2;
    whiteNeedle.position.z = 0.24;
    const pin = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, metalness: 0.85, roughness: 0.2 })
    );
    needlePivot.add(redNeedle, whiteNeedle, pin);
    compassGroup.add(needlePivot);

    const compassGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.63, 0.63, 0.03, 32),
      createGlassMaterial(1.5, 0xffffff, 0.18)
    );
    compassGlass.position.y = 0.26;
    compassGroup.add(compassGlass);
    scene.add(compassGroup);

    // Optional Atlas map board in real-world mode
    if (isReal) {
      const mapBoard = new THREE.Mesh(
        new THREE.BoxGeometry(2.6, 0.04, 1.8),
        new THREE.MeshStandardMaterial({ color: 0x1e3a2f, roughness: 0.8 })
      );
      mapBoard.position.set(0, topY + 0.02, 1.15);
      scene.add(mapBoard);
    }

    const mainLabel = createDynamicLabel('N–S : Attraction | F = 1.88 N', '#34d399');
    mainLabel.sprite.scale.set(2.3, 0.44, 1);
    mainLabel.sprite.position.set(0, 1.85, -0.35);
    scene.add(mainLabel.sprite);

    const compassLabel = createDynamicLabel(isReal ? 'Boussole — Haut Atlas' : 'Boussole 3D', '#38bdf8');
    compassLabel.sprite.scale.set(1.8, 0.36, 1);
    compassLabel.sprite.position.set(0, 0.92, 1.15);
    scene.add(compassLabel.sprite);

    let needleAngle = 0;

    return {
      scene,
      cameraPos: [0, 3.6, 6.2],
      targetPos: [0, 0.6, 0.2],
      update: (dt, elapsed, params, playing) => {
        const dist = Math.max(2, Math.min(20, params.dist ?? 8));
        const orientation = Math.round(params.orientation ?? 0);
        const isAttract = orientation === 0;
        const force = 120 / (dist * dist);

        // Position magnets symmetrically on rail (gap scales smoothly with dist 2..20 cm)
        const halfGap = 0.18 + ((dist - 2) / 18) * 1.45;
        const magCenterOffset = halfGap + 0.75;
        leftMagnet.position.x = -magCenterOffset;
        rightMagnet.position.x = magCenterOffset;

        // Left magnet always has Red N on +X (facing center).
        // Right magnet: if isAttract (N-S), Blue S faces center => rotation.y = 0.
        // If repulsion (N-N), Red N faces center => rotation.y = Math.PI.
        rightMagnet.rotation.y = isAttract ? 0 : Math.PI;

        // Force arrows
        const arrowLen = THREE.MathUtils.clamp(0.32 + Math.log1p(force) * 0.38, 0.3, 1.45);
        const arrowCol = isAttract ? 0x34d399 : 0xf43f5e;
        arrowL.setVector(
          new THREE.Vector3(-magCenterOffset, topY + 0.72, -0.35),
          new THREE.Vector3(isAttract ? 1 : -1, 0, 0),
          arrowLen,
          arrowCol
        );
        arrowR.setVector(
          new THREE.Vector3(magCenterOffset, topY + 0.72, -0.35),
          new THREE.Vector3(isAttract ? -1 : 1, 0, 0),
          arrowLen,
          arrowCol
        );

        // Update field line arcs
        fieldLineMat.color.setHex(isAttract ? 0x38bdf8 : 0xfb7185);
        fieldLines.forEach((line, idx) => {
          const offset = (idx - 2) * 0.16;
          const pts: THREE.Vector3[] = [];
          const steps = 16;
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            if (isAttract) {
              const x = THREE.MathUtils.lerp(-halfGap, halfGap, t);
              const arch = Math.sin(t * Math.PI) * (0.12 + Math.abs(offset) * 1.4);
              pts.push(new THREE.Vector3(x, topY + 0.28 + (offset >= 0 ? arch : arch * 0.4), -0.35 + offset));
            } else {
              // Repulsion lines flare upward/outward away from the midline
              const side = idx < 2 ? -1 : 1;
              const x = side * (halfGap + t * 0.45 * (1 - t * 0.4));
              const y = topY + 0.28 + t * (0.75 + Math.abs(offset));
              const z = -0.35 + offset * (1 + t * 1.6);
              pts.push(new THREE.Vector3(x, y, z));
            }
          }
          line.geometry.setFromPoints(pts);
        });

        // Smooth compass needle alignment with local resultant field
        const targetAngle = isAttract
          ? Math.PI / 2 + (dist > 12 ? -0.35 : 0)
          : Math.PI + Math.sin(elapsed * 2.2) * 0.12;
        const wobble = playing ? Math.sin(elapsed * 3.5) * 0.035 : 0;
        needleAngle += (targetAngle + wobble - needleAngle) * Math.min(1, dt * 6);
        needlePivot.rotation.y = needleAngle;

        mainLabel.setText(
          `${isAttract ? 'N–S Attraction' : 'N–N Répulsion'} | d=${dist} cm | F=${force.toFixed(2)} N`,
          isAttract ? '#34d399' : '#fb7185'
        );
      },
      dispose: () => disposeScene(scene),
    };
  }

  // =========================================================================
  // 2. THERMOMETER-HEAT — 3 béchers PBR (chaud, froid, mélange) + thermomètre 3D
  // =========================================================================
  if (labId === 'thermometer-heat') {
    const table = createLabTable(9.2, 4.8);
    scene.add(table);
    const topY = 0.16;
    addLabWoodDeck(scene, 9.2, 4.8, topY);

    [
      [-2.4, 0.85],
      [2.4, 0.85],
      [0, 1.12],
    ].forEach(([bx, rad]) => {
      const sh = createSoftContactShadow(rad, 0.42);
      sh.position.set(bx, topY + 0.012, 0);
      scene.add(sh);
    });

    const hotBeaker = createGlassBeaker(0.72, 1.85);
    hotBeaker.position.set(-2.4, topY + 0.01, 0);
    const coldBeaker = createGlassBeaker(0.72, 1.85);
    coldBeaker.position.set(2.4, topY + 0.01, 0);
    const mixBeaker = createGlassBeaker(0.95, 2.25);
    mixBeaker.position.set(0, topY + 0.01, 0);
    scene.add(hotBeaker, coldBeaker, mixBeaker);

    // Photorealistic translucent liquids with animated GLSL wave caps, meniscus rings & underwater caustics
    const hotVol = createRealisticLiquidVolume(0.67, 0.65, 0.85, 0xef4444, 0.74, { caustics: true, waveAmp: 0.016 });
    hotVol.group.position.set(-2.4, topY + 0.03, 0);
    const coldVol = createRealisticLiquidVolume(0.67, 0.65, 0.85, 0x0ea5e9, 0.74, { caustics: true, waveAmp: 0.012 });
    coldVol.group.position.set(2.4, topY + 0.03, 0);
    const mixVol = createRealisticLiquidVolume(0.89, 0.86, 1.0, 0x8b5cf6, 0.76, { caustics: true, waveAmp: 0.015 });
    mixVol.group.position.set(0, topY + 0.03, 0);
    scene.add(hotVol.group, coldVol.group, mixVol.group);

    // Rising steam particles above hot beaker
    const steamMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.25 });
    const steamGeo = new THREE.SphereGeometry(0.11, 10, 10);
    const steamParticles = Array.from({ length: 12 }, (_, i) => {
      const m = new THREE.Mesh(steamGeo, steamMat);
      scene.add(m);
      return { mesh: m, phase: i / 12, xOff: ((i % 4) - 1.5) * 0.18, zOff: (Math.floor(i / 4) - 1) * 0.16 };
    });

    // Realistic 3D Thermometer dipped into center mixing beaker
    const thermGroup = new THREE.Group();
    thermGroup.position.set(0, topY + 0.35, 0);

    // Graduated white backing plate (0..100 °C)
    const scaleCanvas = document.createElement('canvas');
    scaleCanvas.width = 96;
    scaleCanvas.height = 512;
    const sCtx = scaleCanvas.getContext('2d')!;
    sCtx.fillStyle = '#f8fafc';
    sCtx.fillRect(0, 0, 96, 512);
    sCtx.strokeStyle = '#334155';
    sCtx.fillStyle = '#0f172a';
    sCtx.font = 'bold 20px Inter, monospace';
    sCtx.textAlign = 'right';
    for (let t = 0; t <= 100; t += 10) {
      const y = 470 - (t / 100) * 420;
      sCtx.lineWidth = t % 20 === 0 ? 3 : 2;
      sCtx.beginPath();
      sCtx.moveTo(8, y);
      sCtx.lineTo(t % 20 === 0 ? 34 : 24, y);
      sCtx.stroke();
      if (t % 20 === 0) {
        sCtx.fillText(`${t}°`, 88, y + 6);
      }
    }
    const backing = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 2.8, 0.04),
      new THREE.MeshStandardMaterial({ map: new THREE.CanvasTexture(scaleCanvas), roughness: 0.4 })
    );
    backing.position.set(0.16, 1.5, -0.05);
    thermGroup.add(backing);

    // Glass tube & red bulb
    const tubeGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 2.95, 16),
      createGlassMaterial(1.52, 0xffffff, 0.3)
    );
    tubeGlass.position.y = 1.48;
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.13, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, emissive: 0x7f1d1d, emissiveIntensity: 0.35, roughness: 0.2 })
    );
    bulb.position.y = 0.02;

    // Dynamic red liquid column (anchored at y = 0.12)
    const colGeo = new THREE.CylinderGeometry(0.032, 0.032, 1, 12);
    colGeo.translate(0, 0.5, 0);
    const thermCol = new THREE.Mesh(
      colGeo,
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.45 })
    );
    thermCol.position.y = 0.12;
    thermGroup.add(tubeGlass, bulb, thermCol);
    scene.add(thermGroup);

    const hotLbl = createDynamicLabel('Chaud : 80 °C (200 g)', '#fb7185');
    hotLbl.sprite.scale.set(1.9, 0.38, 1);
    hotLbl.sprite.position.set(-2.4, topY + 2.35, 0);

    const coldLbl = createDynamicLabel('Froid : 20 °C (200 g)', '#38bdf8');
    coldLbl.sprite.scale.set(1.9, 0.38, 1);
    coldLbl.sprite.position.set(2.4, topY + 2.35, 0);

    const mixLbl = createDynamicLabel('Équilibre Tf = 50.0 °C', '#fbbf24');
    mixLbl.sprite.scale.set(2.2, 0.42, 1);
    mixLbl.sprite.position.set(0, topY + 3.65, 0);

    scene.add(hotLbl.sprite, coldLbl.sprite, mixLbl.sprite);

    const tempToColor = (t: number) => {
      const u = THREE.MathUtils.clamp((t - 5) / 85, 0, 1);
      const col = new THREE.Color();
      col.setRGB(0.08 + u * 0.88, 0.45 - Math.abs(u - 0.45) * 0.25, 0.92 - u * 0.78);
      return col;
    };

    return {
      scene,
      cameraPos: [0, 3.2, 6.8],
      targetPos: [0, 1.55, 0],
      update: (dt, elapsed, params, playing) => {
        const T1 = Math.max(10, Math.min(90, params.T1 ?? 80));
        const T2 = Math.max(5, Math.min(40, params.T2 ?? 20));
        const m1 = Math.max(100, Math.min(500, params.m1 ?? 200));
        const m2 = Math.max(100, Math.min(500, params.m2 ?? 200));
        const Tf = (m1 * T1 + m2 * T2) / (m1 + m2);

        const h1 = 0.35 + ((m1 - 100) / 400) * 1.15;
        const h2 = 0.35 + ((m2 - 100) / 400) * 1.15;
        const hMix = 0.45 + ((m1 + m2 - 200) / 800) * 1.45;

        hotVol.setHeight(h1);
        hotVol.setColor(tempToColor(T1));
        hotVol.updateTime(elapsed * (T1 >= 55 ? 1.55 : 1.0), T1 >= 55 ? 0.022 : 0.013);

        coldVol.setHeight(h2);
        coldVol.setColor(tempToColor(T2));
        coldVol.updateTime(elapsed * 0.85, 0.01);

        mixVol.setHeight(hMix);
        mixVol.setColor(tempToColor(Tf));
        mixVol.updateTime(elapsed * 1.1, 0.015);

        // Thermometer column height (0..100 °C -> 0.15..2.55)
        const colH = 0.15 + (THREE.MathUtils.clamp(Tf, 0, 100) / 100) * 2.45;
        thermCol.scale.set(1, colH, 1);

        // Steam animation when T1 >= 55
        const showSteam = T1 >= 55;
        steamParticles.forEach((p) => {
          p.mesh.visible = showSteam;
          if (!showSteam) return;
          if (playing) p.phase = (p.phase + dt * 0.45) % 1;
          p.mesh.position.set(
            -2.4 + p.xOff + Math.sin(elapsed * 2 + p.phase * 6) * 0.08,
            topY + h1 + 0.25 + p.phase * 1.35,
            p.zOff
          );
          const s = 0.5 + p.phase * 1.1;
          p.mesh.scale.setScalar(s);
        });

        hotLbl.setText(`Chaud : ${T1}°C · ${m1} g`, '#fb7185');
        coldLbl.setText(`Froid : ${T2}°C · ${m2} g`, '#38bdf8');
        const eqCol = Tf >= 36 && Tf <= 40 ? '#34d399' : '#fbbf24';
        mixLbl.setText(
          isReal && Tf >= 36 && Tf <= 40 ? `Bain idéal Tf = ${Tf.toFixed(1)} °C ✓` : `Mélange Tf = ${Tf.toFixed(1)} °C`,
          eqCol
        );
      },
      dispose: () => disposeScene(scene),
    };
  }

  // =========================================================================
  // 3. MATTER-MIXTURES — Bécher PBR multi-phases + agitateur animé
  // =========================================================================
  if (labId === 'matter-mixtures') {
    const table = createLabTable(8.4, 4.6);
    scene.add(table);
    const topY = 0.16;
    addLabWoodDeck(scene, 8.4, 4.6, topY);

    const motorShadow = createSoftContactShadow(1.62, 0.44);
    motorShadow.position.set(0, topY + 0.012, 0);
    const postShadow = createSoftContactShadow(0.32, 0.34);
    postShadow.position.set(-1.65, topY + 0.012, 0);
    scene.add(motorShadow, postShadow);

    // Stirrer motor base
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.35, 1.48, 0.34, 32),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.5 })
    );
    base.position.set(0, topY + 0.18, 0);
    base.castShadow = true;
    base.receiveShadow = true;
    scene.add(base);
    const beakerY = topY + 0.35;

    const beaker = createGlassBeaker(1.08, 2.45);
    beaker.position.set(0, beakerY, 0);
    scene.add(beaker);

    // Lower / main liquid phase (PBR water + GLSL shimmering cap + concave meniscus + caustics)
    const lowerVol = createRealisticLiquidVolume(1.015, 0.985, 1.45, 0x38bdf8, 0.66, {
      caustics: true,
      waveAmp: 0.016,
    });
    lowerVol.group.position.set(0, beakerY + 0.02, 0);
    scene.add(lowerVol.group);

    // Upper oil phase (for mix === 2) with golden GLSL shimmering surface + concave meniscus
    const oilVol = createRealisticLiquidVolume(1.012, 1.012, 0.55, 0xfacc15, 0.84, {
      caustics: false,
      waveAmp: 0.014,
    });
    oilVol.group.position.set(0, beakerY + 1.36, 0);
    scene.add(oilVol.group);

    // Overhead stirring rod & paddle
    const standPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 3.3, 14),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 })
    );
    standPost.position.set(-1.65, topY + 1.66, 0);
    standPost.castShadow = true;
    standPost.receiveShadow = true;
    const arm = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.09, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
    );
    arm.position.set(-0.82, topY + 3.19, 0);
    arm.castShadow = true;
    arm.receiveShadow = true;
    scene.add(standPost, arm);

    const stirrerPivot = new THREE.Group();
    stirrerPivot.position.set(0, beakerY + 0.2, 0);
    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 2.75, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.18 })
    );
    rod.position.y = 1.38;
    const blade1 = new THREE.Mesh(
      new THREE.BoxGeometry(0.92, 0.18, 0.04),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 })
    );
    blade1.position.y = 0.25;
    stirrerPivot.add(rod, blade1);
    enableShadows(stirrerPivot);
    scene.add(stirrerPivot);

    // Particles pool (salt crystals / oil droplets / sand grains)
    const partGeo = new THREE.SphereGeometry(0.055, 8, 8);
    const partMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.6 });
    const particles = Array.from({ length: 56 }, (_, i) => {
      const m = new THREE.Mesh(partGeo, partMat);
      scene.add(m);
      return {
        mesh: m,
        r: 0.18 + ((i * 37) % 100) / 100 * 0.72,
        angle: (i / 56) * Math.PI * 2 * 3,
        hNorm: ((i * 53) % 100) / 100,
      };
    });

    // Sediment mound for sand at rest
    const sandBed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.97, 0.99, 0.26, 28),
      new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.92 })
    );
    sandBed.position.set(0, beakerY + 0.14, 0);
    scene.add(sandBed);

    const titleLbl = createDynamicLabel('Eau + Sel : Homogène (1 phase)', '#38bdf8');
    titleLbl.sprite.scale.set(2.35, 0.44, 1);
    titleLbl.sprite.position.set(0, topY + 3.65, 0);
    scene.add(titleLbl.sprite);

    const stirLbl = createDynamicLabel('Agitation : 60 %', '#fbbf24');
    stirLbl.sprite.scale.set(1.75, 0.36, 1);
    stirLbl.sprite.position.set(2.15, beakerY + 1.1, 0);
    scene.add(stirLbl.sprite);

    return {
      scene,
      cameraPos: [0, 3.1, 6.5],
      targetPos: [0, 1.75, 0],
      update: (dt, elapsed, params, playing) => {
        const mix = Math.max(0, Math.min(3, Math.round(params.mix ?? 0)));
        const stir = Math.max(0, Math.min(100, params.stir ?? 60));
        const stirFrac = stir / 100;

        if (playing && stir > 0) {
          stirrerPivot.rotation.y += dt * (2.0 + stirFrac * 9.5);
        }

        const waveAmp = 0.01 + stirFrac * 0.024;
        lowerVol.updateTime(elapsed * (0.9 + stirFrac * 1.4), waveAmp);
        oilVol.updateTime(elapsed * (0.8 + stirFrac * 1.2) + 0.7, 0.008 + stirFrac * 0.018);

        oilVol.group.visible = mix === 2;
        sandBed.visible = mix === 3;

        if (mix === 0) {
          // Eau + Sel (Homogène)
          lowerVol.setColor(0x7dd3fc, 0.54);
          lowerVol.setHeight(1.66);
          partMat.color.setHex(0xf8fafc);
          particles.forEach((p, idx) => {
            // Salt crystals dissolve as stir increases
            p.mesh.visible = stir === 0 && idx < 22;
            p.mesh.scale.setScalar(0.65);
            p.mesh.position.set(Math.cos(p.angle) * p.r * 0.8, beakerY + 0.08, Math.sin(p.angle) * p.r * 0.8);
          });
          titleLbl.setText('Eau + Sel : Homogène (1 phase)', '#38bdf8');
        } else if (mix === 1) {
          // Eau + Sirop (Homogène)
          lowerVol.setColor(0xe11d48, 0.78);
          lowerVol.setHeight(1.66);
          particles.forEach((p) => {
            p.mesh.visible = false;
          });
          titleLbl.setText('Eau + Sirop : Homogène (1 phase)', '#fb7185');
        } else if (mix === 2) {
          // Eau + Huile (Hétérogène)
          lowerVol.setColor(0x0ea5e9, 0.66);
          lowerVol.setHeight(1.34);
          const oilH = 0.55 * (1 - stirFrac * 0.35);
          oilVol.setHeight(oilH);
          oilVol.group.position.y = beakerY + 1.36;
          partMat.color.setHex(0xfacc15);
          particles.forEach((p, idx) => {
            p.mesh.visible = stir > 0 && idx < Math.round(stirFrac * 38);
            if (!p.mesh.visible) return;
            const ang = p.angle + elapsed * (1.5 + stirFrac * 4.5);
            const y = beakerY + 0.2 + ((p.hNorm + elapsed * 0.25 * stirFrac) % 1) * 1.25;
            p.mesh.scale.setScalar(0.85);
            p.mesh.position.set(Math.cos(ang) * p.r * 0.85, y, Math.sin(ang) * p.r * 0.85);
          });
          titleLbl.setText(
            stir === 0 ? 'Eau + Huile : Hétérogène (2 phases) ✓' : 'Eau + Huile : Émulsion agitée',
            stir === 0 ? '#34d399' : '#fbbf24'
          );
        } else {
          // Eau + Sable (Hétérogène)
          lowerVol.setColor(stir > 0 ? 0x92704a : 0x38bdf8, stir > 0 ? 0.74 : 0.58);
          lowerVol.setHeight(1.62);
          sandBed.scale.set(1, Math.max(0.25, 1 - stirFrac * 0.72), 1);
          sandBed.position.y = beakerY + 0.13 * sandBed.scale.y;
          partMat.color.setHex(0xd97706);
          particles.forEach((p) => {
            p.mesh.visible = true;
            const ang = p.angle + (stir > 0 ? elapsed * (1.8 + stirFrac * 5.0) : 0);
            const maxH = 0.12 + stirFrac * 1.45;
            const y = beakerY + 0.09 + p.hNorm * maxH;
            p.mesh.scale.setScalar(0.75);
            p.mesh.position.set(Math.cos(ang) * p.r * 0.88, y, Math.sin(ang) * p.r * 0.88);
          });
          titleLbl.setText(
            stir === 0 ? 'Eau + Sable : Hétérogène décanté ✓' : 'Eau + Sable : Suspension trouble',
            stir === 0 ? '#34d399' : '#fbbf24'
          );
        }

        stirLbl.setText(stir === 0 ? 'Agitateur : ARRÊT (0 %)' : `Agitation : ${stir} %`, stir === 0 ? '#34d399' : '#fbbf24');
      },
      dispose: () => disposeScene(scene),
    };
  }

  // =========================================================================
  // 4. MIXTURE-SEPARATION — Verrerie PBR (Décantation / Filtration / Distillation)
  // =========================================================================
  if (labId === 'mixture-separation') {
    const table = createLabTable(8.8, 4.6);
    scene.add(table);
    const topY = 0.16;
    addLabWoodDeck(scene, 8.8, 4.6, topY);

    // --- GROUP A: FILTRATION (method === 1) ---
    const filtGroup = new THREE.Group();
    const fStandShadow = createSoftContactShadow(1.22, 0.42);
    fStandShadow.position.set(-0.6, topY + 0.012, 0);
    filtGroup.add(fStandShadow);

    // Stand
    const fBase = new THREE.Mesh(
      new THREE.BoxGeometry(1.9, 0.1, 1.3),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 })
    );
    fBase.position.set(-0.6, topY + 0.06, 0);
    fBase.castShadow = true;
    fBase.receiveShadow = true;
    const fRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 3.6, 12),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.82, roughness: 0.25 })
    );
    fRod.position.set(-1.25, topY + 1.86, 0);
    fRod.castShadow = true;
    fRod.receiveShadow = true;
    const fClamp = new THREE.Mesh(
      new THREE.BoxGeometry(1.3, 0.08, 0.1),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.75, roughness: 0.3 })
    );
    fClamp.position.set(-0.6, topY + 2.56, 0);
    fClamp.castShadow = true;
    fClamp.receiveShadow = true;
    filtGroup.add(fBase, fRod, fClamp);

    // Lower Erlenmeyer flask (borosilicate glass)
    const erlGlass = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    erlGlass.transmission = 0.84;
    erlGlass.thickness = 0.14;
    erlGlass.clearcoat = 1.0;
    const erlBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.88, 1.25, 32, 1, true), erlGlass);
    erlBody.position.set(0, topY + 0.73, 0);
    erlBody.castShadow = true;
    erlBody.receiveShadow = true;
    const erlNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.42, 24, 1, true), erlGlass);
    erlNeck.position.set(0, topY + 1.56, 0);
    erlNeck.castShadow = true;
    const erlBottom = new THREE.Mesh(new THREE.CircleGeometry(0.88, 32), erlGlass);
    erlBottom.rotation.x = -Math.PI / 2;
    erlBottom.position.set(0, topY + 0.11, 0);
    erlBottom.receiveShadow = true;
    filtGroup.add(erlBody, erlNeck, erlBottom);

    // Rising clear filtrate inside Erlenmeyer (PBR translucent body + GLSL wave cap + meniscus + caustics)
    const filtLiqGeo = new THREE.CylinderGeometry(0.54, 0.84, 1, 28, 1, true);
    filtLiqGeo.translate(0, 0.5, 0);
    const filtLiq = new THREE.Mesh(filtLiqGeo, createRealisticWaterMaterial(0x38bdf8, 0.74));
    filtLiq.position.set(0, topY + 0.115, 0);
    const filtCapMat = createWaterWaveShaderMaterial({
      mode: 2,
      deepColor: 0x0369a1,
      shallowColor: 0x7dd3fc,
      opacity: 0.86,
    });
    filtCapMat.uniforms.uAmplitude.value = 0.014;
    const filtCap = new THREE.Mesh(createLiquidCapGeometry(1.0, 28, 6), filtCapMat);
    filtCap.rotation.x = -Math.PI / 2;
    filtCap.position.set(0, topY + 0.5, 0);
    const filtMeniscus = new THREE.Mesh(
      new THREE.TorusGeometry(1.0, 0.022, 10, 32),
      createMeniscusMaterial(0x38bdf8, 0.84)
    );
    filtMeniscus.rotation.x = Math.PI / 2;
    filtMeniscus.position.set(0, topY + 0.5, 0);
    const filtCausticMat = createCausticFloorShaderMaterial(0x0c2438);
    const filtCaustic = new THREE.Mesh(new THREE.CircleGeometry(0.81, 28), filtCausticMat);
    filtCaustic.rotation.x = -Math.PI / 2;
    filtCaustic.position.set(0, topY + 0.125, 0);
    filtGroup.add(filtLiq, filtCap, filtMeniscus, filtCaustic);

    // Upper Glass Funnel + white filter paper
    const funnelCone = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.1, 0.88, 28, 1, true), erlGlass);
    funnelCone.position.set(0, topY + 2.65, 0);
    funnelCone.castShadow = true;
    const funnelStem = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.07, 0.55, 16, 1, true), erlGlass);
    funnelStem.position.set(0, topY + 1.98, 0);
    const filterPaper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.73, 0.08, 0.82, 24, 1, true),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.9, side: THREE.DoubleSide })
    );
    filterPaper.position.set(0, topY + 2.67, 0);
    const mudInFunnel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.12, 0.52, 24),
      createRealisticWaterMaterial(0x785028, 0.88)
    );
    mudInFunnel.position.set(0, topY + 2.58, 0);
    const mudResidue = new THREE.Mesh(
      new THREE.CylinderGeometry(0.45, 0.11, 0.18, 20),
      new THREE.MeshStandardMaterial({ color: 0x5c3a18, roughness: 0.95 })
    );
    mudResidue.position.set(0, topY + 2.38, 0);
    filtGroup.add(funnelCone, funnelStem, filterPaper, mudInFunnel, mudResidue);

    // Animated clear droplets falling from funnel stem into Erlenmeyer
    const dropGeo = new THREE.SphereGeometry(0.052, 12, 12);
    const dropMat = createRealisticWaterMaterial(0x38bdf8, 0.88);
    const filtDrops = Array.from({ length: 5 }, (_, i) => {
      const d = new THREE.Mesh(dropGeo, dropMat);
      d.scale.set(0.85, 1.3, 0.85);
      filtGroup.add(d);
      return { mesh: d, phase: i / 5 };
    });
    scene.add(filtGroup);

    // --- GROUP B: DECANTATION (method === 0) ---
    const decGroup = new THREE.Group();
    const decShadow = createSoftContactShadow(1.22, 0.44);
    decShadow.position.set(0, topY + 0.012, 0);
    const decBeaker = createGlassBeaker(1.05, 2.55);
    decBeaker.position.set(0, topY + 0.01, 0);
    const decVol = createRealisticLiquidVolume(0.98, 0.95, 2.0, 0x856038, 0.76, {
      caustics: true,
      waveAmp: 0.014,
    });
    decVol.group.position.set(0, topY + 0.03, 0);
    const decMudBed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.94, 0.96, 0.35, 24),
      new THREE.MeshStandardMaterial({ color: 0x5c3a18, roughness: 0.95 })
    );
    decMudBed.position.set(0, topY + 0.19, 0);
    decGroup.add(decShadow, decBeaker, decVol.group, decMudBed);

    const mudPartMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
    const mudParts = Array.from({ length: 40 }, (_, i) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), mudPartMat);
      decGroup.add(m);
      return {
        mesh: m,
        r: 0.12 + ((i * 29) % 100) / 100 * 0.72,
        ang: (i / 40) * Math.PI * 6,
        initY: 0.25 + ((i * 47) % 100) / 100 * 1.65,
      };
    });
    scene.add(decGroup);

    // --- GROUP C: DISTILLATION (method === 2) ---
    const distGroup = new THREE.Group();
    const heaterShadow = createSoftContactShadow(0.98, 0.42);
    heaterShadow.position.set(-1.6, topY + 0.012, 0);
    const recShadow = createSoftContactShadow(0.88, 0.4);
    recShadow.position.set(1.75, topY + 0.012, 0);
    const heater = new THREE.Mesh(
      new THREE.CylinderGeometry(0.75, 0.85, 0.45, 24),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.4 })
    );
    heater.position.set(-1.6, topY + 0.235, 0);
    heater.castShadow = true;
    heater.receiveShadow = true;
    const glowRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.55, 0.05, 10, 24),
      new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 1.2 })
    );
    glowRing.rotation.x = Math.PI / 2;
    glowRing.position.set(-1.6, topY + 0.47, 0);
    const roundFlask = new THREE.Mesh(new THREE.SphereGeometry(0.68, 28, 24), erlGlass);
    roundFlask.position.set(-1.6, topY + 1.06, 0);
    roundFlask.castShadow = true;
    const boilLiq = new THREE.Mesh(
      new THREE.SphereGeometry(0.62, 24, 16, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
      createRealisticWaterMaterial(0x0ea5e9, 0.78)
    );
    boilLiq.position.set(-1.6, topY + 1.06, 0);
    const boilCapMat = createWaterWaveShaderMaterial({
      mode: 2,
      deepColor: 0x0369a1,
      shallowColor: 0x7dd3fc,
      opacity: 0.86,
    });
    boilCapMat.uniforms.uAmplitude.value = 0.022;
    const boilCap = new THREE.Mesh(createLiquidCapGeometry(0.6, 28, 6), boilCapMat);
    boilCap.rotation.x = -Math.PI / 2;
    boilCap.position.set(-1.6, topY + 1.21, 0);
    const boilMeniscus = new THREE.Mesh(
      new THREE.TorusGeometry(0.59, 0.016, 10, 28),
      createMeniscusMaterial(0x38bdf8, 0.85)
    );
    boilMeniscus.rotation.x = Math.PI / 2;
    boilMeniscus.position.set(-1.6, topY + 1.215, 0);
    const flaskNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.75, 16, 1, true), erlGlass);
    flaskNeck.position.set(-1.6, topY + 1.93, 0);
    // Angled condenser tube
    const condenser = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 3.1, 18, 1, true), erlGlass);
    condenser.position.set(0.05, topY + 1.86, 0);
    condenser.rotation.z = Math.PI / 2 + 0.28;
    const innerTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 3.3, 12),
      createRealisticWaterMaterial(0xbae6fd, 0.62)
    );
    innerTube.position.copy(condenser.position);
    innerTube.rotation.copy(condenser.rotation);
    // Receiving beaker with realistic water volume + caustics
    const recBeaker = createGlassBeaker(0.75, 1.55);
    recBeaker.position.set(1.75, topY + 0.01, 0);
    const distVol = createRealisticLiquidVolume(0.7, 0.68, 0.6, 0x7dd3fc, 0.72, {
      caustics: true,
      waveAmp: 0.014,
    });
    distVol.group.position.set(1.75, topY + 0.03, 0);
    const distDrop = new THREE.Mesh(dropGeo, dropMat);
    distDrop.scale.set(0.85, 1.3, 0.85);
    distGroup.add(
      heaterShadow,
      recShadow,
      heater,
      glowRing,
      roundFlask,
      boilLiq,
      boilCap,
      boilMeniscus,
      flaskNeck,
      condenser,
      innerTube,
      recBeaker,
      distVol.group,
      distDrop
    );
    scene.add(distGroup);

    const statusLbl = createDynamicLabel('Filtration : 50 % (100 mL)', '#38bdf8');
    statusLbl.sprite.scale.set(2.35, 0.44, 1);
    statusLbl.sprite.position.set(0, topY + 3.65, 0);
    scene.add(statusLbl.sprite);

    let distDropPhase = 0;

    return {
      scene,
      cameraPos: [0, 3.0, 6.4],
      targetPos: [0, 1.65, 0],
      update: (dt, elapsed, params, playing) => {
        const method = Math.max(0, Math.min(2, Math.round(params.method ?? 1)));
        const progress = Math.max(0, Math.min(100, params.progress ?? 50));
        const p = progress / 100;
        const vMl = Math.round(200 * p);

        decGroup.visible = method === 0;
        filtGroup.visible = method === 1;
        distGroup.visible = method === 2;

        if (method === 1) {
          // Filtration update
          const liqH = Math.max(0.03, p * 0.92);
          filtLiq.scale.set(1, liqH, 1);
          const capRad = THREE.MathUtils.lerp(0.84, 0.54, liqH);
          filtCap.scale.set(capRad, capRad, 1);
          filtCap.position.y = topY + 0.115 + liqH;
          filtMeniscus.scale.set(capRad, capRad, 1);
          filtMeniscus.position.y = topY + 0.12 + liqH;
          filtCapMat.uniforms.uTime.value = elapsed * 1.25;
          filtCapMat.uniforms.uAmplitude.value = progress > 0 && progress < 100 ? 0.018 : 0.01;
          filtCausticMat.uniforms.uTime.value = elapsed;

          mudInFunnel.scale.set(1 - p * 0.35, Math.max(0.05, 1 - p * 0.88), 1 - p * 0.35);
          mudResidue.scale.set(0.6 + p * 0.55, 0.25 + p * 0.95, 0.6 + p * 0.55);

          const activeDrip = progress > 0 && progress < 100;
          filtDrops.forEach((d) => {
            d.mesh.visible = activeDrip || progress === 100;
            if (playing) d.phase = (d.phase + dt * (activeDrip ? 1.15 : 0.35)) % 1;
            const y = topY + 1.68 - d.phase * (1.42 - liqH * 0.85);
            d.mesh.position.set(0, y, 0);
          });
          statusLbl.setText(
            progress >= 90 ? `Filtration : ${progress}% · Filtrat limpide (${vMl} mL) ✓` : `Filtration : ${progress}% · Filtrat = ${vMl} mL`,
            progress >= 90 ? '#34d399' : '#38bdf8'
          );
        } else if (method === 0) {
          // Décantation update
          const c = new THREE.Color(0x856038).lerp(new THREE.Color(0x38bdf8), p * 0.72);
          decVol.setColor(c, 0.78 - p * 0.14);
          decVol.updateTime(elapsed * 0.85, 0.012);
          decMudBed.scale.set(1, 0.15 + p * 0.95, 1);
          decMudBed.position.y = topY + 0.175 * decMudBed.scale.y;
          mudParts.forEach((mp) => {
            const settledY = topY + 0.08 + (mp.initY - 0.25) * (1 - p * 0.92);
            mp.mesh.position.set(Math.cos(mp.ang) * mp.r, settledY, Math.sin(mp.ang) * mp.r);
          });
          statusLbl.setText(`Décantation : ${progress}% · Dépôt des particules`, '#fbbf24');
        } else {
          // Distillation update
          const dH = Math.max(0.03, p * 1.15);
          distVol.setHeight(dH);
          distVol.updateTime(elapsed * 1.15, progress > 0 ? 0.016 : 0.01);
          boilCapMat.uniforms.uTime.value = elapsed * 2.4;
          if (playing) distDropPhase = (distDropPhase + dt * 1.1) % 1;
          distDrop.visible = progress > 0;
          distDrop.position.set(1.75, topY + 1.45 - distDropPhase * (1.3 - dH * 0.8), 0);
          statusLbl.setText(`Distillation : ${progress}% · Distillat pur (${vMl} mL)`, '#38bdf8');
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // =========================================================================
  // 5. AIR-PRESSURE — Seringue PBR + particules N₂/O₂ + manomètre LCD
  // =========================================================================
  if (labId === 'air-pressure') {
    const table = createLabTable(9.4, 4.8);
    scene.add(table);
    const topY = 0.16;
    addLabWoodDeck(scene, 9.4, 4.8, topY);

    const manoShadow = createSoftContactShadow(1.08, 0.42);
    manoShadow.position.set(2.8, topY + 0.012, 0);
    scene.add(manoShadow);

    const syrY = topY + 1.15;
    const nozzleX = 0.75; // Right end of chamber (x = +0.75)
    const barrelLen = 3.2; // Chamber extends from x = -2.45 (100 mL) to +0.75 (0 mL)

    // Cradle supports
    [-2.0, 0.2].forEach((x) => {
      const sSh = createSoftContactShadow(0.55, 0.36);
      sSh.position.set(x, topY + 0.012, 0);
      scene.add(sSh);
      const sup = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.72, 0.8),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5, metalness: 0.5 })
      );
      sup.position.set(x, topY + 0.37, 0);
      sup.castShadow = true;
      sup.receiveShadow = true;
      scene.add(sup);
    });

    // Borosilicate syringe barrel (horizontal along X)
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.54, 0.54, barrelLen, 32, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    barrel.rotation.z = Math.PI / 2;
    barrel.position.set(nozzleX - barrelLen / 2, syrY, 0);
    scene.add(barrel);

    // Nozzle cap on right end
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.56, 0.1, 32),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
    );
    cap.rotation.z = Math.PI / 2;
    cap.position.set(nozzleX + 0.05, syrY, 0);
    const nozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.15, 0.38, 16),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.25 })
    );
    nozzle.rotation.z = Math.PI / 2;
    nozzle.position.set(nozzleX + 0.26, syrY, 0);
    scene.add(cap, nozzle);

    // Movable Piston + Plunger Rod
    const pistonGroup = new THREE.Group();
    const rubberHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.5, 0.5, 0.24, 28),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 })
    );
    rubberHead.rotation.z = Math.PI / 2;
    const plungerRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.1, 0.1, 2.3, 16),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.6, roughness: 0.3 })
    );
    plungerRod.rotation.z = Math.PI / 2;
    plungerRod.position.x = -1.25;
    const thumbPad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.42, 0.42, 0.1, 24),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, metalness: 0.25 })
    );
    thumbPad.rotation.z = Math.PI / 2;
    thumbPad.position.x = -2.42;
    pistonGroup.add(rubberHead, plungerRod, thumbPad);
    pistonGroup.position.set(-1.17, syrY, 0);
    scene.add(pistonGroup);

    // 50 Air molecules: 39 N2 (blue, 78%) + 11 O2 (red, 22%)
    const n2Mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4 });
    const o2Mat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.45 });
    const molGeo = new THREE.SphereGeometry(0.062, 10, 10);
    const molecules = Array.from({ length: 50 }, (_, i) => {
      const m = new THREE.Mesh(molGeo, i < 39 ? n2Mat : o2Mat);
      scene.add(m);
      return {
        mesh: m,
        u: ((i * 37) % 100) / 100,
        r: (((i * 53) % 85) / 100) * 0.42,
        ang: (i / 50) * Math.PI * 8,
        vx: (i % 2 === 0 ? 1 : -1) * (0.45 + ((i * 19) % 10) * 0.06),
        vAng: (i % 3 === 0 ? 1 : -1) * 1.4,
      };
    });

    // Pressure tube to digital manometer
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(nozzleX + 0.42, syrY, 0),
      new THREE.Vector3(nozzleX + 1.05, syrY - 0.15, 0.1),
      new THREE.Vector3(2.35, topY + 0.55, 0),
    ]);
    const hose = new THREE.Mesh(
      new THREE.TubeGeometry(tubeCurve, 20, 0.045, 10, false),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
    );
    scene.add(hose);

    // Digital Manometer Unit with live LCD canvas
    const manoGroup = new THREE.Group();
    manoGroup.position.set(2.8, topY, 0);
    const manoBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 1.85, 0.75),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.45 })
    );
    manoBody.position.y = 0.925;
    manoBody.castShadow = true;
    manoGroup.add(manoBody);

    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 256;
    lcdCanvas.height = 256;
    const lCtx = lcdCanvas.getContext('2d')!;
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    const lcdMesh = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 1.25), new THREE.MeshBasicMaterial({ map: lcdTex }));
    lcdMesh.position.set(0, 1.02, 0.385);
    manoGroup.add(lcdMesh);
    scene.add(manoGroup);

    // Optional real-mode bike tire ring behind manometer
    const tireMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.85 });
    const tireRing = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.2, 16, 36), tireMat);
    tireRing.position.set(2.8, topY + 1.1, -1.25);
    tireRing.visible = isReal;
    scene.add(tireRing);

    const mainLbl = createDynamicLabel('Boyle-Mariotte : V = 60 mL | P = 1013 hPa', '#38bdf8');
    mainLbl.sprite.scale.set(2.55, 0.44, 1);
    mainLbl.sprite.position.set(-0.3, syrY + 1.15, 0);
    scene.add(mainLbl.sprite);

    let lastP = -1;
    const drawMano = (pHpa: number) => {
      const rounded = Math.round(pHpa);
      if (rounded === lastP) return;
      lastP = rounded;
      lCtx.fillStyle = '#04141c';
      lCtx.fillRect(0, 0, 256, 256);
      lCtx.strokeStyle = '#0ea5e9';
      lCtx.lineWidth = 6;
      lCtx.strokeRect(4, 4, 248, 248);
      lCtx.fillStyle = '#94a3b8';
      lCtx.font = 'bold 24px Inter, sans-serif';
      lCtx.textAlign = 'center';
      lCtx.fillText('MANOMÈTRE', 128, 42);
      const col = rounded >= 1950 && rounded <= 2150 ? '#34d399' : rounded > 2150 ? '#fb7185' : '#38bdf8';
      lCtx.fillStyle = col;
      lCtx.font = 'bold 54px JetBrains Mono, monospace';
      lCtx.fillText(`${rounded}`, 128, 122);
      lCtx.font = 'bold 26px Inter, sans-serif';
      lCtx.fillText('hPa', 128, 160);
      lCtx.fillStyle = '#fbbf24';
      lCtx.font = 'bold 26px JetBrains Mono, monospace';
      lCtx.fillText(`${(pHpa / 1000).toFixed(2)} bar`, 128, 206);
      // Pressure bar
      const frac = THREE.MathUtils.clamp((pHpa - 500) / 2600, 0.05, 1);
      lCtx.fillStyle = '#1e293b';
      lCtx.fillRect(24, 224, 208, 16);
      lCtx.fillStyle = col;
      lCtx.fillRect(24, 224, 208 * frac, 16);
      lcdTex.needsUpdate = true;
    };
    drawMano(1013);

    return {
      scene,
      cameraPos: [0.2, 2.8, 6.6],
      targetPos: [0.1, 1.2, 0],
      update: (dt, _elapsed, params, playing) => {
        const V = Math.max(20, Math.min(100, params.V ?? 60));
        const P = (1013 * 60) / V;

        // Chamber length proportional to V/100 * barrelLen
        const chamberLen = (V / 100) * barrelLen;
        const pistonX = nozzleX - chamberLen;
        pistonGroup.position.x = pistonX - 0.12;

        // Animate gas molecules inside [pistonX + 0.06, nozzleX - 0.06]
        const speedBoost = 0.65 + (60 / V) * 0.75;
        molecules.forEach((mol) => {
          if (playing) {
            mol.u += dt * mol.vx * speedBoost;
            if (mol.u > 1) {
              mol.u = 1;
              mol.vx = -Math.abs(mol.vx);
            } else if (mol.u < 0) {
              mol.u = 0;
              mol.vx = Math.abs(mol.vx);
            }
            mol.ang += dt * mol.vAng * speedBoost;
          }
          const x = THREE.MathUtils.lerp(pistonX + 0.08, nozzleX - 0.08, mol.u);
          const y = syrY + Math.cos(mol.ang) * mol.r;
          const z = Math.sin(mol.ang) * mol.r;
          mol.mesh.position.set(x, y, z);
        });

        drawMano(P);

        if (isReal) {
          const good = P >= 1950 && P <= 2150;
          tireMat.emissive.setHex(good ? 0x065f46 : 0x000000);
          tireRing.scale.setScalar(0.92 + THREE.MathUtils.clamp((P - 600) / 2400, 0, 0.2));
        }

        mainLbl.setText(
          `V = ${V} mL | P = ${P.toFixed(0)} hPa (${(P / 1000).toFixed(2)} bar)`,
          P >= 1950 && P <= 2150 ? '#34d399' : '#38bdf8'
        );
      },
      dispose: () => disposeScene(scene),
    };
  }

  // =========================================================================
  // 6. ATOMS-MOLECULES — Modèle 3D de Bohr (Noyau p⁺/n⁰ + couches K, L, M)
  // =========================================================================
  if (labId === 'atoms-molecules') {
    const table = createLabTable(8.0, 4.4);
    scene.add(table);
    const topY = 0.16;
    addLabWoodDeck(scene, 8.0, 4.4, topY);

    const pedShadow = createSoftContactShadow(1.85, 0.44);
    pedShadow.position.set(0, topY + 0.012, 0);
    scene.add(pedShadow);

    // Holographic pedestal base
    const ped = new THREE.Mesh(
      new THREE.CylinderGeometry(1.4, 1.65, 0.22, 36),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.3 })
    );
    ped.position.set(0, topY + 0.12, 0);
    ped.castShadow = true;
    ped.receiveShadow = true;
    const pedGlow = new THREE.Mesh(
      new THREE.TorusGeometry(1.38, 0.035, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 1.1 })
    );
    pedGlow.rotation.x = Math.PI / 2;
    pedGlow.position.set(0, topY + 0.22, 0);
    scene.add(ped, pedGlow);

    const atomCenter = new THREE.Group();
    atomCenter.position.set(0, topY + 2.35, 0);
    scene.add(atomCenter);

    // Nucleus cluster (up to 18 protons red + 22 neutrons grey)
    const nucleusGroup = new THREE.Group();
    atomCenter.add(nucleusGroup);
    const protonMat = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.45, roughness: 0.25 });
    const neutronMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.4, metalness: 0.35 });
    const nucGeo = new THREE.SphereGeometry(0.145, 14, 14);

    // Deterministic Fibonacci sphere offsets for tight packing (even slots: protons, odd slots: 22 neutrons)
    const NUCLEON_SLOTS = 44;
    const makeNucPos = (idx: number, total: number, rad: number) => {
      const phi = Math.acos(1 - (2 * (idx + 0.5)) / total);
      const theta = Math.PI * (1 + Math.sqrt(5)) * idx;
      return new THREE.Vector3(
        rad * Math.sin(phi) * Math.cos(theta),
        rad * Math.cos(phi),
        rad * Math.sin(phi) * Math.sin(theta)
      );
    };

    const protons = Array.from({ length: 18 }, (_, i) => {
      const m = new THREE.Mesh(nucGeo, protonMat);
      m.position.copy(makeNucPos(i * 2, NUCLEON_SLOTS, i === 0 ? 0 : 0.18 + (i / 18) * 0.22));
      nucleusGroup.add(m);
      return m;
    });
    const neutrons = Array.from({ length: 22 }, (_, i) => {
      const m = new THREE.Mesh(nucGeo, neutronMat);
      m.position.copy(makeNucPos(i * 2 + 1, NUCLEON_SLOTS, 0.17 + (i / 22) * 0.23));
      nucleusGroup.add(m);
      return m;
    });

    // 3 Orbital Shells (K, L, M)
    const shellRadii = [0.95, 1.55, 2.15];
    const shellTilts: [number, number][] = [
      [0.25, 0.1],
      [-0.35, 0.25],
      [0.42, -0.32],
    ];
    const shellGroups: THREE.Group[] = [];
    const shellColors = [0x38bdf8, 0x34d399, 0xfbbf24];

    shellRadii.forEach((r, idx) => {
      const sg = new THREE.Group();
      sg.rotation.set(shellTilts[idx][0], 0, shellTilts[idx][1]);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(r, 0.022, 10, 64),
        new THREE.MeshBasicMaterial({ color: shellColors[idx], transparent: true, opacity: 0.55 })
      );
      ring.rotation.x = Math.PI / 2;
      sg.add(ring);
      atomCenter.add(sg);
      shellGroups.push(sg);
    });

    // 18 glowing cyan electrons
    const eGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const eMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.15,
      roughness: 0.15,
    });
    const electrons = Array.from({ length: 18 }, () => {
      const e = new THREE.Mesh(eGeo, eMat);
      atomCenter.add(e);
      return e;
    });

    const topLbl = createDynamicLabel('C — Carbone (Z = 6)', '#38bdf8');
    topLbl.sprite.scale.set(2.3, 0.44, 1);
    topLbl.sprite.position.set(0, topY + 4.65, 0);

    const cfgLbl = createDynamicLabel('(K)² (L)⁴ | Noyau : +6 e', '#34d399');
    cfgLbl.sprite.scale.set(2.4, 0.42, 1);
    cfgLbl.sprite.position.set(0, topY + 0.55, 1.55);

    scene.add(topLbl.sprite, cfgLbl.sprite);

    return {
      scene,
      cameraPos: [0, 3.4, 7.2],
      targetPos: [0, 2.4, 0],
      update: (dt, elapsed, params, playing) => {
        const z = Math.max(1, Math.min(18, Math.round(params.Z ?? 6)));
        const info = ATOM_INFO[z - 1];
        const nCount = Math.max(0, info.a - info.z);

        const kCount = Math.min(2, z);
        const lCount = Math.min(8, Math.max(0, z - 2));
        const mCount = Math.max(0, z - 10);

        if (playing) {
          nucleusGroup.rotation.y += dt * 0.65;
          nucleusGroup.rotation.x += dt * 0.25;
        }

        protons.forEach((p, i) => {
          p.visible = i < z;
        });
        neutrons.forEach((n, i) => {
          n.visible = i < nCount;
        });

        shellGroups[0].visible = kCount > 0;
        shellGroups[1].visible = lCount > 0;
        shellGroups[2].visible = mCount > 0;

        // Place electrons smoothly on their respective tilted orbital rings
        const placeElectron = (eMesh: THREE.Mesh, shellIdx: number, slot: number, countInShell: number) => {
          const r = shellRadii[shellIdx];
          const speed = [1.8, 1.15, 0.78][shellIdx];
          const theta = (slot / Math.max(1, countInShell)) * Math.PI * 2 + elapsed * speed;
          const localPos = new THREE.Vector3(Math.cos(theta) * r, 0, Math.sin(theta) * r);
          localPos.applyEuler(shellGroups[shellIdx].rotation);
          eMesh.position.copy(localPos);
        };

        electrons.forEach((e, idx) => {
          e.visible = idx < z;
          if (!e.visible) return;
          if (idx < 2) {
            placeElectron(e, 0, idx, kCount);
          } else if (idx < 10) {
            placeElectron(e, 1, idx - 2, lCount);
          } else {
            placeElectron(e, 2, idx - 10, mCount);
          }
        });

        const parts = [`(K)^${kCount}`];
        if (lCount > 0) parts.push(`(L)^${lCount}`);
        if (mCount > 0) parts.push(`(M)^${mCount}`);
        const isTargetO = isReal && z === 8;

        topLbl.setText(`${info.sym} — ${info.name} (Z = ${z})${isTargetO ? ' ✓' : ''}`, isTargetO ? '#34d399' : '#38bdf8');
        cfgLbl.setText(`${parts.join(' ')} | Noyau +${z}e (${nCount} n⁰)`, '#34d399');
      },
      dispose: () => disposeScene(scene),
    };
  }

  // =========================================================================
  // 7. ION-TESTS — Porte-tubes PBR + pipette + précipités colorés réalistes
  // =========================================================================
  const table = createLabTable(9.2, 4.6);
  scene.add(table);
  const topY = 0.16;
  addLabWoodDeck(scene, 9.2, 4.6, topY);

  const rackShadow = createSoftContactShadow(2.4, 0.38);
  rackShadow.scale.set(1.25, 0.38, 1);
  rackShadow.position.set(-0.6, topY + 0.012, 0);
  scene.add(rackShadow);

  // Test-tube rack (5 slots)
  const rackWoodMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55, metalness: 0.35 });
  const rackBase = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.14, 1.15), rackWoodMat);
  rackBase.position.set(-0.6, topY + 0.08, 0);
  rackBase.castShadow = true;
  rackBase.receiveShadow = true;
  const rackTop = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.1, 1.05), rackWoodMat);
  rackTop.position.set(-0.6, topY + 1.06, 0);
  rackTop.castShadow = true;
  rackTop.receiveShadow = true;
  [-3.05, 1.85].forEach((x) => {
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.98, 12), rackWoodMat);
    pillar.position.set(x, topY + 0.57, 0);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    scene.add(pillar);
  });
  scene.add(rackBase, rackTop);

  const tubeXs = [-2.4, -1.5, -0.6, 0.3, 1.2];
  const initialSolColors = [0x38bdf8, 0x86efac, 0xfbbf24, 0xe0f2fe, 0xe0f2fe];
  const precipColors = [0x1d4ed8, 0x15803d, 0xb45309, 0xf8fafc, 0xf1f5f9];
  const ionSymbols = ['Cu²⁺', 'Fe²⁺', 'Fe³⁺', 'Zn²⁺', 'Cl⁻'];

  const tubeGlassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
  tubeGlassMat.transmission = 0.84;
  tubeGlassMat.thickness = 0.1;
  tubeGlassMat.clearcoat = 1.0;
  const precipMounds: THREE.Mesh[] = [];
  const precipMats: THREE.MeshStandardMaterial[] = [];
  const tubeLiquidVols: LiquidVolumeController[] = [];

  tubeXs.forEach((tx, idx) => {
    const tGroup = new THREE.Group();
    tGroup.position.set(tx, topY + 0.19, 0);

    const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.95, 24, 1, true), tubeGlassMat);
    cyl.position.y = 1.1;
    cyl.castShadow = true;
    cyl.receiveShadow = true;
    const capBot = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 20, 12, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2),
      tubeGlassMat
    );
    capBot.position.y = 0.125;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 8, 24), tubeGlassMat);
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 2.07;

    // Photorealistic translucent solution + animated GLSL wave cap + specular concave meniscus ring
    const solVol = createRealisticLiquidVolume(0.195, 0.195, 1.05, initialSolColors[idx], idx >= 3 ? 0.52 : 0.72, {
      caustics: false,
      waveAmp: 0.008,
      radialSegs: 24,
    });
    solVol.group.position.y = 0.125;
    tubeLiquidVols.push(solVol);

    // Precipitate solid cloud at bottom of tube
    const pMat = new THREE.MeshStandardMaterial({
      color: precipColors[idx],
      roughness: 0.85,
      transparent: true,
      opacity: 0.94,
    });
    const moundGeo = new THREE.CylinderGeometry(0.185, 0.175, 0.42, 18);
    moundGeo.translate(0, 0.21, 0);
    const mound = new THREE.Mesh(moundGeo, pMat);
    mound.position.y = 0.12;
    mound.visible = false;

    tGroup.add(cyl, capBot, rim, solVol.group, mound);
    scene.add(tGroup);
    precipMounds.push(mound);
    precipMats.push(pMat);
  });

  // Glowing selection ring around active test tube
  const selectRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.32, 0.035, 10, 28),
    new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 1.1 })
  );
  selectRing.rotation.x = Math.PI / 2;
  selectRing.position.set(tubeXs[0], topY + 1.12, 0);
  scene.add(selectRing);

  // Dropper pipette above selected tube
  const pipetteGroup = new THREE.Group();
  const pipBulb = new THREE.Mesh(
    new THREE.SphereGeometry(0.14, 14, 14),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.6 })
  );
  pipBulb.position.y = 0.72;
  pipBulb.castShadow = true;
  const pipShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.025, 0.72, 14), tubeGlassMat);
  pipShaft.position.y = 0.25;
  pipetteGroup.add(pipBulb, pipShaft);
  pipetteGroup.position.set(tubeXs[0], topY + 2.55, 0);
  scene.add(pipetteGroup);

  // Animated falling reagent droplets
  const rDropGeo = new THREE.SphereGeometry(0.038, 10, 10);
  const rDropMat = createRealisticWaterMaterial(0xe0f2fe, 0.88);
  const rDrops = Array.from({ length: 4 }, (_, i) => {
    const d = new THREE.Mesh(rDropGeo, rDropMat);
    d.scale.set(0.85, 1.3, 0.85);
    scene.add(d);
    return { mesh: d, phase: i / 4 };
  });

  // Swirling precipitate floc particles inside active tube
  const flocGeo = new THREE.SphereGeometry(0.038, 8, 8);
  const flocMat = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.85 });
  const flocs = Array.from({ length: 16 }, (_, i) => {
    const f = new THREE.Mesh(flocGeo, flocMat);
    scene.add(f);
    return { mesh: f, r: 0.04 + (i % 4) * 0.035, ang: (i / 16) * Math.PI * 4, phase: i / 16 };
  });

  // Two reagent bottles on the right side (NaOH & AgNO3) with soft contact shadows & realistic liquid
  const makeBottle = (x: number, col: number) => {
    const bShadow = createSoftContactShadow(0.45, 0.38);
    bShadow.position.set(x, topY + 0.012, 0.2);
    scene.add(bShadow);

    const g = new THREE.Group();
    g.position.set(x, topY + 0.01, 0.2);
    const bottleMat = createGlassMaterial(1.52, col, 0.52);
    bottleMat.transmission = 0.65;
    bottleMat.clearcoat = 1.0;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.34, 0.95, 22), bottleMat);
    body.position.y = 0.475;
    body.castShadow = true;
    body.receiveShadow = true;
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.25, 16), bottleMat);
    neck.position.y = 1.07;
    neck.castShadow = true;
    const cap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
    );
    cap.position.y = 1.24;
    cap.castShadow = true;
    g.add(body, neck, cap);
    scene.add(g);
    return g;
  };
  makeBottle(2.65, 0x38bdf8); // NaOH
  makeBottle(3.55, 0xd97706); // AgNO3 amber bottle

  const naohLbl = createDynamicLabel('NaOH', '#38bdf8');
  naohLbl.sprite.scale.set(1.15, 0.3, 1);
  naohLbl.sprite.position.set(2.65, topY + 1.62, 0.2);

  const agno3Lbl = createDynamicLabel('AgNO₃', '#fbbf24');
  agno3Lbl.sprite.scale.set(1.2, 0.3, 1);
  agno3Lbl.sprite.position.set(3.55, topY + 1.62, 0.2);

  const ionLbl = createDynamicLabel('Tube : Cu²⁺ | Aucun réactif', '#38bdf8');
  ionLbl.sprite.scale.set(2.45, 0.44, 1);
  ionLbl.sprite.position.set(-0.6, topY + 3.65, 0);

  scene.add(naohLbl.sprite, agno3Lbl.sprite, ionLbl.sprite);

  let precipGrowth = 0;
  let lastCombo = '';

  return {
    scene,
    cameraPos: [0.3, 3.0, 7.0],
    targetPos: [0.1, 1.6, 0],
    update: (dt, elapsed, params, playing) => {
      const ion = Math.max(0, Math.min(4, Math.round(params.ion ?? 0)));
      const reagent = Math.max(0, Math.min(2, Math.round(params.reagent ?? 0)));
      const isPositive = (ion <= 3 && reagent === 1) || (ion === 4 && reagent === 2);
      const combo = `${ion}-${reagent}`;
      if (combo !== lastCombo) {
        lastCombo = combo;
        precipGrowth = 0.15;
      }

      const activeX = tubeXs[ion];
      selectRing.position.x = activeX;
      pipetteGroup.position.x = activeX;
      pipetteGroup.visible = reagent > 0;

      // Animate shimmering GLSL liquid caps in all 5 test tubes (extra ripple in active tube when dripping)
      tubeLiquidVols.forEach((vol, idx) => {
        const isActiveDrip = idx === ion && reagent > 0;
        vol.updateTime(elapsed * (isActiveDrip ? 1.8 : 1.0) + idx * 0.9, isActiveDrip ? 0.014 : 0.006);
      });

      // Falling droplets when reagent is selected
      rDrops.forEach((d) => {
        d.mesh.visible = reagent > 0;
        if (!d.mesh.visible) return;
        if (playing) d.phase = (d.phase + dt * 1.25) % 1;
        d.mesh.position.set(activeX, topY + 2.42 - d.phase * 1.15, 0);
      });

      // Grow precipitate smoothly in active tube if positive
      if (isPositive && playing) {
        precipGrowth = Math.min(1, precipGrowth + dt * 0.65);
      } else if (!isPositive) {
        precipGrowth = 0;
      }

      precipMounds.forEach((m, idx) => {
        const show = idx === ion && isPositive;
        m.visible = show;
        if (show) {
          m.scale.set(1, Math.max(0.1, precipGrowth), 1);
          precipMats[idx].opacity = 0.5 + precipGrowth * 0.48;
        }
      });

      flocMat.color.setHex(precipColors[ion]);
      flocs.forEach((f) => {
        f.mesh.visible = isPositive;
        if (!isPositive) return;
        if (playing) f.phase = (f.phase + dt * 0.42) % 1;
        const y = topY + 1.2 - f.phase * 0.88;
        const ang = f.ang + elapsed * 1.2;
        f.mesh.position.set(activeX + Math.cos(ang) * f.r, y, Math.sin(ang) * f.r);
      });

      const precipNames = ['Cu(OH)₂ Bleu', 'Fe(OH)₂ Vert', 'Fe(OH)₃ Rouille', 'Zn(OH)₂ Blanc', 'AgCl Blanc'];
      const reagName = reagent === 0 ? 'Aucun réactif' : reagent === 1 ? '+ NaOH' : '+ AgNO₃';
      ionLbl.setText(
        isPositive ? `${ionSymbols[ion]} ${reagName} → ${precipNames[ion]} ✓` : `Tube ${ionSymbols[ion]} | ${reagName}`,
        isPositive ? '#34d399' : '#38bdf8'
      );
    },
    dispose: () => disposeScene(scene),
  };
}
