import * as THREE from 'three';
import { LabMode } from '../types/lab';
import { stepInclinedPlaneRK4, stepKeplerVerlet } from '../physics/mechanics';
import {
  createBrushedMetalTexture,
  createCausticFloorShaderMaterial,
  createGlowingBeamMaterial,
  createLabWoodTexture,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';
import {
  addHiddenArrowGhost,
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createFlameShaderMaterial,
  createGlassMaterial,
  createLabTable,
  createRealisticGenerator,
  createTextSprite,
  createWire,
  disposeScene,
} from './sceneHelpers';

/** Soft circular glow sprite texture so deep-space stars render as crisp luminous points */
function createStarSpriteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
  grad.addColorStop(0.28, 'rgba(224, 242, 254, 0.85)');
  grad.addColorStop(0.65, 'rgba(125, 211, 252, 0.22)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Fresnel atmospheric rim-glow shader for realistic orbital planet limb scattering */
function createAtmosphereHaloMaterial(colorHex = 0x38bdf8, intensity = 1.15): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    uniforms: {
      uColor: { value: new THREE.Color(colorHex) },
      uIntensity: { value: intensity },
    },
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.BackSide,
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormal = normalize(normalMatrix * normal);
        vViewDir = normalize(-mvPos.xyz);
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uColor;
      uniform float uIntensity;
      varying vec3 vNormal;
      varying vec3 vViewDir;
      void main() {
        float rim = pow(clamp(0.72 - dot(normalize(vNormal), normalize(vViewDir)), 0.0, 1.0), 2.6);
        vec3 col = mix(uColor, vec3(0.82, 0.95, 1.0), rim * 0.45) * uIntensity;
        gl_FragColor = vec4(col, clamp(rim * 0.95, 0.0, 0.92));
      }
    `,
  });
}

const UP_VEC = new THREE.Vector3(0, 1, 0);

/** 3D vector arrow whose shaft scales cleanly without distorting the arrowhead */
function createVectorArrow(
  color: number,
  shaftRadius = 0.04,
  headRadius = 0.11,
  headLength = 0.26
): {
  group: THREE.Group;
  setVector: (origin: THREE.Vector3, dir: THREE.Vector3, length: number) => void;
} {
  const group = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.45,
    roughness: 0.3,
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

/** Procedural graduated texture for the lever beam */
function createGraduatedBeamTexture(isReal: boolean): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = isReal ? '#7c5333' : '#cbd5e1';
  ctx.fillRect(0, 0, 1024, 128);

  if (isReal) {
    // Subtle wood grain lines for crowbar/timber lever
    ctx.strokeStyle = 'rgba(67, 36, 16, 0.35)';
    ctx.lineWidth = 2;
    for (let y = 10; y < 128; y += 14) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1024, y + (y % 28 === 0 ? 4 : -4));
      ctx.stroke();
    }
  } else {
    // Brushed metallic center highlight
    const grad = ctx.createLinearGradient(0, 0, 0, 128);
    grad.addColorStop(0, '#e2e8f0');
    grad.addColorStop(0.5, '#cbd5e1');
    grad.addColorStop(1, '#94a3b8');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 128);
  }

  // Ruler graduations symmetric around center O (512)
  ctx.strokeStyle = isReal ? '#fef3c7' : '#0f172a';
  ctx.fillStyle = isReal ? '#fef3c7' : '#0f172a';
  ctx.font = 'bold 20px Inter, monospace';
  ctx.textAlign = 'center';

  const halfPx = 472;
  for (let i = -20; i <= 20; i++) {
    const x = 512 + (i / 20) * halfPx;
    const isMajor = i % 5 === 0;
    const tickH = i === 0 ? 52 : isMajor ? 38 : 20;
    ctx.lineWidth = i === 0 ? 4 : isMajor ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, tickH);
    ctx.stroke();

    if (isMajor) {
      const label = i === 0 ? 'O' : `${(Math.abs(i) / 10).toFixed(1)}`;
      ctx.fillText(label, x, 72);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural equirectangular Earth texture (deep oceans + green/ochre continents + polar ice + subtle clouds) */
function createEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean gradient
  const oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
  oceanGrad.addColorStop(0, '#0c2340');
  oceanGrad.addColorStop(0.25, '#0b355e');
  oceanGrad.addColorStop(0.5, '#0e4a7b');
  oceanGrad.addColorStop(0.75, '#0b355e');
  oceanGrad.addColorStop(1, '#091c34');
  ctx.fillStyle = oceanGrad;
  ctx.fillRect(0, 0, 1024, 512);

  // Subtle latitude/longitude graticule
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.11)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }

  const drawLand = (pts: [number, number][], fill: string, stroke = '#38bdf844') => {
    ctx.beginPath();
    pts.forEach(([x, y], idx) => {
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  // North America
  drawLand(
    [
      [110, 95], [220, 82], [295, 118], [300, 175], [250, 210],
      [225, 240], [185, 222], [150, 185], [118, 145],
    ],
    '#2f7d4d'
  );
  // South America
  drawLand(
    [
      [255, 255], [312, 268], [342, 315], [315, 385], [285, 435],
      [266, 405], [258, 330], [244, 285],
    ],
    '#2d8653'
  );
  // Europe
  drawLand(
    [
      [485, 148], [520, 112], [585, 102], [618, 128], [590, 162],
      [540, 168], [500, 166],
    ],
    '#3c8d56'
  );
  // Africa (prominently centered near longitude 0° / Morocco!)
  drawLand(
    [
      [480, 182], [538, 174], [595, 190], [630, 238], [612, 305],
      [575, 372], [548, 385], [525, 335], [512, 272], [472, 235],
    ],
    '#348350'
  );
  // Sahara & North Africa ochre belt
  drawLand(
    [
      [482, 185], [540, 177], [595, 192], [608, 226], [545, 238], [477, 228],
    ],
    '#c79d52',
    'transparent'
  );
  // Morocco highlight dot on NW Africa
  ctx.fillStyle = '#34d399';
  ctx.beginPath();
  ctx.arc(496, 188, 5, 0, Math.PI * 2);
  ctx.fill();

  // Arabian Peninsula
  drawLand(
    [
      [602, 195], [648, 195], [668, 232], [635, 246], [608, 224],
    ],
    '#cfa458'
  );
  // Asia
  drawLand(
    [
      [612, 105], [755, 92], [875, 118], [890, 185], [820, 236],
      [755, 250], [705, 225], [655, 195], [615, 168],
    ],
    '#3a824e'
  );
  // Central Asian / Gobi ochre patch
  drawLand(
    [
      [685, 145], [785, 140], [805, 178], [715, 186],
    ],
    '#b89250',
    'transparent'
  );
  // Australia
  drawLand(
    [
      [805, 322], [885, 315], [912, 362], [872, 396], [812, 382],
    ],
    '#c28b48'
  );
  // Greenland
  drawLand(
    [
      [355, 58], [420, 52], [430, 96], [385, 114], [352, 90],
    ],
    '#dce7f2'
  );

  // Polar ice caps
  ctx.fillStyle = '#e2e8f0';
  ctx.fillRect(0, 0, 1024, 24);
  ctx.fillRect(0, 482, 1024, 30);

  // Subtle translucent atmospheric cloud wisps
  ctx.fillStyle = 'rgba(241, 245, 249, 0.22)';
  const clouds: [number, number, number, number][] = [
    [180, 150, 90, 12], [320, 290, 110, 14], [520, 250, 100, 11],
    [680, 180, 120, 13], [840, 280, 95, 12], [440, 125, 115, 10],
    [120, 340, 130, 14], [740, 365, 115, 12], [580, 395, 100, 11],
  ];
  clouds.forEach(([cx, cy, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0.12, 0, Math.PI * 2);
    ctx.fill();
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural photovoltaic solar panel cell grid texture */
function createSolarPanelTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0f2d6b';
  ctx.fillRect(0, 0, 256, 128);

  // Individual silicon cells
  ctx.fillStyle = '#1d4ed8';
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 8; c++) {
      ctx.fillRect(c * 32 + 3, r * 32 + 3, 26, 26);
    }
  }
  // Silver busbar grid
  ctx.strokeStyle = '#93c5fd';
  ctx.lineWidth = 2;
  for (let c = 0; c <= 8; c++) {
    ctx.beginPath();
    ctx.moveTo(c * 32, 0);
    ctx.lineTo(c * 32, 128);
    ctx.stroke();
  }
  for (let r = 0; r <= 4; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * 32);
    ctx.lineTo(256, r * 32);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Procedural graduated glass tube texture for electrolysis */
function createGraduatedTubeTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, 256, 512);

  ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
  ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
  ctx.font = 'bold 18px monospace';

  for (let i = 1; i <= 20; i++) {
    const y = 36 + (i / 21) * 440;
    const major = i % 5 === 0;
    ctx.lineWidth = major ? 3 : 1.5;
    ctx.beginPath();
    ctx.moveTo(88, y);
    ctx.lineTo(major ? 158 : 132, y);
    ctx.stroke();
    if (major) {
      ctx.fillText(`${i * 2}`, 166, y + 6);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  return tex;
}

export function createExtendedScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';

  // ============================================================================
  // 1. LEVERS & BALANCE (levers-balance) — Moments des forces & Équilibre
  // ============================================================================
  if (labId === 'levers-balance') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(9.6, 4.5));

    const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
    const brushedDarkTex = createBrushedMetalTexture('#475569');
    const benchWoodTex = createLabWoodTexture('#422c1d', '#2b1b11');

    // Warm wood workbench mat inlay
    const woodMatPad = new THREE.Mesh(
      new THREE.BoxGeometry(8.2, 0.02, 2.4),
      new THREE.MeshStandardMaterial({ map: benchWoodTex, roughness: 0.62, metalness: 0.06 })
    );
    woodMatPad.position.set(0, 0.17, 0);
    woodMatPad.receiveShadow = true;
    scene.add(woodMatPad);

    const pivotY = 1.82;

    // Metallic pedestal base under fulcrum with brushed steel finish & soft contact shadow
    const basePlate = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.12, 1.35),
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        map: brushedDarkTex,
        metalness: 0.78,
        roughness: 0.28,
      })
    );
    basePlate.position.set(0, 0.22, 0);
    basePlate.castShadow = true;
    basePlate.receiveShadow = true;
    scene.add(basePlate);

    const baseShadow = createSoftContactShadow(1.25, 0.46);
    baseShadow.position.set(0, 0.184, 0);
    scene.add(baseShadow);

    const leftWeightShadow = createSoftContactShadow(0.46, 0.36);
    leftWeightShadow.position.set(-1.0, 0.184, 0);
    const rightWeightShadow = createSoftContactShadow(0.46, 0.36);
    rightWeightShadow.position.set(1.0, 0.184, 0);
    scene.add(leftWeightShadow, rightWeightShadow);

    // Triangular prism Fulcrum
    const fulcrumShape = new THREE.Shape();
    fulcrumShape.moveTo(-0.56, 0);
    fulcrumShape.lineTo(0.56, 0);
    fulcrumShape.lineTo(0, 1.48);
    fulcrumShape.closePath();
    const fulcrumGeo = new THREE.ExtrudeGeometry(fulcrumShape, {
      depth: 0.72,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 2,
    });
    fulcrumGeo.translate(0, 0, -0.36);

    const fulcrumMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      map: brushedMetalTex,
      emissive: 0x0f172a,
      emissiveIntensity: 0.2,
      metalness: 0.78,
      roughness: 0.26,
    });
    const fulcrum = new THREE.Mesh(fulcrumGeo, fulcrumMat);
    fulcrum.position.set(0, 0.28, 0);
    fulcrum.castShadow = true;
    fulcrum.receiveShadow = true;
    scene.add(fulcrum);

    // Glowing apex bar right at pivot knife-edge
    const apexMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      emissive: 0x10b981,
      emissiveIntensity: 0.1,
      metalness: 0.5,
      roughness: 0.25,
    });
    const apexBar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.84, 16), apexMat);
    apexBar.rotation.x = Math.PI / 2;
    apexBar.position.set(0, pivotY - 0.02, 0);
    scene.add(apexBar);

    const eqLight = new THREE.PointLight(0x10b981, 0, 5.5);
    eqLight.position.set(0, pivotY + 0.15, 0.7);
    scene.add(eqLight);

    // Subtle horizontal level reference line behind beam
    const levelRef = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(-3.55, pivotY, -0.45),
        new THREE.Vector3(3.55, pivotY, -0.45),
      ]),
      new THREE.LineDashedMaterial({ color: 0x64748b, dashSize: 0.14, gapSize: 0.1 })
    );
    levelRef.computeLineDistances();
    scene.add(levelRef);

    // Pivoting graduated lever beam group
    const beamGroup = new THREE.Group();
    beamGroup.position.set(0, pivotY, 0);
    scene.add(beamGroup);

    const beamTex = createGraduatedBeamTexture(isReal);
    const beamFrontMat = new THREE.MeshStandardMaterial({
      map: beamTex,
      roughness: isReal ? 0.72 : 0.38,
      metalness: isReal ? 0.12 : 0.45,
    });
    const beamSideMat = new THREE.MeshStandardMaterial({
      color: isReal ? 0x6b4423 : 0x64748b,
      roughness: isReal ? 0.75 : 0.35,
      metalness: isReal ? 0.15 : 0.6,
    });
    const beamMesh = new THREE.Mesh(new THREE.BoxGeometry(6.5, 0.16, 0.34), [
      beamSideMat,
      beamSideMat,
      beamFrontMat,
      beamSideMat,
      beamFrontMat,
      beamFrontMat,
    ]);
    beamMesh.position.y = 0.08;
    beamMesh.castShadow = true;
    beamMesh.receiveShadow = true;
    beamGroup.add(beamMesh);

    // Center brass axle cap on beam
    const axleCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.09, 0.09, 0.42, 18),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.25 })
    );
    axleCap.rotation.x = Math.PI / 2;
    axleCap.position.y = 0.06;
    beamGroup.add(axleCap);

    // Helper to build a brass cylindrical mass hanger (Lab mode)
    const createBrassHanger = (accentColor: number) => {
      const collarGroup = new THREE.Group();
      const collar = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.24, 0.42),
        new THREE.MeshStandardMaterial({ color: accentColor, metalness: 0.5, roughness: 0.35 })
      );
      collar.position.y = 0.08;
      collarGroup.add(collar);

      // Plumb hanger counter-rotated to stay strictly vertical
      const plumb = new THREE.Group();
      plumb.position.y = -0.02;
      collarGroup.add(plumb);

      const cord = new THREE.Mesh(
        new THREE.CylinderGeometry(0.018, 0.018, 0.36, 8),
        new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
      );
      cord.position.y = -0.18;
      plumb.add(cord);

      const massGroup = new THREE.Group();
      massGroup.position.y = -0.36;
      plumb.add(massGroup);

      const brassMat = new THREE.MeshPhysicalMaterial({
        color: 0xeab308,
        map: brushedMetalTex,
        metalness: 0.92,
        roughness: 0.16,
        clearcoat: 0.9,
        clearcoatRoughness: 0.1,
      });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.38, 28), brassMat);
      cyl.position.y = -0.19;
      cyl.castShadow = true;
      cyl.receiveShadow = true;

      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(0.065, 0.018, 8, 16),
        new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.85, roughness: 0.2 })
      );
      ring.position.y = 0.03;

      const stripe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.232, 0.236, 0.055, 24),
        new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.35 })
      );
      stripe.position.y = -0.19;

      massGroup.add(cyl, ring, stripe);
      return { collarGroup, plumb, massGroup };
    };

    // Left load: Heavy grey boulder in Real mode OR brass cylindrical weight in Lab mode
    const leftHanger = createBrassHanger(0xf59e0b);
    let rockGroup: THREE.Group | null = null;
    if (isReal) {
      // Replace hanging cylinder with heavy rugged grey rock seated on/cradled at left end
      leftHanger.plumb.visible = false;
      rockGroup = new THREE.Group();
      rockGroup.position.y = 0.16;

      const rockGeo = new THREE.DodecahedronGeometry(0.42, 1);
      const posAttr = rockGeo.attributes.position;
      for (let i = 0; i < posAttr.count; i++) {
        const vx = posAttr.getX(i);
        const vy = posAttr.getY(i);
        const vz = posAttr.getZ(i);
        const noise = 0.86 + 0.24 * Math.sin(vx * 7.3 + vy * 5.1) * Math.cos(vz * 6.4);
        posAttr.setXYZ(i, vx * noise * 1.15, vy * noise * 0.88, vz * noise);
      }
      rockGeo.computeVertexNormals();

      const rockMesh = new THREE.Mesh(
        rockGeo,
        new THREE.MeshStandardMaterial({
          color: 0x6b7280,
          roughness: 0.92,
          metalness: 0.05,
          flatShading: true,
        })
      );
      rockMesh.position.y = 0.34;
      rockMesh.castShadow = true;
      rockMesh.receiveShadow = true;
      rockGroup.add(rockMesh);

      // Small strap band holding boulder on lever
      const strap = new THREE.Mesh(
        new THREE.TorusGeometry(0.38, 0.025, 8, 20),
        new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.85 })
      );
      strap.position.y = 0.32;
      strap.rotation.y = Math.PI / 2;
      rockGroup.add(strap);

      leftHanger.collarGroup.add(rockGroup);
    }

    const rightHanger = createBrassHanger(0x38bdf8);
    beamGroup.add(leftHanger.collarGroup, rightHanger.collarGroup);

    // Downward force arrows F1 & F2 in world space
    const f1Arrow = createVectorArrow(0xf59e0b, 0.036, 0.1, 0.22);
    const f2Arrow = createVectorArrow(0x38bdf8, 0.036, 0.1, 0.22);
    scene.add(f1Arrow.group, f2Arrow.group);

    // Live labels M1, M2, and Equilibrium status
    const m1Label = createDynamicLabel('M₁ = 0.0 N·m', '#fbbf24');
    m1Label.sprite.scale.set(1.85, 0.38, 1);
    scene.add(m1Label.sprite);

    const m2Label = createDynamicLabel('M₂ = 0.0 N·m', '#38bdf8');
    m2Label.sprite.scale.set(1.85, 0.38, 1);
    scene.add(m2Label.sprite);

    const eqLabel = createDynamicLabel('Équilibre !', '#34d399');
    eqLabel.sprite.scale.set(2.15, 0.42, 1);
    eqLabel.sprite.position.set(0, isReal ? 3.85 : 3.45, 0);
    scene.add(eqLabel.sprite);

    const f1Tag = createDynamicLabel('F₁', '#fcd34d');
    f1Tag.sprite.scale.set(1.35, 0.3, 1);
    const f2Tag = createDynamicLabel('F₂', '#7dd3fc');
    f2Tag.sprite.scale.set(1.35, 0.3, 1);
    scene.add(f1Tag.sprite, f2Tag.sprite);

    let currentAngle = 0;
    const downDir = new THREE.Vector3(0, -1, 0);
    const leftWorld = new THREE.Vector3();
    const rightWorld = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0, 3.6, 10.2] as [number, number, number],
      targetPos: [0, 1.75, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const F1 = params.F1 ?? 20;
        const d1 = params.d1 ?? 0.5;
        const F2 = params.F2 ?? 20;
        const d2 = params.d2 ?? 0.5;

        // Support d in meters (typical 0.1..2.0 m) or defensively cm (> 5)
        const d1m = d1 > 5 ? d1 / 100 : d1;
        const d2m = d2 > 5 ? d2 / 100 : d2;

        const M1 = F1 * d1m;
        const M2 = F2 * d2m;
        const diff = M2 - M1;
        const balanced = Math.abs(M1 - M2) <= 0.3;

        // Position collars symmetrically on the graduated bar (-d1 left, +d2 right)
        // Exact 1:1 alignment with painted 0.5 / 1.0 / 1.5 / 2.0 graduation ticks
        const x1 = -THREE.MathUtils.clamp(d1m * 1.5, 0.3, 3.0);
        const x2 = THREE.MathUtils.clamp(d2m * 1.5, 0.3, 3.0);
        leftHanger.collarGroup.position.x = x1;
        rightHanger.collarGroup.position.x = x2;
        leftWeightShadow.position.x = x1;
        rightWeightShadow.position.x = x2;

        // Scale brass cylinders / boulder proportionally to F1 and F2 (1..20 N)
        const s1 = THREE.MathUtils.clamp(0.68 + (F1 / 20) * 0.72, 0.68, 1.48);
        const s2 = THREE.MathUtils.clamp(0.68 + (F2 / 20) * 0.72, 0.68, 1.48);
        leftHanger.massGroup.scale.set(s1, 0.72 + s1 * 0.35, s1);
        rightHanger.massGroup.scale.set(s2, 0.72 + s2 * 0.35, s2);
        if (rockGroup) {
          const rs = THREE.MathUtils.clamp(0.74 + (F1 / 20) * 0.68, 0.74, 1.45);
          rockGroup.scale.set(rs, rs, rs);
        }

        // Smooth beam inclination angle: M2 > M1 tilts right side DOWN (negative Z rotation)
        const targetAngle = balanced ? 0 : -Math.tanh(diff / Math.max(8, (M1 + M2) * 0.35)) * 0.27;
        const step = playing ? Math.min(1, dt * 6.5) : Math.min(1, dt * 12);
        currentAngle += (targetAngle - currentAngle) * step;
        beamGroup.rotation.z = currentAngle;

        // Keep hanging weights vertical under gravity
        leftHanger.plumb.rotation.z = -currentAngle;
        rightHanger.plumb.rotation.z = -currentAngle;

        // Fulcrum emerald glow at equilibrium
        if (balanced) {
          const pulse = 0.85 + 0.35 * Math.sin(elapsed * 5);
          fulcrumMat.color.setHex(0x10b981);
          fulcrumMat.emissive.setHex(0x059669);
          fulcrumMat.emissiveIntensity = 0.45 * pulse;
          apexMat.color.setHex(0x34d399);
          apexMat.emissive.setHex(0x10b981);
          apexMat.emissiveIntensity = 1.2 * pulse;
          eqLight.intensity = 2.4 * pulse;
          eqLabel.setText('Équilibre ! (M₁=M₂)', '#34d399');
        } else {
          fulcrumMat.color.setHex(0x475569);
          fulcrumMat.emissive.setHex(0x0f172a);
          fulcrumMat.emissiveIntensity = 0.15;
          apexMat.color.setHex(0x94a3b8);
          apexMat.emissive.setHex(0xf59e0b);
          apexMat.emissiveIntensity = 0.18;
          eqLight.intensity = 0;
          eqLabel.setText(diff > 0 ? 'Bascule droite ↻' : 'Bascule gauche ↺', '#fbbf24');
        }

        // Update world-space force vectors & live labels
        beamGroup.updateMatrixWorld();
        leftWorld.set(x1, isReal ? 0.15 : -0.1, 0.34).applyMatrix4(beamGroup.matrixWorld);
        rightWorld.set(x2, -0.1, 0.34).applyMatrix4(beamGroup.matrixWorld);

        const len1 = THREE.MathUtils.clamp(0.38 + F1 * 0.042, 0.4, 1.28);
        const len2 = THREE.MathUtils.clamp(0.38 + F2 * 0.042, 0.4, 1.28);
        f1Arrow.setVector(leftWorld, downDir, len1);
        f2Arrow.setVector(rightWorld, downDir, len2);

        m1Label.setText(`M₁ = ${M1.toFixed(1)} N·m`, balanced ? '#34d399' : '#fbbf24');
        m2Label.setText(`M₂ = ${M2.toFixed(1)} N·m`, balanced ? '#34d399' : '#38bdf8');
        m1Label.sprite.position.set(Math.min(x1, -1.65), pivotY + (isReal ? 1.25 : 0.78), 0);
        m2Label.sprite.position.set(Math.max(x2, 1.65), pivotY + 0.78, 0);

        f1Tag.setText(isReal ? `Rocher ${F1.toFixed(0)} N` : `F₁ = ${F1.toFixed(0)} N`, '#fcd34d');
        f2Tag.setText(`F₂ = ${F2.toFixed(0)} N`, '#7dd3fc');
        f1Tag.sprite.position.set(leftWorld.x, Math.max(0.48, leftWorld.y - len1 - 0.16), 0.34);
        f2Tag.sprite.position.set(rightWorld.x, Math.max(0.48, rightWorld.y - len2 - 0.16), 0.34);
      },
      dispose: () => disposeScene(scene),
    };
  }

  // ============================================================================
  // 2. COMBUSTION REACTION (combustion-reaction) — Bec Bunsen & Eau de chaux
  // ============================================================================
  if (labId === 'combustion-reaction') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(9.4, 4.5));

    // Ceramic heat-proof pad under Bunsen burner
    const pad = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.05, 1.8),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.85, metalness: 0.1 })
    );
    pad.position.set(-1.15, 0.185, 0);
    pad.receiveShadow = true;
    scene.add(pad);

    // Realistic 3D Bunsen Burner at (-1.15, 0.21, 0)
    const burnerX = -1.15;
    const burnerGroup = new THREE.Group();
    burnerGroup.position.set(burnerX, 0.21, 0);
    scene.add(burnerGroup);

    const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
    const brushedDarkTex = createBrushedMetalTexture('#334155');

    const castIronMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: brushedDarkTex,
      metalness: 0.78,
      roughness: 0.34,
    });
    const brassMat = new THREE.MeshPhysicalMaterial({
      color: 0xd97706,
      metalness: 0.9,
      roughness: 0.18,
      clearcoat: 0.85,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: brushedMetalTex,
      metalness: 0.88,
      roughness: 0.2,
    });

    const burnerShadow = createSoftContactShadow(0.85, 0.45);
    burnerShadow.position.set(burnerX, 0.214, 0);
    const bottleShadow = createSoftContactShadow(0.55, 0.42);
    bottleShadow.position.set(-2.65, 0.165, -0.35);
    scene.add(burnerShadow, bottleShadow);

    // Heavy stepped circular base
    const baseBot = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.64, 0.14, 28), castIronMat);
    baseBot.position.y = 0.07;
    baseBot.castShadow = true;
    const baseMid = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.44, 0.16, 24), castIronMat);
    baseMid.position.y = 0.22;
    burnerGroup.add(baseBot, baseMid);

    // Side gas inlet barb + flexible gas supply hose to valve
    const inletNozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.42, 12), brassMat);
    inletNozzle.rotation.z = Math.PI / 2;
    inletNozzle.position.set(-0.34, 0.24, 0);
    burnerGroup.add(inletNozzle);

    // Butane cylinder + gas valve positioned close to the burner on the left of the bench
    const bottleX = -2.65;
    const bottleZ = -0.35;
    const butaneMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, metalness: 0.45, roughness: 0.35 });
    const bottleBody = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.82, 24), butaneMat);
    bottleBody.position.set(bottleX, 0.58, bottleZ);
    bottleBody.castShadow = true;
    const bottleDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      butaneMat
    );
    bottleDome.position.set(bottleX, 0.99, bottleZ);
    const bottleCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.16, 18, 1, true), steelMat);
    bottleCollar.position.set(bottleX, 1.28, bottleZ);
    const gasTap = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.22, 14), brassMat);
    gasTap.position.set(bottleX, 1.36, bottleZ);
    const valveHandle = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.055, 0.08),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.4 })
    );
    valveHandle.position.set(bottleX, 1.5, bottleZ);
    scene.add(bottleBody, bottleDome, bottleCollar, gasTap, valveHandle);

    scene.add(
      createWire(
        [
          [bottleX + 0.06, 1.36, bottleZ],
          [bottleX + 0.42, 0.72, -0.28],
          [-1.95, 0.32, -0.14],
          [burnerX - 0.52, 0.45, 0],
        ],
        0xf97316,
        0.042
      )
    );

    // Vertical burner chimney
    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.115, 1.38, 22), steelMat);
    chimney.position.y = 0.96;
    chimney.castShadow = true;
    const topRim = new THREE.Mesh(new THREE.CylinderGeometry(0.132, 0.125, 0.08, 22), brassMat);
    topRim.position.y = 1.66;
    burnerGroup.add(chimney, topRim);

    // Fixed dark air-intake port on the chimney base
    const airHoleMat = new THREE.MeshBasicMaterial({ color: 0x050810 });
    const airHoleFront = new THREE.Mesh(new THREE.CylinderGeometry(0.118, 0.118, 0.16, 16, 1, true, -0.45, 0.9), airHoleMat);
    airHoleFront.position.y = 0.46;
    burnerGroup.add(airHoleFront);

    // Rotating air collar (virole d'air) with cutaway port that rotates open/shut with `air`
    const airCollar = new THREE.Group();
    airCollar.position.y = 0.46;
    const collarSleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.145, 0.26, 24, 1, true, 0.45, Math.PI * 2 - 0.9),
      new THREE.MeshStandardMaterial({
        color: 0xd97706,
        metalness: 0.82,
        roughness: 0.26,
        side: THREE.DoubleSide,
      })
    );
    const collarRingTop = new THREE.Mesh(new THREE.TorusGeometry(0.145, 0.018, 8, 24), brassMat);
    collarRingTop.rotation.x = Math.PI / 2;
    collarRingTop.position.y = 0.13;
    const collarRingBot = collarRingTop.clone();
    collarRingBot.position.y = -0.13;
    // Small grip tab on collar so rotation is clearly visible
    const collarTab = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.12, 0.1), castIronMat);
    collarTab.position.set(0.16, 0, 0);
    airCollar.add(collarSleeve, collarRingTop, collarRingBot, collarTab);
    burnerGroup.add(airCollar);

    // Volumetric GLSL Shader 3D Flame (inner bright core + outer flickering envelope)
    const flameGroup = new THREE.Group();
    flameGroup.position.set(burnerX, 1.9, 0);
    scene.add(flameGroup);

    // Teardrop lathe profile for realistic smooth flame shape
    const makeFlameGeo = (maxR: number, height: number) => {
      const pts: THREE.Vector2[] = [];
      for (let i = 0; i <= 16; i++) {
        const t = i / 16;
        const r = maxR * Math.sin(Math.pow(t, 0.55) * Math.PI) * (1 - 0.35 * t);
        pts.push(new THREE.Vector2(Math.max(0.002, r), t * height));
      }
      return new THREE.LatheGeometry(pts, 24);
    };

    const flameMat = createFlameShaderMaterial();
    const innerFlame = new THREE.Mesh(makeFlameGeo(0.11, 0.58), flameMat);
    flameGroup.add(innerFlame);

    const outerFlame = new THREE.Mesh(makeFlameGeo(0.2, 1.22), flameMat);
    flameGroup.add(outerFlame);

    const flameLight = new THREE.PointLight(0x38bdf8, 2.2, 7.5);
    flameLight.position.set(burnerX, 2.5, 0.35);
    scene.add(flameLight);

    // Rising soot particles (carbon C) visible during incomplete combustion
    interface SootParticle {
      mesh: THREE.Mesh;
      phase: number;
      driftX: number;
      driftZ: number;
      speed: number;
    }
    const sootMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.9,
      transparent: true,
      opacity: 0.72,
    });
    const sootGeo = new THREE.DodecahedronGeometry(0.065, 0);
    const sootParticles: SootParticle[] = [];
    for (let i = 0; i < 32; i++) {
      const mesh = new THREE.Mesh(sootGeo, sootMat);
      mesh.visible = false;
      scene.add(mesh);
      sootParticles.push({
        mesh,
        phase: i / 32,
        driftX: (Math.sin(i * 4.7) * 0.22),
        driftZ: (Math.cos(i * 3.1) * 0.22),
        speed: 0.38 + (i % 5) * 0.06,
      });
    }

    // Limewater Beaker (Eau de chaux -> CaCO3 milky white) + Inverted Funnel Collector
    const beakerX = 1.95;
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);

    // Inverted funnel suspended above flame collecting CO2 gas
    const funnel = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.56, 22, 1, true), glassMat);
    funnel.position.set(burnerX, 3.55, 0);
    scene.add(funnel);

    // Bent glass delivery tube from funnel into limewater beaker
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(burnerX, 3.82, 0),
      new THREE.Vector3(burnerX, 4.18, 0),
      new THREE.Vector3(0.45, 4.18, 0),
      new THREE.Vector3(beakerX - 0.14, 3.92, 0),
      new THREE.Vector3(beakerX - 0.14, 0.45, 0),
    ]);
    const deliveryTube = new THREE.Mesh(
      new THREE.TubeGeometry(tubeCurve, 44, 0.036, 10, false),
      glassMat
    );
    scene.add(deliveryTube);

    // Beaker wall, base, realistic translucent liquid + shimmering top surface + meniscus
    const beaker = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.62, 1.38, 28, 1, true), glassMat);
    beaker.position.set(beakerX, 0.87, 0);
    beaker.castShadow = true;
    const beakerBot = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.62, 0.04, 28), glassMat);
    beakerBot.position.set(beakerX, 0.18, 0);
    const beakerShadow = createSoftContactShadow(0.85, 0.45);
    beakerShadow.position.set(beakerX, 0.165, 0);
    scene.add(beaker, beakerBot, beakerShadow);

    const limeMat = createRealisticWaterMaterial(0xdbeafe, 0.52);
    const limeLiquid = new THREE.Mesh(new THREE.CylinderGeometry(0.61, 0.58, 0.82, 26), limeMat);
    limeLiquid.position.set(beakerX, 0.61, 0);
    scene.add(limeLiquid);

    const limeSurfaceMat = createWaterWaveShaderMaterial({
      mode: 2,
      deepColor: 0xbae6fd,
      shallowColor: 0xf8fafc,
      opacity: 0.74,
    });
    limeSurfaceMat.uniforms.uAmplitude.value = 0.018;
    const limeSurface = new THREE.Mesh(new THREE.CircleGeometry(0.605, 28), limeSurfaceMat);
    limeSurface.rotation.x = -Math.PI / 2;
    limeSurface.position.set(beakerX, 1.022, 0);
    scene.add(limeSurface);

    const limeMeniscus = new THREE.Mesh(
      new THREE.TorusGeometry(0.595, 0.016, 10, 32),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.65,
        roughness: 0.06,
        clearcoat: 1.0,
      })
    );
    limeMeniscus.rotation.x = Math.PI / 2;
    limeMeniscus.position.set(beakerX, 1.032, 0);
    scene.add(limeMeniscus);

    // Gas bubbles inside limewater beaker
    const bubbleGeo = new THREE.SphereGeometry(0.034, 10, 10);
    const bubbleMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: 0.8 });
    const limeBubbles: { mesh: THREE.Mesh; offset: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      scene.add(m);
      limeBubbles.push({ mesh: m, offset: i / 12 });
    }

    // Real mode: Stylized domestic water heater (chauffe-eau) + Wall CO Alarm detector
    let alarmLedMat: THREE.MeshStandardMaterial | null = null;
    let alarmLight: THREE.PointLight | null = null;
    let alarmBanner: { sprite: THREE.Sprite; setText: (t: string, c?: string) => void } | null = null;

    if (isReal) {
      const wall = new THREE.Mesh(
        new THREE.BoxGeometry(7.2, 4.3, 0.18),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.8 })
      );
      wall.position.set(0.3, 2.3, -1.65);
      wall.receiveShadow = true;
      scene.add(wall);

      // Stylized wall-mounted gas water heater behind burner
      const heaterBody = new THREE.Mesh(
        new THREE.BoxGeometry(1.65, 2.25, 0.72),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35, metalness: 0.25 })
      );
      heaterBody.position.set(-1.15, 2.55, -1.22);
      scene.add(heaterBody);

      const fluePipe = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.85, 16),
        steelMat
      );
      fluePipe.position.set(-1.15, 4.05, -1.22);
      scene.add(fluePipe);

      const viewWindow = new THREE.Mesh(
        new THREE.BoxGeometry(0.62, 0.32, 0.05),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.2, metalness: 0.6 })
      );
      viewWindow.position.set(-1.15, 2.35, -0.84);
      scene.add(viewWindow);

      const heaterLabel = createTextSprite('Chauffe-eau gaz', '#cbd5e1');
      heaterLabel.scale.set(1.75, 0.36, 1);
      heaterLabel.position.set(-1.15, 4.35, -0.75);
      scene.add(heaterLabel);

      // Wall CO Alarm detector box
      const alarmBox = new THREE.Mesh(
        new THREE.BoxGeometry(0.88, 0.62, 0.22),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35 })
      );
      alarmBox.position.set(2.25, 3.25, -1.45);
      scene.add(alarmBox);

      alarmLedMat = new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x22c55e,
        emissiveIntensity: 1.0,
      });
      const alarmLed = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), alarmLedMat);
      alarmLed.position.set(2.25, 3.25, -1.31);
      scene.add(alarmLed);

      alarmLight = new THREE.PointLight(0xef4444, 0, 5.5);
      alarmLight.position.set(2.25, 3.25, -0.9);
      scene.add(alarmLight);

      alarmBanner = createDynamicLabel('Détecteur CO : OK', '#34d399');
      alarmBanner.sprite.scale.set(2.15, 0.4, 1);
      alarmBanner.sprite.position.set(2.25, 3.88, -1.3);
      scene.add(alarmBanner.sprite);
    }

    // Live status labels
    const statusLabel = createDynamicLabel('Combustion complète', '#38bdf8');
    statusLabel.sprite.scale.set(2.45, 0.44, 1);
    statusLabel.sprite.position.set(0.35, 4.88, 0);
    scene.add(statusLabel.sprite);

    const collarLabel = createDynamicLabel('Virole : Ouverte', '#7dd3fc');
    collarLabel.sprite.scale.set(1.75, 0.34, 1);
    collarLabel.sprite.position.set(burnerX - 1.55, 1.95, 0.25);
    scene.add(collarLabel.sprite);

    const limeLabel = createDynamicLabel('Eau de chaux (CaCO₃)', '#e2e8f0');
    limeLabel.sprite.scale.set(2.05, 0.36, 1);
    limeLabel.sprite.position.set(beakerX, 2.02, 0);
    scene.add(limeLabel.sprite);

    const colCompleteOuter = new THREE.Color(0x2563eb);
    const colIncompOuter = new THREE.Color(0xf97316);
    const colClearLime = new THREE.Color(0xdbeafe);
    const colMilkyLime = new THREE.Color(0xf8fafc);

    let turbidity = 0.25;
    let smoothRatio = 1.0;

    return {
      scene,
      cameraPos: [-0.1, 3.6, 10.6] as [number, number, number],
      targetPos: [-0.1, 2.15, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const air = params.air ?? 50;
        const fuel = params.fuel ?? 2;
        const r = air / Math.max(18 * fuel, 0.01);
        const isComplete = r >= 1;
        const incompleteness = THREE.MathUtils.clamp(1 - r, 0, 1);

        // Rotate air collar smoothly according to `air`
        const airOpenFrac = THREE.MathUtils.clamp(air / 100, 0, 1);
        airCollar.rotation.y = (1 - airOpenFrac) * Math.PI * 0.78;
        valveHandle.rotation.y = THREE.MathUtils.clamp(fuel / 5, 0, 1) * (Math.PI / 2);

        collarLabel.setText(
          `Virole : ${Math.round(airOpenFrac * 100)}% air`,
          isComplete ? '#7dd3fc' : '#fca5a5'
        );

        // Volumetric GLSL flame shader uniforms + organic scale & light flicker
        const targetRatio = THREE.MathUtils.clamp(1 - (1 - r) / 0.45, 0, 1);
        smoothRatio += (targetRatio - smoothRatio) * Math.min(1, Math.max(dt, 0.016) * 8);
        flameMat.uniforms.uTime.value = elapsed;
        flameMat.uniforms.uComplete.value = smoothRatio;

        const fuelScale = THREE.MathUtils.clamp(0.45 + fuel * 0.24, 0.35, 1.55);
        const flick1 = 1 + 0.07 * Math.sin(elapsed * 19) + 0.04 * Math.cos(elapsed * 31);
        const flick2 = 1 + 0.08 * Math.sin(elapsed * 14 + 1.1) + 0.05 * Math.sin(elapsed * 26);

        const outerHeightScale = fuelScale * (1 + incompleteness * 0.65) * flick2;
        const outerWidthScale = fuelScale * (0.88 + incompleteness * 0.42) * (1 + 0.04 * Math.cos(elapsed * 17));
        outerFlame.scale.set(outerWidthScale, outerHeightScale, outerWidthScale);
        outerFlame.rotation.z = Math.sin(elapsed * 11) * (0.03 + incompleteness * 0.08);

        const innerHeightScale = fuelScale * (0.95 - incompleteness * 0.22) * flick1;
        innerFlame.scale.set(fuelScale * 0.85, innerHeightScale, fuelScale * 0.85);
        innerFlame.rotation.z = outerFlame.rotation.z * 0.5;

        const blend = 1 - smoothRatio;
        flameLight.color.copy(colCompleteOuter).lerp(colIncompOuter, blend);
        flameLight.intensity = (1.85 + fuelScale * 0.95 + blend * 0.45) * flick1;

        // Rising soot particles during incomplete combustion
        sootMat.opacity = THREE.MathUtils.clamp(incompleteness * 0.85, 0, 0.72);
        sootParticles.forEach((p, idx) => {
          if (isComplete) {
            p.mesh.visible = false;
            return;
          }
          const densityCutoff = Math.max(6, Math.round(incompleteness * sootParticles.length));
          if (idx >= densityCutoff) {
            p.mesh.visible = false;
            return;
          }
          p.mesh.visible = true;
          if (playing) {
            p.phase = (p.phase + dt * p.speed) % 1;
          }
          const rise = p.phase * 1.95;
          p.mesh.position.set(
            burnerX + p.driftX * (0.4 + p.phase * 1.4) + Math.sin(elapsed * 4 + idx) * 0.04,
            2.65 + fuelScale * 0.45 + rise,
            p.driftZ * (0.4 + p.phase * 1.4)
          );
          const sc = 0.55 + p.phase * 1.15;
          p.mesh.scale.set(sc, sc, sc);
          p.mesh.rotation.y = elapsed * 2 + idx;
        });

        // Limewater progressive CaCO3 white turbidity + shimmering liquid surface + rising CO2 bubbles
        limeSurfaceMat.uniforms.uTime.value = elapsed;
        limeSurfaceMat.uniforms.uAmplitude.value = fuel > 0.05 ? 0.022 : 0.008;
        if (playing && fuel > 0.05) {
          turbidity = Math.min(1, turbidity + dt * 0.14 * Math.min(fuel, 3));
        }
        limeMat.color.copy(colClearLime).lerp(colMilkyLime, turbidity);
        limeMat.opacity = 0.48 + turbidity * 0.46;
        limeMat.roughness = 0.05 + turbidity * 0.36;
        limeLabel.setText(
          turbidity > 0.55 ? 'Trouble : CaCO₃' : 'Eau de chaux',
          turbidity > 0.55 ? '#f8fafc' : '#bae6fd'
        );

        limeBubbles.forEach((b, idx) => {
          const u = (elapsed * (0.45 + fuel * 0.15) + b.offset) % 1;
          b.mesh.visible = fuel > 0.05;
          b.mesh.position.set(
            beakerX - 0.14 + Math.sin(u * 8 + idx) * 0.12,
            0.3 + u * 0.68,
            Math.cos(u * 6 + idx) * 0.1
          );
        });

        // Danger CO warning vs Complete blue flame status
        if (!isComplete) {
          const flash = Math.sin(elapsed * 8) > 0;
          statusLabel.setText('⚠ DANGER CO !', flash ? '#ef4444' : '#fca5a5');
          if (alarmLedMat && alarmLight && alarmBanner) {
            alarmLedMat.color.setHex(0xef4444);
            alarmLedMat.emissive.setHex(0xef4444);
            alarmLedMat.emissiveIntensity = flash ? 2.4 : 0.4;
            alarmLight.intensity = flash ? 3.2 : 0.3;
            alarmBanner.setText('⚠ ALARME CO !', '#ef4444');
          }
        } else {
          statusLabel.setText(`Complète (r = ${r.toFixed(2)})`, '#38bdf8');
          if (alarmLedMat && alarmLight && alarmBanner) {
            alarmLedMat.color.setHex(0x22c55e);
            alarmLedMat.emissive.setHex(0x22c55e);
            alarmLedMat.emissiveIntensity = 1.1;
            alarmLight.intensity = 0;
            alarmBanner.setText('Détecteur CO : OK', '#34d399');
          }
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // ============================================================================
  // 3. WORK & KINETIC ENERGY (work-kinetic-energy) — Plan incliné + Ec / Epp
  // ============================================================================
  if (labId === 'work-kinetic-energy') {
    const scene = createBaseLabScene();
    // Translucent bench: near point B the weight vector P goes through it
    scene.add(createLabTable(10.2, 4.6, 0.4));

    const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
    const brushedDarkTex = createBrushedMetalTexture('#475569');

    const pivotB = new THREE.Vector3(0.45, 0.24, 0);

    // Hinge bracket at bottom B with brushed metallic finish & contact shadow
    const hingeBlock = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.22, 1.3),
      new THREE.MeshStandardMaterial({
        color: 0x64748b,
        map: brushedDarkTex,
        metalness: 0.82,
        roughness: 0.26,
      })
    );
    hingeBlock.position.set(pivotB.x, 0.22, 0);
    hingeBlock.castShadow = true;
    hingeBlock.receiveShadow = true;
    scene.add(hingeBlock);

    const hingeShadow = createSoftContactShadow(0.78, 0.44);
    hingeShadow.position.set(pivotB.x, 0.165, 0);
    const strutShadow = createSoftContactShadow(0.72, 0.42);
    strutShadow.position.set(-2.5, 0.165, 0);
    const energyShadow = createSoftContactShadow(1.45, 0.44);
    energyShadow.position.set(2.95, 0.165, 0);
    scene.add(hingeShadow, strutShadow, energyShadow);

    // Rotating inclined plane group hinged at B (extends toward -X so rotation.z = -alpha lifts A up-left)
    const inclineGroup = new THREE.Group();
    inclineGroup.position.copy(pivotB);
    scene.add(inclineGroup);

    const trackMat = new THREE.MeshStandardMaterial({
      color: isReal ? 0x334155 : 0x334155,
      map: isReal ? undefined : brushedDarkTex,
      roughness: 0.52,
      metalness: isReal ? 0.12 : 0.62,
    });
    const trackMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 0.12, 1.18), trackMat);
    trackMesh.castShadow = true;
    trackMesh.receiveShadow = true;
    inclineGroup.add(trackMesh);

    // Side rails / guardrails along track
    const railMat = new THREE.MeshStandardMaterial({
      color: isReal ? 0xe2e8f0 : 0x94a3b8,
      map: brushedMetalTex,
      metalness: 0.86,
      roughness: 0.22,
    });
    const frontRail = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.06), railMat);
    frontRail.position.set(0, 0.08, 0.56);
    frontRail.castShadow = true;
    frontRail.receiveShadow = true;
    const backRail = frontRail.clone();
    backRail.position.z = -0.56;
    inclineGroup.add(frontRail, backRail);

    // Dashed road stripes in Real mode
    const roadStripes: THREE.Mesh[] = [];
    if (isReal) {
      const stripeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
      for (let i = 0; i < 6; i++) {
        const st = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.01, 0.07), stripeMat);
        st.position.y = 0.065;
        inclineGroup.add(st);
        roadStripes.push(st);
      }
    }

    // Telescopic vertical support strut holding up top point A
    const strutMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      map: brushedMetalTex,
      metalness: 0.88,
      roughness: 0.2,
    });
    const strutMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.075, 1, 16), strutMat);
    strutMesh.castShadow = true;
    strutMesh.receiveShadow = true;
    scene.add(strutMesh);
    const strutFoot = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.08, 1.1),
      new THREE.MeshStandardMaterial({
        color: 0x475569,
        map: brushedDarkTex,
        metalness: 0.78,
        roughness: 0.28,
      })
    );
    strutFoot.castShadow = true;
    strutFoot.receiveShadow = true;
    scene.add(strutFoot);

    // Angle indicator arc at B
    const angleArcMat = new THREE.LineBasicMaterial({ color: 0xfbbf24 });
    const angleArc = new THREE.Line(new THREE.BufferGeometry(), angleArcMat);
    scene.add(angleArc);

    const alphaLabel = createDynamicLabel('α = 25°', '#fbbf24');
    alphaLabel.sprite.scale.set(1.3, 0.3, 1);
    scene.add(alphaLabel.sprite);

    const ptALabel = createTextSprite('A', '#34d399', 'rgba(15,23,42,0.85)');
    ptALabel.scale.set(1.2, 0.28, 1);
    const ptBLabel = createTextSprite('B', '#38bdf8', 'rgba(15,23,42,0.85)');
    ptBLabel.scale.set(1.2, 0.28, 1);
    ptBLabel.position.set(pivotB.x + 0.35, 0.65, 0.65);
    scene.add(ptALabel, ptBLabel);

    // Sliding Cart (Lab mode) OR Stylized Car (Real mode)
    const sliderGroup = new THREE.Group();
    inclineGroup.add(sliderGroup);
    const wheels: THREE.Mesh[] = [];

    if (isReal) {
      // Stylized compact car descending road slope (facing +X down the slope)
      const carBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.24, 0.56),
        new THREE.MeshStandardMaterial({ color: 0x0ea5e9, metalness: 0.55, roughness: 0.28 })
      );
      carBody.position.y = 0.22;
      carBody.castShadow = true;

      const carCabin = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.2, 0.48),
        new THREE.MeshStandardMaterial({ color: 0xbae6fd, metalness: 0.3, roughness: 0.15 })
      );
      carCabin.position.set(-0.04, 0.42, 0);

      const headlightMat = new THREE.MeshBasicMaterial({ color: 0xfef08a });
      const hl1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.12), headlightMat);
      hl1.position.set(0.46, 0.22, 0.17);
      const hl2 = hl1.clone();
      hl2.position.z = -0.17;

      const tailMat = new THREE.MeshBasicMaterial({ color: 0xef4444 });
      const tl1 = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.08, 0.12), tailMat);
      tl1.position.set(-0.46, 0.22, 0.17);
      const tl2 = tl1.clone();
      tl2.position.z = -0.17;

      sliderGroup.add(carBody, carCabin, hl1, hl2, tl1, tl2);

      const tireMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.85 });
      const wheelCoords: [number, number][] = [
        [0.27, 0.28], [0.27, -0.28], [-0.27, 0.28], [-0.27, -0.28],
      ];
      wheelCoords.forEach(([wx, wz]) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.07, 16), tireMat);
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, 0.11, wz);
        sliderGroup.add(w);
        wheels.push(w);
      });
    } else {
      // Lab wooden/metallic cart with mass plate
      const cartBody = new THREE.Mesh(
        new THREE.BoxGeometry(0.76, 0.24, 0.56),
        new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.4, roughness: 0.35 })
      );
      cartBody.position.y = 0.22;
      cartBody.castShadow = true;

      const massTop = new THREE.Mesh(
        new THREE.BoxGeometry(0.48, 0.16, 0.42),
        new THREE.MeshPhysicalMaterial({
          color: 0xeab308,
          map: brushedMetalTex,
          metalness: 0.92,
          roughness: 0.16,
          clearcoat: 0.9,
          clearcoatRoughness: 0.1,
        })
      );
      massTop.position.y = 0.42;
      massTop.castShadow = true;
      massTop.receiveShadow = true;
      sliderGroup.add(cartBody, massTop);

      const wheelMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 });
      const wheelCoords: [number, number][] = [
        [0.24, 0.27], [0.24, -0.27], [-0.24, 0.27], [-0.24, -0.27],
      ];
      wheelCoords.forEach(([wx, wz]) => {
        const w = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.06, 14), wheelMat);
        w.rotation.x = Math.PI / 2;
        w.position.set(wx, 0.095, wz);
        sliderGroup.add(w);
        wheels.push(w);
      });
    }

    // Force vectors: Weight P (red, straight down) + Friction f (orange, up the slope)
    const pArrow = createVectorArrow(0xef4444, 0.04, 0.11, 0.24);
    const fArrow = createVectorArrow(0xf97316, 0.036, 0.1, 0.22);
    scene.add(pArrow.group, fArrow.group);

    const pTag = createTextSprite('P', '#f87171', 'rgba(15,23,42,0.82)');
    pTag.scale.set(1.2, 0.28, 1);
    const fTag = createTextSprite('f', '#fb923c', 'rgba(15,23,42,0.82)');
    fTag.scale.set(1.2, 0.28, 1);
    scene.add(pTag, fTag);

    // 2 Live 3D Energy Columns on the right: Ec (blue) & Epp (green)
    const maxColH = 2.45;
    const energyBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.35, 0.14, 1.35),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.5, roughness: 0.4 })
    );
    energyBase.position.set(2.95, 0.23, 0);
    scene.add(energyBase);

    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0xcbd5e1,
      transparent: true,
      opacity: 0.2,
      roughness: 0.1,
      side: THREE.DoubleSide,
    });
    const ecShell = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, maxColH, 24, 1, true), shellMat);
    ecShell.position.set(2.45, 0.3 + maxColH / 2, 0);
    const eppShell = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, maxColH, 24, 1, true), shellMat);
    eppShell.position.set(3.45, 0.3 + maxColH / 2, 0);
    scene.add(ecShell, eppShell);

    const ecColGeo = new THREE.CylinderGeometry(0.27, 0.27, 1, 24);
    ecColGeo.translate(0, 0.5, 0);
    const ecCol = new THREE.Mesh(
      ecColGeo,
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.55,
        roughness: 0.25,
      })
    );
    ecCol.position.set(2.45, 0.3, 0);

    const eppColGeo = new THREE.CylinderGeometry(0.27, 0.27, 1, 24);
    eppColGeo.translate(0, 0.5, 0);
    const eppCol = new THREE.Mesh(
      eppColGeo,
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x15803d,
        emissiveIntensity: 0.55,
        roughness: 0.25,
      })
    );
    eppCol.position.set(3.45, 0.3, 0);
    scene.add(ecCol, eppCol);

    const ecLabel = createDynamicLabel('Ec = 0.0 J', '#38bdf8');
    ecLabel.sprite.scale.set(1.45, 0.34, 1);
    ecLabel.sprite.position.set(2.45, 3.12, 0);

    const eppLabel = createDynamicLabel('Epp = 0.0 J', '#4ade80');
    eppLabel.sprite.scale.set(1.45, 0.34, 1);
    eppLabel.sprite.position.set(3.45, 3.56, 0);

    const vbLabel = createDynamicLabel('vB = 0.00 m/s', '#fbbf24');
    vbLabel.sprite.scale.set(2.1, 0.4, 1);
    vbLabel.sprite.position.set(0.1, 4.25, 0);
    scene.add(ecLabel.sprite, eppLabel.sprite, vbLabel.sprite);

    const g = 9.81;
    let sState = 0;
    let vState = 0;
    let pauseTimer = 0;
    let lastParamAngle = -1;
    let lastParamMu = -1;
    let lastParamL = -1;
    let lastElapsed = -1;
    const worldCenter = new THREE.Vector3();
    const pOrigin = new THREE.Vector3();
    const fOrigin = new THREE.Vector3();
    const downVec = new THREE.Vector3(0, -1, 0);
    const upSlopeVec = new THREE.Vector3();
    let lastAlphaDeg = -1;

    return {
      scene,
      cameraPos: [-0.2, 3.8, 11.8] as [number, number, number],
      targetPos: [-0.2, 1.85, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const m = params.m ?? 2;
        const angleDeg = params.angle ?? 25;
        const mu = params.mu ?? 0.1;
        const L = Math.max(0.5, params.L ?? 5);

        const alpha = (angleDeg * Math.PI) / 180;
        const visL = THREE.MathUtils.clamp(2.3 + L * 0.3, 2.5, 4.9);

        // Reset cleanly at top of ramp when parameters change or simulation resets
        if (
          angleDeg !== lastParamAngle ||
          mu !== lastParamMu ||
          L !== lastParamL ||
          elapsed < lastElapsed
        ) {
          sState = 0;
          vState = 0;
          pauseTimer = 0;
          lastParamAngle = angleDeg;
          lastParamMu = mu;
          lastParamL = L;
        }
        lastElapsed = elapsed;

        // Update incline geometry & angle
        inclineGroup.rotation.z = -alpha;
        trackMesh.scale.set(visL, 1, 1);
        trackMesh.position.set(-visL / 2, 0, 0);
        frontRail.scale.set(visL, 1, 1);
        frontRail.position.x = -visL / 2;
        backRail.scale.set(visL, 1, 1);
        backRail.position.x = -visL / 2;
        trackMat.roughness = THREE.MathUtils.clamp(0.35 + mu * 0.85, 0.35, 0.98);

        if (roadStripes.length > 0) {
          roadStripes.forEach((st, i) => {
            st.position.x = -((i + 0.5) / roadStripes.length) * visL;
          });
        }

        // Support strut from tabletop to top point A
        const ax = pivotB.x - visL * Math.cos(alpha);
        const ay = pivotB.y + visL * Math.sin(alpha);
        const strutH = Math.max(0.1, ay - 0.2);
        strutMesh.scale.set(1, strutH, 1);
        strutMesh.position.set(ax + 0.14, 0.2 + strutH / 2, 0);
        strutFoot.position.set(ax + 0.14, 0.2, 0);
        strutShadow.position.x = ax + 0.14;
        ptALabel.position.set(ax, ay + 0.52, 0.62);

        // Update angle arc when angle changes
        if (Math.abs(angleDeg - lastAlphaDeg) > 0.05) {
          lastAlphaDeg = angleDeg;
          const arcPts: THREE.Vector3[] = [];
          const arcR = 1.05;
          for (let i = 0; i <= 18; i++) {
            const a = (i / 18) * alpha;
            arcPts.push(new THREE.Vector3(pivotB.x - Math.cos(a) * arcR, pivotB.y + Math.sin(a) * arcR, 0.6));
          }
          angleArc.geometry.dispose();
          angleArc.geometry = new THREE.BufferGeometry().setFromPoints(arcPts);
          alphaLabel.setText(`α = ${angleDeg.toFixed(0)}°`, '#fbbf24');
          alphaLabel.sprite.position.set(
            pivotB.x - Math.cos(alpha / 2) * 1.45,
            pivotB.y + Math.sin(alpha / 2) * 1.45,
            0.65
          );
        }

        // Step-by-step RK4 integration along the inclined plane
        const a = Math.max(0, g * (Math.sin(alpha) - mu * Math.cos(alpha)));
        const vB = Math.sqrt(2 * a * L);

        if (a <= 0.001) {
          sState = 0;
          vState = 0;
          pauseTimer = 0;
        } else if (playing && dt > 0) {
          const stepDt = Math.min(dt, 0.05);
          if (sState < L) {
            const next = stepInclinedPlaneRK4(sState, vState, angleDeg, mu, g, stepDt);
            sState = Math.min(L, next.s);
            vState = sState >= L ? vB : next.v;
          } else {
            pauseTimer += stepDt;
            if (pauseTimer >= 1.15) {
              // Clean reset back to top A of the ramp
              sState = 0;
              vState = 0;
              pauseTimer = 0;
            }
          }
        }

        const s = sState;
        const frac = s / L;
        const margin = 0.45;
        const localX = -(visL - margin) + frac * Math.max(0.2, visL - 2 * margin);
        sliderGroup.position.set(localX, 0.06, 0);

        // Subtle mass scale on slider (m in 0.5..5 kg)
        const mScale = THREE.MathUtils.clamp(0.84 + m * 0.085, 0.85, 1.3);
        sliderGroup.scale.set(1, mScale, 1);

        // Spin wheels physically as object advances
        const wheelRot = -(s / 0.1);
        wheels.forEach((w) => {
          w.rotation.y = wheelRot;
        });

        // Compute world position of object center for Weight P (in front of ramp, z > 0) and Friction f arrows
        inclineGroup.updateMatrixWorld();
        worldCenter.set(localX, 0.34, 0).applyMatrix4(inclineGroup.matrixWorld);

        const pLen = THREE.MathUtils.clamp(0.55 + m * 0.16, 0.55, 1.42);
        pOrigin.set(worldCenter.x, worldCenter.y, 0.68);
        pArrow.setVector(pOrigin, downVec, pLen);
        pTag.position.set(pOrigin.x + 0.34, pOrigin.y - pLen * 0.72, 0.74);

        const fMag = mu * m * g * Math.cos(alpha);
        if (mu > 0.005) {
          upSlopeVec.set(-Math.cos(alpha), Math.sin(alpha), 0);
          const fLen = THREE.MathUtils.clamp(0.35 + fMag * 0.045, 0.35, 1.38);
          fOrigin.set(worldCenter.x, worldCenter.y, 0.42);
          fArrow.setVector(fOrigin, upSlopeVec, fLen);
          fTag.visible = true;
          fTag.position.set(
            fOrigin.x + upSlopeVec.x * (fLen + 0.22),
            fOrigin.y + upSlopeVec.y * (fLen + 0.22) + 0.16,
            0.5
          );
        } else {
          fArrow.group.visible = false;
          fTag.visible = false;
        }

        // Real-time energy exchange: Epp vs Ec (from RK4 state vState & sState)
        const hMax = Math.max(L * Math.sin(alpha), 0.01);
        const em0 = m * g * hMax;
        const epp = m * g * (L - s) * Math.sin(alpha);
        const ec = 0.5 * m * vState * vState;

        const ecH = Math.max(0.03, (ec / em0) * maxColH);
        const eppH = Math.max(0.03, (epp / em0) * maxColH);
        ecCol.scale.set(1, ecH, 1);
        eppCol.scale.set(1, eppH, 1);

        ecLabel.setText(`Ec = ${ec.toFixed(1)} J`, '#38bdf8');
        eppLabel.setText(`Epp = ${epp.toFixed(1)} J`, '#4ade80');
        vbLabel.setText(
          a > 0.001 ? `vB = ${vB.toFixed(2)} m/s` : 'vB = 0 (Bloqué !)',
          a > 0.001 ? '#fbbf24' : '#f87171'
        );
      },
      dispose: () => disposeScene(scene),
    };
  }

  // ============================================================================
  // 4. MAGNETIC FIELD OF A SOLENOID (magnetic-field-solenoid) — 8 Boussoles 3D
  // ============================================================================
  if (labId === 'magnetic-field-solenoid') {
    const scene = createBaseLabScene();
    scene.add(createLabTable(9.8, 4.8));

    const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
    const brushedDarkTex = createBrushedMetalTexture('#475569');

    // DC Power supply at exact coordinates requested + soft contact shadow
    const gen = createRealisticGenerator([-3.1, 0.16, 0]);
    scene.add(gen.group);

    const genShadow = createSoftContactShadow(1.15, 0.45);
    genShadow.position.set(-3.1, 0.165, 0);
    scene.add(genShadow);

    const solCenterX = 1.05;
    const solY = 1.05;

    // Insulated acrylic/brushed-metal base with fixed binding posts + sliding solenoid mount
    const solBase = new THREE.Mesh(
      new THREE.BoxGeometry(4.2, 0.12, 1.3),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        map: brushedDarkTex,
        roughness: 0.42,
        metalness: 0.55,
      })
    );
    solBase.position.set(solCenterX, 0.22, 0);
    solBase.castShadow = true;
    solBase.receiveShadow = true;
    scene.add(solBase);

    const solShadow = createSoftContactShadow(2.25, 0.45);
    solShadow.position.set(solCenterX, 0.165, 0);
    scene.add(solShadow);

    // Fixed front binding posts connected to generator cables
    const leftPostPos: [number, number, number] = [solCenterX - 1.9, 0.42, 0.46];
    const rightPostPos: [number, number, number] = [solCenterX + 1.9, 0.42, 0.46];
    const postMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.85, roughness: 0.2 });
    [leftPostPos, rightPostPos].forEach(([px, py, pz]) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.28, 12), postMat);
      post.position.set(px, py - 0.06, pz);
      scene.add(post);
    });

    // Red (+) and Black (-) wires neatly routed between solenoid base and front compasses (zero overlap)
    const redPts: [number, number, number][] = [
      gen.posTerminal,
      [-2.6, 0.36, 0.88],
      [-1.55, 0.34, 0.86],
      [leftPostPos[0], 0.42, 0.68],
      leftPostPos,
    ];
    const blackPts: [number, number, number][] = [
      rightPostPos,
      [rightPostPos[0], 0.34, 0.78],
      [0.6, 0.32, 0.78],
      [-1.95, 0.34, 0.96],
      gen.negTerminal,
    ];
    scene.add(createWire(redPts, 0xef4444), createWire(blackPts, 0x1e293b));

    const feedCurve = new THREE.CatmullRomCurve3(redPts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.05, z)));
    const currArrows = createCurrentArrows(feedCurve, 6, 0xfacc15);
    scene.add(currArrows.group);

    // Solenoid assembly (transparent bobbin + flanges + dynamic copper helix)
    const solenoidGroup = new THREE.Group();
    solenoidGroup.position.set(solCenterX, solY, 0);
    scene.add(solenoidGroup);

    const bobbinMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      transparent: true,
      opacity: 0.22,
      roughness: 0.12,
      side: THREE.DoubleSide,
    });
    const bobbin = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 1, 28, 1, true), bobbinMat);
    bobbin.rotation.z = Math.PI / 2;
    solenoidGroup.add(bobbin);

    // Optional soft-iron core inside solenoid in Real mode (electromagnet)
    if (isReal) {
      const ironCore = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 2.35, 24),
        new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.82, roughness: 0.35 })
      );
      ironCore.rotation.z = Math.PI / 2;
      solenoidGroup.add(ironCore);
    }

    const flangeMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      map: brushedDarkTex,
      metalness: 0.72,
      roughness: 0.28,
    });
    const leftFlange = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.08, 28), flangeMat);
    leftFlange.rotation.z = Math.PI / 2;
    leftFlange.castShadow = true;
    leftFlange.receiveShadow = true;
    const rightFlange = leftFlange.clone();
    solenoidGroup.add(leftFlange, rightFlange);

    // Conducting brass rails along base connecting fixed posts to moving flanges
    const railL = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.03, 0.05), postMat);
    railL.position.set(0, -0.74, 0.42);
    solenoidGroup.add(railL);

    const copperMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.86,
      roughness: 0.22,
    });
    let coilMesh: THREE.Mesh | null = null;
    let lastTurns = -1;
    let lastVisLen = -1;

    const rebuildCoil = (turns: number, visLen: number) => {
      if (coilMesh) {
        solenoidGroup.remove(coilMesh);
        coilMesh.geometry.dispose();
      }
      const pts: THREE.Vector3[] = [];
      const totalSamples = Math.max(120, turns * 16);
      const radius = 0.455;
      for (let i = 0; i <= totalSamples; i++) {
        const u = i / totalSamples;
        const x = -visLen / 2 + u * visLen;
        const theta = u * turns * Math.PI * 2;
        pts.push(new THREE.Vector3(x, Math.sin(theta) * radius, Math.cos(theta) * radius));
      }
      const curve = new THREE.CatmullRomCurve3(pts);
      const geo = new THREE.TubeGeometry(curve, Math.min(480, turns * 18), 0.024, 8, false);
      coilMesh = new THREE.Mesh(geo, copperMat);
      coilMesh.castShadow = true;
      solenoidGroup.add(coilMesh);

      bobbin.scale.set(1, visLen, 1);
      leftFlange.position.x = -visLen / 2 - 0.04;
      rightFlange.position.x = visLen / 2 + 0.04;
    };

    // Pole badges N / S at the two faces of the solenoid
    const leftPoleLbl = createDynamicLabel('S', '#60a5fa');
    leftPoleLbl.sprite.scale.set(1.25, 0.28, 1);
    const rightPoleLbl = createDynamicLabel('N', '#f87171');
    rightPoleLbl.sprite.scale.set(1.25, 0.28, 1);
    scene.add(leftPoleLbl.sprite, rightPoleLbl.sprite);

    // Axial field arrow B right above/inside solenoid
    const bArrow = createVectorArrow(0x38bdf8, 0.038, 0.11, 0.25);
    scene.add(bArrow.group);

    // Build 8 realistic 3D Compasses around & along the solenoid axis!
    interface Compass3D {
      group: THREE.Group;
      needle: THREE.Group;
      currentYaw: number;
      baseOffset: [number, number]; // relative (dx, dz) around solCenterX
      isAxial: boolean;
      axialSign: number;
    }

    const createCompass = (dx: number, dz: number, isAxial: boolean, axialSign: number): Compass3D => {
      const group = new THREE.Group();
      group.position.set(solCenterX + dx, 0.2, dz);

      // Pedestal + brass housing + dark dial + soft contact shadow
      const stand = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.22, 0.14, 18),
        new THREE.MeshStandardMaterial({
          color: 0x334155,
          map: brushedDarkTex,
          metalness: 0.65,
          roughness: 0.35,
        })
      );
      stand.position.y = 0.07;
      stand.castShadow = true;
      stand.receiveShadow = true;

      const housing = new THREE.Mesh(
        new THREE.CylinderGeometry(0.3, 0.31, 0.1, 24),
        new THREE.MeshPhysicalMaterial({
          color: 0xeab308,
          map: brushedMetalTex,
          metalness: 0.9,
          roughness: 0.18,
          clearcoat: 0.85,
        })
      );
      housing.position.y = 0.18;
      housing.castShadow = true;
      housing.receiveShadow = true;

      const compShadow = createSoftContactShadow(0.38, 0.38);
      compShadow.position.y = -0.032;
      group.add(compShadow);

      const dial = new THREE.Mesh(
        new THREE.CylinderGeometry(0.265, 0.265, 0.11, 24),
        new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
      );
      dial.position.y = 0.182;

      const pin = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.08, 10),
        new THREE.MeshStandardMaterial({ color: 0xfef08a, metalness: 0.9 })
      );
      pin.position.y = 0.25;

      // Bicolor needle: North tip RED (+X), South tip BLUE (-X)
      const needle = new THREE.Group();
      needle.position.y = 0.265;

      const northHalf = new THREE.Mesh(
        new THREE.ConeGeometry(0.048, 0.22, 4),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xdc2626,
          emissiveIntensity: 0.45,
          roughness: 0.3,
        })
      );
      northHalf.rotation.z = -Math.PI / 2;
      northHalf.position.x = 0.11;

      const southHalf = new THREE.Mesh(
        new THREE.ConeGeometry(0.048, 0.22, 4),
        new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          emissive: 0x1d4ed8,
          emissiveIntensity: 0.35,
          roughness: 0.3,
        })
      );
      southHalf.rotation.z = Math.PI / 2;
      southHalf.position.x = -0.11;

      needle.add(northHalf, southHalf);
      group.add(stand, housing, dial, pin, needle);
      scene.add(group);

      return { group, needle, currentYaw: 0, baseOffset: [dx, dz], isAxial, axialSign };
    };

    // 8 Compasses: 2 along solenoid axis (clear of base), 3 along front side, 3 along back side
    const compassSpecs: [number, number, boolean, number][] = [
      [-2.42, 0, true, -1],
      [2.42, 0, true, 1],
      [-1.15, 1.38, false, 0],
      [0, 1.48, false, 0],
      [1.15, 1.38, false, 0],
      [-1.15, -1.38, false, 0],
      [0, -1.48, false, 0],
      [1.15, -1.38, false, 0],
    ];
    const compasses: Compass3D[] = compassSpecs.map(([dx, dz, isAx, sign]) =>
      createCompass(dx, dz, isAx, sign)
    );

    // Real mode: Ferromagnetic steel piece pulled toward electromagnet on the right!
    let metalPiece: THREE.Group | null = null;
    let attractLabel: { sprite: THREE.Sprite; setText: (t: string, c?: string) => void } | null = null;
    let metalX = solCenterX + 2.85;
    if (isReal) {
      metalPiece = new THREE.Group();
      const steelBlock = new THREE.Mesh(
        new THREE.BoxGeometry(0.56, 0.56, 0.56),
        new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.25 })
      );
      steelBlock.castShadow = true;
      const boltRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.16, 0.035, 10, 18),
        new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.9, roughness: 0.2 })
      );
      boltRing.position.set(0.32, 0, 0);
      metalPiece.add(steelBlock, boltRing);
      metalPiece.position.set(metalX, solY, 0);
      scene.add(metalPiece);

      // Small support rail under attracted metal piece
      const slideRail = new THREE.Mesh(
        new THREE.BoxGeometry(1.8, 0.08, 0.55),
        new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.6 })
      );
      slideRail.position.set(solCenterX + 2.65, solY - 0.34, 0);
      scene.add(slideRail);

      attractLabel = createDynamicLabel('Pièce en fer (libre)', '#94a3b8');
      attractLabel.sprite.scale.set(1.9, 0.34, 1);
      attractLabel.sprite.position.set(solCenterX + 2.65, solY + 0.72, 0);
      scene.add(attractLabel.sprite);
    }

    // Live B & I labels
    const bLabel = createDynamicLabel('B = 0.00 mT', '#38bdf8');
    bLabel.sprite.scale.set(1.95, 0.4, 1);
    bLabel.sprite.position.set(solCenterX, 2.48, 0);

    const iLabel = createDynamicLabel('I = 2.0 A', '#facc15');
    iLabel.sprite.scale.set(1.45, 0.34, 1);
    iLabel.sprite.position.set(-3.1, 1.62, 0);
    scene.add(bLabel.sprite, iLabel.sprite);

    let currPhase = 0;
    const bOrigin = new THREE.Vector3();
    const bDir = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0, 5.4, 9.4] as [number, number, number],
      targetPos: [0.35, 0.85, 0] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const I = params.I ?? 2;
        const N = params.N ?? 500;
        const L = params.L ?? 0.3;

        // Support L in meters (0.1..1.0) or cm (> 2)
        const Lm = L > 2 ? L / 100 : Math.max(L, 0.05);
        const mu0 = 4 * Math.PI * 1e-7;
        const B_mT = mu0 * (N / Lm) * Math.abs(I) * 1000;

        const visLen = THREE.MathUtils.clamp(1.15 + (Lm - 0.1) * 3.8, 1.25, 3.25);
        const turns = Math.round(THREE.MathUtils.clamp(6 + N / 35, 8, 34));
        if (turns !== lastTurns || Math.abs(visLen - lastVisLen) > 0.02) {
          lastTurns = turns;
          lastVisLen = visLen;
          rebuildCoil(turns, visLen);
        }

        gen.setVoltage(Math.abs(I), 'A');
        iLabel.setText(`I = ${I >= 0 ? '+' : ''}${I.toFixed(1)} A`, I === 0 ? '#94a3b8' : '#facc15');
        bLabel.setText(`B = ${B_mT.toFixed(2)} mT`, Math.abs(I) > 0.05 ? '#38bdf8' : '#94a3b8');

        // Animate conventional current arrows along cable (reverses with sign of I)
        const hasCurrent = Math.abs(I) > 0.05;
        const sign = I >= 0 ? 1 : -1;
        if (playing && hasCurrent) {
          currPhase = (currPhase + dt * sign * (0.25 + Math.abs(I) * 0.09) + 1) % 1;
        }
        currArrows.update(currPhase, hasCurrent, I < 0);

        // Pole faces swap when I reverses sign
        const halfL = visLen / 2;
        leftPoleLbl.sprite.position.set(solCenterX - halfL - 0.15, solY + 0.85, 0);
        rightPoleLbl.sprite.position.set(solCenterX + halfL + 0.15, solY + 0.85, 0);
        leftPoleLbl.sprite.visible = hasCurrent;
        rightPoleLbl.sprite.visible = hasCurrent;
        if (hasCurrent) {
          leftPoleLbl.setText(sign > 0 ? 'S' : 'N', sign > 0 ? '#60a5fa' : '#f87171');
          rightPoleLbl.setText(sign > 0 ? 'N' : 'S', sign > 0 ? '#f87171' : '#60a5fa');
        }

        // Axial B vector arrow above solenoid
        if (hasCurrent) {
          const arrowLen = THREE.MathUtils.clamp(0.75 + B_mT * 0.09, 0.75, 2.2);
          bOrigin.set(solCenterX - sign * (arrowLen / 2), solY + 0.78, 0);
          bDir.set(sign, 0, 0);
          bArrow.setVector(bOrigin, bDir, arrowLen);
        } else {
          bArrow.group.visible = false;
        }

        // Orient all 8 3D compasses using exact two-pole finite solenoid field!
        // When I > 0: North pole at +halfL, South pole at -halfL -> field exits +halfL (+X), loops back (-X) on sides, enters -halfL (+X).
        // When I < 0: flips 180° everywhere!
        const xN = sign * halfL;
        const xS = -sign * halfL;

        compasses.forEach((c) => {
          let rx = c.baseOffset[0];
          const rz = c.baseOffset[1];
          if (c.isAxial) {
            rx = c.axialSign * Math.max(halfL + 0.72, 2.42);
            c.group.position.x = solCenterX + rx;
          }

          let targetYaw = Math.PI / 2; // Weak terrestrial background north (-Z) when I = 0
          if (hasCurrent) {
            const dxN = rx - xN;
            const dN3 = Math.pow(dxN * dxN + rz * rz + 0.06, 1.5);
            const dxS = rx - xS;
            const dS3 = Math.pow(dxS * dxS + rz * rz + 0.06, 1.5);
            const bx = dxN / dN3 - dxS / dS3;
            const bz = rz / dN3 - rz / dS3;
            // Local needle +X maps to (cos yaw, 0, -sin yaw) -> yaw = atan2(-bz, bx)
            targetYaw = Math.atan2(-bz, bx);
          }

          let delta = targetYaw - c.currentYaw;
          while (delta > Math.PI) delta -= Math.PI * 2;
          while (delta < -Math.PI) delta += Math.PI * 2;
          c.currentYaw += delta * Math.min(1, dt * 8.5);
          c.needle.rotation.y = c.currentYaw;
        });

        // Real mode: Electromagnet pulls ferromagnetic steel block toward right face!
        if (metalPiece && attractLabel) {
          const restX = solCenterX + halfL + 1.85;
          const contactX = solCenterX + halfL + 0.72;
          const pullFrac = hasCurrent ? THREE.MathUtils.clamp(B_mT / 15, 0, 1) : 0;
          const targetX = THREE.MathUtils.lerp(restX, contactX, pullFrac);
          metalX += (targetX - metalX) * Math.min(1, dt * 6);
          metalPiece.position.x = metalX;
          attractLabel.sprite.position.x = metalX;
          attractLabel.setText(
            pullFrac > 0.65 ? 'Pièce attirée !' : pullFrac > 0.1 ? 'Fer attiré →' : 'Fer (libre)',
            pullFrac > 0.65 ? '#34d399' : '#cbd5e1'
          );
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // ============================================================================
  // 5. KEPLER & SATELLITES (kepler-satellites) — Espace 3D + Terre + Satellite
  // ============================================================================
  if (labId === 'kepler-satellites') {
    // Dedicated deep-space scene (NO lab benchtop, NO grid, NO fog!)
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x030712);

    // Subtle sunlight + cool earthshine ambient light
    const sunLight = new THREE.DirectionalLight(0xfffbeb, 2.15);
    sunLight.position.set(14, 7, 10);
    scene.add(sunLight);

    const fillLight = new THREE.HemisphereLight(0x93c5fd, 0x0f172a, 0.72);
    scene.add(fillLight);

    // Multi-star deep-space starfield (2 layered glowing circular sprite fields)
    const starTex = createStarSpriteTexture();
    const buildStarLayer = (count: number, minR: number, maxR: number, size: number, opacity: number, seedOffset: number) => {
      const positions = new Float32Array(count * 3);
      const colors = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const idx = i + seedOffset;
        const u = ((idx * 2654435761) % 10000) / 10000;
        const v = ((idx * 1597334677) % 10000) / 10000;
        const w = ((idx * 3812015801) % 10000) / 10000;
        const theta = u * Math.PI * 2;
        const phi = Math.acos(2 * v - 1);
        const r = minR + w * (maxR - minR);
        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

        const tint =
          i % 6 === 0
            ? [0.68, 0.86, 1.0]
            : i % 9 === 0
              ? [1.0, 0.88, 0.68]
              : i % 13 === 0
                ? [0.85, 0.78, 1.0]
                : [0.96, 0.98, 1.0];
        colors[i * 3] = tint[0];
        colors[i * 3 + 1] = tint[1];
        colors[i * 3 + 2] = tint[2];
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      return new THREE.Points(
        geo,
        new THREE.PointsMaterial({
          size,
          map: starTex,
          vertexColors: true,
          transparent: true,
          opacity,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
          sizeAttenuation: true,
        })
      );
    };
    const deepStars = buildStarLayer(1100, 28, 62, 0.24, 0.82, 1);
    const brightStars = buildStarLayer(180, 22, 42, 0.52, 0.95, 4201);
    scene.add(deepStars, brightStars);

    // Procedurally textured 3D Earth Globe with specular ocean sheen + Fresnel atmospheric halo
    const earthR = 1.65;
    const earthTex = createEarthTexture();
    const earthGroup = new THREE.Group();
    scene.add(earthGroup);

    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(earthR, 56, 40),
      new THREE.MeshPhysicalMaterial({
        map: earthTex,
        roughness: 0.52,
        metalness: 0.08,
        clearcoat: 0.42,
        clearcoatRoughness: 0.35,
      })
    );
    earthGroup.add(earthMesh);

    // Equatorial ground-station reference beacon on Earth's surface (visualizes GEO lock!)
    const groundBeacon = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0x34d399 })
    );
    groundBeacon.position.set(earthR + 0.02, 0, 0);
    earthGroup.add(groundBeacon);

    // Realistic Fresnel atmospheric glow halo (inner Rayleigh sky rim + soft outer corona)
    const atmoInner = new THREE.Mesh(
      new THREE.SphereGeometry(earthR * 1.075, 48, 36),
      createAtmosphereHaloMaterial(0x38bdf8, 1.35)
    );
    const atmoOuter = new THREE.Mesh(
      new THREE.SphereGeometry(earthR * 1.18, 40, 32),
      createAtmosphereHaloMaterial(0x0ea5e9, 0.55)
    );
    scene.add(atmoInner, atmoOuter);

    // Glowing volumetric orbital ellipse/ring (Torus + additive beam shader)
    const orbitGlowMat = createGlowingBeamMaterial(0x38bdf8, 0.78);
    const orbitRing = new THREE.Mesh(new THREE.TorusGeometry(1, 0.018, 12, 128), orbitGlowMat);
    orbitRing.rotation.x = Math.PI / 2;
    scene.add(orbitRing);

    // Real mode: Geostationary reference ring (glows emerald when T in [23.5, 24.5] h!)
    const geoOrbitR = earthR + 0.35 + 3.65; // Matches h = 35786 km mapping
    let geoRingMat: THREE.MeshStandardMaterial | null = null;
    let geoLabel: { sprite: THREE.Sprite; setText: (t: string, c?: string) => void } | null = null;
    let geoLinkLine: THREE.Line | null = null;

    if (isReal) {
      geoRingMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        emissive: 0x334155,
        emissiveIntensity: 0.35,
        transparent: true,
        opacity: 0.55,
        roughness: 0.3,
      });
      const geoRing = new THREE.Mesh(new THREE.TorusGeometry(geoOrbitR, 0.036, 12, 96), geoRingMat);
      geoRing.rotation.x = Math.PI / 2;
      scene.add(geoRing);

      geoLabel = createDynamicLabel('Orbite GÉO (24 h)', '#94a3b8');
      geoLabel.sprite.scale.set(2.55, 0.42, 1);
      geoLabel.sprite.position.set(geoOrbitR * 0.72, 0.45, -geoOrbitR * 0.72);
      scene.add(geoLabel.sprite);

      geoLinkLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]),
        new THREE.LineBasicMaterial({ color: 0x34d399, transparent: true, opacity: 0.85 })
      );
      geoLinkLine.visible = false;
      scene.add(geoLinkLine);
    }

    // Detailed Low-Poly 3D Satellite (Golden body + 2 large blue solar panels — Mohammed VI-A / Géo)
    const satGroup = new THREE.Group();
    scene.add(satGroup);

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      metalness: 0.86,
      roughness: 0.24,
    });
    const satBody = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.42, 8), goldMat);
    satBody.rotation.x = Math.PI / 2;
    satGroup.add(satBody);

    // Earth-facing optical payload / parabolic dish (+Z points toward Earth via lookAt(0,0,0))
    const dishMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.75, roughness: 0.25 });
    const dish = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.14, 16, 1, true), dishMat);
    dish.rotation.x = -Math.PI / 2;
    dish.position.z = 0.27;
    const lens = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.14, 14),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.9, roughness: 0.1 })
    );
    lens.rotation.x = Math.PI / 2;
    lens.position.set(0, -0.06, 0.24);
    satGroup.add(dish, lens);

    // Two large blue photovoltaic solar wings along ±X
    const solarTex = createSolarPanelTexture();
    const solarMat = new THREE.MeshStandardMaterial({
      map: solarTex,
      metalness: 0.45,
      roughness: 0.22,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.22,
    });
    const frameMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.8, roughness: 0.25 });

    [-1, 1].forEach((side) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.28, 8), frameMat);
      strut.rotation.z = Math.PI / 2;
      strut.position.x = side * 0.28;

      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.42, 0.03), solarMat);
      panel.position.x = side * 0.82;
      panel.rotation.x = 0.28;
      satGroup.add(strut, panel);
    });

    // Blinking telemetry LED on satellite back
    const satLedMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const satLed = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), satLedMat);
    satLed.position.set(0, 0.24, 0);
    satGroup.add(satLed);

    // Velocity vector v (cyan) & Gravitational force vector F (amber)
    const vArrow = createVectorArrow(0x22d3ee, 0.038, 0.11, 0.25);
    const fArrow = createVectorArrow(0xf59e0b, 0.038, 0.11, 0.25);
    scene.add(vArrow.group, fArrow.group);

    const vTag = createTextSprite('v', '#22d3ee', 'rgba(3,7,18,0.82)');
    vTag.scale.set(1.25, 0.28, 1);
    const fTag = createTextSprite('F', '#fbbf24', 'rgba(3,7,18,0.82)');
    fTag.scale.set(1.25, 0.28, 1);
    scene.add(vTag, fTag);

    const earthLabel = createTextSprite('Terre', '#93c5fd', 'rgba(3,7,18,0.78)');
    earthLabel.scale.set(1.35, 0.3, 1);
    earthLabel.position.set(0, earthR + 0.42, 0);
    scene.add(earthLabel);

    // Live orbital telemetry label
    const infoLabel = createDynamicLabel('h=800 km | T=1.7 h', '#38bdf8');
    infoLabel.sprite.scale.set(2.85, 0.44, 1);
    infoLabel.sprite.position.set(0, 3.65, 0);
    scene.add(infoLabel.sprite);

    const satNameTag = createTextSprite(isReal ? 'Mohammed VI-A' : 'Satellite', '#fde68a', 'rgba(3,7,18,0.78)');
    satNameTag.scale.set(1.85, 0.38, 1);
    scene.add(satNameTag);

    const R_EARTH_KM = 6371;
    const MU_EARTH = 3.986e14; // G * M_T (m^3/s^2) — matches extendedLabs.ts
    const earthOmega = 0.22; // Sidereal spin rate in rad/s (visual 23.934 h)

    // Symplectic 2-Body Velocity-Verlet orbital state (rx, rz, vx, vz)
    let rx = earthR + 1.0;
    let rz = 0;
    let vx = 0;
    let vz = -1;
    let lastH = -1;
    let lastElapsed = -1;
    const satPos = new THREE.Vector3();
    const velDir = new THREE.Vector3();
    const forceDir = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0, 7.6, 12.2] as [number, number, number],
      targetPos: [0, 0.1, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const h = Math.max(150, params.h ?? 700);
        const rMeters = (R_EARTH_KM + h) * 1000;
        const T_sec = 2 * Math.PI * Math.sqrt((rMeters * rMeters * rMeters) / MU_EARTH);
        const T_hours = T_sec / 3600;
        const vKmS = Math.sqrt(MU_EARTH / rMeters) / 1000;
        const isGeo = T_hours >= 23.5 && T_hours <= 24.5;

        // Smooth visual orbital radius mapping LEO -> GEO
        const orbitR = earthR + 0.35 + Math.pow(h / 35786, 0.45) * 3.65;
        orbitRing.scale.set(orbitR, orbitR, 1);
        orbitGlowMat.uniforms.uTime.value = elapsed;
        (orbitGlowMat.uniforms.uColor.value as THREE.Color).setHex(isGeo ? 0x22c55e : 0x38bdf8);
        deepStars.rotation.y = elapsed * 0.004;
        brightStars.rotation.y = elapsed * 0.007;

        // Effective visual GM matching Kepler's 3rd law (at GEO T ≈ 23.934 h, satOmega === earthOmega)
        const satOmega = Math.min(2.35, earthOmega * (23.934 / Math.max(T_hours, 0.4)));
        const GM_vis = satOmega * satOmega * orbitR * orbitR * orbitR;
        const vCirc = satOmega * orbitR;

        // Initialize or seamlessly transfer circular orbit when altitude h changes or simulation resets
        if (Math.abs(h - lastH) > 1e-3 || elapsed < lastElapsed) {
          const curAng = lastH < 0 || elapsed < lastElapsed ? 0 : Math.atan2(-rz, rx);
          rx = orbitR * Math.cos(curAng);
          rz = -orbitR * Math.sin(curAng);
          vx = -vCirc * Math.sin(curAng);
          vz = -vCirc * Math.cos(curAng);
          if (elapsed < lastElapsed) {
            earthGroup.rotation.y = 0;
          }
          lastH = h;
        }
        lastElapsed = elapsed;

        // Advance Earth spin & satellite via symplectic Velocity-Verlet 2-body integrator
        if (playing && dt > 0) {
          const stepDt = Math.min(dt, 0.05);
          earthGroup.rotation.y += earthOmega * stepDt;
          const subDt = stepDt * 0.5;
          for (let s = 0; s < 2; s++) {
            const next = stepKeplerVerlet(rx, rz, vx, vz, GM_vis, subDt);
            rx = next.rx;
            rz = next.rz;
            vx = next.vx;
            vz = next.vz;
          }
        }

        // Update satellite position & orient payload toward Earth's center
        satPos.set(rx, 0, rz);
        satGroup.position.copy(satPos);
        satGroup.lookAt(0, 0, 0);
        satNameTag.position.set(satPos.x, 0.62, satPos.z);

        // Blink telemetry LED
        satLedMat.color.setHex(Math.sin(elapsed * 6) > 0 ? 0x34d399 : 0x065f46);

        // Tangent velocity vector v (cyan) & radial inward gravitational force F (amber)
        const invR = 1 / Math.max(Math.hypot(rx, rz), 1e-6);
        const invV = 1 / Math.max(Math.hypot(vx, vz), 1e-6);
        velDir.set(vx * invV, 0, vz * invV);
        forceDir.set(-rx * invR, 0, -rz * invR);

        const vLen = THREE.MathUtils.clamp(0.75 + (vKmS / 8.0) * 1.15, 0.8, 2.0);
        const fLen = THREE.MathUtils.clamp(0.6 + Math.pow(R_EARTH_KM / (R_EARTH_KM + h), 0.75) * 1.15, 0.65, 1.75);
        vArrow.setVector(satPos, velDir, vLen);
        fArrow.setVector(satPos, forceDir, fLen);

        vTag.position.copy(satPos).addScaledVector(velDir, vLen + 0.25).setY(0.28);
        fTag.position.copy(satPos).addScaledVector(forceDir, fLen + 0.25).setY(0.28);

        // Live telemetry readout (concise so text never clips inside 320px sprite canvas)
        infoLabel.setText(
          `h=${Math.round(h)} km | T=${T_hours.toFixed(1)} h`,
          isGeo ? '#34d399' : '#38bdf8'
        );

        // Real mode GEO ring highlight & ground link beam
        if (geoRingMat && geoLabel && geoLinkLine) {
          if (isGeo) {
            const pulse = 1.0 + 0.45 * Math.sin(elapsed * 5);
            geoRingMat.color.setHex(0x22c55e);
            geoRingMat.emissive.setHex(0x16a34a);
            geoRingMat.emissiveIntensity = 1.45 * pulse;
            geoRingMat.opacity = 0.92;
            geoLabel.setText('★ GÉO verrouillée !', '#34d399');

            geoLinkLine.visible = true;
            const posArr = geoLinkLine.geometry.attributes.position as THREE.BufferAttribute;
            posArr.setXYZ(0, satPos.x, 0, satPos.z);
            posArr.setXYZ(1, earthR * rx * invR, 0, earthR * rz * invR);
            posArr.needsUpdate = true;
          } else {
            geoRingMat.color.setHex(0x64748b);
            geoRingMat.emissive.setHex(0x334155);
            geoRingMat.emissiveIntensity = 0.25;
            geoRingMat.opacity = 0.45;
            geoLabel.setText('Orbite GÉO (24 h)', '#94a3b8');
            geoLinkLine.visible = false;
          }
        }
      },
      dispose: () => disposeScene(scene),
    };
  }

  // ============================================================================
  // 6. ELECTROLYSIS (electrolysis) — Cuve + Dépôt Cuivre + 2 Tubes gradués
  // ============================================================================
  const scene = createBaseLabScene();
  scene.add(createLabTable(9.4, 4.5));

  const brushedMetalTex = createBrushedMetalTexture('#94a3b8');
  const brushedDarkTex = createBrushedMetalTexture('#475569');

  // DC Power Supply at exact coordinates requested + soft contact shadow
  const gen = createRealisticGenerator([-2.8, 0.16, 0]);
  scene.add(gen.group);

  const genShadow = createSoftContactShadow(1.15, 0.45);
  genShadow.position.set(-2.8, 0.165, 0);
  scene.add(genShadow);

  const tankX = 1.25;
  const anodeX = tankX - 0.72;
  const cathodeX = tankX + 0.72;

  // Insulated brushed-metal pedestal under electrolytic tank + soft contact shadow
  const tankPad = new THREE.Mesh(
    new THREE.BoxGeometry(3.05, 0.1, 1.75),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: brushedDarkTex,
      roughness: 0.4,
      metalness: 0.55,
    })
  );
  tankPad.position.set(tankX, 0.21, 0);
  tankPad.castShadow = true;
  tankPad.receiveShadow = true;
  scene.add(tankPad);

  const tankShadow = createSoftContactShadow(1.95, 0.46);
  tankShadow.position.set(tankX, 0.165, 0);
  scene.add(tankShadow);

  // Transparent borosilicate glass electrolysis tank
  const tankGlassMat = createGlassMaterial(1.52, 0xeef8ff, 0.24);
  const tankWalls = new THREE.Mesh(new THREE.BoxGeometry(2.85, 1.75, 1.52), tankGlassMat);
  tankWalls.position.set(tankX, 1.14, 0);
  scene.add(tankWalls);

  // Realistic translucent CuSO4 aqueous electrolyte liquid + animated caustic floor + shimmering top surface
  const electrolyteMat = createRealisticWaterMaterial(0x0284c7, 0.6);
  const electrolyte = new THREE.Mesh(
    new THREE.BoxGeometry(2.74, 1.26, 1.42),
    electrolyteMat
  );
  electrolyte.position.set(tankX, 0.91, 0);
  scene.add(electrolyte);

  const causticFloorMat = createCausticFloorShaderMaterial(0x072c47);
  const causticFloor = new THREE.Mesh(new THREE.PlaneGeometry(2.72, 1.4), causticFloorMat);
  causticFloor.rotation.x = -Math.PI / 2;
  causticFloor.position.set(tankX, 0.285, 0);
  scene.add(causticFloor);

  const electrolyteSurfaceMat = createWaterWaveShaderMaterial({
    mode: 2,
    deepColor: 0x0369a1,
    shallowColor: 0x38bdf8,
    opacity: 0.78,
  });
  electrolyteSurfaceMat.uniforms.uAmplitude.value = 0.022;
  const electrolyteSurface = new THREE.Mesh(new THREE.PlaneGeometry(2.74, 1.42, 24, 14), electrolyteSurfaceMat);
  electrolyteSurface.rotation.x = -Math.PI / 2;
  electrolyteSurface.position.set(tankX, 1.545, 0);
  scene.add(electrolyteSurface);

  // Support stand behind tank holding the 2 inverted graduated tubes & electrode bridge
  const bridge = new THREE.Mesh(
    new THREE.BoxGeometry(3.0, 0.1, 0.26),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      map: brushedMetalTex,
      roughness: 0.35,
      metalness: 0.72,
    })
  );
  bridge.position.set(tankX, 2.08, 0);
  bridge.castShadow = true;
  bridge.receiveShadow = true;
  scene.add(bridge);

  // Anode (+) on left, Cathode (-) on right
  const graphiteMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.45, roughness: 0.55 });
  const anode = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.78, 18), graphiteMat);
  anode.position.set(anodeX, 1.38, 0);
  const anodeCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35 })
  );
  anodeCap.position.set(anodeX, 2.28, 0);

  const cathode = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 1.78, 18), graphiteMat);
  cathode.position.set(cathodeX, 1.38, 0);
  const cathodeCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.11, 0.16, 16),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35 })
  );
  cathodeCap.position.set(cathodeX, 2.28, 0);
  scene.add(anode, anodeCap, cathode, cathodeCap);

  // Progressive metallic copper deposit layer growing around submerged Cathode (-)
  const copperDepositMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    emissive: 0x92400e,
    emissiveIntensity: 0.25,
    metalness: 0.88,
    roughness: 0.22,
  });
  const copperDeposit = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11, 0.115, 1.02, 22),
    copperDepositMat
  );
  copperDeposit.position.set(cathodeX, 0.96, 0);
  scene.add(copperDeposit);

  // Real mode: Industrial electroplating medallion/piece hanging on Cathode turning bright copper!
  let platedPieceMat: THREE.MeshStandardMaterial | null = null;
  if (isReal) {
    platedPieceMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.86,
      roughness: 0.26,
    });
    const medal = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.08, 24), platedPieceMat);
    medal.rotation.x = Math.PI / 2;
    medal.position.set(cathodeX, 0.95, 0.14);
    scene.add(medal);

    const galvTag = createTextSprite('Galvanoplastie', '#fbbf24');
    galvTag.scale.set(1.75, 0.34, 1);
    galvTag.position.set(cathodeX + 0.5, 0.42, 0.95);
    scene.add(galvTag);
  }

  // 2 Inverted Graduated Collection Tubes above Anode & Cathode (borosilicate glass)
  const tubeGradTex = createGraduatedTubeTexture();
  const tubeShellMat = createGlassMaterial(1.52, 0xf1f5f9, 0.48);
  tubeShellMat.map = tubeGradTex;
  const gasPocketMat = new THREE.MeshStandardMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.38,
    roughness: 0.2,
  });

  const createInvertedTube = (x: number) => {
    const group = new THREE.Group();
    group.position.set(x, 0, -0.26);

    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 2.05, 22, 1, true), tubeShellMat);
    body.position.y = 2.05;
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(0.21, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2),
      tankGlassMat
    );
    dome.position.y = 3.075;

    // Translucent gas headspace pocket growing down from top dome as Q increases
    const pocketGeo = new THREE.CylinderGeometry(0.185, 0.185, 1, 18);
    pocketGeo.translate(0, -0.5, 0);
    const pocket = new THREE.Mesh(pocketGeo, gasPocketMat);
    pocket.position.y = 3.06;

    group.add(body, dome, pocket);
    scene.add(group);
    return pocket;
  };

  const anodeGasPocket = createInvertedTube(anodeX);
  const cathodeGasPocket = createInvertedTube(cathodeX);

  // Animated gas bubbles rising from electrodes into inverted graduated tubes
  interface ElectroBubble {
    mesh: THREE.Mesh;
    baseX: number;
    phase: number;
    speed: number;
    angle: number;
  }
  const eBubbleGeo = new THREE.SphereGeometry(0.028, 8, 8);
  const eBubbleMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.85 });
  const bubbles: ElectroBubble[] = [];
  for (let i = 0; i < 28; i++) {
    const isCathodeSide = i % 2 === 0;
    const mesh = new THREE.Mesh(eBubbleGeo, eBubbleMat);
    scene.add(mesh);
    bubbles.push({
      mesh,
      baseX: isCathodeSide ? cathodeX : anodeX,
      phase: (i * 0.173) % 1,
      speed: 0.35 + (i % 5) * 0.08,
      angle: i * 1.4,
    });
  }

  // Migrating Cu2+ cations drifting gently from left toward Cathode (-)
  const cuIonGeo = new THREE.SphereGeometry(0.04, 10, 10);
  const cuIonMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const cuIons: { mesh: THREE.Mesh; phase: number; y: number; z: number }[] = [];
  for (let i = 0; i < 10; i++) {
    const mesh = new THREE.Mesh(cuIonGeo, cuIonMat);
    scene.add(mesh);
    cuIons.push({
      mesh,
      phase: i / 10,
      y: 0.52 + (i % 4) * 0.25,
      z: (Math.sin(i * 2.1) * 0.35),
    });
  }

  // Red (+) & Black (-) insulated wires + conventional current arrows
  const redCablePts: [number, number, number][] = [
    gen.posTerminal,
    [-3.15, 2.45, 0.55],
    [-1.4, 2.65, 0.2],
    [anodeX, 2.42, 0],
  ];
  const blackCablePts: [number, number, number][] = [
    [cathodeX, 2.42, 0],
    [cathodeX, 2.85, 0.55],
    [-0.2, 2.88, 0.85],
    [-2.5, 2.42, 0.85],
    gen.negTerminal,
  ];
  scene.add(createWire(redCablePts, 0xef4444), createWire(blackCablePts, 0x1e293b));

  const redCurve = new THREE.CatmullRomCurve3(redCablePts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.04, z)));
  const blackCurve = new THREE.CatmullRomCurve3(blackCablePts.map(([x, y, z]) => new THREE.Vector3(x, y + 0.04, z)));
  const redCurrentArrows = createCurrentArrows(redCurve, 6, 0xfacc15);
  const blackCurrentArrows = createCurrentArrows(blackCurve, 7, 0xfacc15);
  scene.add(redCurrentArrows.group, blackCurrentArrows.group);

  // Electrode tags & Live Q / m(Cu) labels
  const anodeLbl = createTextSprite('Anode (+)', '#f87171', 'rgba(15,23,42,0.84)');
  anodeLbl.scale.set(1.35, 0.3, 1);
  anodeLbl.position.set(anodeX, 3.45, -0.26);

  const cathodeLbl = createTextSprite('Cathode (−)', '#38bdf8', 'rgba(15,23,42,0.84)');
  cathodeLbl.scale.set(1.4, 0.3, 1);
  cathodeLbl.position.set(cathodeX, 3.45, -0.26);

  const qLabel = createDynamicLabel('Q = 0 C', '#facc15');
  qLabel.sprite.scale.set(1.85, 0.38, 1);
  qLabel.sprite.position.set(-2.8, 1.72, 0);

  const mCuLabel = createDynamicLabel('m(Cu) = 0.00 g', '#fb923c');
  mCuLabel.sprite.scale.set(2.05, 0.4, 1);
  mCuLabel.sprite.position.set(tankX, 4.02, 0);
  scene.add(anodeLbl, cathodeLbl, qLabel.sprite, mCuLabel.sprite);

  const colSteel = new THREE.Color(0x94a3b8);
  const colCopper = new THREE.Color(0xd97706);
  const FARADAY = 96500;
  const M_CU = 63.5;
  let currPhase = 0;

  return {
    scene,
    cameraPos: [-0.35, 3.8, 10.6] as [number, number, number],
    targetPos: [-0.35, 1.8, 0] as [number, number, number],
    update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
      const I = Math.max(0, params.I ?? 2);
      const minutes = Math.max(0, params.minutes ?? 30);

      const Q = I * minutes * 60;
      const mCu = (Q / (2 * FARADAY)) * M_CU;

      gen.setVoltage(I, 'A');
      qLabel.setText(`Q = ${Math.round(Q)} C`, '#facc15');
      mCuLabel.setText(`m(Cu) = ${mCu.toFixed(2)} g`, '#fb923c');

      // Progressive copper deposit thickness on Cathode (-)
      const depositFrac = THREE.MathUtils.clamp(mCu / 3.5, 0, 1);
      if (mCu > 0.005) {
        copperDeposit.visible = true;
        const radScale = 0.88 + depositFrac * 1.35;
        copperDeposit.scale.set(radScale, 1, radScale);
      } else {
        copperDeposit.visible = false;
      }

      if (platedPieceMat) {
        platedPieceMat.color.copy(colSteel).lerp(colCopper, THREE.MathUtils.clamp(depositFrac * 1.35, 0, 1));
      }

      // Gas collection height in the 2 inverted graduated tubes
      const gasFrac = THREE.MathUtils.clamp(Q / 12000, 0.03, 1.0);
      anodeGasPocket.scale.set(1, 0.06 + gasFrac * 0.58, 1);
      cathodeGasPocket.scale.set(1, 0.06 + gasFrac * 0.92, 1);

      // Animate shimmering electrolyte liquid surface & underwater caustics
      electrolyteSurfaceMat.uniforms.uTime.value = elapsed;
      electrolyteSurfaceMat.uniforms.uAmplitude.value = I > 0.05 ? 0.026 : 0.01;
      causticFloorMat.uniforms.uTime.value = elapsed;

      // Animate conventional current arrows (+ -> Anode, Cathode -> -)
      const flowing = I > 0.05;
      if (playing && flowing) {
        currPhase = (currPhase + dt * (0.22 + I * 0.09)) % 1;
      }
      redCurrentArrows.update(currPhase, flowing, false);
      blackCurrentArrows.update(currPhase, flowing, false);

      // Animate rising gas bubbles into inverted tubes
      bubbles.forEach((b) => {
        b.mesh.visible = flowing;
        if (!flowing) return;
        if (playing) {
          b.phase = (b.phase + dt * b.speed * (0.55 + I * 0.25)) % 1;
        }
        const y = 0.52 + b.phase * 2.15;
        b.mesh.position.set(
          b.baseX + Math.sin(elapsed * 4 + b.angle) * 0.09,
          y,
          -0.26 + Math.cos(elapsed * 3.5 + b.angle) * 0.09
        );
      });

      // Animate Cu2+ cations migrating toward the Cathode (-)
      cuIons.forEach((ion) => {
        ion.mesh.visible = flowing;
        if (!flowing) return;
        if (playing) {
          ion.phase = (ion.phase + dt * (0.12 + I * 0.045)) % 1;
        }
        ion.mesh.position.set(
          THREE.MathUtils.lerp(anodeX + 0.15, cathodeX - 0.14, ion.phase),
          ion.y + Math.sin(elapsed * 2 + ion.phase * 6) * 0.03,
          ion.z
        );
      });
    },
    dispose: () => disposeScene(scene),
  };
}
