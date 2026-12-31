import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createWire,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';
import {
  computeAcidBaseBronsted,
  computeCarbonSkeletons,
  computeOrganicExpansion,
  computeReactionAdvancement,
  computeSkeletonModification,
} from './wave9D_Labs';

// ============================================================================
// LOCAL SHARED 3D APPARATUS & MOLECULAR HELPERS
// ============================================================================

/** Compact benchtop digital LCD instrument */
function createDigitalDisplayUnit(
  position: [number, number, number],
  header: string,
  accentDefault = '#38bdf8'
): {
  group: THREE.Group;
  texture: THREE.CanvasTexture;
  setLines: (line1: string, line2: string, accentHex?: string) => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(1.48, 0.74, 0.88),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.42 })
  );
  housing.position.y = 0.37;
  housing.castShadow = true;
  housing.receiveShadow = true;
  group.add(housing);

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(1.34, 0.58, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.25 })
  );
  bezel.position.set(0, 0.39, 0.43);
  group.add(bezel);

  const canvas = document.createElement('canvas');
  canvas.width = 340;
  canvas.height = 148;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(1.24, 0.5),
    new THREE.MeshBasicMaterial({ map: texture })
  );
  lcd.position.set(0, 0.39, 0.46);
  group.add(lcd);

  let lastKey = '';
  const setLines = (line1: string, line2: string, accentHex = accentDefault) => {
    const key = `${line1}|${line2}|${accentHex}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#04131c';
    ctx.fillRect(0, 0, 340, 148);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 334, 142);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 19px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(header, 170, 28);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 34px JetBrains Mono, monospace';
    ctx.fillText(line1, 170, 82);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 20px JetBrains Mono, monospace';
    ctx.fillText(line2, 170, 126);

    texture.needsUpdate = true;
  };
  setLines('---', '---', accentDefault);

  return { group, texture, setLines };
}

/** Procedural graduated strip texture (syringe / thermometer) */
function createScaleStripTexture(
  minVal: number,
  maxVal: number,
  unit: string,
  steps = 6,
  horizontal = false
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = horizontal ? 512 : 96;
  canvas.height = horizontal ? 96 : 512;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#334155';
  ctx.lineWidth = 3;
  ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

  for (let i = 0; i <= steps * 2; i++) {
    const frac = i / (steps * 2);
    const major = i % 2 === 0;
    const val = minVal + frac * (maxVal - minVal);
    if (horizontal) {
      const x = 28 + frac * (canvas.width - 56);
      ctx.strokeStyle = major ? '#38bdf8' : '#64748b';
      ctx.lineWidth = major ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(x, 8);
      ctx.lineTo(x, major ? 42 : 26);
      ctx.stroke();
      if (major) {
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 20px JetBrains Mono, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(`${val.toFixed(val % 1 === 0 ? 0 : 1)}`, x, 74);
      }
    } else {
      const y = canvas.height - 24 - frac * (canvas.height - 48);
      ctx.strokeStyle = major ? '#38bdf8' : '#64748b';
      ctx.lineWidth = major ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(6, y);
      ctx.lineTo(major ? 36 : 22, y);
      ctx.stroke();
      if (major) {
        ctx.fillStyle = '#e2e8f0';
        ctx.font = 'bold 17px JetBrains Mono, monospace';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${Math.round(val)}${unit}`, 40, y);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

interface AtomSpec {
  pos: [number, number, number];
  el: 'C' | 'H' | 'O' | 'N' | 'Cl' | 'C_hi';
}

interface BondSpec {
  a: number;
  b: number;
  order?: 1 | 2 | 3;
}

const ATOM_STYLE: Record<AtomSpec['el'], { color: number; radius: number; emissive?: number }> = {
  C: { color: 0x334155, radius: 0.24 },
  C_hi: { color: 0xf59e0b, radius: 0.26, emissive: 0xb45309 },
  H: { color: 0xf8fafc, radius: 0.145 },
  O: { color: 0xef4444, radius: 0.22, emissive: 0x7f1d1d },
  N: { color: 0x3b82f6, radius: 0.23, emissive: 0x1e3a8a },
  Cl: { color: 0x22c55e, radius: 0.27, emissive: 0x14532d },
};

/** Build CPK ball-and-stick molecule meshes inside targetGroup */
function populateMoleculeGroup(
  targetGroup: THREE.Group,
  atoms: AtomSpec[],
  bonds: BondSpec[],
  bondColor = 0xcbd5e1
) {
  // Dispose previous dynamic children safely
  while (targetGroup.children.length > 0) {
    const child = targetGroup.children[0];
    targetGroup.remove(child);
    child.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        mats.forEach((m) => m?.dispose());
      }
    });
  }

  const sphereGeoCache = new Map<string, THREE.SphereGeometry>();
  const matCache = new Map<string, THREE.MeshStandardMaterial>();

  const getMat = (el: AtomSpec['el']) => {
    let m = matCache.get(el);
    if (!m) {
      const st = ATOM_STYLE[el];
      m = new THREE.MeshStandardMaterial({
        color: st.color,
        emissive: st.emissive ?? 0x000000,
        emissiveIntensity: st.emissive ? 0.22 : 0,
        roughness: el === 'H' ? 0.22 : 0.28,
        metalness: el === 'C' ? 0.35 : 0.18,
      });
      matCache.set(el, m);
    }
    return m;
  };

  atoms.forEach((a) => {
    const st = ATOM_STYLE[a.el];
    let geo = sphereGeoCache.get(a.el);
    if (!geo) {
      geo = new THREE.SphereGeometry(st.radius, 22, 18);
      sphereGeoCache.set(a.el, geo);
    }
    const mesh = new THREE.Mesh(geo.clone(), getMat(a.el).clone());
    mesh.position.set(...a.pos);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    targetGroup.add(mesh);
  });

  const up = new THREE.Vector3(0, 1, 0);
  bonds.forEach((b) => {
    const pa = new THREE.Vector3(...atoms[b.a].pos);
    const pb = new THREE.Vector3(...atoms[b.b].pos);
    const diff = new THREE.Vector3().subVectors(pb, pa);
    const len = diff.length();
    if (len < 1e-4) return;
    const mid = new THREE.Vector3().addVectors(pa, pb).multiplyScalar(0.5);
    const dir = diff.clone().normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(up, dir);

    // Perpendicular offset for double / triple bonds
    const ref = Math.abs(dir.y) < 0.85 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    const perp = new THREE.Vector3().crossVectors(dir, ref).normalize();

    const order = b.order ?? 1;
    const offsets = order === 1 ? [0] : order === 2 ? [-0.062, 0.062] : [-0.088, 0, 0.088];
    const rodR = order === 1 ? 0.052 : order === 2 ? 0.038 : 0.031;

    offsets.forEach((off) => {
      const mat = new THREE.MeshStandardMaterial({
        color: order > 1 ? 0x38bdf8 : bondColor,
        emissive: order > 1 ? 0x0284c7 : 0x000000,
        emissiveIntensity: order > 1 ? 0.28 : 0,
        roughness: 0.3,
        metalness: 0.55,
      });
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rodR, rodR, len, 12), mat);
      cyl.position.copy(mid).addScaledVector(perp, off);
      cyl.quaternion.copy(quat);
      cyl.castShadow = true;
      targetGroup.add(cyl);
    });
  });

  // Dispose template caches (clones are owned by meshes)
  sphereGeoCache.forEach((g) => g.dispose());
  matCache.forEach((m) => m.dispose());
}

/** Build exact 3D organic hydrocarbon molecule for Lab 3 (Expansion de la chimie organique) */
function buildOrganicExpansionSpec(geomIdx: number, nC: number): { atoms: AtomSpec[]; bonds: BondSpec[] } {
  const atoms: AtomSpec[] = [];
  const bonds: BondSpec[] = [];

  if (geomIdx === 3) {
    // Planar hexagonal Benzene C6H6 (120°)
    const rC = 0.92;
    const rH = 1.56;
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      atoms.push({ pos: [Math.cos(ang) * rC, 0, Math.sin(ang) * rC], el: 'C' });
    }
    for (let i = 0; i < 6; i++) {
      const ang = (i * Math.PI) / 3;
      atoms.push({ pos: [Math.cos(ang) * rH, 0, Math.sin(ang) * rH], el: 'H' });
      bonds.push({ a: i, b: (i + 1) % 6, order: i % 2 === 0 ? 2 : 1 });
      bonds.push({ a: i, b: 6 + i, order: 1 });
    }
    return { atoms, bonds };
  }

  if (geomIdx === 0 && nC === 1) {
    // Exact tetrahedral Methane CH4 (109.5°)
    const d = 0.78;
    const s = d / Math.sqrt(3);
    atoms.push({ pos: [0, 0, 0], el: 'C' });
    atoms.push({ pos: [s, s, s], el: 'H' });
    atoms.push({ pos: [s, -s, -s], el: 'H' });
    atoms.push({ pos: [-s, s, -s], el: 'H' });
    atoms.push({ pos: [-s, -s, s], el: 'H' });
    bonds.push({ a: 0, b: 1 }, { a: 0, b: 2 }, { a: 0, b: 3 }, { a: 0, b: 4 });
    return { atoms, bonds };
  }

  if (geomIdx === 1 && nC === 2) {
    // Exact trigonal planar Ethene C2H4 (120°)
    atoms.push({ pos: [-0.46, 0, 0], el: 'C' });
    atoms.push({ pos: [0.46, 0, 0], el: 'C' });
    const dx = 0.56 * Math.cos(Math.PI / 3);
    const dy = 0.56 * Math.sin(Math.PI / 3);
    atoms.push({ pos: [-0.46 - dx, dy, 0], el: 'H' });
    atoms.push({ pos: [-0.46 - dx, -dy, 0], el: 'H' });
    atoms.push({ pos: [0.46 + dx, dy, 0], el: 'H' });
    atoms.push({ pos: [0.46 + dx, -dy, 0], el: 'H' });
    bonds.push({ a: 0, b: 1, order: 2 });
    bonds.push({ a: 0, b: 2 }, { a: 0, b: 3 }, { a: 1, b: 4 }, { a: 1, b: 5 });
    return { atoms, bonds };
  }

  if (geomIdx === 2 && nC === 2) {
    // Exact linear Ethyne C2H2 (180°)
    atoms.push({ pos: [-0.42, 0, 0], el: 'C' });
    atoms.push({ pos: [0.42, 0, 0], el: 'C' });
    atoms.push({ pos: [-1.14, 0, 0], el: 'H' });
    atoms.push({ pos: [1.14, 0, 0], el: 'H' });
    bonds.push({ a: 0, b: 1, order: 3 }, { a: 0, b: 2 }, { a: 1, b: 3 });
    return { atoms, bonds };
  }

  // General linear chain for nC >= 2 (alkane / 1-alkene / 1-alkyne)
  const effN = geomIdx === 0 ? nC : Math.max(2, nC);
  const stepX = 0.72;
  const xOffset = -((effN - 1) * stepX) / 2;

  for (let i = 0; i < effN; i++) {
    const x = xOffset + i * stepX;
    let y = i % 2 === 0 ? -0.22 : 0.22;
    if (geomIdx === 2 && i <= 1) y = 0; // linear around C≡C
    if (geomIdx === 1 && i <= 1) y = 0; // planar around C=C
    atoms.push({ pos: [x, y, 0], el: 'C' });
    if (i > 0) {
      const order: 1 | 2 | 3 = i === 1 ? (geomIdx === 1 ? 2 : geomIdx === 2 ? 3 : 1) : 1;
      bonds.push({ a: i - 1, b: i, order });
    }
  }

  // Attach H atoms satisfying strict carbon tetravalence (4 bonds per C)
  for (let i = 0; i < effN; i++) {
    const [cx, cy] = atoms[i].pos;
    const isC1 = i === 0;
    const isC2 = i === 1;
    const isEnd = i === effN - 1;
    const dirY = cy >= 0 ? 1 : -1;

    if (geomIdx === 2 && isC1) {
      // Terminal alkyne C1: 1 H along -X (180°)
      const hIdx = atoms.length;
      atoms.push({ pos: [cx - 0.64, cy, 0], el: 'H' });
      bonds.push({ a: i, b: hIdx });
    } else if (geomIdx === 2 && isC2) {
      // Internal alkyne C2: 0 H (triple + single = 4)
    } else if (geomIdx === 1 && isC1) {
      // Terminal alkene C1: 2 planar H at 120°
      const h1 = atoms.length;
      atoms.push({ pos: [cx - 0.42, cy + 0.48, 0], el: 'H' });
      atoms.push({ pos: [cx - 0.42, cy - 0.48, 0], el: 'H' });
      bonds.push({ a: i, b: h1 }, { a: i, b: h1 + 1 });
    } else if (geomIdx === 1 && isC2) {
      // Alkene C2: 1 planar H
      const h1 = atoms.length;
      atoms.push({ pos: [cx, cy - 0.58, 0], el: 'H' });
      bonds.push({ a: i, b: h1 });
    } else {
      // Saturated sp3 carbon: 2 H (+/- Z) plus 1 terminal H if end
      const h1 = atoms.length;
      atoms.push({ pos: [cx, cy + dirY * 0.34, 0.44], el: 'H' });
      atoms.push({ pos: [cx, cy + dirY * 0.34, -0.44], el: 'H' });
      bonds.push({ a: i, b: h1 }, { a: i, b: h1 + 1 });
      if (isC1) {
        const hEnd = atoms.length;
        atoms.push({ pos: [cx - 0.52, cy - dirY * 0.2, 0], el: 'H' });
        bonds.push({ a: i, b: hEnd });
      }
      if (isEnd) {
        const hEnd = atoms.length;
        atoms.push({ pos: [cx + 0.52, cy - dirY * 0.2, 0], el: 'H' });
        bonds.push({ a: i, b: hEnd });
      }
    }
  }

  return { atoms, bonds };
}

/** Build exact 3D skeleton isomer for Lab 4 (Linear, Branched, Cyclic, Alkene Z, Alkene E) */
function buildSkeletonIsomerSpec(nC: number, isomer: number): { atoms: AtomSpec[]; bonds: BondSpec[] } {
  const atoms: AtomSpec[] = [];
  const bonds: BondSpec[] = [];

  if (isomer === 0) {
    // Linear zigzag alkane
    return buildOrganicExpansionSpec(0, nC);
  }

  if (isomer === 1) {
    // Branched iso-alkane (4: 2-methylpropane, 5: 2-methylbutane, 6: 2,2-dimethylbutane)
    if (nC === 4) {
      atoms.push({ pos: [0, 0.12, 0], el: 'C' });
      atoms.push({ pos: [-0.82, -0.22, 0.36], el: 'C' });
      atoms.push({ pos: [0.82, -0.22, 0.36], el: 'C' });
      atoms.push({ pos: [0, -0.22, -0.82], el: 'C_hi' }); // branched methyl
      atoms.push({ pos: [0, 0.72, 0], el: 'H' });
      bonds.push({ a: 0, b: 1 }, { a: 0, b: 2 }, { a: 0, b: 3 }, { a: 0, b: 4 });
      [1, 2, 3].forEach((ci) => {
        const [x, y, z] = atoms[ci].pos;
        const dir = new THREE.Vector3(x, y - 0.1, z).normalize();
        const hStart = atoms.length;
        atoms.push({ pos: [x + dir.x * 0.48, y + 0.35, z + dir.z * 0.48], el: 'H' });
        atoms.push({ pos: [x + dir.x * 0.42 - 0.25, y - 0.32, z + dir.z * 0.42 + 0.22], el: 'H' });
        atoms.push({ pos: [x + dir.x * 0.42 + 0.25, y - 0.32, z + dir.z * 0.42 - 0.22], el: 'H' });
        bonds.push({ a: ci, b: hStart }, { a: ci, b: hStart + 1 }, { a: ci, b: hStart + 2 });
      });
      return { atoms, bonds };
    }
    if (nC === 5) {
      // 2-methylbutane
      atoms.push({ pos: [-1.05, -0.18, 0], el: 'C' });
      atoms.push({ pos: [-0.3, 0.22, 0], el: 'C' });
      atoms.push({ pos: [0.46, -0.18, 0], el: 'C' });
      atoms.push({ pos: [1.22, 0.22, 0], el: 'C' });
      atoms.push({ pos: [-0.3, 0.96, 0.28], el: 'C_hi' }); // 2-methyl branch
      bonds.push({ a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 1, b: 4 });
    } else {
      // 6: 2,2-dimethylbutane (neopentyl-like high-octane core)
      atoms.push({ pos: [-1.02, 0, 0], el: 'C' });
      atoms.push({ pos: [-0.24, 0, 0], el: 'C' });
      atoms.push({ pos: [0.54, -0.18, 0], el: 'C' });
      atoms.push({ pos: [1.28, 0.22, 0], el: 'C' });
      atoms.push({ pos: [-0.24, 0.72, 0.38], el: 'C_hi' });
      atoms.push({ pos: [-0.24, -0.72, -0.38], el: 'C_hi' });
      bonds.push({ a: 0, b: 1 }, { a: 1, b: 2 }, { a: 2, b: 3 }, { a: 1, b: 4 }, { a: 1, b: 5 });
    }
    // Add decorative hydrogens on outer carbons
    const cCount = atoms.length;
    for (let i = 0; i < cCount; i++) {
      if (i === 1 && nC === 6) continue; // quaternary C has 0 H
      const [x, y, z] = atoms[i].pos;
      const h1 = atoms.length;
      atoms.push({ pos: [x, y + (y >= 0 ? 0.36 : -0.36), z + 0.42], el: 'H' });
      atoms.push({ pos: [x, y + (y >= 0 ? 0.36 : -0.36), z - 0.42], el: 'H' });
      bonds.push({ a: i, b: h1 }, { a: i, b: h1 + 1 });
    }
    return { atoms, bonds };
  }

  if (isomer === 2) {
    // Cycloalkane ring (4, 5, or 6 carbons) with subtle 3D chair puckering
    const r = nC === 4 ? 0.64 : nC === 5 ? 0.78 : 0.9;
    for (let i = 0; i < nC; i++) {
      const ang = (i * 2 * Math.PI) / nC;
      const pucker = nC === 6 ? (i % 2 === 0 ? 0.14 : -0.14) : 0;
      atoms.push({ pos: [Math.cos(ang) * r, pucker, Math.sin(ang) * r], el: 'C' });
    }
    for (let i = 0; i < nC; i++) {
      bonds.push({ a: i, b: (i + 1) % nC, order: 1 });
      const ang = (i * 2 * Math.PI) / nC;
      const [cx, cy, cz] = atoms[i].pos;
      const h1 = atoms.length;
      atoms.push({ pos: [cx + Math.cos(ang) * 0.42, cy + 0.38, cz + Math.sin(ang) * 0.42], el: 'H' });
      atoms.push({ pos: [cx + Math.cos(ang) * 0.42, cy - 0.38, cz + Math.sin(ang) * 0.42], el: 'H' });
      bonds.push({ a: i, b: h1 }, { a: i, b: h1 + 1 });
    }
    return { atoms, bonds };
  }

  // Isomer 3 (Z / cis) or 4 (E / trans) — rigid central C=C along X axis!
  const isZ = isomer === 3;
  // C2 and C3 form the rigid horizontal double bond
  atoms.push({ pos: [-0.46, 0, 0], el: 'C' }); // 0
  atoms.push({ pos: [0.46, 0, 0], el: 'C' }); // 1
  bonds.push({ a: 0, b: 1, order: 2 });

  // Left methyl substituent (always +Y, highlighted golden!)
  atoms.push({ pos: [-1.06, 0.68, 0], el: 'C_hi' }); // 2
  atoms.push({ pos: [-0.94, -0.56, 0], el: 'H' }); // 3
  bonds.push({ a: 0, b: 2 }, { a: 0, b: 3 });

  // Right priority alkyl substituent (+Y for Z/cis, -Y for E/trans!)
  const signR = isZ ? 1 : -1;
  atoms.push({ pos: [1.06, signR * 0.68, 0], el: 'C_hi' }); // 4
  atoms.push({ pos: [0.94, -signR * 0.56, 0], el: 'H' }); // 5
  bonds.push({ a: 1, b: 4 }, { a: 1, b: 5 });

  // Extra carbons on the right chain for pent-2-ene (5) or hex-2-ene (6)
  if (nC >= 5) {
    atoms.push({ pos: [1.76, signR * 0.32, 0.25], el: 'C_hi' }); // 6
    bonds.push({ a: 4, b: 6 });
  }
  if (nC >= 6) {
    atoms.push({ pos: [2.36, signR * 0.78, -0.1], el: 'C_hi' }); // 7
    bonds.push({ a: 6, b: 7 });
  }

  // Terminal hydrogens on highlighted left & right methyl groups for full CPK clarity
  const leftH = atoms.length;
  atoms.push({ pos: [-1.52, 0.74, 0.32], el: 'H' });
  atoms.push({ pos: [-1.52, 0.74, -0.32], el: 'H' });
  atoms.push({ pos: [-0.92, 1.18, 0], el: 'H' });
  bonds.push({ a: 2, b: leftH }, { a: 2, b: leftH + 1 }, { a: 2, b: leftH + 2 });

  const rightTip = nC === 4 ? 4 : nC === 5 ? 6 : 7;
  const [rx, ry, rz] = atoms[rightTip].pos;
  const rH = atoms.length;
  atoms.push({ pos: [rx + 0.42, ry + signR * 0.22, rz + 0.3], el: 'H' });
  atoms.push({ pos: [rx + 0.42, ry + signR * 0.22, rz - 0.3], el: 'H' });
  bonds.push({ a: rightTip, b: rH }, { a: rightTip, b: rH + 1 });

  return { atoms, bonds };
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 9D (5 FINAL 1BAC CHEMISTRY LABS)
// ============================================================================

export function createWave9DScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. SUIVI D'UNE TRANSFORMATION CHIMIQUE — TABLEAU D'AVANCEMENT (1BAC S1)
  // ==========================================================================
  if (labId === 'reaction-advancement-1bac') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.6, 4.8);
    scene.add(table);
    const tableY = 0.16;

    const brushedTex = createBrushedMetalTexture('#94a3b8');
    const syringeScaleTex = createScaleStripTexture(0, 2.4, '', 6, true);
    textures.push(brushedTex, syringeScaleTex);

    const metalMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.28,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.85,
      metalness: 0.08,
    });

    // --- LEFT: BOROSILICATE ERLENMEYER FLASK (Zn + 2 H+) ---
    const flaskX = -2.45;
    const flaskZ = 0.15;
    const flaskGroup = new THREE.Group();
    flaskGroup.position.set(flaskX, tableY, flaskZ);
    scene.add(flaskGroup);

    const flaskShadow = createSoftContactShadow(1.25, 0.42);
    flaskShadow.position.set(flaskX, tableY + 0.005, flaskZ);
    scene.add(flaskShadow);

    // Ceramic coaster pad under flask
    const pad = new THREE.Mesh(
      new THREE.CylinderGeometry(0.95, 1.0, 0.05, 28),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7, metalness: 0.2 })
    );
    pad.position.y = 0.025;
    flaskGroup.add(pad);

    // Erlenmeyer glass profile
    const flaskPts = [
      new THREE.Vector2(0.0, 0.06),
      new THREE.Vector2(0.76, 0.06),
      new THREE.Vector2(0.84, 0.18),
      new THREE.Vector2(0.32, 1.52),
      new THREE.Vector2(0.31, 2.02),
      new THREE.Vector2(0.37, 2.08),
    ];
    const flaskGlass = new THREE.Mesh(
      new THREE.LatheGeometry(flaskPts, 36),
      createGlassMaterial(1.52, 0xeef8ff, 0.30)
    );
    flaskGlass.renderOrder = 4;
    flaskGroup.add(flaskGlass);

    // Acidic aqueous solution inside flask
    const liqPts = [
      new THREE.Vector2(0.0, 0.09),
      new THREE.Vector2(0.73, 0.09),
      new THREE.Vector2(0.78, 0.19),
      new THREE.Vector2(0.55, 0.88),
      new THREE.Vector2(0.0, 0.88),
    ];
    const liquidMat = createLiquidMaterial(0x7dd3fc, 0.56, 0.08);
    const liquidMesh = new THREE.Mesh(new THREE.LatheGeometry(liqPts, 32), liquidMat);
    liquidMesh.renderOrder = 2;
    flaskGroup.add(liquidMesh);

    const waterCapMat = createWaterWaveShaderMaterial({
      deepColor: 0x0284c7,
      shallowColor: 0xbae6fd,
      opacity: 0.68,
      mode: 2,
    });
    const waterCap = new THREE.Mesh(new THREE.CircleGeometry(0.54, 28), waterCapMat);
    waterCap.rotation.x = -Math.PI / 2;
    waterCap.position.y = 0.885;
    waterCap.renderOrder = 3;
    flaskGroup.add(waterCap);

    // Rubber stopper on Erlenmeyer neck
    const stopper = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.27, 0.3, 24), rubberMat);
    stopper.position.y = 2.02;
    flaskGroup.add(stopper);

    // 14 Metallic Zinc granules resting at bottom of flask (shrink as Zn is consumed)
    const zincMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.28,
    });
    const zincGranules: { mesh: THREE.Mesh; baseScale: number }[] = [];
    for (let i = 0; i < 14; i++) {
      const ang = (i * 2.39996) % (Math.PI * 2);
      const rad = 0.12 + (i / 14) * 0.44;
      const baseScale = 0.85 + (i % 3) * 0.22;
      const g = new THREE.Mesh(new THREE.DodecahedronGeometry(0.085, 0), zincMat);
      g.position.set(Math.cos(ang) * rad, 0.15 + (i % 2) * 0.04, Math.sin(ang) * rad);
      g.rotation.set(i * 0.7, i * 1.1, i * 0.4);
      flaskGroup.add(g);
      zincGranules.push({ mesh: g, baseScale });
    }

    // 18 Animated H2 bubbles rising in flask liquid
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.45,
      roughness: 0.1,
      transparent: true,
      opacity: 0.85,
    });
    const flaskBubbles: { mesh: THREE.Mesh; phase: number; rx: number; rz: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const ang = (i / 18) * Math.PI * 2;
      const rad = 0.08 + (i % 5) * 0.08;
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.032 + (i % 3) * 0.01, 10, 10), bubbleMat);
      flaskGroup.add(b);
      flaskBubbles.push({
        mesh: b,
        phase: i / 18,
        rx: Math.cos(ang) * rad,
        rz: Math.sin(ang) * rad,
      });
    }

    // --- DELIVERY TUBE FROM FLASK STOPPER TO GRADUATED GAS SYRINGE ---
    const tubeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(flaskX, tableY + 2.02, flaskZ),
      new THREE.Vector3(flaskX, tableY + 2.68, flaskZ),
      new THREE.Vector3(-1.35, tableY + 2.75, flaskZ),
      new THREE.Vector3(-0.72, tableY + 2.25, flaskZ),
    ]);
    const deliveryTube = new THREE.Mesh(
      new THREE.TubeGeometry(tubeCurve, 36, 0.055, 12, false),
      createGlassMaterial(1.52, 0xdbeafe, 0.36)
    );
    scene.add(deliveryTube);

    // 8 gas droplets flowing along delivery tube
    const tubeBubbles: { mesh: THREE.Mesh; phase: number }[] = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), bubbleMat);
      scene.add(m);
      tubeBubbles.push({ mesh: m, phase: i / 8 });
    }

    // --- CENTER: HORIZONTAL GRADUATED GAS SYRINGE (EUDIOMETER) ON STAND ---
    const syrX = -0.72;
    const syrY = tableY + 2.25;
    const syrLen = 2.45;
    const syrRad = 0.28;

    // Retort stand holding the gas syringe
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.09, 0.85), rubberMat);
    standBase.position.set(0.35, tableY + 0.045, -0.35);
    scene.add(standBase);

    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 2.75, 14), metalMat);
    standRod.position.set(0.35, tableY + 1.42, -0.35);
    scene.add(standRod);

    const clampArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.12, 0.56), metalMat);
    clampArm.position.set(0.35, syrY, -0.1);
    scene.add(clampArm);

    const clampRing = new THREE.Mesh(new THREE.TorusGeometry(syrRad + 0.03, 0.035, 10, 24), metalMat);
    clampRing.rotation.y = Math.PI / 2;
    clampRing.position.set(0.35, syrY, flaskZ);
    scene.add(clampRing);

    // Glass barrel of gas syringe (aligned along +X)
    const barrel = new THREE.Mesh(
      new THREE.CylinderGeometry(syrRad, syrRad, syrLen, 28, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.30)
    );
    barrel.rotation.z = -Math.PI / 2;
    barrel.position.set(syrX + syrLen / 2, syrY, flaskZ);
    barrel.renderOrder = 4;
    scene.add(barrel);

    // Syringe scale strip right beneath glass barrel
    const syrScale = new THREE.Mesh(
      new THREE.PlaneGeometry(syrLen * 0.92, 0.36),
      new THREE.MeshBasicMaterial({ map: syringeScaleTex })
    );
    syrScale.position.set(syrX + syrLen / 2, syrY - syrRad - 0.24, flaskZ + 0.04);
    scene.add(syrScale);

    // Glowing H2 gas fill inside syringe barrel (expands from left to plunger)
    const gasFillMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      transparent: true,
      opacity: 0.42,
      roughness: 0.2,
    });
    const gasFillMesh = new THREE.Mesh(new THREE.CylinderGeometry(syrRad - 0.03, syrRad - 0.03, 1, 24), gasFillMat);
    gasFillMesh.rotation.z = -Math.PI / 2;
    scene.add(gasFillMesh);

    // Sliding rubber plunger + steel rod + thumb handle
    const plungerGroup = new THREE.Group();
    plungerGroup.position.set(syrX + 0.15, syrY, flaskZ);
    const plungerSeal = new THREE.Mesh(new THREE.CylinderGeometry(syrRad - 0.02, syrRad - 0.02, 0.18, 24), rubberMat);
    plungerSeal.rotation.z = -Math.PI / 2;
    const plungerRod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.45, 14), metalMat);
    plungerRod.rotation.z = -Math.PI / 2;
    plungerRod.position.x = 0.78;
    const plungerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.07, 20), metalMat);
    plungerCap.rotation.z = -Math.PI / 2;
    plungerCap.position.x = 1.52;
    plungerGroup.add(plungerSeal, plungerRod, plungerCap);
    scene.add(plungerGroup);

    // --- RIGHT: 4 LIVE 3D MOLAR BAR COLUMNS (TABLEAU D'AVANCEMENT) ---
    const chartX = 2.85;
    const chartZ = 0.15;
    const chartBase = new THREE.Mesh(
      new THREE.BoxGeometry(2.55, 0.12, 1.15),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.35 })
    );
    chartBase.position.set(chartX, tableY + 0.06, chartZ);
    chartBase.receiveShadow = true;
    scene.add(chartBase);

    const barSpecs = [
      { dx: -0.9, color: 0x94a3b8, label: 'Zn' },
      { dx: -0.3, color: 0xf43f5e, label: 'H⁺' },
      { dx: 0.3, color: 0x34d399, label: 'Zn²⁺' },
      { dx: 0.9, color: 0x38bdf8, label: 'H₂' },
    ];
    const barMeshes: THREE.Mesh[] = [];
    barSpecs.forEach((bs) => {
      const m = new THREE.Mesh(
        new THREE.BoxGeometry(0.36, 1.0, 0.36),
        new THREE.MeshStandardMaterial({
          color: bs.color,
          emissive: bs.color,
          emissiveIntensity: 0.25,
          roughness: 0.3,
          metalness: 0.25,
        })
      );
      m.position.set(chartX + bs.dx, tableY + 0.62, chartZ);
      m.castShadow = true;
      scene.add(m);
      barMeshes.push(m);
    });

    // Industrial manifold beacon in 'real' mode
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.55,
      roughness: 0.25,
    });
    if (isReal) {
      const collar = new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.055, 12, 32), metalMat);
      collar.rotation.x = Math.PI / 2;
      collar.position.set(flaskX, tableY + 0.22, flaskZ);
      const beacon = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), beaconMat);
      beacon.position.set(0.35, tableY + 2.86, -0.35);
      scene.add(collar, beacon);
    }

    // Digital readout unit
    const monitor = createDigitalDisplayUnit([0.1, tableY, 1.25], 'BILAN MATIÈRE · H₂', '#38bdf8');
    scene.add(monitor.group);

    // Crisp labels below top 12% of viewport — exact 4.80 aspect ratio matching 384x80 canvas
    const lblFlask = createDynamicLabel('Zn + 2 H⁺ → Zn²⁺ + H₂', '#38bdf8');
    lblFlask.sprite.scale.set(2.30, 0.48, 1);
    lblFlask.sprite.position.set(flaskX, tableY + 3.12, flaskZ + 0.1);
    scene.add(lblFlask.sprite);

    const lblSyringe = createDynamicLabel('V(H₂) = 0,000 L', '#fbbf24');
    lblSyringe.sprite.scale.set(2.16, 0.45, 1);
    lblSyringe.sprite.position.set(syrX + syrLen * 0.44, syrY + 0.64, flaskZ + 0.1);
    scene.add(lblSyringe.sprite);

    // Positioned cleanly above the molar bar chart so it NEVER overlaps the gas syringe barrel or plunger
    const lblBars = createDynamicLabel('Zn · H⁺ · Zn²⁺ · H₂ (mmol)', '#34d399');
    lblBars.sprite.scale.set(2.30, 0.48, 1);
    lblBars.sprite.position.set(chartX, tableY + 3.02, chartZ + 0.15);
    scene.add(lblBars.sprite);

    return {
      scene,
      cameraPos: [0.35, 3.05, 8.2] as [number, number, number],
      targetPos: [0.25, 1.45, 0.1] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const r = computeReactionAdvancement(
          params.nZn ?? 0.05,
          params.nH ?? 0.08,
          params.advPct ?? 60
        );
        const t = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;
        waterCapMat.uniforms.uTime.value = t;

        // Shrink zinc granules proportionally to remaining Zn
        const znFrac = Math.min(1, r.nZnRem / 0.10);
        zincGranules.forEach((g, idx) => {
          const threshold = idx / zincGranules.length;
          const localFrac = THREE.MathUtils.clamp((znFrac - threshold * 0.55) / 0.45, 0, 1);
          g.mesh.visible = r.nZnRem > 1e-4 && localFrac > 0.04;
          const sc = g.baseScale * (0.3 + 0.7 * localFrac);
          g.mesh.scale.setScalar(sc);
        });

        // Animate H2 gas bubbles strictly from elapsed (freezes cleanly on pause)
        const bubbling = r.advPct > 0 && r.advPct < 100;
        const speed = bubbling ? 0.65 : r.advPct > 0 ? 0.18 : 0;
        flaskBubbles.forEach((b) => {
          b.mesh.visible = r.advPct > 0;
          const u = (b.phase + t * speed) % 1;
          b.mesh.position.set(
            b.rx * (1 - u * 0.35) + Math.sin(t * 4 + b.phase * 12) * 0.03,
            0.16 + u * 0.72,
            b.rz * (1 - u * 0.35)
          );
        });

        tubeBubbles.forEach((tb) => {
          tb.mesh.visible = r.advPct > 0;
          const u = (tb.phase + t * (bubbling ? 0.48 : 0.15)) % 1;
          const pt = tubeCurve.getPoint(u);
          tb.mesh.position.copy(pt);
        });

        // Slide syringe plunger proportionally to V(H2) (0..2.4 L)
        const vNorm = THREE.MathUtils.clamp(r.vH2L / 2.4, 0, 1);
        const fillLen = Math.max(0.04, vNorm * (syrLen - 0.3));
        gasFillMesh.visible = r.vH2L > 0.002;
        gasFillMesh.scale.set(1, fillLen, 1);
        gasFillMesh.position.set(syrX + 0.04 + fillLen / 2, syrY, flaskZ);
        plungerGroup.position.x = syrX + 0.12 + fillLen;

        // Scale 4 live 3D bars (max 0.20 mol => height 2.0)
        const vals = [r.nZnRem, r.nHRem, r.nZn2, r.nH2];
        vals.forEach((val, idx) => {
          const h = Math.max(0.04, (val / 0.20) * 1.95);
          barMeshes[idx].scale.set(1, h, 1);
          barMeshes[idx].position.y = tableY + 0.12 + h / 2;
        });

        // Real-world challenge check
        const inGoal = isReal && r.isStoich && r.vH2L >= 1.15 && r.vH2L <= 1.25 && r.advPct >= 95;
        if (isReal) {
          const col = inGoal ? 0x22c55e : 0xf59e0b;
          beaconMat.color.setHex(col);
          beaconMat.emissive.setHex(col);
        }

        const accent = inGoal ? '#4ade80' : r.isStoich ? '#34d399' : '#38bdf8';
        monitor.setLines(
          `x = ${(r.x * 1000).toFixed(1)} mmol`,
          `V(H₂) ${r.vH2L.toFixed(2)} L · x_m ${(r.xMax * 1000).toFixed(0)}`,
          accent
        );

        lblFlask.setText(
          inGoal ? 'STŒCHIOMÉTRIE PARFAITE !' : r.limitingLabelFr,
          inGoal ? '#4ade80' : '#38bdf8'
        );
        lblSyringe.setText(`V(H₂) = ${r.vH2L.toFixed(3)} L (${r.vH2mL.toFixed(0)} mL)`, '#fbbf24');
        lblBars.setText(
          `Zn ${(r.nZnRem * 1000).toFixed(0)} · H⁺ ${(r.nHRem * 1000).toFixed(0)} · Zn²⁺ ${(r.nZn2 * 1000).toFixed(0)} · H₂ ${(r.nH2 * 1000).toFixed(0)}`,
          '#34d399'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. LES RÉACTIONS ACIDO-BASIQUES (BRØNSTED, 1BAC S1)
  // ==========================================================================
  if (labId === 'acid-base-bronsted-1bac') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.6, 4.8);
    scene.add(table);
    const tableY = 0.16;

    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);
    const metalMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.25,
    });

    // --- LEFT: MAGNETIC STIRRER + BEAKER + BBT SOLUTION + pH PROBE ---
    const bkX = -2.25;
    const bkZ = 0.2;

    const stirrer = new THREE.Mesh(
      new THREE.BoxGeometry(1.75, 0.24, 1.55),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.35 })
    );
    stirrer.position.set(bkX, tableY + 0.12, bkZ);
    stirrer.castShadow = true;
    stirrer.receiveShadow = true;
    scene.add(stirrer);

    const plateTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.04, 28),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.3, metalness: 0.15 })
    );
    plateTop.position.set(bkX, tableY + 0.26, bkZ);
    scene.add(plateTop);

    const bkBaseY = tableY + 0.28;
    const beakerGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.66, 1.58, 32, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    beakerGlass.position.set(bkX, bkBaseY + 0.79, bkZ);
    beakerGlass.renderOrder = 4;
    scene.add(beakerGlass);

    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.025, 10, 32),
      createGlassMaterial(1.52, 0xffffff, 0.45)
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(bkX, bkBaseY + 1.58, bkZ);
    scene.add(beakerRim);

    const liqBodyMat = createLiquidMaterial(0x22c55e, 0.74, 0.08);
    const liqBody = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.63, 1.05, 32), liqBodyMat);
    liqBody.position.set(bkX, bkBaseY + 0.54, bkZ);
    liqBody.renderOrder = 2;
    scene.add(liqBody);

    const liqWaveMat = createWaterWaveShaderMaterial({
      deepColor: 0x15803d,
      shallowColor: 0x4ade80,
      opacity: 0.82,
      mode: 2,
    });
    const liqWave = new THREE.Mesh(new THREE.CircleGeometry(0.635, 32), liqWaveMat);
    liqWave.rotation.x = -Math.PI / 2;
    liqWave.position.set(bkX, bkBaseY + 1.07, bkZ);
    liqWave.renderOrder = 3;
    scene.add(liqWave);

    // Spinning magnetic stir bar at beaker bottom
    const stirBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.045, 0.28, 8, 12),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.2 })
    );
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(bkX, bkBaseY + 0.07, bkZ);
    scene.add(stirBar);

    // pH-meter glass electrode immersed in solution
    const probeX = bkX + 0.34;
    const probeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 1.55, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.35, metalness: 0.4 })
    );
    probeBody.position.set(probeX, bkBaseY + 1.15, bkZ);
    const probeBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.06, 14, 14),
      createGlassMaterial(1.52, 0x38bdf8, 0.65)
    );
    probeBulb.position.set(probeX, bkBaseY + 0.36, bkZ);
    scene.add(probeBody, probeBulb);

    // Benchtop Digital pH-Meter wired to electrode
    const phMeter = createDigitalDisplayUnit([-0.25, tableY, 1.15], 'pH-MÈTRE · BBT', '#22c55e');
    scene.add(phMeter.group);

    const probeWire = createWire(
      [
        [probeX, bkBaseY + 1.92, bkZ],
        [probeX + 0.35, bkBaseY + 2.15, bkZ + 0.25],
        [-0.25, tableY + 0.72, 1.05],
      ],
      0x38bdf8,
      0.025
    );
    scene.add(probeWire);

    // --- RIGHT: INTERACTIVE 3D BRØNSTED PROTON TRANSFER MOLECULAR STAGE ---
    const stageX = 2.05;
    const stageZ = -0.05;
    const stageY = tableY + 0.14;

    const stageBase = new THREE.Mesh(
      new THREE.CylinderGeometry(1.95, 2.08, 0.16, 40),
      new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.45, metalness: 0.5 })
    );
    stageBase.position.set(stageX, stageY, stageZ);
    stageBase.receiveShadow = true;
    scene.add(stageBase);

    const stageRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.86, 0.035, 12, 48),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.65,
      })
    );
    stageRing.rotation.x = Math.PI / 2;
    stageRing.position.set(stageX, stageY + 0.09, stageZ);
    scene.add(stageRing);

    const donorGroup = new THREE.Group();
    donorGroup.position.set(stageX - 1.05, stageY + 1.15, stageZ);
    const acceptorGroup = new THREE.Group();
    acceptorGroup.position.set(stageX + 1.05, stageY + 1.15, stageZ);
    scene.add(donorGroup, acceptorGroup);

    // Dashed hydrogen-bond transfer bridge between donor and acceptor
    const bridgeDots: THREE.Mesh[] = [];
    const dotMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.6,
    });
    for (let i = 0; i < 6; i++) {
      const dot = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 10), dotMat);
      const u = (i + 1) / 7;
      dot.position.set(stageX - 0.72 + u * 1.44, stageY + 1.15 + Math.sin(u * Math.PI) * 0.34, stageZ);
      scene.add(dot);
      bridgeDots.push(dot);
    }

    // Animated glowing golden Proton H+ transferring from Donor -> Acceptor
    const protonGroup = new THREE.Group();
    const protonCore = new THREE.Mesh(
      new THREE.SphereGeometry(0.165, 20, 20),
      new THREE.MeshStandardMaterial({
        color: 0xfacc15,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.95,
        roughness: 0.18,
      })
    );
    const protonHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.24, 0.022, 10, 28),
      new THREE.MeshBasicMaterial({ color: 0xfde047, transparent: true, opacity: 0.85 })
    );
    protonGroup.add(protonCore, protonHalo);
    scene.add(protonGroup);

    // BBT Reference Swatch Strip in 'real' mode
    const realBeaconMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.5,
    });
    if (isReal) {
      [
        { dx: -0.45, c: 0xfacc15 },
        { dx: 0.0, c: 0x22c55e },
        { dx: 0.45, c: 0x2563eb },
      ].forEach((sw) => {
        const chip = new THREE.Mesh(
          new THREE.BoxGeometry(0.36, 0.12, 0.28),
          new THREE.MeshStandardMaterial({ color: sw.c, emissive: sw.c, emissiveIntensity: 0.3 })
        );
        chip.position.set(bkX + sw.dx, tableY + 0.06, 1.35);
        scene.add(chip);
      });
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), metalMat);
      post.position.set(bkX - 0.95, tableY + 0.25, 1.35);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), realBeaconMat);
      bulb.position.set(bkX - 0.95, tableY + 0.54, 1.35);
      scene.add(post, bulb);
    }

    // Labels cleanly positioned below top 12% — exact 4.80 aspect ratio matching 384x80 canvas
    const lblEq = createDynamicLabel('CH₃COOH + HO⁻ → CH₃COO⁻ + H₂O', '#38bdf8');
    lblEq.sprite.scale.set(2.88, 0.60, 1);
    lblEq.sprite.position.set(stageX, stageY + 2.68, stageZ);
    scene.add(lblEq.sprite);

    const lblProton = createDynamicLabel('Transfert H⁺', '#facc15');
    lblProton.sprite.scale.set(1.82, 0.38, 1);
    lblProton.sprite.position.set(stageX, stageY + 2.06, stageZ + 0.2);
    scene.add(lblProton.sprite);

    const lblBeaker = createDynamicLabel('BBT : Vert (pH = 7,00)', '#22c55e');
    lblBeaker.sprite.scale.set(2.26, 0.47, 1);
    lblBeaker.sprite.position.set(bkX, bkBaseY + 2.25, bkZ);
    scene.add(lblBeaker.sprite);

    let builtPair = -1;
    const rebuildBronstedMolecules = (pairIdx: number) => {
      if (pairIdx === builtPair) return;
      builtPair = pairIdx;

      if (pairIdx === 0) {
        // Donor: Cl- (core of HCl), Acceptor: H2O
        populateMoleculeGroup(donorGroup, [{ pos: [0, 0, 0], el: 'Cl' }], []);
        populateMoleculeGroup(
          acceptorGroup,
          [
            { pos: [0, 0, 0], el: 'O' },
            { pos: [0.34, 0.28, 0.14], el: 'H' },
            { pos: [0.34, -0.28, -0.14], el: 'H' },
          ],
          [
            { a: 0, b: 1 },
            { a: 0, b: 2 },
          ]
        );
      } else if (pairIdx === 1) {
        // Donor: H2O (core OH-), Acceptor: NH3
        populateMoleculeGroup(
          donorGroup,
          [
            { pos: [0, 0, 0], el: 'O' },
            { pos: [-0.38, 0.24, 0], el: 'H' },
          ],
          [{ a: 0, b: 1 }]
        );
        populateMoleculeGroup(
          acceptorGroup,
          [
            { pos: [0, 0, 0], el: 'N' },
            { pos: [0.36, 0.28, 0.16], el: 'H' },
            { pos: [0.36, -0.28, 0.16], el: 'H' },
            { pos: [0.22, 0.0, -0.38], el: 'H' },
          ],
          [
            { a: 0, b: 1 },
            { a: 0, b: 2 },
            { a: 0, b: 3 },
          ]
        );
      } else if (pairIdx === 2) {
        // Donor: CH3COO- (core of CH3COOH), Acceptor: HO-
        populateMoleculeGroup(
          donorGroup,
          [
            { pos: [-0.62, 0, 0], el: 'C' },
            { pos: [-0.08, 0, 0], el: 'C' },
            { pos: [0.22, 0.42, 0], el: 'O' },
            { pos: [0.32, -0.28, 0], el: 'O' },
            { pos: [-0.88, 0.34, 0.22], el: 'H' },
            { pos: [-0.88, -0.34, 0.22], el: 'H' },
            { pos: [-0.88, 0, -0.36], el: 'H' },
          ],
          [
            { a: 0, b: 1 },
            { a: 1, b: 2, order: 2 },
            { a: 1, b: 3 },
            { a: 0, b: 4 },
            { a: 0, b: 5 },
            { a: 0, b: 6 },
          ]
        );
        populateMoleculeGroup(
          acceptorGroup,
          [
            { pos: [0, 0, 0], el: 'O' },
            { pos: [0.42, 0.12, 0], el: 'H' },
          ],
          [{ a: 0, b: 1 }]
        );
      } else {
        // Donor: H3O+ (core H2O), Acceptor: HO-
        populateMoleculeGroup(
          donorGroup,
          [
            { pos: [0, 0, 0], el: 'O' },
            { pos: [-0.36, 0.28, 0.15], el: 'H' },
            { pos: [-0.36, -0.28, -0.15], el: 'H' },
          ],
          [
            { a: 0, b: 1 },
            { a: 0, b: 2 },
          ]
        );
        populateMoleculeGroup(
          acceptorGroup,
          [
            { pos: [0, 0, 0], el: 'O' },
            { pos: [0.42, -0.15, 0], el: 'H' },
          ],
          [{ a: 0, b: 1 }]
        );
      }
    };
    rebuildBronstedMolecules(2);

    const tmpDeep = new THREE.Color();
    const tmpShallow = new THREE.Color();

    return {
      scene,
      cameraPos: [0.3, 3.0, 8.2] as [number, number, number],
      targetPos: [0.15, 1.4, 0.15] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const ab = computeAcidBaseBronsted(
          params.pair ?? 2,
          params.cAcid ?? 0.10,
          params.cBase ?? 0.10
        );
        const t = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;

        rebuildBronstedMolecules(ab.pair.index);

        // Animate stirrer & liquid wave strictly from elapsed
        stirBar.rotation.y = t * 9.5;
        liqWaveMat.uniforms.uTime.value = t;

        // Smooth BBT liquid color
        liqBodyMat.color.setHex(ab.bbtHex);
        tmpDeep.setHex(ab.bbtHex).multiplyScalar(0.58);
        tmpShallow.setHex(ab.bbtHex).lerp(new THREE.Color(0xffffff), 0.28);
        liqWaveMat.uniforms.uDeepColor.value.copy(tmpDeep);
        liqWaveMat.uniforms.uShallowColor.value.copy(tmpShallow);

        // Animate golden proton H+ transferring along the H-bond arc (0 -> 1 -> hold -> reset)
        const cycle = (t * 0.45) % 1;
        // Smooth ease-in-out during transfer window [0.12..0.72]
        const uRaw = THREE.MathUtils.clamp((cycle - 0.12) / 0.6, 0, 1);
        const u = uRaw * uRaw * (3 - 2 * uRaw);
        const px = THREE.MathUtils.lerp(stageX - 0.66, stageX + 0.66, u);
        const py = stageY + 1.15 + Math.sin(u * Math.PI) * 0.42;
        protonGroup.position.set(px, py, stageZ + 0.08);
        protonHalo.rotation.y = t * 3.5;
        protonHalo.rotation.x = t * 2.1;

        // Gentle breathing sway of donor & acceptor molecules
        donorGroup.rotation.y = Math.sin(t * 1.1) * 0.18;
        acceptorGroup.rotation.y = -Math.sin(t * 1.1) * 0.18;

        // Real-world neutralization goal highlight
        const inGoal =
          isReal &&
          ab.pair.index === 3 &&
          ab.cAcid >= 0.18 &&
          ab.cAcid <= 0.22 &&
          ab.pH >= 6.2 &&
          ab.pH <= 7.8;

        if (isReal) {
          const c = inGoal ? 0x22c55e : 0xf59e0b;
          realBeaconMat.color.setHex(c);
          realBeaconMat.emissive.setHex(c);
        }

        phMeter.setLines(
          `pH = ${ab.pH.toFixed(2)}`,
          `BBT : ${ab.bbtFr.split(' ')[0]}`,
          inGoal ? '#4ade80' : ab.bbtCss
        );

        lblEq.setText(ab.pair.equation, '#38bdf8');
        lblProton.setText(`H⁺ : ${ab.pair.donor} → ${ab.pair.acceptor}`, '#facc15');
        lblBeaker.setText(
          inGoal ? `NEUTRALISÉ ! pH = ${ab.pH.toFixed(2)}` : `BBT : ${ab.bbtFr}`,
          inGoal ? '#4ade80' : ab.bbtCss
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. EXPANSION DE LA CHIMIE ORGANIQUE (1BAC S2)
  // ==========================================================================
  if (labId === 'organic-chemistry-expansion') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.4, 4.6);
    scene.add(table);
    const tableY = 0.16;

    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);
    const metalMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.25,
    });

    // --- CENTER-LEFT: ILLUMINATED HOLOGRAPHIC MOLECULAR PEDESTAL ---
    const pedX = -0.75;
    const pedZ = 0.05;

    const pedBase = new THREE.Mesh(new THREE.CylinderGeometry(1.65, 1.82, 0.22, 40), metalMat);
    pedBase.position.set(pedX, tableY + 0.11, pedZ);
    pedBase.castShadow = true;
    pedBase.receiveShadow = true;
    scene.add(pedBase);

    const holoDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(1.48, 1.48, 0.04, 40),
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        emissive: 0x0284c7,
        emissiveIntensity: 0.35,
        roughness: 0.2,
      })
    );
    holoDisk.position.set(pedX, tableY + 0.24, pedZ);
    scene.add(holoDisk);

    const holoRingOuter = new THREE.Mesh(
      new THREE.TorusGeometry(1.52, 0.032, 12, 48),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    holoRingOuter.rotation.x = Math.PI / 2;
    holoRingOuter.position.set(pedX, tableY + 0.26, pedZ);
    scene.add(holoRingOuter);

    const holoRingInner = new THREE.Mesh(
      new THREE.TorusGeometry(0.92, 0.022, 10, 40),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.75 })
    );
    holoRingInner.rotation.x = Math.PI / 2;
    holoRingInner.position.set(pedX, tableY + 0.27, pedZ);
    scene.add(holoRingInner);

    // Rotating molecular turntable
    const molPivot = new THREE.Group();
    molPivot.position.set(pedX, tableY + 1.58, pedZ);
    scene.add(molPivot);

    const molContainer = new THREE.Group();
    molPivot.add(molContainer);

    // Aromatic delocalized pi-ring halo (shown only for Benzene C6H6)
    const piRingGroup = new THREE.Group();
    const piMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.65,
    });
    const piTop = new THREE.Mesh(new THREE.TorusGeometry(0.74, 0.03, 10, 36), piMat);
    piTop.rotation.x = Math.PI / 2;
    piTop.position.y = 0.22;
    const piBot = piTop.clone();
    piBot.position.y = -0.22;
    piRingGroup.add(piTop, piBot);
    molPivot.add(piRingGroup);

    // Glowing bond-angle arc wedge (109.5°, 120°, or 180°)
    const arcGroup = new THREE.Group();
    molPivot.add(arcGroup);
    let currentArcAngle = -1;
    const rebuildAngleArc = (deg: number) => {
      if (Math.abs(deg - currentArcAngle) < 0.1) return;
      currentArcAngle = deg;
      while (arcGroup.children.length > 0) {
        const ch = arcGroup.children[0] as THREE.Mesh;
        arcGroup.remove(ch);
        ch.geometry?.dispose();
        (ch.material as THREE.Material)?.dispose();
      }
      const rad = THREE.MathUtils.degToRad(deg);
      const wedge = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.62, 28, 1, -rad / 2, rad),
        new THREE.MeshBasicMaterial({
          color: 0xfacc15,
          transparent: true,
          opacity: 0.34,
          side: THREE.DoubleSide,
        })
      );
      const border = new THREE.Mesh(
        new THREE.RingGeometry(0.60, 0.65, 28, 1, -rad / 2, rad),
        new THREE.MeshBasicMaterial({
          color: 0xfde047,
          side: THREE.DoubleSide,
        })
      );
      arcGroup.add(wedge, border);
    };
    rebuildAngleArc(109.5);

    // --- RIGHT: CARBON MASS COMPOSITION GAUGE (%C vs %H) + DIGITAL MONITOR ---
    const gaugeX = 2.65;
    const gaugeZ = -0.35;
    const gaugeGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 1.85, 28, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.32)
    );
    gaugeGlass.position.set(gaugeX, tableY + 0.96, gaugeZ);
    gaugeGlass.renderOrder = 4;
    scene.add(gaugeGlass);

    const barC = new THREE.Mesh(
      new THREE.CylinderGeometry(0.31, 0.31, 1, 24),
      new THREE.MeshStandardMaterial({
        color: 0x334155,
        emissive: 0x0ea5e9,
        emissiveIntensity: 0.28,
        roughness: 0.3,
        metalness: 0.5,
      })
    );
    const barH = new THREE.Mesh(
      new THREE.CylinderGeometry(0.31, 0.31, 1, 24),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0x94a3b8,
        emissiveIntensity: 0.22,
        roughness: 0.25,
      })
    );
    scene.add(barC, barH);

    const monitor = createDigitalDisplayUnit([2.55, tableY, 1.05], 'CHIMIE ORGANIQUE', '#38bdf8');
    scene.add(monitor.group);

    // Real-world pharmaceutical badge ring
    const realRingMat = new THREE.MeshBasicMaterial({ color: 0xf59e0b });
    if (isReal) {
      const rRing = new THREE.Mesh(new THREE.TorusGeometry(1.78, 0.04, 10, 48), realRingMat);
      rRing.rotation.x = Math.PI / 2;
      rRing.position.set(pedX, tableY + 0.05, pedZ);
      scene.add(rRing);
    }

    // Crisp labels — exact 4.80 aspect ratio matching 384x80 canvas
    const lblMol = createDynamicLabel('C₂H₆ (Éthane) · 109,5°', '#38bdf8');
    lblMol.sprite.scale.set(2.54, 0.53, 1);
    lblMol.sprite.position.set(pedX, tableY + 3.05, pedZ);
    scene.add(lblMol.sprite);

    const lblAngle = createDynamicLabel('Tétraédrique · 4 liaisons/C', '#facc15');
    lblAngle.sprite.scale.set(2.26, 0.47, 1);
    lblAngle.sprite.position.set(pedX, tableY + 0.55, pedZ + 1.35);
    scene.add(lblAngle.sprite);

    const lblComp = createDynamicLabel('%C = 80,0 % · %H = 20,0 %', '#34d399');
    lblComp.sprite.scale.set(2.16, 0.45, 1);
    lblComp.sprite.position.set(gaugeX, tableY + 2.25, gaugeZ);
    scene.add(lblComp.sprite);

    let lastMolKey = '';

    return {
      scene,
      cameraPos: [0.45, 2.95, 7.6] as [number, number, number],
      targetPos: [0.35, 1.45, 0.05] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const o = computeOrganicExpansion(
          params.geom ?? 0,
          params.nCarbon ?? 2,
          params.rotSpeed ?? 40
        );
        const t = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;

        const key = `${o.geom.index}-${o.nC}`;
        if (key !== lastMolKey) {
          lastMolKey = key;
          const spec = buildOrganicExpansionSpec(o.geom.index, o.nC);
          populateMoleculeGroup(molContainer, spec.atoms, spec.bonds);
          // Scale down slightly for longer chains so it always stays framed nicely
          const sc = o.nC >= 5 && o.geom.index !== 3 ? 0.82 : o.nC === 4 ? 0.92 : 1.05;
          molContainer.scale.setScalar(sc);
        }

        piRingGroup.visible = o.geom.index === 3;
        rebuildAngleArc(o.geom.angleDeg);
        arcGroup.position.set(0, 0, o.geom.index === 3 ? 0 : 0.05);
        arcGroup.rotation.x = o.geom.index === 3 ? -Math.PI / 2 : 0;

        // Smooth rotation strictly driven by elapsed
        const omega = (o.rotSpeed / 100) * 1.45;
        molPivot.rotation.y = t * omega + 0.35;
        molPivot.position.y = tableY + 1.58 + Math.sin(t * 1.8) * 0.06;
        holoRingInner.rotation.z = -t * 0.6;

        // Update %C vs %H stacked cylinder inside glass gauge
        const totalH = 1.72;
        const hC = (o.pctCarbon / 100) * totalH;
        const hH = totalH - hC;
        barC.scale.set(1, Math.max(0.05, hC), 1);
        barC.position.set(gaugeX, tableY + 0.06 + hC / 2, gaugeZ);
        barH.scale.set(1, Math.max(0.04, hH), 1);
        barH.position.set(gaugeX, tableY + 0.06 + hC + hH / 2, gaugeZ);

        const inGoal = isReal && Math.abs(o.geom.angleDeg - 120) < 0.5 && o.pctCarbon >= 90.0;
        if (isReal) {
          realRingMat.color.setHex(inGoal ? 0x22c55e : 0xf59e0b);
        }

        monitor.setLines(
          `${o.formula} · M=${o.molarMass}`,
          `%C ${o.pctCarbon.toFixed(1)}% · ${o.geom.angleDeg}°`,
          inGoal ? '#4ade80' : '#38bdf8'
        );

        lblMol.setText(
          inGoal ? `BENZÈNE C₆H₆ IDENTIFIÉ ! (%C = ${o.pctCarbon.toFixed(1)}%)` : `${o.nameFr} (${o.formula}) · ${o.geom.angleDeg}°`,
          inGoal ? '#4ade80' : '#38bdf8'
        );
        lblAngle.setText(`${o.geom.bondTypeFr} · Valence C = 4`, '#facc15');
        lblComp.setText(`%C = ${o.pctCarbon.toFixed(1)}% · %H = ${o.pctHydrogen.toFixed(1)}%`, '#34d399');
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. LES MOLÉCULES ORGANIQUES ET LES SQUELETTES CARBONÉS (1BAC S2)
  // ==========================================================================
  if (labId === 'carbon-skeletons-isomers') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.6, 4.8);
    scene.add(table);
    const tableY = 0.16;

    const brushedTex = createBrushedMetalTexture('#94a3b8');
    const thermTex = createScaleStripTexture(-20, 90, '°', 6, false);
    textures.push(brushedTex, thermTex);
    const metalMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.26,
    });

    // --- LEFT: 3D CARBON SKELETON MOLECULAR STAGE ---
    const molX = -1.75;
    const molZ = 0.05;

    const stage = new THREE.Mesh(
      new THREE.CylinderGeometry(1.62, 1.76, 0.18, 36),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.45 })
    );
    stage.position.set(molX, tableY + 0.09, molZ);
    stage.receiveShadow = true;
    scene.add(stage);

    const stageGlow = new THREE.Mesh(
      new THREE.TorusGeometry(1.56, 0.032, 12, 44),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    stageGlow.rotation.x = Math.PI / 2;
    stageGlow.position.set(molX, tableY + 0.19, molZ);
    scene.add(stageGlow);

    const molPivot = new THREE.Group();
    molPivot.position.set(molX, tableY + 1.52, molZ);
    scene.add(molPivot);

    const molContainer = new THREE.Group();
    molPivot.add(molContainer);

    // Dashed horizontal C=C symmetry reference plane (visible for Z / E stereoisomers)
    const zePlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.2, 0.06),
      new THREE.MeshBasicMaterial({ color: 0xfacc15, transparent: true, opacity: 0.75, side: THREE.DoubleSide })
    );
    molPivot.add(zePlane);

    // --- RIGHT: BOILING-STATE ROUND FLASK + HEATING MANTLE + THERMOMETER ---
    const flX = 1.65;
    const flZ = -0.15;

    // Heating / cooling mantle base
    const mantleMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
      roughness: 0.45,
      metalness: 0.4,
    });
    const mantle = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.86, 0.46, 28), mantleMat);
    mantle.position.set(flX, tableY + 0.23, flZ);
    mantle.castShadow = true;
    scene.add(mantle);

    // Round-bottom borosilicate boiling flask
    const flaskBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.74, 30, 24),
      createGlassMaterial(1.52, 0xeef8ff, 0.28)
    );
    flaskBulb.position.set(flX, tableY + 0.98, flZ);
    flaskBulb.renderOrder = 4;
    scene.add(flaskBulb);

    const flaskNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.26, 0.95, 24, 1, true),
      createGlassMaterial(1.52, 0xeef8ff, 0.30)
    );
    flaskNeck.position.set(flX, tableY + 1.92, flZ);
    flaskNeck.renderOrder = 4;
    scene.add(flaskNeck);

    // Hydrocarbon liquid inside bottom hemisphere of flask
    const hcLiqMat = createLiquidMaterial(0x38bdf8, 0.68, 0.08);
    const hcLiquid = new THREE.Mesh(
      new THREE.SphereGeometry(0.69, 28, 18, 0, Math.PI * 2, Math.PI * 0.46, Math.PI * 0.54),
      hcLiqMat
    );
    hcLiquid.position.set(flX, tableY + 0.98, flZ);
    hcLiquid.renderOrder = 2;
    scene.add(hcLiquid);

    // 18 Animated vapor / boiling gas particles inside & rising above flask
    const vaporMat = new THREE.MeshStandardMaterial({
      color: 0xfb7185,
      emissive: 0xf43f5e,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.85,
    });
    const vaporParts: { mesh: THREE.Mesh; phase: number; ang: number; rad: number }[] = [];
    for (let i = 0; i < 18; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 10), vaporMat);
      scene.add(m);
      vaporParts.push({
        mesh: m,
        phase: i / 18,
        ang: (i * 2.4) % (Math.PI * 2),
        rad: 0.06 + (i % 4) * 0.08,
      });
    }

    // --- VERTICAL THERMOMETER COLUMN BESIDE FLASK ---
    const thX = 3.1;
    const thZ = -0.15;
    const thStandBase = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.08, 0.45), metalMat);
    thStandBase.position.set(thX + 0.1, tableY + 0.04, thZ);
    const neckClamp = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.032, 10, 24), metalMat);
    neckClamp.rotation.x = Math.PI / 2;
    neckClamp.position.set(flX, tableY + 1.88, flZ);
    scene.add(thStandBase, neckClamp);

    const thBacking = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 2.35, 0.06),
      new THREE.MeshStandardMaterial({ map: thermTex, roughness: 0.5 })
    );
    thBacking.position.set(thX + 0.24, tableY + 1.32, thZ - 0.04);
    scene.add(thBacking);

    const thTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 2.25, 16),
      createGlassMaterial(1.52, 0xffffff, 0.36)
    );
    thTube.position.set(thX - 0.06, tableY + 1.32, thZ);
    scene.add(thTube);

    const thBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.14, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xdc2626, emissiveIntensity: 0.4 })
    );
    thBulb.position.set(thX - 0.06, tableY + 0.22, thZ);
    scene.add(thBulb);

    const mercuryMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xdc2626,
      emissiveIntensity: 0.45,
    });
    const mercuryCol = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1, 12), mercuryMat);
    scene.add(mercuryCol);

    // Bright yellow boiling-point marker ring on thermometer
    const tebMarker = new THREE.Mesh(
      new THREE.BoxGeometry(0.32, 0.045, 0.14),
      new THREE.MeshBasicMaterial({ color: 0xfacc15 })
    );
    scene.add(tebMarker);

    // Digital readout unit
    const monitor = createDigitalDisplayUnit([1.95, tableY, 1.35], 'ISOMÈRES · T_éb', '#38bdf8');
    scene.add(monitor.group);

    // Labels — exact 4.80 aspect ratio matching 384x80 canvas
    const lblIupac = createDynamicLabel('Butane (C₄H₁₀)', '#38bdf8');
    lblIupac.sprite.scale.set(2.54, 0.53, 1);
    lblIupac.sprite.position.set(molX, tableY + 2.95, molZ);
    scene.add(lblIupac.sprite);

    const lblState = createDynamicLabel('T = 20 °C · Gaz (T > T_éb)', '#f43f5e');
    lblState.sprite.scale.set(2.30, 0.48, 1);
    lblState.sprite.position.set(flX, tableY + 2.85, flZ);
    scene.add(lblState.sprite);

    let lastIsoKey = '';
    const coldCol = new THREE.Color(0x0284c7);
    const hotCol = new THREE.Color(0xef4444);

    return {
      scene,
      cameraPos: [0.45, 3.05, 8.3] as [number, number, number],
      targetPos: [0.35, 1.45, 0.1] as [number, number, number],
      update: (_dt: number, elapsed: number, params: Record<string, number>) => {
        const sk = computeCarbonSkeletons(
          params.nC ?? 4,
          params.isomer ?? 0,
          params.temp ?? 20
        );
        const t = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;

        const key = `${sk.nC}-${sk.isomer}`;
        if (key !== lastIsoKey) {
          lastIsoKey = key;
          const spec = buildSkeletonIsomerSpec(sk.nC, sk.isomer);
          populateMoleculeGroup(molContainer, spec.atoms, spec.bonds);
          const sc = sk.nC === 6 && sk.isomer === 0 ? 0.78 : sk.isomer >= 3 ? 0.85 : 0.92;
          molContainer.scale.setScalar(sc);
        }

        const isZE = sk.isomer === 3 || sk.isomer === 4;
        zePlane.visible = isZE;
        // Keep Z/E mostly front-facing with gentle sway so cis vs trans is immediately clear!
        molPivot.rotation.y = isZE ? Math.sin(t * 0.8) * 0.35 : t * 0.55;
        molPivot.position.y = tableY + 1.52 + Math.sin(t * 1.6) * 0.05;

        // Heating mantle color shifts from icy blue (-20 °C) to glowing red (90 °C)
        const tNorm = THREE.MathUtils.clamp((sk.temp + 20) / 110, 0, 1);
        mantleMat.emissive.copy(coldCol).lerp(hotCol, tNorm);
        mantleMat.emissiveIntensity = 0.25 + 0.55 * Math.abs(tNorm - 0.35);

        // Thermometer mercury height & T_eb marker position
        const colH = Math.max(0.08, tNorm * 2.08);
        mercuryCol.scale.set(1, colH, 1);
        mercuryCol.position.set(thX - 0.06, tableY + 0.26 + colH / 2, thZ);

        const tebNorm = THREE.MathUtils.clamp((sk.boilingC + 20) / 110, 0, 1);
        tebMarker.position.set(thX - 0.04, tableY + 0.26 + tebNorm * 2.08, thZ + 0.05);

        // Liquid vs boiling gas animation inside flask
        hcLiquid.scale.setScalar(sk.isGas ? 0.74 : 1.0);
        hcLiqMat.color.setHex(sk.isGas ? 0xfb7185 : 0x38bdf8);
        hcLiqMat.opacity = sk.isGas ? 0.32 : 0.72;

        vaporParts.forEach((vp) => {
          vp.mesh.visible = sk.isGas;
          const u = (vp.phase + t * 0.55) % 1;
          const y = tableY + 0.65 + u * 2.05;
          const r = u > 0.55 ? vp.rad * 0.48 : vp.rad * 1.6;
          vp.mesh.position.set(
            flX + Math.cos(vp.ang + t * 2.4) * r,
            y,
            flZ + Math.sin(vp.ang + t * 2.4) * r
          );
        });

        // Real-world fuel challenge check
        const inGoal = isReal && sk.nC === 6 && sk.isomer === 1 && !sk.isGas;
        const accent = inGoal ? '#4ade80' : sk.isGas ? '#f43f5e' : '#38bdf8';

        stageGlow.material.color.setHex(inGoal ? 0x22c55e : isZE ? 0xfacc15 : 0x38bdf8);

        monitor.setLines(
          `T_éb ${sk.boilingC.toFixed(1)} °C`,
          `RON ${sk.octane} · ${sk.isGas ? 'GAZ' : 'LIQUIDE'}`,
          accent
        );

        lblIupac.setText(
          inGoal ? `CARBURANT RON ${sk.octane} VALIDÉ !` : `${sk.iupacFr} (${sk.formula})`,
          inGoal ? '#4ade80' : isZE ? '#facc15' : '#38bdf8'
        );
        lblState.setText(
          `T = ${sk.temp} °C · ${sk.isGas ? 'GAZ (> T_éb)' : 'LIQUIDE (< T_éb)'}`,
          sk.isGas ? '#fb7185' : '#34d399'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 5. MODIFICATION DU SQUELETTE CARBONÉ — CRAQUAGE / REFORMAGE / POLYMÉRISATION
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(9.8, 4.8);
  scene.add(table);
  const tableY = 0.16;

  const brushedTex = createBrushedMetalTexture('#94a3b8');
  textures.push(brushedTex);
  const metalMat = new THREE.MeshStandardMaterial({
    map: brushedTex,
    color: 0xcbd5e1,
    metalness: 0.8,
    roughness: 0.25,
  });
  const darkMetalMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.55,
    roughness: 0.4,
  });

  // --- HORIZONTAL CATALYTIC TUBULAR REACTOR ---
  const rxY = tableY + 1.55;
  const rxZ = -0.15;
  const tubeLen = 5.6;
  const tubeRad = 0.62;

  // Steel support cradles at left & right ends
  [-2.55, 2.55].forEach((sx) => {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.38, 0.72), darkMetalMat);
    leg.position.set(sx, tableY + 0.69, rxZ);
    leg.castShadow = true;
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.76, 0.2, 28), metalMat);
    flange.rotation.z = Math.PI / 2;
    flange.position.set(sx, rxY, rxZ);
    scene.add(leg, flange);
  });

  // Borosilicate reactor tube
  const reactorGlass = new THREE.Mesh(
    new THREE.CylinderGeometry(tubeRad, tubeRad, tubeLen, 36, 1, true),
    createGlassMaterial(1.52, 0xeef8ff, 0.26)
  );
  reactorGlass.rotation.z = Math.PI / 2;
  reactorGlass.position.set(0, rxY, rxZ);
  reactorGlass.renderOrder = 4;
  scene.add(reactorGlass);

  // Heated furnace coils wrapping around reactor tube
  const coilMat = new THREE.MeshStandardMaterial({
    color: 0xf97316,
    emissive: 0xea580c,
    emissiveIntensity: 0.7,
    roughness: 0.3,
    metalness: 0.5,
  });
  for (let i = -3; i <= 3; i++) {
    const coil = new THREE.Mesh(new THREE.TorusGeometry(tubeRad + 0.08, 0.036, 10, 32), coilMat);
    coil.rotation.y = Math.PI / 2;
    coil.position.set(i * 0.55, rxY, rxZ);
    scene.add(coil);
  }

  // Central porous catalytic bed (Zeolite / Platinum / Ziegler-Natta)
  const catBedMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.45,
    transparent: true,
    opacity: 0.35,
    roughness: 0.65,
  });
  const catBed = new THREE.Mesh(new THREE.CylinderGeometry(tubeRad - 0.05, tubeRad - 0.05, 0.85, 24), catBedMat);
  catBed.rotation.z = Math.PI / 2;
  catBed.position.set(0, rxY, rxZ);
  catBed.renderOrder = 2;
  scene.add(catBed);

  // Catalytic pellets sparkling inside the central bed
  const pelletMat = new THREE.MeshStandardMaterial({
    color: 0xfde047,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.6,
    roughness: 0.35,
    metalness: 0.4,
  });
  const pellets: THREE.Mesh[] = [];
  for (let i = 0; i < 16; i++) {
    const ang = (i * 2.39996) % (Math.PI * 2);
    const rad = 0.28 + (i % 3) * 0.11;
    const p = new THREE.Mesh(new THREE.OctahedronGeometry(0.065, 0), pelletMat);
    p.position.set(-0.32 + (i / 15) * 0.64, rxY + Math.cos(ang) * rad, rxZ + Math.sin(ang) * rad);
    scene.add(p);
    pellets.push(p);
  }

  // --- ANIMATED MOLECULAR STREAMS INSIDE THE REACTOR ---
  // Pool of 12 carbon beads + 8 secondary/H2 beads + dynamic bonds
  const cBeadMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.28, metalness: 0.35 });
  const cAltMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0284c7,
    emissiveIntensity: 0.38,
    roughness: 0.25,
  });
  const cRingMat = new THREE.MeshStandardMaterial({
    color: 0xa855f7,
    emissive: 0x7e22ce,
    emissiveIntensity: 0.42,
    roughness: 0.25,
  });
  const h2Mat = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    emissive: 0x38bdf8,
    emissiveIntensity: 0.45,
    roughness: 0.2,
  });

  // Mode 0: Cracking — Left long chain (8 beads) splits into 5-bead alkane + 3-bead alkene
  const crackGroup = new THREE.Group();
  const crackInBeads: THREE.Mesh[] = [];
  const crackOutA: THREE.Mesh[] = [];
  const crackOutB: THREE.Mesh[] = [];
  for (let i = 0; i < 8; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), cBeadMat);
    crackGroup.add(m);
    crackInBeads.push(m);
  }
  for (let i = 0; i < 5; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), cBeadMat);
    crackGroup.add(m);
    crackOutA.push(m);
  }
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), cAltMat);
    crackGroup.add(m);
    crackOutB.push(m);
  }
  scene.add(crackGroup);

  // Mode 1: Reforming — Left linear 6-C chain -> Right aromatic hexagon ring + 4 H2 spheres
  const reformGroup = new THREE.Group();
  const refInBeads: THREE.Mesh[] = [];
  const refRingGroup = new THREE.Group();
  const refH2Beads: THREE.Mesh[] = [];
  for (let i = 0; i < 6; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), cBeadMat);
    reformGroup.add(m);
    refInBeads.push(m);

    const ang = (i * Math.PI) / 3;
    const rm = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), cRingMat);
    rm.position.set(Math.cos(ang) * 0.34, Math.sin(ang) * 0.34, 0);
    refRingGroup.add(rm);
  }
  const refRingTorus = new THREE.Mesh(
    new THREE.TorusGeometry(0.34, 0.036, 10, 24),
    new THREE.MeshBasicMaterial({ color: 0xc084fc })
  );
  refRingGroup.add(refRingTorus);
  reformGroup.add(refRingGroup);

  for (let i = 0; i < 4; i++) {
    const h2 = new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 10), h2Mat);
    reformGroup.add(h2);
    refH2Beads.push(h2);
  }
  scene.add(reformGroup);

  // Mode 2: Polymerization — Left C2H4 monomer pairs -> Right growing long PE polymer chain
  const polyGroup = new THREE.Group();
  const monoPairs: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const pair = new THREE.Group();
    const a = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 12), cAltMat);
    a.position.x = -0.11;
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 12), cAltMat);
    b.position.x = 0.11;
    const link = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.22, 10),
      new THREE.MeshBasicMaterial({ color: 0x7dd3fc })
    );
    link.rotation.z = Math.PI / 2;
    pair.add(a, b, link);
    polyGroup.add(pair);
    monoPairs.push(pair);
  }
  const polyChainBeads: THREE.Mesh[] = [];
  for (let i = 0; i < 14; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.095, 12, 12), cAltMat);
    polyGroup.add(b);
    polyChainBeads.push(b);
  }
  scene.add(polyGroup);

  // --- RIGHT FRONT: DIGITAL REFINERY MONITOR + LIVE YIELD BAR ---
  const monitor = createDigitalDisplayUnit([0.0, tableY, 1.35], 'RÉACTEUR CATALYTIQUE', '#f97316');
  scene.add(monitor.group);

  // Vertical yield meter bar on right side
  const yieldTube = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 1.85, 22, 1, true),
    createGlassMaterial(1.52, 0xeef8ff, 0.32)
  );
  yieldTube.position.set(3.45, tableY + 0.96, 0.45);
  yieldTube.renderOrder = 4;
  scene.add(yieldTube);

  const yieldBarMat = new THREE.MeshStandardMaterial({
    color: 0x34d399,
    emissive: 0x10b981,
    emissiveIntensity: 0.4,
    roughness: 0.28,
  });
  const yieldBar = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 1, 20), yieldBarMat);
  scene.add(yieldBar);

  // Crisp labels — exact 4.80 aspect ratio matching 384x80 canvas (zero vertical compression)
  const lblProc = createDynamicLabel('Craquage : C₁₀H₂₂ → C₆H₁₄ + C₄H₈', '#f97316');
  lblProc.sprite.scale.set(2.88, 0.60, 1);
  lblProc.sprite.position.set(0, rxY + 1.40, rxZ);
  scene.add(lblProc.sprite);

  const lblIn = createDynamicLabel('Entrée réactif', '#94a3b8');
  lblIn.sprite.scale.set(1.73, 0.36, 1);
  lblIn.sprite.position.set(-2.25, rxY + 0.90, rxZ + 0.35);
  scene.add(lblIn.sprite);

  const lblOut = createDynamicLabel('Sortie produits', '#38bdf8');
  lblOut.sprite.scale.set(1.73, 0.36, 1);
  lblOut.sprite.position.set(2.25, rxY + 0.90, rxZ + 0.35);
  scene.add(lblOut.sprite);

  const lblYield = createDynamicLabel('η = 85 %', '#34d399');
  lblYield.sprite.scale.set(1.44, 0.30, 1);
  lblYield.sprite.position.set(3.55, tableY + 2.08, 0.45);
  scene.add(lblYield.sprite);

  const coolCoilCol = new THREE.Color(0x38bdf8);
  const warmCoilCol = new THREE.Color(0xf97316);
  const hotCoilCol = new THREE.Color(0xef4444);

  return {
    scene,
    cameraPos: [0.35, 3.1, 8.6] as [number, number, number],
    targetPos: [0.25, 1.35, 0.1] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const m = computeSkeletonModification(
        params.process ?? 0,
        params.temp ?? 500,
        params.catLevel ?? 6
      );
      const t = Number.isFinite(elapsed) ? Math.max(0, elapsed) : 0;

      // Thermal glow of heating coils based on T (100..650 °C)
      const tNorm = THREE.MathUtils.clamp((m.temp - 100) / 550, 0, 1);
      if (tNorm < 0.5) {
        coilMat.color.copy(coolCoilCol).lerp(warmCoilCol, tNorm * 2);
      } else {
        coilMat.color.copy(warmCoilCol).lerp(hotCoilCol, (tNorm - 0.5) * 2);
      }
      coilMat.emissive.copy(coilMat.color);
      coilMat.emissiveIntensity = 0.25 + tNorm * 0.85;

      // Catalyst bed glow & pellet visibility scales with catLevel
      catBedMat.emissiveIntensity = 0.2 + (m.catLevel / 10) * 0.65;
      pellets.forEach((p, idx) => {
        p.visible = idx < 6 + m.catLevel;
        p.rotation.y = t * 1.2 + idx;
      });

      // Toggle process-specific 3D molecular animations (strictly driven by elapsed)
      crackGroup.visible = m.proc.index === 0;
      reformGroup.visible = m.proc.index === 1;
      polyGroup.visible = m.proc.index === 2;

      const speed = 0.32 + (m.yieldPct / 100) * 0.35;
      const u = (t * speed) % 1;

      if (m.proc.index === 0) {
        // Long 8-carbon chain entering left [-2.6 .. -0.35]
        const xInBase = -2.75 + u * 2.15;
        crackInBeads.forEach((b, i) => {
          b.position.set(xInBase + i * 0.17, rxY + (i % 2 === 0 ? 0.08 : -0.08), rxZ);
          b.visible = xInBase + i * 0.17 < -0.15;
        });
        // Split fragments exiting right [0.25 .. 2.75]
        const xOutBase = 0.25 + u * 1.85;
        crackOutA.forEach((b, i) => {
          b.position.set(xOutBase + i * 0.17, rxY + 0.22 + (i % 2 === 0 ? 0.06 : -0.06), rxZ);
        });
        crackOutB.forEach((b, i) => {
          b.position.set(xOutBase + 0.2 + i * 0.18, rxY - 0.24 + (i % 2 === 0 ? 0.05 : -0.05), rxZ + 0.1);
        });
      } else if (m.proc.index === 1) {
        // Linear hexane entering left
        const xInBase = -2.65 + u * 2.1;
        refInBeads.forEach((b, i) => {
          b.position.set(xInBase + i * 0.19, rxY + (i % 2 === 0 ? 0.09 : -0.09), rxZ);
          b.visible = xInBase + i * 0.19 < -0.15;
        });
        // Cyclic benzene ring + H2 pairs exiting right
        refRingGroup.position.set(0.45 + u * 2.05, rxY - 0.05, rxZ);
        refRingGroup.rotation.z = t * 1.4;
        refH2Beads.forEach((h, i) => {
          h.position.set(
            0.55 + u * 2.0 + (i - 1.5) * 0.22,
            rxY + 0.34 + Math.sin(t * 4 + i * 1.7) * 0.07,
            rxZ + (i % 2 === 0 ? 0.14 : -0.14)
          );
        });
      } else {
        // Monomers entering left and snapping into long polymer chain on right
        monoPairs.forEach((mp, idx) => {
          const um = (u + idx * 0.25) % 1;
          mp.position.set(
            -2.6 + um * 2.45,
            rxY + Math.sin(idx * 2.1 + t * 2.2) * 0.22,
            rxZ + Math.cos(idx * 1.8) * 0.12
          );
          mp.rotation.z = Math.sin(t * 2 + idx) * 0.4;
        });
        const visibleBeads = Math.min(14, 4 + m.catLevel);
        polyChainBeads.forEach((b, i) => {
          b.visible = i < visibleBeads;
          const x = 0.25 + i * 0.185;
          b.position.set(
            x,
            rxY + Math.sin(i * 0.9 - t * 3.5) * 0.18,
            rxZ + Math.cos(i * 0.9 - t * 3.5) * 0.14
          );
        });
      }

      // Live yield bar
      const yH = Math.max(0.08, (m.yieldPct / 100) * 1.72);
      yieldBar.scale.set(1, yH, 1);
      yieldBar.position.set(3.45, tableY + 0.06 + yH / 2, 0.45);
      const yCol = m.yieldPct >= 80 ? 0x22c55e : m.yieldPct >= 50 ? 0xf59e0b : 0xf43f5e;
      yieldBarMat.color.setHex(yCol);
      yieldBarMat.emissive.setHex(yCol);

      // Real-world PEHD synthesis goal check
      const inGoal = isReal && m.proc.index === 2 && m.yieldPct >= 85.0 && m.polymerMassKg >= 22.0;
      const accent =
        inGoal ? '#4ade80' : m.proc.index === 0 ? '#f97316' : m.proc.index === 1 ? '#c084fc' : '#38bdf8';

      const line2 =
        m.proc.index === 2
          ? `M_p ${m.polymerMassKg.toFixed(1)} kg/mol · n=${m.degreeN}`
          : m.proc.index === 1
            ? `RON ${m.octaneIndex} · T ${m.temp} °C`
            : `T ${m.temp} °C · Alc ${m.alkeneFractionPct}%`;

      monitor.setLines(`η = ${m.yieldPct.toFixed(1)} %`, line2, accent);

      lblProc.setText(
        inGoal
          ? `PEHD VALIDÉ ! M_p = ${m.polymerMassKg.toFixed(1)} kg/mol · η = ${m.yieldPct.toFixed(1)} %`
          : `${m.proc.shortFr} : ${m.proc.equation}`,
        accent
      );
      lblIn.setText(
        m.proc.index === 0 ? 'C₁₀H₂₂ (long)' : m.proc.index === 1 ? 'n-hexane (RON 25)' : 'n C₂H₄ (monomères)',
        '#cbd5e1'
      );
      lblOut.setText(
        m.proc.index === 0 ? 'C₆H₁₄ + C₄H₈' : m.proc.index === 1 ? 'C₆H₆ + 4 H₂' : '−(C₂H₄)ₙ− (PE)',
        accent
      );
      lblYield.setText(`η = ${m.yieldPct.toFixed(0)} %`, m.yieldPct >= 80 ? '#4ade80' : '#fbbf24');
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
