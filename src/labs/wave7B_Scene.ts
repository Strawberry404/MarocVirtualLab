import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createCurrentArrows,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createRealisticGenerator,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createGlowingBeamMaterial,
  createRealisticWaterMaterial,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';
import { computeAtmosphereTempC, getAtmosphereLayerInfo, MATERIALS_3AC } from './wave7B_Labs';

const UP_VEC = new THREE.Vector3(0, 1, 0);

/** Radial glow sprite texture for lamps, flames & ozone aura */
function createGlowTexture(hexCore: string, hexMid: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
  grad.addColorStop(0, hexCore);
  grad.addColorStop(0.35, hexMid);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

/** Live digital LCD texture for voltmeters */
function createVoltmeterLcdTexture(title: string) {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 192;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;

  let lastKey = '';
  const update = (valueStr: string, subStr: string, accent = '#34d399') => {
    const key = `${valueStr}|${subStr}|${accent}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#071a14';
    ctx.fillRect(0, 0, 384, 192);
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 8;
    ctx.strokeRect(4, 4, 376, 184);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 26px Inter, monospace';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 20, 36);

    ctx.fillStyle = accent;
    ctx.font = 'bold 24px Inter, monospace';
    ctx.textAlign = 'right';
    ctx.fillText(subStr, 364, 36);

    ctx.fillStyle = accent;
    ctx.font = 'bold 74px Inter, monospace';
    ctx.textAlign = 'center';
    ctx.fillText(valueStr, 192, 124);

    tex.needsUpdate = true;
  };

  return { tex, update };
}

/** Procedural Earth texture (oceans, continents including Morocco/Africa, subtle clouds) */
function createEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  // Deep ocean gradient
  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, '#0c4a6e');
  grad.addColorStop(0.5, '#0369a1');
  grad.addColorStop(1, '#082f49');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);

  // Stylized landmasses (continents & desert/green regions)
  const blobs = [
    { x: 510, y: 240, rx: 145, ry: 95, col: '#15803d' },
    { x: 500, y: 205, rx: 110, ry: 48, col: '#ca8a04' }, // Sahara / North Africa
    { x: 455, y: 180, rx: 44, ry: 26, col: '#b45309' }, // Atlas / Morocco region
    { x: 520, y: 120, rx: 130, ry: 55, col: '#166534' }, // Europe
    { x: 240, y: 210, rx: 110, ry: 90, col: '#15803d' }, // Americas
    { x: 780, y: 200, rx: 150, ry: 85, col: '#166534' }, // Asia
  ];
  blobs.forEach((b) => {
    ctx.fillStyle = b.col;
    ctx.beginPath();
    ctx.ellipse(b.x, b.y, b.rx, b.ry, 0.12, 0, Math.PI * 2);
    ctx.fill();
  });

  // Soft swirling cloud bands
  for (let i = 0; i < 42; i++) {
    const cx = (i * 97) % 1024;
    const cy = 60 + ((i * 53) % 390);
    const rw = 40 + (i % 5) * 28;
    const rh = 10 + (i % 3) * 8;
    ctx.fillStyle = 'rgba(241, 245, 249, 0.24)';
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw, rh, 0.08, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

/** Custom Beilstein flame GLSL shader supporting normal blue/yellow flame & vivid emerald GREEN flame for PVC */
function createBeilsteinFlameShader(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uGreenMix: { value: 0.0 }, // 1.0 = vivid PVC Beilstein emerald green
      uYellowMix: { value: 0.0 }, // 1.0 = luminous yellow-orange PE combustion
      uIntensity: { value: 1.0 },
    },
    vertexShader: `
      uniform float uTime;
      varying vec2 vUv;
      varying float vH;
      void main() {
        vUv = uv;
        vH = uv.y;
        vec3 pos = position;
        float swayX = sin(uTime * 11.5 + pos.y * 6.0) * 0.04 * uv.y;
        float swayZ = cos(uTime * 9.0 + pos.y * 5.0) * 0.03 * uv.y;
        float pulse = 1.0 + 0.06 * sin(uTime * 15.0 + uv.y * 7.0);
        pos.x = pos.x * pulse + swayX;
        pos.z = pos.z * pulse + swayZ;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uGreenMix;
      uniform float uYellowMix;
      uniform float uIntensity;
      varying vec2 vUv;
      varying float vH;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      void main() {
        float n = noise(vec2(vUv.x * 6.0, vUv.y * 5.0 - uTime * 8.0));
        float n2 = noise(vec2(vUv.x * 11.0 + 2.3, vUv.y * 9.0 - uTime * 12.5));
        float turb = n * 0.65 + n2 * 0.35;

        // Clean blue Bunsen flame
        vec3 blueCol = mix(vec3(0.75, 0.96, 1.0), vec3(0.08, 0.45, 1.0), smoothstep(0.08, 0.72, vH));
        // Luminous yellow-orange flame (PE)
        vec3 yelCol = mix(vec3(1.0, 0.96, 0.65), vec3(1.0, 0.48, 0.05), smoothstep(0.12, 0.8, vH));
        // Vivid emerald-green Beilstein flame (PVC)
        vec3 greenCol = mix(vec3(0.72, 1.0, 0.78), vec3(0.05, 0.95, 0.32), smoothstep(0.08, 0.55, vH));
        greenCol = mix(greenCol, vec3(0.02, 0.68, 0.24), smoothstep(0.55, 0.95, vH));

        vec3 baseCol = mix(blueCol, yelCol, clamp(uYellowMix, 0.0, 1.0));
        vec3 finalCol = mix(baseCol, greenCol, clamp(uGreenMix, 0.0, 1.0));

        float fadeTop = smoothstep(1.0, 0.22, vH + (turb - 0.5) * 0.26);
        float fadeBot = smoothstep(0.0, 0.12, vH);
        float alpha = fadeTop * fadeBot * (0.72 + 0.28 * turb) * uIntensity;
        gl_FragColor = vec4(finalCol * (1.2 + 0.35 * turb), alpha);
      }
    `,
  });
}

/** Calibrated 10×7 cm grid texture for the mechanical force vector board */
function createForceGridTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#0f1b33';
  ctx.fillRect(0, 0, 1024, 768);

  const originX = 110;
  const originY = 668;
  const pxPerCm = 76; // 10 cm horizontally = 760 px; 7.5 cm vertically = 570 px

  // Minor 0.5 cm grid
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.lineWidth = 1;
  for (let cm = 0; cm <= 11; cm += 0.5) {
    const x = originX + cm * pxPerCm;
    ctx.beginPath();
    ctx.moveTo(x, 48);
    ctx.lineTo(x, originY);
    ctx.stroke();
  }
  for (let cm = 0; cm <= 8; cm += 0.5) {
    const y = originY - cm * pxPerCm;
    ctx.beginPath();
    ctx.moveTo(originX, y);
    ctx.lineTo(originX + 11 * pxPerCm, y);
    ctx.stroke();
  }

  // Major 1 cm grid
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.34)';
  ctx.lineWidth = 2;
  ctx.font = 'bold 22px Inter, monospace';
  ctx.fillStyle = '#94a3b8';

  for (let cm = 0; cm <= 10; cm++) {
    const x = originX + cm * pxPerCm;
    ctx.beginPath();
    ctx.moveTo(x, 48);
    ctx.lineTo(x, originY);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText(`${cm}`, x, originY + 30);
  }
  for (let cm = 0; cm <= 7; cm++) {
    const y = originY - cm * pxPerCm;
    ctx.beginPath();
    ctx.moveTo(originX, y);
    ctx.lineTo(originX + 10.5 * pxPerCm, y);
    ctx.stroke();
    if (cm > 0) {
      ctx.textAlign = 'right';
      ctx.fillText(`${cm}`, originX - 14, y + 7);
    }
  }

  // Principal axes
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(originX, originY);
  ctx.lineTo(originX + 10.6 * pxPerCm, originY);
  ctx.moveTo(originX, originY);
  ctx.lineTo(originX, 44);
  ctx.stroke();

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 24px Inter, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Y (cm)', originX + 14, 72);
  ctx.textAlign = 'right';
  ctx.fillText('X (cm) — Grille graduée', originX + 10.5 * pxPerCm, originY + 62);

  // Origin dot A
  ctx.fillStyle = '#f59e0b';
  ctx.beginPath();
  ctx.arc(originX, originY, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillText('A', originX - 18, originY + 28);

  const tex = new THREE.CanvasTexture(canvas);
  tex.anisotropy = 4;
  return tex;
}

/** Helical spring TubeGeometry along +X from x=0 to x=1 (unit length, scalable along X) */
function createUnitSpringGeometry(coils = 11, radius = 0.085, tubeRadius = 0.017): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const total = coils * 16;
  for (let i = 0; i <= total; i++) {
    const t = i / total;
    const angle = t * coils * Math.PI * 2;
    pts.push(new THREE.Vector3(t, Math.cos(angle) * radius, Math.sin(angle) * radius));
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, total, tubeRadius, 8, false);
}

/** Stretch a unit cylinder between two 3D points */
function orientSegmentBetween(mesh: THREE.Mesh, a: THREE.Vector3, b: THREE.Vector3) {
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

// ============================================================================
// MAIN SCENE FACTORY — WAVE 7B COLLÈGE (1AC–3AC)
// ============================================================================

export function createWave7BScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. ATMOSPHERE LAYERS 3D — Curved Earth horizon + 4 glowing shells + balloon
  // ==========================================================================
  if (labId === 'atmosphere-layers-3d') {
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x040816);
    scene.fog = new THREE.Fog(0x040816, 22, 55);

    const hemi = new THREE.HemisphereLight(0xbae6fd, 0x0f172a, 0.85);
    scene.add(hemi);

    const sunLight = new THREE.DirectionalLight(0xfff7ed, 1.75);
    sunLight.position.set(10, 12, 8);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
    rimLight.position.set(-9, 6, -6);
    scene.add(rimLight);

    // Starfield backdrop
    const starPositions = new Float32Array(360 * 3);
    for (let i = 0; i < 360; i++) {
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const r = 16 + (i % 13) * 1.4;
      starPositions[i * 3] = Math.cos(theta) * r;
      starPositions[i * 3 + 1] = 1.2 + ((i * 19) % 100) * 0.14;
      starPositions[i * 3 + 2] = -10 - (i % 11) * 1.2;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const stars = new THREE.Points(
      starGeo,
      new THREE.PointsMaterial({ color: 0xe2e8f0, size: 0.11, transparent: true, opacity: 0.82 })
    );
    scene.add(stars);

    // Curved Earth horizon centered below so top surface sits at y = 0.65
    const earthCenterY = -13.35;
    const earthR = 14.0;
    const earthTex = createEarthTexture();
    textures.push(earthTex);

    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(earthR, 64, 48),
      new THREE.MeshStandardMaterial({
        map: earthTex,
        roughness: 0.72,
        metalness: 0.08,
      })
    );
    earthMesh.position.set(0, earthCenterY, 0);
    earthMesh.receiveShadow = true;
    scene.add(earthMesh);

    // 4 Concentric translucent atmospheric shell domes (upper spherical caps)
    const shellDefs = [
      { r: 14.85, color: 0x38bdf8, baseOpacity: 0.14, name: 'Troposphère' },
      { r: 15.95, color: 0x2563eb, baseOpacity: 0.12, name: 'Stratosphère' },
      { r: 17.05, color: 0x6366f1, baseOpacity: 0.1, name: 'Mésosphère' },
      { r: 18.15, color: 0xa855f7, baseOpacity: 0.085, name: 'Thermosphère' },
    ];

    const shellMats: THREE.MeshPhysicalMaterial[] = [];
    const rimArcMats: THREE.MeshBasicMaterial[] = [];

    shellDefs.forEach((s) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: s.color,
        emissive: s.color,
        emissiveIntensity: 0.25,
        transparent: true,
        opacity: s.baseOpacity,
        roughness: 0.15,
        metalness: 0.0,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      shellMats.push(mat);

      const dome = new THREE.Mesh(
        new THREE.SphereGeometry(s.r, 56, 28, 0, Math.PI * 2, 0, 0.34),
        mat
      );
      dome.position.set(0, earthCenterY, 0);
      scene.add(dome);

      // Crisp glowing front horizon arc marking each layer boundary
      const arcMat = new THREE.MeshBasicMaterial({
        color: s.color,
        transparent: true,
        opacity: 0.72,
      });
      rimArcMats.push(arcMat);
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(s.r, 0.022, 10, 80, 0.56),
        arcMat
      );
      arc.position.set(0, earthCenterY, 0.35);
      arc.rotation.z = Math.PI / 2 - 0.28;
      scene.add(arc);
    });

    // Dedicated glowing Ozone (O₃) band inside the Stratosphère (around 20–35 km)
    const ozoneMat = new THREE.MeshBasicMaterial({
      color: 0x10b981,
      transparent: true,
      opacity: 0.55,
    });
    const ozoneArc = new THREE.Mesh(
      new THREE.TorusGeometry(15.32, 0.055, 12, 80, 0.54),
      ozoneMat
    );
    ozoneArc.position.set(0, earthCenterY, 0.42);
    ozoneArc.rotation.z = Math.PI / 2 - 0.27;
    scene.add(ozoneArc);

    // Fluffy 3D clouds inside the Troposphère
    const cloudsGroup = new THREE.Group();
    const cloudMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.9,
      transparent: true,
      opacity: 0.85,
    });
    const cloudCoords: [number, number, number, number][] = [
      [-1.7, 1.02, 0.5, 0.22],
      [-1.45, 1.08, 0.55, 0.28],
      [-1.18, 1.03, 0.48, 0.21],
      [1.45, 0.98, 0.3, 0.25],
      [1.75, 1.05, 0.35, 0.3],
      [2.05, 0.97, 0.28, 0.2],
      [-0.2, 1.1, -0.8, 0.26],
      [0.12, 1.14, -0.78, 0.3],
    ];
    cloudCoords.forEach(([x, y, z, r]) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 12), cloudMat);
      puff.position.set(x, y, z);
      puff.scale.set(1.35, 0.62, 0.85);
      cloudsGroup.add(puff);
    });
    scene.add(cloudsGroup);

    // Shooting star meteor streak in the Mésosphère
    const meteorGroup = new THREE.Group();
    const meteorCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xfef08a })
    );
    const meteorTail = new THREE.Mesh(
      new THREE.ConeGeometry(0.04, 0.85, 10),
      createGlowingBeamMaterial(0xf59e0b, 0.78)
    );
    meteorTail.rotation.z = -Math.PI / 2;
    meteorTail.position.x = -0.42;
    meteorGroup.add(meteorCore, meteorTail);
    meteorGroup.position.set(-1.5, 3.25, -0.4);
    meteorGroup.rotation.z = -0.25;
    scene.add(meteorGroup);

    // Small orbiting satellite in the Thermosphère
    const satGroup = new THREE.Group();
    const satBus = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.16, 0.16),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.82, roughness: 0.25 })
    );
    satBus.castShadow = true;
    const panelMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      emissive: 0x1e3a8a,
      emissiveIntensity: 0.4,
      metalness: 0.5,
      roughness: 0.25,
    });
    const wingL = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.02, 0.22), panelMat);
    wingL.position.x = -0.42;
    const wingR = wingL.clone();
    wingR.position.x = 0.42;
    satGroup.add(satBus, wingL, wingR);
    satGroup.position.set(1.8, 4.35, -0.2);
    scene.add(satGroup);

    // Vertical graduated altitude scale pole on the left
    const scaleX = -3.45;
    const scalePole = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 4.35, 12),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.65, roughness: 0.35 })
    );
    scalePole.position.set(scaleX, 2.8, 0.2);
    scene.add(scalePole);

    const boundaryYs = [
      { y: 0.65, label: '0 km (Sol)', col: '#cbd5e1' },
      { y: 1.5, label: '15 km · Tropo', col: '#38bdf8' },
      { y: 2.6, label: '50 km · Strato', col: '#34d399' },
      { y: 3.7, label: '85 km · Méso', col: '#fbbf24' },
      { y: 4.8, label: '120 km · Thermo', col: '#c084fc' },
    ];
    boundaryYs.forEach((b) => {
      const tick = new THREE.Mesh(
        new THREE.BoxGeometry(0.24, 0.03, 0.03),
        new THREE.MeshBasicMaterial({ color: b.col })
      );
      tick.position.set(scaleX + 0.12, b.y, 0.2);
      scene.add(tick);
      const lbl = createDynamicLabel(b.label, b.col, 'rgba(7,12,28,0.85)');
      lbl.sprite.scale.set(1.45, 0.28, 1);
      lbl.sprite.position.set(scaleX - 0.85, b.y, 0.2);
      scene.add(lbl.sprite);
    });

    // Rising 3D Weather Balloon + Radiosonde
    const balloonGroup = new THREE.Group();
    const balloonMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.15,
      roughness: 0.22,
      metalness: 0.05,
      clearcoat: 0.85,
    });
    const balloonSphere = new THREE.Mesh(new THREE.SphereGeometry(0.26, 28, 24), balloonMat);
    balloonSphere.scale.set(1, 1.12, 1);
    balloonSphere.position.y = 0.28;
    balloonSphere.castShadow = true;

    const cord = new THREE.Mesh(
      new THREE.CylinderGeometry(0.008, 0.008, 0.34, 8),
      new THREE.MeshBasicMaterial({ color: 0xe2e8f0 })
    );
    cord.position.y = -0.05;

    const sondeBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.14, 0.11, 0.12),
      new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.35, metalness: 0.25 })
    );
    sondeBox.position.y = -0.24;
    sondeBox.castShadow = true;

    const beaconMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
    const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.032, 10, 10), beaconMat);
    beacon.position.set(0.08, -0.24, 0.06);

    const haloTex = createGlowTexture('rgba(56,189,248,0.65)', 'rgba(56,189,248,0.18)');
    textures.push(haloTex);
    const balloonHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: haloTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })
    );
    balloonHalo.scale.set(1.25, 1.25, 1);
    balloonHalo.position.y = 0.26;

    balloonGroup.add(balloonSphere, cord, sondeBox, beacon, balloonHalo);
    scene.add(balloonGroup);

    // Crisp live labels (positioned cleanly below HUD pill)
    const lblLayer = createDynamicLabel('Troposphère (10 km)', '#38bdf8');
    lblLayer.sprite.scale.set(2.15, 0.38, 1);
    lblLayer.sprite.position.set(2.25, 3.85, 0.4);

    const lblOzone = createDynamicLabel('Couche d’ozone O₃ (20–35 km)', '#34d399');
    lblOzone.sprite.scale.set(2.05, 0.34, 1);
    lblOzone.sprite.position.set(2.45, 2.02, 0.5);

    const lblProbe = createDynamicLabel('T = -50.0 °C · P = 312 hPa', '#fbbf24');
    lblProbe.sprite.scale.set(2.2, 0.36, 1);
    lblProbe.sprite.position.set(2.25, 3.35, 0.4);

    scene.add(lblLayer.sprite, lblOzone.sprite, lblProbe.sprite);

    const altToY = (zKm: number) => {
      if (zKm <= 15) return 0.72 + (zKm / 15) * (1.5 - 0.72);
      if (zKm <= 50) return 1.5 + ((zKm - 15) / 35) * (2.6 - 1.5);
      if (zKm <= 85) return 2.6 + ((zKm - 50) / 35) * (3.7 - 2.6);
      return 3.7 + ((zKm - 85) / 35) * (4.75 - 3.7);
    };

    let smoothAlt = 10;

    return {
      scene,
      cameraPos: [0.0, 2.95, 7.6] as [number, number, number],
      targetPos: [-0.15, 2.55, 0.0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const targetAlt = Math.max(0, Math.min(120, params.altitudeKm ?? 10));
        smoothAlt += (targetAlt - smoothAlt) * Math.min(1, dt * 6);

        const y = altToY(smoothAlt);
        const bob = playing ? Math.sin(elapsed * 2.1) * 0.045 : 0;
        const swayX = playing ? Math.sin(elapsed * 1.1) * 0.09 : 0;
        balloonGroup.position.set(swayX, y + bob, 0.55);

        // Balloon expands slightly at higher altitudes (lower pressure!)
        const expand = 1 + (smoothAlt / 120) * 0.32;
        balloonSphere.scale.set(expand, expand * 1.1, expand);

        // Subtle Earth rotation, clouds drift, shooting star & satellite orbit
        if (playing) {
          earthMesh.rotation.y = elapsed * 0.03;
          cloudsGroup.position.x = Math.sin(elapsed * 0.25) * 0.28;
          const mPhase = (elapsed * 0.35) % 1;
          meteorGroup.position.set(-2.4 + mPhase * 5.0, 3.55 - mPhase * 0.72, -0.35);
          satGroup.position.set(Math.cos(elapsed * 0.45) * 2.35, 4.35 + Math.sin(elapsed * 0.45) * 0.12, -0.2);
          satGroup.rotation.y = elapsed * 0.6;
        }

        // Highlight active atmospheric shell
        const layer = getAtmosphereLayerInfo(smoothAlt);
        shellDefs.forEach((def, idx) => {
          const active = idx === layer.index;
          shellMats[idx].opacity = active ? def.baseOpacity * 2.0 : def.baseOpacity * 0.65;
          shellMats[idx].emissiveIntensity = active ? 0.55 : 0.16;
          rimArcMats[idx].opacity = active ? 0.98 : 0.38;
        });

        // Pulse ozone layer when in Stratosphère / ozone zone
        const inOzone = targetAlt >= 25 && targetAlt <= 35;
        ozoneMat.opacity = inOzone ? 0.75 + 0.2 * Math.sin(elapsed * 4.5) : 0.42;
        beaconMat.color.setHex(inOzone ? 0x34d399 : 0x38bdf8);

        const tempC = computeAtmosphereTempC(targetAlt);
        const press = 1013 * Math.exp(-targetAlt / 8.5);
        const pStr = press >= 10 ? `${press.toFixed(0)} hPa` : `${press.toFixed(2)} hPa`;

        const inGoal = isReal && inOzone;
        lblLayer.setText(
          inGoal ? `OK · Ozone O₃ (${targetAlt} km)` : `${layer.nameFr} (${targetAlt} km)`,
          inGoal ? '#34d399' : layer.index === 0 ? '#38bdf8' : layer.index === 1 ? '#34d399' : layer.index === 2 ? '#fbbf24' : '#c084fc'
        );
        lblProbe.setText(`T = ${tempC.toFixed(1)} °C · P = ${pStr}`, tempC < -40 ? '#7dd3fc' : '#fbbf24');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. MATERIALS IDENTIFICATION LAB — Magnet/Cond + Water Beaker + Green Flame
  // ==========================================================================
  if (labId === 'materials-identification-lab') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 4.8);
    scene.add(table);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(metalTex);

    // Contact shadows under the 3 stations
    [-2.75, 0, 2.75].forEach((sx) => {
      const sh = createSoftContactShadow(1.25, 0.42);
      sh.position.set(sx, tableY + 0.004, -0.2);
      scene.add(sh);
    });

    // ---------------- STATION 1 (LEFT): MAGNET & CONDUCTIVITY ----------------
    const st1X = -2.75;
    const st1Z = -0.35;

    // Conductivity tester base + battery + bulb
    const condBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.15, 0.14, 1.55),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55, metalness: 0.25 })
    );
    condBase.position.set(st1X, tableY + 0.07, st1Z);
    condBase.castShadow = true;
    condBase.receiveShadow = true;
    scene.add(condBase);

    // Bar magnet (Red North / Blue South) mounted at rear-left of station 1
    const magnetGroup = new THREE.Group();
    magnetGroup.position.set(st1X - 0.55, tableY + 0.72, st1Z - 0.32);
    const magStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.06, 0.58, 12),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.75, roughness: 0.3 })
    );
    magStand.position.y = -0.29;
    const magN = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.22, 0.22),
      new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.3 })
    );
    magN.position.x = 0.225;
    magN.castShadow = true;
    const magS = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.22, 0.22),
      new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.35, metalness: 0.3 })
    );
    magS.position.x = -0.225;
    magS.castShadow = true;
    magnetGroup.add(magStand, magN, magS);
    scene.add(magnetGroup);

    // Magnetic attraction glow ring
    const magGlowMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.0,
    });
    const magGlow = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 10, 24), magGlowMat);
    magGlow.position.set(st1X + 0.02, tableY + 0.72, st1Z - 0.32);
    magGlow.rotation.y = Math.PI / 2;
    scene.add(magGlow);

    // Brass conductivity probes on right of station 1
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    [-0.18, 0.18].forEach((dz) => {
      const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.45, 12), brassMat);
      probe.position.set(st1X + 0.45, tableY + 0.32, st1Z + 0.2 + dz);
      probe.castShadow = true;
      scene.add(probe);
    });

    // Indicator bulb for conductivity
    const bulbSocket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.19, 0.18, 20),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.35 })
    );
    bulbSocket.position.set(st1X + 0.68, tableY + 0.22, st1Z - 0.42);
    scene.add(bulbSocket);

    const bulbFilamentMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.0,
    });
    const bulbFilament = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), bulbFilamentMat);
    bulbFilament.position.set(st1X + 0.68, tableY + 0.44, st1Z - 0.42);
    scene.add(bulbFilament);

    const bulbDome = new THREE.Mesh(
      new THREE.SphereGeometry(0.18, 20, 18),
      createGlassMaterial(1.52, 0xfff8e7, 0.28)
    );
    bulbDome.position.set(st1X + 0.68, tableY + 0.46, st1Z - 0.42);
    scene.add(bulbDome);

    const lampHaloTex = createGlowTexture('rgba(254,240,138,0.9)', 'rgba(245,158,11,0.35)');
    textures.push(lampHaloTex);
    const condBulbHalo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: lampHaloTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    condBulbHalo.position.set(st1X + 0.68, tableY + 0.46, st1Z - 0.42);
    condBulbHalo.scale.set(1.1, 1.1, 1);
    scene.add(condBulbHalo);

    // ---------------- STATION 2 (CENTER): FRESH WATER BEAKER ----------------
    const st2X = 0.0;
    const st2Z = -0.35;
    const beakerR = 0.72;
    const beakerH = 1.48;

    const beakerGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR, beakerR * 0.96, beakerH, 36, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.26)
    );
    beakerGlass.position.set(st2X, tableY + beakerH / 2 + 0.02, st2Z);
    scene.add(beakerGlass);

    const beakerBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR * 0.96, beakerR * 0.96, 0.05, 36),
      createGlassMaterial(1.52, 0xdbeafe, 0.36)
    );
    beakerBottom.position.set(st2X, tableY + 0.025, st2Z);
    scene.add(beakerBottom);

    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(beakerR, 0.022, 12, 40),
      createGlassMaterial(1.52, 0xf1f5f9, 0.42)
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(st2X, tableY + beakerH + 0.02, st2Z);
    scene.add(beakerRim);

    const waterH = 1.05;
    const waterCol = new THREE.Mesh(
      new THREE.CylinderGeometry(beakerR * 0.92, beakerR * 0.9, waterH, 32),
      createRealisticWaterMaterial(0x0ea5e9, 0.56)
    );
    waterCol.position.set(st2X, tableY + 0.05 + waterH / 2, st2Z);
    scene.add(waterCol);

    const waterSurfMat = createWaterWaveShaderMaterial({
      deepColor: 0x0284c7,
      shallowColor: 0x7dd3fc,
      opacity: 0.82,
      mode: 2,
    });
    const waterSurf = new THREE.Mesh(new THREE.CircleGeometry(beakerR * 0.92, 32), waterSurfMat);
    waterSurf.rotation.x = -Math.PI / 2;
    waterSurf.position.set(st2X, tableY + 0.05 + waterH + 0.005, st2Z);
    scene.add(waterSurf);

    // ---------------- STATION 3 (RIGHT): BUNSEN BURNER & FLAME TEST ----------------
    const st3X = 2.75;
    const st3Z = -0.35;

    const burnerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.54, 0.14, 28),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.32 })
    );
    burnerBase.position.set(st3X, tableY + 0.07, st3Z);
    burnerBase.castShadow = true;
    scene.add(burnerBase);

    const burnerCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.16, 0.22, 20),
      brassMat
    );
    burnerCollar.position.set(st3X, tableY + 0.24, st3Z);
    scene.add(burnerCollar);

    const burnerTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.095, 0.82, 20),
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0xe2e8f0, metalness: 0.85, roughness: 0.25 })
    );
    burnerTube.position.set(st3X, tableY + 0.72, st3Z);
    burnerTube.castShadow = true;
    scene.add(burnerTube);

    // Volumetric Beilstein flame cone (turns vivid GREEN for PVC!)
    const flameMat = createBeilsteinFlameShader();
    const flameMesh = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.92, 24, 16, true), flameMat);
    flameMesh.position.set(st3X, tableY + 1.56, st3Z);
    scene.add(flameMesh);

    const flameLight = new THREE.PointLight(0x38bdf8, 1.4, 4.5);
    flameLight.position.set(st3X, tableY + 1.55, st3Z + 0.2);
    scene.add(flameLight);

    // Copper wire holder rod (visible during flame test)
    const wireHolder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.015, 0.015, 1.05, 8),
      new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.88, roughness: 0.22 })
    );
    wireHolder.rotation.z = Math.PI / 2 - 0.15;
    wireHolder.position.set(st3X + 0.58, tableY + 1.54, st3Z);
    scene.add(wireHolder);

    // ---------------- FRONT SPECIMEN TRAY (6 PBR SAMPLES) ----------------
    const tray = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.08, 0.92),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.2 })
    );
    tray.position.set(0, tableY + 0.04, 1.48);
    tray.receiveShadow = true;
    scene.add(tray);

    const sampleMaterials: THREE.Material[] = [
      // 0: Fer (Fe) — dark brushed steel
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0x64748b, metalness: 0.88, roughness: 0.34 }),
      // 1: Cuivre (Cu) — reddish-orange copper
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0xc2653a, metalness: 0.92, roughness: 0.22 }),
      // 2: Aluminium (Al) — bright light silver
      new THREE.MeshStandardMaterial({ map: metalTex, color: 0xe2e8f0, metalness: 0.86, roughness: 0.2 }),
      // 3: PVC — matte rigid grey polymer
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.04, roughness: 0.55 }),
      // 4: PE — translucent milky flexible disc
      new THREE.MeshPhysicalMaterial({ color: 0xf1f5f9, roughness: 0.35, metalness: 0.0, transmission: 0.25, clearcoat: 0.3 }),
      // 5: Verre — transparent borosilicate block
      createGlassMaterial(1.52, 0xdff6ff, 0.42),
    ];

    const sampleMeshes: THREE.Mesh[] = [];
    const trayPositions: THREE.Vector3[] = [];
    const sampleGeo = new THREE.BoxGeometry(0.36, 0.24, 0.36);

    MATERIALS_3AC.forEach((_, idx) => {
      const tx = -2.65 + idx * 1.06;
      const home = new THREE.Vector3(tx, tableY + 0.2, 1.48);
      trayPositions.push(home);
      const mesh = new THREE.Mesh(sampleGeo, sampleMaterials[idx]);
      mesh.position.copy(home);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      scene.add(mesh);
      sampleMeshes.push(mesh);
    });

    // Crisp labels below HUD pill
    const lblSt1 = createDynamicLabel('1. Aimant & Conductivité', '#38bdf8');
    lblSt1.sprite.scale.set(2.0, 0.34, 1);
    lblSt1.sprite.position.set(st1X, tableY + 1.85, st1Z);

    const lblSt2 = createDynamicLabel('2. Eau douce (ρ = 1,0)', '#7dd3fc');
    lblSt2.sprite.scale.set(1.9, 0.34, 1);
    lblSt2.sprite.position.set(st2X, tableY + 1.95, st2Z);

    const lblSt3 = createDynamicLabel('3. Test à la flamme', '#fbbf24');
    lblSt3.sprite.scale.set(1.9, 0.34, 1);
    lblSt3.sprite.position.set(st3X, tableY + 2.38, st3Z);

    const lblActive = createDynamicLabel('Fer (Fe) · Aimanté & Conducteur', '#34d399');
    lblActive.sprite.scale.set(2.55, 0.4, 1);
    lblActive.sprite.position.set(0, tableY + 2.82, 0);

    scene.add(lblSt1.sprite, lblSt2.sprite, lblSt3.sprite, lblActive.sprite);

    return {
      scene,
      cameraPos: [0.0, 3.25, 6.95] as [number, number, number],
      targetPos: [0.0, 1.25, 0.1] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const matIdx = Math.max(0, Math.min(5, Math.round(params.material ?? 0)));
        const testIdx = Math.max(0, Math.min(2, Math.round(params.testMode ?? 0)));
        const mat = MATERIALS_3AC[matIdx];

        const lerpAlpha = Math.min(1, dt * 7);

        // Compute active target position for selected specimen
        let activeTarget = new THREE.Vector3();
        if (testIdx === 0) {
          // Station 1: if magnetic (Fe), snap toward magnet pole; otherwise sit across brass conductivity probes
          activeTarget = mat.magnetic
            ? new THREE.Vector3(st1X + 0.1, tableY + 0.72, st1Z - 0.32)
            : new THREE.Vector3(st1X + 0.45, tableY + 0.46, st1Z + 0.2);
        } else if (testIdx === 1) {
          // Station 2: float at water surface (PE) or sink to beaker bottom
          const bob = playing && mat.floatsFreshWater ? Math.sin(elapsed * 3.0) * 0.025 : 0;
          const yInWater = mat.floatsFreshWater
            ? tableY + 0.05 + waterH - 0.03 + bob
            : tableY + 0.2;
          activeTarget = new THREE.Vector3(st2X, yInWater, st2Z);
        } else {
          // Station 3: held right in outer flame cone
          activeTarget = new THREE.Vector3(st3X + 0.06, tableY + 1.46, st3Z);
        }

        // Smoothly move each specimen
        sampleMeshes.forEach((mesh, idx) => {
          const dest = idx === matIdx ? activeTarget : trayPositions[idx];
          mesh.position.lerp(dest, lerpAlpha);
          const targetRotY = idx === matIdx && playing ? elapsed * 0.4 : 0;
          mesh.rotation.y += (targetRotY - mesh.rotation.y) * lerpAlpha;
        });

        // Station 1 visuals: magnet glow + conductivity bulb
        const magActive = testIdx === 0 && mat.magnetic;
        magGlowMat.opacity = magActive ? 0.55 + 0.3 * Math.sin(elapsed * 6) : 0.0;

        const condOn = testIdx === 0 && mat.conductor;
        bulbFilamentMat.emissiveIntensity = condOn ? 2.4 : 0.0;
        condBulbHalo.material.opacity = condOn ? 0.85 : 0.0;

        // Station 2 visuals: animated GLSL water
        if (playing) {
          waterSurfMat.uniforms.uTime.value = elapsed;
          waterSurfMat.uniforms.uAmplitude.value = testIdx === 1 ? 0.022 : 0.008;
        }

        // Station 3 visuals: Bunsen flame (vivid emerald green for PVC!)
        if (playing) {
          flameMat.uniforms.uTime.value = elapsed;
        }
        const isGreen = testIdx === 2 && mat.greenFlame;
        const isYellow = testIdx === 2 && matIdx === 4; // PE luminous flame
        flameMat.uniforms.uGreenMix.value += ((isGreen ? 1.0 : 0.0) - flameMat.uniforms.uGreenMix.value) * lerpAlpha;
        flameMat.uniforms.uYellowMix.value += ((isYellow ? 1.0 : 0.0) - flameMat.uniforms.uYellowMix.value) * lerpAlpha;
        flameMat.uniforms.uIntensity.value = testIdx === 2 ? 1.0 : 0.55;
        flameLight.color.setHex(isGreen ? 0x10b981 : isYellow ? 0xf59e0b : 0x38bdf8);
        flameLight.intensity = testIdx === 2 ? 2.1 : 0.7;
        wireHolder.visible = testIdx === 2;

        // Crisp live labels
        const inGoal = isReal && matIdx === 3 && testIdx === 2;
        const summary =
          testIdx === 0
            ? `${mat.shortLabel} : ${mat.magnetic ? 'Aimanté' : 'Non aim.'} · ${mat.conductor ? 'Conducteur' : 'Isolant'}`
            : testIdx === 1
              ? `${mat.shortLabel} (ρ=${mat.density}) : ${mat.floatsFreshWater ? 'FLOTTE' : 'COULE'}`
              : isGreen
                ? 'PVC : FLAMME VERTE (Cl) !'
                : `${mat.shortLabel} : ${mat.flameFr}`;

        lblActive.setText(inGoal ? 'OK · PVC détecté (Flamme verte) !' : summary, inGoal || isGreen ? '#34d399' : '#38bdf8');
        lblSt1.setText('1. Aimant & Conductivité', testIdx === 0 ? '#34d399' : '#94a3b8');
        lblSt2.setText('2. Eau douce (ρ = 1,0)', testIdx === 1 ? '#38bdf8' : '#94a3b8');
        lblSt3.setText(isGreen ? '3. Flamme VERTE (PVC) !' : '3. Test à la flamme', testIdx === 2 ? (isGreen ? '#34d399' : '#fbbf24') : '#94a3b8');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. MECHANICAL FORCE VECTOR — 3D Spring Dynamometer + Glowing Vector Arrow
  // ==========================================================================
  if (labId === 'mechanical-force-vector') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.2, 4.8);
    scene.add(table);
    const tableY = 0.16;

    const metalTex = createBrushedMetalTexture('#cbd5e1');
    textures.push(metalTex);

    // Calibrated cm coordinate board behind apparatus
    // 10 cm horizontally = 4.4 world units -> 0.44 world units per cm
    const gridTex = createForceGridTexture();
    textures.push(gridTex);

    const boardW = 5.9;
    const boardH = 4.4;
    const boardMesh = new THREE.Mesh(
      new THREE.BoxGeometry(boardW, boardH, 0.08),
      [
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }),
        new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 }),
        new THREE.MeshBasicMaterial({ map: gridTex }),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 }),
      ]
    );
    // Align origin A of texture (110/1024, 668/768) with world point A = (-2.25, tableY + 0.58, 0)
    const originWorldX = -2.25;
    const originWorldY = tableY + 0.58;
    const unitsPerCm = (76 / 1024) * boardW; // ~0.4379 world units per cm
    boardMesh.position.set(
      originWorldX + (0.5 - 110 / 1024) * boardW,
      originWorldY + (668 / 768 - 0.5) * boardH,
      -0.72
    );
    boardMesh.castShadow = true;
    boardMesh.receiveShadow = true;
    scene.add(boardMesh);

    // Heavy anchored block with brass ring at Point A
    const blockShadow = createSoftContactShadow(0.85, 0.45);
    blockShadow.position.set(originWorldX - 0.35, tableY + 0.004, 0);
    scene.add(blockShadow);

    const blockMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.85, 0.72, 0.78),
      new THREE.MeshStandardMaterial({ color: 0x475569, map: metalTex, metalness: 0.62, roughness: 0.38 })
    );
    blockMesh.position.set(originWorldX - 0.48, tableY + 0.36, 0);
    blockMesh.castShadow = true;
    blockMesh.receiveShadow = true;
    scene.add(blockMesh);

    // Point A glowing anchor pin
    const pointAMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.085, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.7, metalness: 0.7, roughness: 0.2 })
    );
    pointAMesh.position.set(originWorldX, originWorldY, 0);
    pointAMesh.castShadow = true;
    scene.add(pointAMesh);

    // Rotating Tubular Spring Dynamometer pivoting around Point A
    const dynPivot = new THREE.Group();
    dynPivot.position.set(originWorldX, originWorldY, -0.18);
    scene.add(dynPivot);

    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    const steelMat = new THREE.MeshStandardMaterial({ map: metalTex, color: 0xe2e8f0, metalness: 0.88, roughness: 0.2 });

    // Hook & inner pull shaft
    const hookRing = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.018, 10, 20), brassMat);
    hookRing.position.set(0.07, 0, 0);
    dynPivot.add(hookRing);

    const pullRod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.0, 10), steelMat);
    pullRod.rotation.z = Math.PI / 2;
    pullRod.castShadow = true;
    dynPivot.add(pullRod);

    // Transparent borosilicate tubular barrel (createGlassMaterial with 3 args: ior FIRST!)
    const barrelLen = 1.65;
    const barrelR = 0.145;
    const barrelStart = 0.42;
    const barrelGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR, barrelR, barrelLen, 28, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.24)
    );
    barrelGlass.rotation.z = Math.PI / 2;
    barrelGlass.position.set(barrelStart + barrelLen / 2, 0, 0);
    dynPivot.add(barrelGlass);

    // Metallic end caps + pull handle ring on outer end
    const capLeft = new THREE.Mesh(new THREE.CylinderGeometry(barrelR * 1.06, barrelR * 1.06, 0.1, 24), steelMat);
    capLeft.rotation.z = Math.PI / 2;
    capLeft.position.set(barrelStart, 0, 0);
    const capRight = capLeft.clone();
    capRight.position.set(barrelStart + barrelLen, 0, 0);
    const endHandle = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.025, 10, 24), brassMat);
    endHandle.position.set(barrelStart + barrelLen + 0.14, 0, 0);
    dynPivot.add(capLeft, capRight, endHandle);

    // Helical coil spring anchored to far cap and stretching inward
    const springMesh = new THREE.Mesh(createUnitSpringGeometry(11, 0.085, 0.017), steelMat);
    springMesh.position.set(barrelStart + 0.1, 0, 0);
    springMesh.castShadow = true;
    dynPivot.add(springMesh);

    // Bright red plunger indicator disk inside barrel
    const plunger = new THREE.Mesh(
      new THREE.CylinderGeometry(barrelR * 0.84, barrelR * 0.84, 0.07, 24),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.45, roughness: 0.3 })
    );
    plunger.rotation.z = Math.PI / 2;
    dynPivot.add(plunger);

    // Glowing 3D Force Vector Arrow F⃗ (positioned slightly in front at z = +0.22 so it pops cleanly)
    const vecPivot = new THREE.Group();
    vecPivot.position.set(originWorldX, originWorldY, 0.24);
    scene.add(vecPivot);

    const vecMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.85,
      roughness: 0.22,
      metalness: 0.2,
    });
    const vecShaft = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1.0, 18), vecMat);
    vecShaft.rotation.z = -Math.PI / 2;
    vecShaft.castShadow = true;

    const vecGlowShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, 1.0, 18, 1, true),
      createGlowingBeamMaterial(0x10b981, 0.42)
    );
    vecGlowShaft.rotation.z = -Math.PI / 2;

    const vecHead = new THREE.Mesh(new THREE.ConeGeometry(0.135, 0.34, 20), vecMat);
    vecHead.rotation.z = -Math.PI / 2;
    vecHead.castShadow = true;
    vecPivot.add(vecShaft, vecGlowShaft, vecHead);

    // Projection component vectors Fx (sky) & Fy (amber)
    const fxShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.0, 12),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.78 })
    );
    fxShaft.rotation.z = -Math.PI / 2;
    const fyShaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.0, 12),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.78 })
    );
    scene.add(fxShaft, fyShaft);

    // Crisp labels below HUD pill
    const lblForce = createDynamicLabel('F = 5.0 N · L = 5.0 cm', '#34d399');
    lblForce.sprite.scale.set(2.3, 0.4, 1);
    lblForce.sprite.position.set(0.3, tableY + 3.65, 0.4);

    const lblScale = createDynamicLabel('Échelle : 1 cm ↔ 1 N', '#38bdf8');
    lblScale.sprite.scale.set(2.0, 0.35, 1);
    lblScale.sprite.position.set(2.35, tableY + 3.05, 0.4);

    const lblComp = createDynamicLabel('Fx = 5.0 N · Fy = 0.0 N', '#fbbf24');
    lblComp.sprite.scale.set(2.2, 0.35, 1);
    lblComp.sprite.position.set(0.3, tableY + 3.15, 0.4);

    scene.add(lblForce.sprite, lblScale.sprite, lblComp.sprite);

    let smoothF = 5;
    let smoothAngle = 0;

    return {
      scene,
      cameraPos: [0.35, 2.55, 7.1] as [number, number, number],
      targetPos: [0.15, 1.85, -0.1] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const targetF = Math.max(1, Math.min(10, params.forceN ?? 5));
        const targetAngle = Math.max(0, Math.min(90, params.angleDeg ?? 0));
        const scaleIdx = Math.round(params.scaleCm ?? 0) === 1 ? 1 : 0;
        const scaleNPerCm = scaleIdx === 1 ? 2 : 1;

        const alpha = Math.min(1, dt * 8);
        smoothF += (targetF - smoothF) * alpha;
        smoothAngle += (targetAngle - smoothAngle) * alpha;

        const rad = (smoothAngle * Math.PI) / 180;
        const vecLenCm = smoothF / scaleNPerCm;
        const vecWorldLen = Math.max(0.38, vecLenCm * unitsPerCm);

        // Rotate dynamometer & force vector cleanly around Point A
        dynPivot.rotation.z = rad;
        vecPivot.rotation.z = rad;

        // Dynamometer spring stretch (always reflects actual F in N, independent of drawing scale!)
        const fFrac = smoothF / 10;
        const springLen = 0.38 + fFrac * 1.05;
        springMesh.scale.set(springLen, 1, 1);
        springMesh.position.x = barrelStart + barrelLen - 0.1 - springLen;
        plunger.position.x = barrelStart + barrelLen - 0.1 - springLen;
        const rodLen = Math.max(0.15, plunger.position.x - 0.08);
        pullRod.scale.set(1, rodLen, 1);
        pullRod.position.x = 0.08 + rodLen / 2;

        // Force vector arrow length matches calibrated cm grid!
        const headLen = 0.34;
        const shaftLen = Math.max(0.12, vecWorldLen - headLen);
        vecShaft.scale.set(1, shaftLen, 1);
        vecShaft.position.x = shaftLen / 2;
        vecGlowShaft.scale.set(1, shaftLen, 1);
        vecGlowShaft.position.x = shaftLen / 2;
        vecHead.position.x = shaftLen + headLen / 2;

        if (playing) {
          (vecGlowShaft.material as THREE.ShaderMaterial).uniforms.uTime.value = elapsed;
        }

        // Fx and Fy projection segments on the grid plane
        const tipX = originWorldX + vecWorldLen * Math.cos(rad);
        const tipY = originWorldY + vecWorldLen * Math.sin(rad);
        const showFx = smoothAngle < 89;
        const showFy = smoothAngle > 1;

        fxShaft.visible = showFx;
        if (showFx) {
          const lx = Math.max(0.05, tipX - originWorldX);
          fxShaft.scale.set(1, lx, 1);
          fxShaft.position.set(originWorldX + lx / 2, originWorldY, 0.14);
        }

        fyShaft.visible = showFy;
        if (showFy) {
          const ly = Math.max(0.05, tipY - originWorldY);
          fyShaft.scale.set(1, ly, 1);
          fyShaft.position.set(tipX, originWorldY + ly / 2, 0.14);
        }

        const Fx = targetF * Math.cos((targetAngle * Math.PI) / 180);
        const Fy = targetF * Math.sin((targetAngle * Math.PI) / 180);
        const inGoal =
          isReal && Math.abs(targetF - 6) < 0.05 && Math.abs(targetAngle) < 0.5 && scaleIdx === 1;

        lblForce.setText(
          inGoal
            ? `OK · F = 6.0 N · L = 3.00 cm`
            : `F = ${targetF.toFixed(1)} N · L = ${(targetF / scaleNPerCm).toFixed(2)} cm`,
          inGoal ? '#34d399' : '#34d399'
        );
        lblScale.setText(`Échelle : 1 cm ↔ ${scaleNPerCm} N`, '#38bdf8');
        lblComp.setText(`Fx = ${Fx.toFixed(2)} N · Fy = ${Fy.toFixed(2)} N`, '#fbbf24');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. VOLTAGE ADDITIVITY (SERIES VS PARALLEL) — 2 Lamps + 3 Digital Voltmeters
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(9.6, 4.9);
  scene.add(table);
  const tableY = 0.16;

  // Contact shadows
  [-3.1, -0.35, 2.45].forEach((sx) => {
    const sh = createSoftContactShadow(1.0, 0.42);
    sh.position.set(sx, tableY + 0.004, -0.35);
    scene.add(sh);
  });

  // Realistic DC Generator on the left
  const gen = createRealisticGenerator([-3.1, tableY, -0.5]);
  scene.add(gen.group);

  // Helper to build a realistic 3D porcelain-socket incandescent bulb
  const lampHaloTex = createGlowTexture('rgba(254,249,195,0.95)', 'rgba(245,158,11,0.38)');
  textures.push(lampHaloTex);

  const buildLamp = (x: number, z: number) => {
    const grp = new THREE.Group();
    grp.position.set(x, tableY, z);

    const base = new THREE.Mesh(
      new THREE.BoxGeometry(1.1, 0.16, 0.9),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.25 })
    );
    base.position.y = 0.08;
    base.castShadow = true;
    base.receiveShadow = true;
    grp.add(base);

    // Porcelain screw holder
    const socket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.28, 0.28, 24),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.12 })
    );
    socket.position.y = 0.3;
    socket.castShadow = true;
    grp.add(socket);

    // Left / right binding posts
    const postMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.85, roughness: 0.22 });
    [-0.42, 0.42].forEach((px) => {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.2, 14), postMat);
      post.position.set(px, 0.22, 0);
      grp.add(post);
    });

    // Glowing filament core
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.0,
      roughness: 0.2,
    });
    const filament = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.022, 10, 20), filamentMat);
    filament.position.y = 0.68;
    grp.add(filament);

    // Borosilicate glass bulb dome (createGlassMaterial with 3 args: ior FIRST!)
    const bulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.32, 28, 24),
      createGlassMaterial(1.52, 0xfff8e7, 0.25)
    );
    bulb.position.y = 0.72;
    grp.add(bulb);

    const halo = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: lampHaloTex,
        transparent: true,
        opacity: 0.5,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      })
    );
    halo.position.y = 0.72;
    halo.scale.set(1.55, 1.55, 1);
    grp.add(halo);

    const light = new THREE.PointLight(0xfde68a, 1.0, 4.5);
    light.position.set(0, 0.9, 0.25);
    grp.add(light);

    scene.add(grp);
    return {
      group: grp,
      filamentMat,
      halo,
      light,
      leftTerm: [x - 0.42, tableY + 0.28, z] as [number, number, number],
      rightTerm: [x + 0.42, tableY + 0.28, z] as [number, number, number],
    };
  };

  const lamp1 = buildLamp(-0.35, -0.5);
  const lamp2 = buildLamp(2.45, -0.5);

  // Helper to build a tilted 3D digital voltmeter
  const buildVoltmeter = (x: number, z: number, title: string, accentHex: number) => {
    const grp = new THREE.Group();
    grp.position.set(x, tableY, z);

    const holster = new THREE.Mesh(
      new THREE.BoxGeometry(1.42, 0.72, 0.52),
      new THREE.MeshStandardMaterial({ color: accentHex, roughness: 0.55, metalness: 0.15 })
    );
    holster.position.y = 0.36;
    holster.rotation.x = -0.35;
    holster.castShadow = true;
    holster.receiveShadow = true;
    grp.add(holster);

    const face = new THREE.Mesh(
      new THREE.BoxGeometry(1.26, 0.62, 0.54),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.25 })
    );
    face.position.y = 0.36;
    face.rotation.x = -0.35;
    grp.add(face);

    const lcd = createVoltmeterLcdTexture(title);
    textures.push(lcd.tex);
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.12, 0.48),
      new THREE.MeshBasicMaterial({ map: lcd.tex })
    );
    screen.position.set(0, 0.42, 0.26);
    screen.rotation.x = -0.35;
    grp.add(screen);

    // V (+) & COM (-) jacks on top back
    const jackV = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: 0xef4444 })
    );
    jackV.position.set(-0.35, 0.65, -0.15);
    const jackCom = new THREE.Mesh(
      new THREE.CylinderGeometry(0.045, 0.045, 0.08, 12),
      new THREE.MeshStandardMaterial({ color: 0x1e293b })
    );
    jackCom.position.set(0.35, 0.65, -0.15);
    grp.add(jackV, jackCom);

    scene.add(grp);
    return {
      group: grp,
      update: lcd.update,
      vTerm: [x - 0.35, tableY + 0.66, z - 0.15] as [number, number, number],
      comTerm: [x + 0.35, tableY + 0.66, z - 0.15] as [number, number, number],
    };
  };

  const vmG = buildVoltmeter(-3.1, 1.38, 'V_G (Gén.)', 0x0284c7);
  const vm1 = buildVoltmeter(-0.35, 1.38, 'V₁ (Lampe L₁)', 0x059669);
  const vm2 = buildVoltmeter(2.45, 1.38, 'V₂ (Lampe L₂)', 0xd97706);

  // Permanent parallel measurement leads from the 3 voltmeters to G, L₁, and L₂
  scene.add(
    createWire([vmG.vTerm, [-3.45, tableY + 0.45, 0.65], gen.posTerminal], 0xef4444, 0.02),
    createWire([vmG.comTerm, [-2.85, tableY + 0.45, 0.65], gen.negTerminal], 0x334155, 0.02),
    createWire([vm1.vTerm, [-0.77, tableY + 0.45, 0.45], lamp1.leftTerm], 0xef4444, 0.02),
    createWire([vm1.comTerm, [0.07, tableY + 0.45, 0.45], lamp1.rightTerm], 0x334155, 0.02),
    createWire([vm2.vTerm, [2.03, tableY + 0.45, 0.45], lamp2.leftTerm], 0xef4444, 0.02),
    createWire([vm2.comTerm, [2.87, tableY + 0.45, 0.45], lamp2.rightTerm], 0x334155, 0.02)
  );

  // ---------------- TOPOLOGY A: SERIES CIRCUIT GROUP ----------------
  const seriesGroup = new THREE.Group();
  seriesGroup.add(
    createWire([gen.posTerminal, [-3.45, tableY + 0.35, -1.55], [-0.77, tableY + 0.35, -1.55], lamp1.leftTerm], 0xef4444, 0.032),
    createWire([lamp1.rightTerm, [0.95, tableY + 0.32, -0.5], lamp2.leftTerm], 0xf59e0b, 0.032),
    createWire([lamp2.rightTerm, [3.15, tableY + 0.25, -1.65], [-2.95, tableY + 0.25, -1.75], gen.negTerminal], 0x1e293b, 0.032)
  );

  const seriesCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(...gen.posTerminal),
    new THREE.Vector3(-3.45, tableY + 0.38, -1.55),
    new THREE.Vector3(-0.77, tableY + 0.38, -1.55),
    new THREE.Vector3(...lamp1.leftTerm),
    new THREE.Vector3(...lamp1.rightTerm),
    new THREE.Vector3(...lamp2.leftTerm),
    new THREE.Vector3(...lamp2.rightTerm),
    new THREE.Vector3(3.15, tableY + 0.28, -1.65),
    new THREE.Vector3(-2.95, tableY + 0.28, -1.75),
    new THREE.Vector3(...gen.negTerminal),
  ]);
  const seriesArrows = createCurrentArrows(seriesCurve, 12, 0xfacc15);
  seriesGroup.add(seriesArrows.group);
  scene.add(seriesGroup);

  // ---------------- TOPOLOGY B: PARALLEL CIRCUIT GROUP ----------------
  const parallelGroup = new THREE.Group();
  const nodePos: [number, number, number] = [-1.45, tableY + 0.35, -1.45];
  const nodeNeg: [number, number, number] = [-1.45, tableY + 0.25, -1.85];
  parallelGroup.add(
    // Main bus from generator
    createWire([gen.posTerminal, [-3.45, tableY + 0.35, -1.45], nodePos], 0xef4444, 0.034),
    createWire([nodeNeg, [-2.95, tableY + 0.25, -1.85], gen.negTerminal], 0x1e293b, 0.034),
    // Branch 1 (L1)
    createWire([nodePos, [-0.77, tableY + 0.35, -1.45], lamp1.leftTerm], 0xef4444, 0.03),
    createWire([lamp1.rightTerm, [0.15, tableY + 0.25, -1.85], nodeNeg], 0x1e293b, 0.03),
    // Branch 2 (L2)
    createWire([nodePos, [2.03, tableY + 0.35, -1.45], lamp2.leftTerm], 0xef4444, 0.03),
    createWire([lamp2.rightTerm, [2.95, tableY + 0.25, -1.85], nodeNeg], 0x1e293b, 0.03)
  );

  // Node junction spheres
  const nodeMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.7 });
  [nodePos, nodeNeg].forEach((pt) => {
    const sph = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), nodeMat);
    sph.position.set(...pt);
    parallelGroup.add(sph);
  });

  const parCurve1 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(...gen.posTerminal),
    new THREE.Vector3(-3.45, tableY + 0.38, -1.45),
    new THREE.Vector3(...nodePos),
    new THREE.Vector3(-0.77, tableY + 0.38, -1.45),
    new THREE.Vector3(...lamp1.leftTerm),
    new THREE.Vector3(...lamp1.rightTerm),
    new THREE.Vector3(0.15, tableY + 0.28, -1.85),
    new THREE.Vector3(...nodeNeg),
    new THREE.Vector3(...gen.negTerminal),
  ]);
  const parCurve2 = new THREE.CatmullRomCurve3([
    new THREE.Vector3(...nodePos),
    new THREE.Vector3(2.03, tableY + 0.38, -1.45),
    new THREE.Vector3(...lamp2.leftTerm),
    new THREE.Vector3(...lamp2.rightTerm),
    new THREE.Vector3(2.95, tableY + 0.28, -1.85),
    new THREE.Vector3(...nodeNeg),
  ]);
  const parArrows1 = createCurrentArrows(parCurve1, 9, 0x34d399);
  const parArrows2 = createCurrentArrows(parCurve2, 8, 0xfbbf24);
  parallelGroup.add(parArrows1.group, parArrows2.group);
  parallelGroup.visible = false;
  scene.add(parallelGroup);

  // Subtle decorative divider rail (unused helper check avoided cleanly)
  const railBar = new THREE.Mesh(
    new THREE.CylinderGeometry(0.015, 0.015, 1.0, 8),
    new THREE.MeshStandardMaterial({ color: 0x334155 })
  );
  orientSegmentBetween(
    railBar,
    new THREE.Vector3(-3.8, tableY + 0.03, 0.72),
    new THREE.Vector3(3.4, tableY + 0.03, 0.72)
  );
  scene.add(railBar);

  // Crisp labels below HUD pill
  const lblLaw = createDynamicLabel('Série : U₁ + U₂ = U_G (9.0 V)', '#34d399');
  lblLaw.sprite.scale.set(2.55, 0.4, 1);
  lblLaw.sprite.position.set(0.0, tableY + 2.48, -0.35);

  const lblL1 = createDynamicLabel('L₁ : 3.60 V', '#34d399');
  lblL1.sprite.scale.set(1.5, 0.32, 1);
  lblL1.sprite.position.set(-0.35, tableY + 1.58, -0.5);

  const lblL2 = createDynamicLabel('L₂ : 5.40 V', '#fbbf24');
  lblL2.sprite.scale.set(1.5, 0.32, 1);
  lblL2.sprite.position.set(2.45, tableY + 1.58, -0.5);

  scene.add(lblLaw.sprite, lblL1.sprite, lblL2.sprite);

  let phase = 0;

  return {
    scene,
    cameraPos: [0.0, 3.35, 6.75] as [number, number, number],
    targetPos: [-0.15, 0.95, 0.1] as [number, number, number],
    update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
      const isParallel = Math.round(params.circuitType ?? 0) === 1;
      const uG = Math.max(3, Math.min(12, params.uGen ?? 9));
      const r1Pct = Math.max(20, Math.min(80, params.rRatio ?? 40));

      const u1 = isParallel ? uG : uG * (r1Pct / 100);
      const u2 = isParallel ? uG : uG * ((100 - r1Pct) / 100);

      gen.setVoltage(uG, 'V');
      vmG.update(`${uG.toFixed(2)} V`, isParallel ? 'PARALLÈLE' : 'SÉRIE', '#38bdf8');
      vm1.update(`${u1.toFixed(2)} V`, `r₁=${r1Pct}%`, '#34d399');
      vm2.update(`${u2.toFixed(2)} V`, `r₂=${100 - r1Pct}%`, '#fbbf24');

      seriesGroup.visible = !isParallel;
      parallelGroup.visible = isParallel;

      // Dynamic lamp glow proportional to voltage across each lamp
      const b1 = Math.pow(u1 / 12, 1.25);
      const b2 = Math.pow(u2 / 12, 1.25);

      lamp1.filamentMat.emissiveIntensity = 0.25 + b1 * 3.0;
      lamp1.halo.material.opacity = 0.15 + b1 * 0.8;
      lamp1.halo.scale.setScalar(1.0 + b1 * 0.95);
      lamp1.light.intensity = 0.25 + b1 * 2.2;

      lamp2.filamentMat.emissiveIntensity = 0.25 + b2 * 3.0;
      lamp2.halo.material.opacity = 0.15 + b2 * 0.8;
      lamp2.halo.scale.setScalar(1.0 + b2 * 0.95);
      lamp2.light.intensity = 0.25 + b2 * 2.2;

      if (playing) {
        phase = (phase + dt * (0.12 + (uG / 12) * 0.22)) % 1;
      }
      seriesArrows.update(phase, !isParallel);
      parArrows1.update(phase, isParallel);
      parArrows2.update(phase * 1.15, isParallel);

      const inGoal =
        isReal && !isParallel && Math.abs(uG - 12) < 0.1 && Math.abs(r1Pct - 25) < 0.5;

      lblLaw.setText(
        inGoal
          ? 'OK · U₁ (3.0V) + U₂ (9.0V) = 12.0V'
          : isParallel
            ? `Dérivation : U₁ = U₂ = U_G = ${uG.toFixed(1)} V`
            : `Série : ${u1.toFixed(1)} + ${u2.toFixed(1)} = ${(u1 + u2).toFixed(1)} V`,
        inGoal ? '#34d399' : isParallel ? '#38bdf8' : '#34d399'
      );
      lblL1.setText(`L₁ : ${u1.toFixed(2)} V`, '#34d399');
      lblL2.setText(`L₂ : ${u2.toFixed(2)} V`, '#fbbf24');
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
