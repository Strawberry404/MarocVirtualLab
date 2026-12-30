import * as THREE from 'three';

export function createBaseLabScene(): THREE.Scene {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1121);
  scene.fog = new THREE.Fog(0x0b1121, 20, 48);

  const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.95);
  scene.add(hemi);

  const key = new THREE.DirectionalLight(0xfff7ed, 1.45);
  key.position.set(6, 12, 7.5);
  key.castShadow = true;
  key.shadow.mapSize.width = 1024;
  key.shadow.mapSize.height = 1024;
  key.shadow.bias = -0.0004;
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 32;
  key.shadow.camera.left = -9;
  key.shadow.camera.right = 9;
  key.shadow.camera.top = 9;
  key.shadow.camera.bottom = -9;
  scene.add(key);

  const fill = new THREE.DirectionalLight(0x38bdf8, 0.5);
  fill.position.set(-7, 6, -6);
  scene.add(fill);

  const floorGeo = new THREE.PlaneGeometry(46, 46);
  const floorMat = new THREE.MeshStandardMaterial({
    color: 0x0e1629,
    roughness: 0.92,
    metalness: 0.06,
    // Drawn first without writing depth, so vectors, rays or loads going below y = 0 stay visible
    depthWrite: false,
  });
  const floor = new THREE.Mesh(floorGeo, floorMat);
  floor.renderOrder = -10;
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -0.02;
  floor.receiveShadow = true;
  scene.add(floor);

  const grid = new THREE.GridHelper(26, 26, 0x233254, 0x14203b);
  grid.position.y = -0.01;
  scene.add(grid);

  return scene;
}

/** Realistic laboratory epoxy benchtop with brushed aluminum trim, front cm ruler and legs */
export function createLabTable(width = 9, depth = 4.6, opacity = 1): THREE.Group {
  const group = new THREE.Group();

  // Procedural subtle slate texture + front cm graduation strip
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#1b263b';
  ctx.fillRect(0, 0, 512, 256);
  // Subtle lab grid on tabletop
  ctx.strokeStyle = 'rgba(148,163,184,0.08)';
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
  // Metric ruler strip near front edge
  ctx.fillStyle = 'rgba(15,23,42,0.55)';
  ctx.fillRect(0, 232, 512, 24);
  ctx.strokeStyle = 'rgba(148,163,184,0.45)';
  for (let i = 0; i <= 64; i++) {
    const x = (i / 64) * 512;
    const h = i % 8 === 0 ? 14 : i % 4 === 0 ? 9 : 5;
    ctx.beginPath();
    ctx.moveTo(x, 256);
    ctx.lineTo(x, 256 - h);
    ctx.stroke();
  }
  const topTex = new THREE.CanvasTexture(canvas);
  topTex.anisotropy = 4;

  const sideMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.55 });
  const topMat = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.58, metalness: 0.18 });
  const table = new THREE.Mesh(new THREE.BoxGeometry(width, 0.16, depth), [
    sideMat,
    sideMat,
    topMat,
    sideMat,
    sideMat,
    sideMat,
  ]);
  table.position.y = 0.08;
  table.receiveShadow = true;
  table.castShadow = true;
  group.add(table);

  // Front aluminum trim rail
  const trim = new THREE.Mesh(
    new THREE.BoxGeometry(width + 0.04, 0.05, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.78, roughness: 0.28 })
  );
  trim.position.set(0, 0.08, depth / 2 + 0.01);
  group.add(trim);

  if (opacity < 1) makeSeeThrough(group, opacity);
  return group;
}

/** Turns a support (bench, base plate, ground) translucent so vectors passing behind or through it stay readable */
export function makeSeeThrough(object: THREE.Object3D, opacity = 0.42): void {
  object.traverse((obj) => {
    if (!(obj instanceof THREE.Mesh)) return;
    const mats: THREE.Material[] = Array.isArray(obj.material) ? obj.material : [obj.material];
    mats.forEach((m) => {
      m.transparent = true;
      m.opacity = opacity;
      m.depthWrite = false;
    });
    // Before the other transparent items (contact shadows, glass, labels) that rest on it
    obj.renderOrder = -5;
  });
}

/**
 * Adds a faint "x-ray" copy to each mesh of a vector arrow, drawn only where the arrow is hidden by
 * something solid, so a force never disappears inside a table, a cart or a crate.
 */
export function addHiddenArrowGhost(arrow: THREE.Object3D, opacity = 0.42): void {
  const meshes: THREE.Mesh[] = [];
  arrow.traverse((obj) => {
    if (obj instanceof THREE.Mesh) meshes.push(obj);
  });
  meshes.forEach((mesh) => {
    const source = mesh.material as THREE.MeshStandardMaterial;
    const ghostMat = new THREE.MeshBasicMaterial({
      color: source.color,
      transparent: true,
      opacity,
      depthWrite: false,
      depthFunc: THREE.GreaterDepth,
    });
    const ghost = new THREE.Mesh(mesh.geometry, ghostMat);
    ghost.renderOrder = 6;
    ghost.userData.isArrowGhost = true;
    // Some arrows change colour live (motor / resistant work, ...)
    ghost.onBeforeRender = () => {
      ghostMat.color.copy(source.color);
    };
    mesh.add(ghost);
  });
}

export function createTextSprite(text: string, color = '#e2e8f0', bg = 'rgba(15,23,42,0.88)'): THREE.Sprite {
  const dyn = createDynamicLabel(text, color, bg);
  return dyn.sprite;
}

/** Dynamic live-updating label sprite (auto-fits text width & never squishes short symbols) */
export function createDynamicLabel(
  initialText: string,
  initialColor = '#e2e8f0',
  bg = 'rgba(11,16,32,0.92)'
): { sprite: THREE.Sprite; setText: (text: string, color?: string) => void } {
  const canvas = document.createElement('canvas');
  canvas.width = 384;
  canvas.height = 80;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);

  let lastText = '';
  let lastColor = '';

  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false })
  );
  sprite.userData.isLabLabel = true;

  const draw = (text: string, color = initialColor) => {
    const clean = text.replace(/\u20D7/g, '');
    if (clean === lastText && color === lastColor) return;
    lastText = clean;
    lastColor = color;

    // Auto-pick crisp font size so long strings never clip at edges
    let fontSize = 30;
    ctx.font = `bold ${fontSize}px Inter, monospace`;
    let measured = ctx.measureText(clean).width;
    while (measured > 336 && fontSize > 16) {
      fontSize -= 2;
      ctx.font = `bold ${fontSize}px Inter, monospace`;
      measured = ctx.measureText(clean).width;
    }

    const boxW = Math.min(372, Math.max(96, measured + 40));
    const boxX = (384 - boxW) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.roundRect(boxX, 10, boxW, 60, 14);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = `bold ${fontSize}px Inter, monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(clean, 192, 41);
    tex.needsUpdate = true;
  };

  draw(initialText, initialColor);
  sprite.scale.set(1.7, 0.36, 1);
  return { sprite, setText: draw };
}

/** Realistic insulated laboratory wire with metallic banana-plug ends */
export function createWire(points: [number, number, number][], color = 0xef4444, radius = 0.032): THREE.Group {
  const group = new THREE.Group();
  const vecs = points.map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const curve = new THREE.CatmullRomCurve3(vecs, false, 'catmullrom', 0.12);
  const geo = new THREE.TubeGeometry(curve, Math.max(28, points.length * 12), radius, 10, false);
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.55, metalness: 0.12 });
  const cable = new THREE.Mesh(geo, mat);
  cable.castShadow = true;
  group.add(cable);

  const plugMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
  const sleeveMat = new THREE.MeshStandardMaterial({ color, roughness: 0.4 });
  [vecs[0], vecs[vecs.length - 1]].forEach((pt) => {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(radius * 1.6, radius * 1.6, 0.12, 10), sleeveMat);
    sleeve.position.copy(pt);
    const tip = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.9, radius * 0.9, 0.09, 10), plugMat);
    tip.position.copy(pt).add(new THREE.Vector3(0, -0.06, 0));
    group.add(sleeve, tip);
  });

  return group;
}

/** IEC 60062 standard resistor digit colors (0..9) */
const IEC_COLORS = [
  0x111827, // 0 Black
  0x78350f, // 1 Brown
  0xdc2626, // 2 Red
  0xf97316, // 3 Orange
  0xeab308, // 4 Yellow
  0x16a34a, // 5 Green
  0x2563eb, // 6 Blue
  0x7c3aed, // 7 Violet
  0x6b7280, // 8 Grey
  0xf8fafc, // 9 White
];

/** Realistic mounted ceramic resistor whose 4 IEC color bands dynamically reflect the resistance value in Ohms */
export function createRealisticResistor(position: [number, number, number]): {
  group: THREE.Group;
  setResistance: (ohms: number) => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  // Phenolic mounting base
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(1.75, 0.12, 0.65),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.65, metalness: 0.2 })
  );
  base.position.y = 0.06;
  base.receiveShadow = true;
  group.add(base);

  // Metal binding posts & leads
  const postMat = new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 });
  [-0.72, 0.72].forEach((x) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.34, 12), postMat);
    post.position.set(x, 0.24, 0);
    const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.07, 6), new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.25 }));
    nut.position.set(x, 0.32, 0);
    group.add(post, nut);
  });

  // Axial lead bar
  const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.44, 10), postMat);
  lead.rotation.z = Math.PI / 2;
  lead.position.y = 0.38;
  group.add(lead);

  // Shaped ceramic resistor body (waist + end caps)
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xe6cca0, roughness: 0.52, metalness: 0.08 });
  const mid = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.76, 20), bodyMat);
  mid.rotation.z = Math.PI / 2;
  mid.position.y = 0.38;
  mid.castShadow = true;
  const capL = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.18, 20), bodyMat);
  capL.rotation.z = Math.PI / 2;
  capL.position.set(-0.38, 0.38, 0);
  const capR = capL.clone();
  capR.position.set(0.38, 0.38, 0);
  group.add(mid, capL, capR);

  // 4 dynamic IEC bands
  const bandMats = [0, 1, 2, 3].map(
    (i) => new THREE.MeshStandardMaterial({ color: i === 3 ? 0xd97706 : 0xdc2626, roughness: 0.35, metalness: i === 3 ? 0.7 : 0.1 })
  );
  const bandXs = [-0.26, -0.1, 0.06, 0.26];
  bandXs.forEach((bx, i) => {
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.166, 0.166, 0.075, 20), bandMats[i]);
    band.rotation.z = Math.PI / 2;
    band.position.set(bx, 0.38, 0);
    group.add(band);
  });

  let lastOhms = -1;
  const setResistance = (ohms: number) => {
    const val = Math.max(1, Math.round(ohms));
    if (val === lastOhms) return;
    lastOhms = val;
    if (val < 10) {
      bandMats[0].color.setHex(IEC_COLORS[0]);
      bandMats[1].color.setHex(IEC_COLORS[val]);
      bandMats[2].color.setHex(IEC_COLORS[0]);
      return;
    }
    const exp = Math.floor(Math.log10(val)) - 1;
    const twoDigits = Math.round(val / Math.pow(10, exp));
    const d1 = Math.min(9, Math.floor(twoDigits / 10));
    const d2 = Math.min(9, twoDigits % 10);
    const mult = Math.max(0, Math.min(9, exp));
    bandMats[0].color.setHex(IEC_COLORS[d1]);
    bandMats[1].color.setHex(IEC_COLORS[d2]);
    bandMats[2].color.setHex(IEC_COLORS[mult]);
  };
  setResistance(220);

  return { group, setResistance };
}

/** Realistic laboratory Digital Multimeter (Ammeter / Voltmeter) */
export function createMultimeter(
  position: [number, number, number],
  title = 'AMPÈREMÈTRE'
): { group: THREE.Group; setReading: (reading: string, color?: string) => void } {
  const group = new THREE.Group();
  group.position.set(...position);

  // Yellow protective rubber holster
  const holster = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.22, 1.32),
    new THREE.MeshStandardMaterial({ color: 0xeab308, roughness: 0.6, metalness: 0.1 })
  );
  holster.position.y = 0.11;
  holster.castShadow = true;
  group.add(holster);

  // Dark inner face
  const face = new THREE.Mesh(
    new THREE.BoxGeometry(0.82, 0.24, 1.18),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.3 })
  );
  face.position.y = 0.12;
  group.add(face);

  // Live LCD readout on top
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(canvas);
  const lcd = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.36), new THREE.MeshBasicMaterial({ map: tex }));
  lcd.rotation.x = -Math.PI / 2;
  lcd.position.set(0, 0.245, -0.3);
  group.add(lcd);

  // Rotary range dial
  const dial = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.2, 0.08, 18),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.4 })
  );
  dial.position.set(0, 0.26, 0.15);
  const bar = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.03, 0.32), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
  bar.position.y = 0.045;
  dial.add(bar);
  group.add(dial);

  // Red & Black banana jacks
  const jackR = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0xef4444 }));
  jackR.position.set(-0.22, 0.245, 0.45);
  const jackB = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0x0f172a }));
  jackB.position.set(0.22, 0.245, 0.45);
  group.add(jackR, jackB);

  let last = '';
  const setReading = (reading: string, color = '#4ade80') => {
    if (reading === last) return;
    last = reading;
    ctx.fillStyle = '#071710';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = '#14532d';
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 252, 124);
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 128, 30);
    ctx.fillStyle = color;
    ctx.font = 'bold 42px JetBrains Mono, monospace';
    ctx.fillText(reading, 128, 86);
    tex.needsUpdate = true;
  };
  setReading('0.0 mA');

  return { group, setReading };
}

/** Realistic Bench Oscilloscope displaying a live waveform directly on its 3D CRT/OLED screen */
export function createOscilloscope(position: [number, number, number]): {
  group: THREE.Group;
  drawWave: (pts: { x: number; y: number }[], yMin: number, yMax: number, caption: string, color?: string) => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  const chassis = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.35, 1.15),
    new THREE.MeshStandardMaterial({ color: 0x263248, roughness: 0.45, metalness: 0.45 })
  );
  chassis.position.y = 0.675;
  chassis.castShadow = true;
  group.add(chassis);

  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 320;
  screenCanvas.height = 200;
  const ctx = screenCanvas.getContext('2d')!;
  const tex = new THREE.CanvasTexture(screenCanvas);

  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.38, 0.9), new THREE.MeshBasicMaterial({ map: tex }));
  screen.position.set(-0.24, 0.72, 0.585);
  group.add(screen);

  // Side control knobs
  for (let i = 0; i < 3; i++) {
    const k = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.09, 0.08, 14),
      new THREE.MeshStandardMaterial({ color: 0x64748b, metalness: 0.7, roughness: 0.3 })
    );
    k.rotation.x = Math.PI / 2;
    k.position.set(0.72, 1.02 - i * 0.28, 0.6);
    group.add(k);
  }

  let frameCounter = 0;
  const drawWave = (
    pts: { x: number; y: number }[],
    yMin: number,
    yMax: number,
    caption: string,
    color = '#38bdf8'
  ) => {
    frameCounter++;
    if (frameCounter % 3 !== 1 && frameCounter > 2) return;
    ctx.fillStyle = '#041219';
    ctx.fillRect(0, 0, 320, 200);
    // Graticule
    ctx.strokeStyle = 'rgba(56,189,248,0.16)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 320; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 200);
      ctx.stroke();
    }
    for (let y = 0; y <= 200; y += 25) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(320, y);
      ctx.stroke();
    }
    // Center axis
    const zeroY = 180 - ((0 - yMin) / Math.max(yMax - yMin, 1e-6)) * 160;
    if (zeroY >= 15 && zeroY <= 185) {
      ctx.strokeStyle = 'rgba(148,163,184,0.35)';
      ctx.beginPath();
      ctx.moveTo(0, zeroY);
      ctx.lineTo(320, zeroY);
      ctx.stroke();
    }
    // Waveform
    if (pts.length > 1) {
      const xMin = pts[0].x;
      const xMax = Math.max(pts[pts.length - 1].x, xMin + 1e-6);
      ctx.strokeStyle = color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      pts.forEach((p, idx) => {
        const px = 12 + ((p.x - xMin) / (xMax - xMin)) * 296;
        const py = 180 - ((p.y - yMin) / Math.max(yMax - yMin, 1e-6)) * 155;
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();
    }
    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 16px JetBrains Mono, monospace';
    ctx.fillText(caption, 12, 20);
    tex.needsUpdate = true;
  };

  return { group, drawWave };
}

/** Realistic laboratory DC Power Supply (Générateur CC) with live digital display, +/- posts & rotary knob */
export function createRealisticGenerator(position: [number, number, number]): {
  group: THREE.Group;
  setVoltage: (volts: number, unit?: string) => void;
  posTerminal: [number, number, number];
  negTerminal: [number, number, number];
} {
  const group = new THREE.Group();
  group.position.set(...position);

  const body = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.05, 1.1),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.42, metalness: 0.55 })
  );
  body.position.y = 0.525;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(1.42, 0.92, 0.06),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6, metalness: 0.3 })
  );
  bezel.position.set(0, 0.53, 0.54);
  group.add(bezel);

  const lcdCanvas = document.createElement('canvas');
  lcdCanvas.width = 256;
  lcdCanvas.height = 96;
  const lcdCtx = lcdCanvas.getContext('2d')!;
  const lcdTex = new THREE.CanvasTexture(lcdCanvas);
  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.95, 0.34),
    new THREE.MeshBasicMaterial({ map: lcdTex })
  );
  lcd.position.set(-0.14, 0.72, 0.58);
  group.add(lcd);

  const knob = new THREE.Mesh(
    new THREE.CylinderGeometry(0.14, 0.16, 0.14, 20),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.7, roughness: 0.3 })
  );
  knob.rotation.x = Math.PI / 2;
  knob.position.set(0.5, 0.72, 0.6);
  const indicator = new THREE.Mesh(
    new THREE.BoxGeometry(0.03, 0.11, 0.02),
    new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
  );
  indicator.position.set(0, 0.05, 0.075);
  knob.add(indicator);
  group.add(knob);

  const postGeo = new THREE.CylinderGeometry(0.07, 0.07, 0.16, 14);
  const redPost = new THREE.Mesh(
    postGeo,
    new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.3 })
  );
  redPost.rotation.x = Math.PI / 2;
  redPost.position.set(-0.35, 0.28, 0.62);

  const blackPost = new THREE.Mesh(
    postGeo,
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.4 })
  );
  blackPost.rotation.x = Math.PI / 2;
  blackPost.position.set(0.15, 0.28, 0.62);

  const led = new THREE.Mesh(
    new THREE.SphereGeometry(0.04, 10, 10),
    new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x22c55e, emissiveIntensity: 1.2 })
  );
  led.position.set(0.54, 0.28, 0.58);
  group.add(redPost, blackPost, led);

  const plusLbl = createTextSprite('+', '#f87171', 'rgba(15,23,42,0.75)');
  plusLbl.scale.set(1.15, 0.24, 1);
  plusLbl.position.set(-0.35, 0.45, 0.66);
  const minusLbl = createTextSprite('−', '#94a3b8', 'rgba(15,23,42,0.75)');
  minusLbl.scale.set(1.15, 0.24, 1);
  minusLbl.position.set(0.15, 0.45, 0.66);
  group.add(plusLbl, minusLbl);

  let lastStr = '';
  const setVoltage = (volts: number, unit = 'V') => {
    const str = `${volts.toFixed(1)} ${unit}`;
    knob.rotation.y = (volts / 24) * Math.PI * 1.4;
    if (str === lastStr) return;
    lastStr = str;
    lcdCtx.fillStyle = '#04121f';
    lcdCtx.fillRect(0, 0, 256, 96);
    lcdCtx.strokeStyle = '#0ea5e9';
    lcdCtx.lineWidth = 4;
    lcdCtx.strokeRect(2, 2, 252, 92);
    lcdCtx.fillStyle = '#38bdf8';
    lcdCtx.font = 'bold 44px JetBrains Mono, monospace';
    lcdCtx.textAlign = 'center';
    lcdCtx.textBaseline = 'middle';
    lcdCtx.fillText(str, 128, 52);
    lcdTex.needsUpdate = true;
  };
  setVoltage(12);

  return {
    group,
    setVoltage,
    posTerminal: [position[0] - 0.35, position[1] + 0.28, position[2] + 0.66],
    negTerminal: [position[0] + 0.15, position[1] + 0.28, position[2] + 0.66],
  };
}

/** 3D directional cones moving along a curve to clearly show conventional current direction (+ -> -) */
export function createCurrentArrows(
  curve: THREE.CatmullRomCurve3,
  count = 10,
  color = 0xfacc15
): { group: THREE.Group; update: (phase: number, visible: boolean, reverse?: boolean) => void } {
  const group = new THREE.Group();
  const geo = new THREE.ConeGeometry(0.075, 0.22, 10);
  geo.rotateX(Math.PI / 2);
  const mat = new THREE.MeshStandardMaterial({
    color,
    emissive: color,
    emissiveIntensity: 0.75,
    roughness: 0.3,
  });
  const cones: THREE.Mesh[] = [];
  for (let i = 0; i < count; i++) {
    const c = new THREE.Mesh(geo, mat);
    group.add(c);
    cones.push(c);
  }
  const tmpPt = new THREE.Vector3();
  const tmpTan = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();

  const update = (phase: number, visible: boolean, reverse = false) => {
    const safePhase = Number.isFinite(phase) ? phase : 0;
    cones.forEach((c, idx) => {
      c.visible = visible;
      if (!visible) return;
      const rawU = (safePhase + idx / count) % 1;
      const u = rawU < 0 ? rawU + 1 : rawU;
      curve.getPointAt(u, tmpPt);
      curve.getTangentAt(u, tmpTan);
      if (reverse) tmpTan.negate();
      c.position.copy(tmpPt);
      tmpLook.copy(tmpPt).add(tmpTan);
      c.lookAt(tmpLook);
    });
  };

  return { group, update };
}

const DISPOSE_TEXTURE_SLOTS = [
  'map',
  'emissiveMap',
  'normalMap',
  'roughnessMap',
  'metalnessMap',
  'alphaMap',
  'aoMap',
  'bumpMap',
] as const;

export function disposeScene(scene: THREE.Scene) {
  const textures = new Set<THREE.Texture>();
  const collectTextures = (m: THREE.Material) => {
    const rec = m as unknown as Record<string, unknown>;
    for (const slot of DISPOSE_TEXTURE_SLOTS) {
      const val = rec[slot];
      if (val instanceof THREE.Texture) textures.add(val);
    }
    if (m instanceof THREE.ShaderMaterial && m.uniforms) {
      for (const uniform of Object.values(m.uniforms)) {
        if (uniform && uniform.value instanceof THREE.Texture) {
          textures.add(uniform.value);
        }
      }
    }
  };

  scene.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        collectTextures(m);
        m.dispose();
      });
    } else if (obj instanceof THREE.Sprite) {
      collectTextures(obj.material);
      obj.material.dispose();
    }
  });

  textures.forEach((t) => t.dispose());
}

/** Convert visible wavelength (nm, 380–750) to RGB hex color */
export function wavelengthToHex(nm: number): number {
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm >= 380 && nm < 440) {
    r = -(nm - 440) / (440 - 380);
    b = 1;
  } else if (nm >= 440 && nm < 490) {
    g = (nm - 440) / (490 - 440);
    b = 1;
  } else if (nm >= 490 && nm < 510) {
    g = 1;
    b = -(nm - 510) / (510 - 490);
  } else if (nm >= 510 && nm < 580) {
    r = (nm - 510) / (580 - 510);
    g = 1;
  } else if (nm >= 580 && nm < 645) {
    r = 1;
    g = -(nm - 645) / (645 - 580);
  } else if (nm >= 645 && nm <= 780) {
    r = 1;
  }
  const toByte = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
  return (toByte(r) << 16) | (toByte(g) << 8) | toByte(b);
}

/** Photorealistic borosilicate laboratory glass material (IOR 1.52, clearcoat Fresnel, PBR transmission) */
export function createGlassMaterial(ior = 1.52, tint = 0xeef8ff, opacity = 0.28): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color: tint,
    transparent: true,
    opacity,
    roughness: 0.05,
    metalness: 0.02,
    ior,
    reflectivity: 0.9,
    clearcoat: 1.0,
    clearcoatRoughness: 0.04,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
}

/** Photorealistic aqueous/oil liquid material (IOR 1.333, glossy clearcoat surface) */
export function createLiquidMaterial(color: number, opacity = 0.76, roughness = 0.08): THREE.MeshPhysicalMaterial {
  return new THREE.MeshPhysicalMaterial({
    color,
    transparent: true,
    opacity,
    roughness,
    metalness: 0.02,
    ior: 1.333,
    clearcoat: 0.95,
    clearcoatRoughness: 0.06,
  });
}

/** Custom GLSL Procedural Volumetric Flame Shader for Bunsen burner & combustion realism */
export function createFlameShaderMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    uniforms: {
      uTime: { value: 0 },
      uComplete: { value: 1.0 }, // 1.0 = hot blue complete combustion, 0.0 = luminous yellow/orange incomplete
    },
    vertexShader: `
      uniform float uTime;
      uniform float uComplete;
      varying vec2 vUv;
      varying float vHeight;
      void main() {
        vUv = uv;
        vHeight = uv.y;
        vec3 pos = position;
        float sway = sin(uTime * 11.0 + pos.y * 5.5) * 0.045 * uv.y * (1.5 - 0.6 * uComplete);
        float swayZ = cos(uTime * 8.5 + pos.y * 4.5) * 0.035 * uv.y;
        float pulse = 1.0 + 0.06 * sin(uTime * 16.0 + uv.y * 8.0);
        pos.x = pos.x * pulse + sway;
        pos.z = pos.z * pulse + swayZ;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform float uComplete;
      varying vec2 vUv;
      varying float vHeight;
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
        float n = noise(vec2(vUv.x * 6.0, vUv.y * 5.0 - uTime * 7.5));
        float n2 = noise(vec2(vUv.x * 12.0 + 3.1, vUv.y * 10.0 - uTime * 13.0));
        float turb = n * 0.65 + n2 * 0.35;

        // Blue complete flame palette (hot cyan-white core -> deep cobalt-blue tip)
        vec3 blueCore = vec3(0.78, 0.96, 1.0);
        vec3 blueMid  = vec3(0.12, 0.52, 1.0);
        vec3 blueTip  = vec3(0.04, 0.16, 0.85);
        vec3 colBlue = mix(blueCore, blueMid, smoothstep(0.05, 0.55, vHeight));
        colBlue = mix(colBlue, blueTip, smoothstep(0.55, 0.95, vHeight));

        // Yellow-orange incomplete flame palette (white-yellow base -> bright amber -> deep red tip)
        vec3 yelCore = vec3(1.0, 0.96, 0.72);
        vec3 yelMid  = vec3(1.0, 0.62, 0.10);
        vec3 yelTip  = vec3(0.90, 0.18, 0.03);
        vec3 colYel = mix(yelCore, yelMid, smoothstep(0.08, 0.52, vHeight));
        colYel = mix(colYel, yelTip, smoothstep(0.52, 0.94, vHeight));

        vec3 color = mix(colYel, colBlue, clamp(uComplete, 0.0, 1.0));
        float fadeTop = smoothstep(1.0, 0.25, vHeight + (turb - 0.5) * 0.28);
        float fadeBot = smoothstep(0.0, 0.12, vHeight);
        float alpha = fadeTop * fadeBot * (0.72 + 0.28 * turb);
        gl_FragColor = vec4(color * (1.15 + 0.35 * turb), alpha);
      }
    `,
  });
}
