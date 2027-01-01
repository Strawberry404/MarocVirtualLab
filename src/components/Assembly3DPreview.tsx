import { useEffect, useRef, useCallback } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RotateCcw, Sparkles } from 'lucide-react';
import type {
  AssemblyBlueprint,
  AssemblyComponentKind,
  AssemblyConnection,
  AssemblyPart,
  AssemblySlot,
} from '../types/assembly';
import type { Lang } from '../types/lab';
import {
  createBaseLabScene,
  createFlameShaderMaterial,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createTextSprite,
  disposeScene,
} from '../labs/sceneHelpers';

export interface Assembly3DPreviewProps {
  blueprint: AssemblyBlueprint;
  placedBySlot: Record<string, AssemblyPart>; // slotId -> placed part
  connectedIds: string[];                     // AssemblyConnection.id[] already wired
  highlightedSlotId?: string | null;
  isComplete: boolean;
  lang: Lang;
}

const BENCH_TOP_Y = 0.16;

interface SlotPadAnim {
  slotId: string;
  ring: THREE.Mesh;
  disc: THREE.Mesh;
  ringMat: THREE.MeshBasicMaterial;
  discMat: THREE.MeshBasicMaterial;
}

interface DropInAnim {
  group: THREE.Group;
  targetY: number;
  startTime: number;
}

interface PulseFlowAnim {
  curve: THREE.CatmullRomCurve3;
  beads: THREE.Mesh[];
  speed: number;
}

interface LiveAnimState {
  pads: SlotPadAnim[];
  dropIns: DropInAnim[];
  flames: THREE.ShaderMaterial[];
  lampBulbs: { mat: THREE.MeshStandardMaterial; halo: THREE.Mesh }[];
  pendulums: THREE.Object3D[];
  stirrers: THREE.Object3D[];
  flows: PulseFlowAnim[];
  opticalRays: THREE.MeshBasicMaterial[];
  isComplete: boolean;
  highlightedSlotId: string | null;
  placedSlotIds: Set<string>;
}

function disposeObject3D(root: THREE.Object3D): void {
  const textures = new Set<THREE.Texture>();
  root.traverse((obj) => {
    if (obj instanceof THREE.Mesh || obj instanceof THREE.Line || obj instanceof THREE.Points) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      mats.forEach((m) => {
        if (!m) return;
        const rec = m as unknown as Record<string, unknown>;
        for (const key of ['map', 'emissiveMap', 'normalMap', 'roughnessMap', 'metalnessMap', 'alphaMap']) {
          const v = rec[key];
          if (v instanceof THREE.Texture) textures.add(v);
        }
        m.dispose();
      });
    } else if (obj instanceof THREE.Sprite) {
      if (obj.material.map) textures.add(obj.material.map);
      obj.material.dispose();
    }
  });
  textures.forEach((t) => t.dispose());
  while (root.children.length > 0) {
    root.remove(root.children[0]);
  }
}

function slotWorldPos(slot: AssemblySlot): THREE.Vector3 {
  const [x, y, z] = slot.position3D;
  return new THREE.Vector3(x, BENCH_TOP_Y + Math.max(0, y), z);
}

/** Creates a small labeled instrument screen texture */
function createScreenTexture(
  bgHex: string,
  fgHex: string,
  text: string,
  waveform = false
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = bgHex;
  ctx.fillRect(0, 0, 256, 128);

  if (waveform) {
    ctx.strokeStyle = 'rgba(148,163,184,0.22)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 128);
      ctx.stroke();
    }
    for (let y = 0; y <= 128; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }
    ctx.strokeStyle = fgHex;
    ctx.lineWidth = 4;
    ctx.beginPath();
    for (let x = 8; x < 248; x += 2) {
      const y = 64 + Math.sin((x / 248) * Math.PI * 4) * 34;
      if (x === 8) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  } else {
    ctx.strokeStyle = fgHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 244, 116);
    ctx.fillStyle = fgHex;
    ctx.font = 'bold 44px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 66);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/** Creates a 3D helix geometry for coils, solenoids, and springs */
function createHelixGeometry(
  radius: number,
  height: number,
  turns: number,
  tubeRadius: number,
  horizontal = false
): THREE.TubeGeometry {
  const pts: THREE.Vector3[] = [];
  const steps = Math.max(48, Math.round(turns * 16));
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const angle = t * turns * Math.PI * 2;
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    const y = t * height;
    if (horizontal) {
      pts.push(new THREE.Vector3(y - height / 2, x, z));
    } else {
      pts.push(new THREE.Vector3(x, y, z));
    }
  }
  const curve = new THREE.CatmullRomCurve3(pts);
  return new THREE.TubeGeometry(curve, steps, tubeRadius, 8, false);
}

/** Helper to add standard red/black binding posts onto an electrical base */
function addBindingPosts(group: THREE.Group, xOffset: number, yBase: number, zPos = 0): void {
  const redMat = new THREE.MeshStandardMaterial({ color: 0xef4444, roughness: 0.35, metalness: 0.25 });
  const blkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.4, metalness: 0.3 });
  const metalMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });

  const postGeo = new THREE.CylinderGeometry(0.036, 0.036, 0.1, 12);
  const capGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.04, 10);

  const pRed = new THREE.Mesh(postGeo, redMat);
  pRed.position.set(xOffset, yBase + 0.05, zPos);
  const pRedTip = new THREE.Mesh(capGeo, metalMat);
  pRedTip.position.set(xOffset, yBase + 0.11, zPos);

  const pBlk = new THREE.Mesh(postGeo, blkMat);
  pBlk.position.set(-xOffset, yBase + 0.05, zPos);
  const pBlkTip = new THREE.Mesh(capGeo, metalMat);
  pBlkTip.position.set(-xOffset, yBase + 0.11, zPos);

  group.add(pRed, pRedTip, pBlk, pBlkTip);
}

/** Helper for optical bench vertical mount post + circular base */
function createOpticalPost(height = 0.42): THREE.Group {
  const postGroup = new THREE.Group();
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.32 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.22 });

  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.07, 20), darkMetal);
  base.position.y = 0.035;
  base.castShadow = true;
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, height, 12), steelMat);
  rod.position.y = 0.07 + height / 2;
  rod.castShadow = true;

  postGroup.add(base, rod);
  return postGroup;
}

/** Builds a distinct, recognizable procedural 3D model for EVERY AssemblyComponentKind */
function buildComponentModel(
  part: AssemblyPart,
  isComplete: boolean,
  anim: LiveAnimState,
  lang: Lang
): THREE.Group {
  const root = new THREE.Group();
  const kind: AssemblyComponentKind = part.kind;

  // Shared PBR material factories
  const metal = (color: number, roughness = 0.28, metalness = 0.82) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const matte = (color: number, roughness = 0.62, metalness = 0.12) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness });

  switch (kind) {
    case 'generator':
    case 'gbf': {
      const isGbf = kind === 'gbf';
      const body = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.62, 0.64),
        matte(isGbf ? 0x1e293b : 0x334155, 0.45, 0.35)
      );
      body.position.y = 0.31;
      body.castShadow = true;
      body.receiveShadow = true;
      root.add(body);

      const screenTex = createScreenTexture(
        '#04131c',
        isGbf ? '#38bdf8' : '#34d399',
        isGbf ? 'GBF 1kHz' : '12.0 V',
        isGbf
      );
      const screen = new THREE.Mesh(
        new THREE.PlaneGeometry(0.56, 0.26),
        new THREE.MeshStandardMaterial({
          map: screenTex,
          emissive: isGbf ? 0x0ea5e9 : 0x10b981,
          emissiveMap: screenTex,
          emissiveIntensity: isComplete ? 0.95 : 0.45,
          roughness: 0.2,
        })
      );
      screen.position.set(-0.08, 0.42, 0.325);
      root.add(screen);

      // Rotary dial
      const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.08, 18), metal(0x94a3b8));
      knob.rotation.x = Math.PI / 2;
      knob.position.set(0.3, 0.42, 0.34);
      root.add(knob);

      // Front binding posts
      addBindingPosts(root, 0.22, 0.08, 0.35);
      break;
    }

    case 'battery': {
      const casing = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.66, 0.34), matte(0x1d4ed8, 0.42, 0.18));
      casing.position.y = 0.33;
      casing.castShadow = true;
      const topCap = new THREE.Mesh(new THREE.BoxGeometry(0.53, 0.12, 0.35), matte(0x0f172a, 0.4, 0.25));
      topCap.position.y = 0.64;
      const brass = metal(0xf59e0b, 0.22, 0.88);
      const stripPlus = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.24, 0.02), brass);
      stripPlus.position.set(0.14, 0.78, 0);
      stripPlus.rotation.z = -0.18;
      const stripMinus = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.02), brass);
      stripMinus.position.set(-0.14, 0.75, 0);
      stripMinus.rotation.z = 0.15;
      root.add(casing, topCap, stripPlus, stripMinus);
      break;
    }

    case 'resistor': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.1, 0.38), matte(0x1e293b, 0.55, 0.2));
      base.position.y = 0.05;
      base.castShadow = true;
      root.add(base);
      addBindingPosts(root, 0.34, 0.1);

      const leadMat = metal(0xd97706, 0.25, 0.88);
      const lead = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.66, 10), leadMat);
      lead.rotation.z = Math.PI / 2;
      lead.position.y = 0.24;
      root.add(lead);

      const ceramic = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.38, 18), matte(0xe7d3b0, 0.55, 0.05));
      ceramic.rotation.z = Math.PI / 2;
      ceramic.position.y = 0.24;
      ceramic.castShadow = true;
      root.add(ceramic);

      const bandColors = [0x92400e, 0x0f172a, 0xef4444, 0xf59e0b];
      bandColors.forEach((col, i) => {
        const band = new THREE.Mesh(new THREE.CylinderGeometry(0.099, 0.099, 0.032, 18), matte(col, 0.35, 0.15));
        band.rotation.z = Math.PI / 2;
        band.position.set(-0.11 + i * 0.075, 0.24, 0);
        root.add(band);
      });
      break;
    }

    case 'capacitor': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.42), matte(0x1e293b, 0.55, 0.2));
      base.position.y = 0.05;
      base.castShadow = true;
      root.add(base);
      addBindingPosts(root, 0.24, 0.1);

      const can = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.48, 24), metal(0x2563eb, 0.28, 0.55));
      can.position.y = 0.36;
      can.castShadow = true;
      const topAl = new THREE.Mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.025, 24), metal(0xe2e8f0, 0.18, 0.92));
      topAl.position.y = 0.61;
      const stripe = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.02), matte(0xf8fafc, 0.4, 0.05));
      stripe.position.set(0, 0.36, 0.168);
      root.add(can, topAl, stripe);
      break;
    }

    case 'inductor':
    case 'solenoid': {
      const isSolenoid = kind === 'solenoid';
      const base = new THREE.Mesh(
        new THREE.BoxGeometry(isSolenoid ? 1.05 : 0.78, 0.1, 0.44),
        matte(0x1e293b, 0.55, 0.2)
      );
      base.position.y = 0.05;
      base.castShadow = true;
      root.add(base);
      addBindingPosts(root, isSolenoid ? 0.42 : 0.29, 0.1);

      const core = new THREE.Mesh(
        new THREE.CylinderGeometry(0.12, 0.12, isSolenoid ? 0.76 : 0.44, 18),
        matte(0x475569, 0.5, 0.45)
      );
      core.rotation.z = Math.PI / 2;
      core.position.y = 0.28;
      root.add(core);

      const helix = new THREE.Mesh(
        createHelixGeometry(0.15, isSolenoid ? 0.72 : 0.4, isSolenoid ? 11 : 7, 0.024, true),
        metal(0xd97706, 0.24, 0.88)
      );
      helix.position.y = 0.28;
      helix.castShadow = true;
      root.add(helix);
      break;
    }

    case 'switch': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.1, 0.4), matte(0x1e293b, 0.5, 0.2));
      base.position.y = 0.05;
      base.castShadow = true;
      root.add(base);
      addBindingPosts(root, 0.28, 0.1);

      const pivot = new THREE.Group();
      pivot.position.set(-0.24, 0.16, 0);
      pivot.rotation.z = isComplete ? 0 : 0.48;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.03, 0.06), metal(0xd97706, 0.22, 0.88));
      blade.position.x = 0.26;
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.038, 0.16, 12), matte(0xef4444, 0.38, 0.1));
      handle.rotation.z = Math.PI / 2;
      handle.position.x = 0.56;
      pivot.add(blade, handle);
      root.add(pivot);
      break;
    }

    case 'lamp':
    case 'lamp-source': {
      const isSource = kind === 'lamp-source';
      if (isSource) {
        root.add(createOpticalPost(0.32));
        const hood = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.2, 0.36, 20), matte(0x1e293b, 0.45, 0.5));
        hood.rotation.z = Math.PI / 2;
        hood.position.set(-0.04, 0.52, 0);
        hood.castShadow = true;
        root.add(hood);
      } else {
        const base = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.32, 0.1, 24), matte(0x1e293b, 0.5, 0.25));
        base.position.y = 0.05;
        base.castShadow = true;
        const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.18, 20), metal(0xd97706, 0.24, 0.88));
        socket.position.y = 0.19;
        root.add(base, socket);
        addBindingPosts(root, 0.22, 0.08);
      }

      const bulbPos = isSource ? new THREE.Vector3(0.18, 0.52, 0) : new THREE.Vector3(0, 0.42, 0);
      const glassBulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.19, 24, 20),
        createGlassMaterial(1.52, 0xfef3c7, 0.36)
      );
      glassBulb.position.copy(bulbPos);
      root.add(glassBulb);

      const filamentMat = new THREE.MeshStandardMaterial({
        color: isComplete ? 0xfef08a : 0x94a3b8,
        emissive: 0xf59e0b,
        emissiveIntensity: isComplete ? 2.4 : 0.05,
        roughness: 0.3,
      });
      const filament = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.015, 10, 20), filamentMat);
      filament.position.copy(bulbPos);
      root.add(filament);

      const halo = new THREE.Mesh(
        new THREE.SphereGeometry(0.32, 18, 16),
        new THREE.MeshBasicMaterial({
          color: 0xfde047,
          transparent: true,
          opacity: isComplete ? 0.28 : 0,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        })
      );
      halo.position.copy(bulbPos);
      root.add(halo);
      anim.lampBulbs.push({ mat: filamentMat, halo });
      break;
    }

    case 'diode': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.1, 0.36), matte(0x1e293b, 0.55, 0.2));
      base.position.y = 0.05;
      root.add(base);
      addBindingPosts(root, 0.26, 0.1);
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.28, 16), matte(0x0f172a, 0.35, 0.2));
      body.rotation.z = Math.PI / 2;
      body.position.y = 0.24;
      const cathode = new THREE.Mesh(new THREE.CylinderGeometry(0.083, 0.083, 0.05, 16), metal(0xe2e8f0, 0.2, 0.9));
      cathode.rotation.z = Math.PI / 2;
      cathode.position.set(0.09, 0.24, 0);
      const ledDome = new THREE.Mesh(
        new THREE.SphereGeometry(0.075, 16, 12),
        new THREE.MeshStandardMaterial({
          color: 0xef4444,
          emissive: 0xef4444,
          emissiveIntensity: isComplete ? 1.5 : 0.15,
          transparent: true,
          opacity: 0.85,
        })
      );
      ledDome.position.set(0, 0.36, 0);
      root.add(body, cathode, ledDome);
      break;
    }

    case 'ammeter':
    case 'voltmeter':
    case 'geiger':
    case 'ph-meter':
    case 'chrono': {
      const cfg: Record<'ammeter' | 'voltmeter' | 'geiger' | 'ph-meter' | 'chrono', { body: number; screenBg: string; fg: string; label: string }> = {
        ammeter: { body: 0xd97706, screenBg: '#fefce8', fg: '#b45309', label: '0.45 A' },
        voltmeter: { body: 0x0284c7, screenBg: '#f0f9ff', fg: '#0369a1', label: '6.00 V' },
        geiger: { body: 0xeab308, screenBg: '#0f172a', fg: '#facc15', label: '42 CPM' },
        'ph-meter': { body: 0x0d9488, screenBg: '#042f2e', fg: '#5eead4', label: 'pH 7.0' },
        chrono: { body: 0x334155, screenBg: '#090d16', fg: '#38bdf8', label: '00:12.4' },
      };
      const c = cfg[kind];
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.52, 0.48), matte(c.body, 0.42, 0.22));
      box.position.y = 0.26;
      box.castShadow = true;
      root.add(box);

      const tex = createScreenTexture(c.screenBg, c.fg, c.label, false);
      const face = new THREE.Mesh(
        new THREE.PlaneGeometry(0.56, 0.28),
        new THREE.MeshStandardMaterial({
          map: tex,
          emissive: 0xffffff,
          emissiveMap: tex,
          emissiveIntensity: isComplete ? 0.55 : 0.22,
          roughness: 0.25,
        })
      );
      face.position.set(0, 0.34, 0.245);
      root.add(face);

      if (kind === 'ammeter' || kind === 'voltmeter') {
        addBindingPosts(root, 0.18, 0.06, 0.27);
      } else if (kind === 'geiger') {
        const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.52, 16), metal(0x475569));
        probe.rotation.z = Math.PI / 2;
        probe.position.set(0.42, 0.22, 0);
        root.add(probe);
      } else if (kind === 'ph-meter') {
        const probe = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 12), createGlassMaterial(1.52, 0xdbeafe, 0.42));
        probe.position.set(0.44, 0.34, 0.08);
        root.add(probe);
      }
      break;
    }

    case 'oscilloscope': {
      const box = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.72, 0.68), matte(0x1e293b, 0.45, 0.35));
      box.position.y = 0.36;
      box.castShadow = true;
      root.add(box);

      const crtTex = createScreenTexture('#022c22', '#34d399', '', true);
      const crt = new THREE.Mesh(
        new THREE.PlaneGeometry(0.58, 0.44),
        new THREE.MeshStandardMaterial({
          map: crtTex,
          emissive: 0x10b981,
          emissiveMap: crtTex,
          emissiveIntensity: isComplete ? 1.15 : 0.45,
          roughness: 0.18,
        })
      );
      crt.position.set(-0.16, 0.4, 0.345);
      root.add(crt);

      for (let i = 0; i < 3; i++) {
        const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.06, 14), metal(0x94a3b8));
        knob.rotation.x = Math.PI / 2;
        knob.position.set(0.32, 0.54 - i * 0.16, 0.36);
        root.add(knob);
      }
      break;
    }

    case 'balance': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.2, 0.72), matte(0x334155, 0.42, 0.28));
      body.position.y = 0.1;
      body.castShadow = true;
      const pan = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.26, 0.04, 24), metal(0xcbd5e1, 0.2, 0.9));
      pan.position.set(0, 0.24, -0.05);
      const lcdTex = createScreenTexture('#064e3b', '#6ee7b7', '125.0 g', false);
      const lcd = new THREE.Mesh(
        new THREE.PlaneGeometry(0.42, 0.11),
        new THREE.MeshStandardMaterial({ map: lcdTex, emissive: 0x10b981, emissiveMap: lcdTex, emissiveIntensity: 0.5 })
      );
      lcd.position.set(0, 0.12, 0.365);
      root.add(body, pan, lcd);
      break;
    }

    case 'laser': {
      root.add(createOpticalPost(0.36));
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.76, 20), metal(0x1e293b, 0.32, 0.78));
      tube.rotation.z = Math.PI / 2;
      tube.position.y = 0.52;
      tube.castShadow = true;
      const aperture = new THREE.Mesh(
        new THREE.CylinderGeometry(0.042, 0.042, 0.04, 16),
        new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: isComplete ? 2.2 : 0.7 })
      );
      aperture.rotation.z = Math.PI / 2;
      aperture.position.set(0.39, 0.52, 0);
      root.add(tube, aperture);
      break;
    }

    case 'lens': {
      root.add(createOpticalPost(0.32));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.03, 12, 28), metal(0x334155, 0.3, 0.8));
      ring.rotation.y = Math.PI / 2;
      ring.position.y = 0.62;
      const glass = new THREE.Mesh(
        new THREE.SphereGeometry(0.27, 24, 18),
        createGlassMaterial(1.52, 0xdbeafe, 0.35)
      );
      glass.scale.set(0.28, 1, 1);
      glass.position.y = 0.62;
      root.add(ring, glass);
      break;
    }

    case 'prism': {
      const stage = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.35, 0.08, 24), metal(0x334155, 0.35, 0.75));
      stage.position.y = 0.04;
      const prism = new THREE.Mesh(
        new THREE.CylinderGeometry(0.28, 0.28, 0.52, 3),
        createGlassMaterial(1.52, 0xdbeafe, 0.36)
      );
      prism.position.y = 0.34;
      prism.castShadow = true;
      root.add(stage, prism);
      break;
    }

    case 'mirror': {
      root.add(createOpticalPost(0.32));
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.58, 0.54), matte(0x1e293b, 0.45, 0.4));
      frame.position.y = 0.64;
      const glass = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.52, 0.48), metal(0xf1f5f9, 0.04, 0.98));
      glass.position.y = 0.64;
      root.add(frame, glass);
      break;
    }

    case 'slit': {
      root.add(createOpticalPost(0.32));
      const baffleMat = matte(0x0f172a, 0.7, 0.3);
      const left = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.58, 0.24), baffleMat);
      left.position.set(0, 0.64, -0.15);
      const right = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.58, 0.24), baffleMat);
      right.position.set(0, 0.64, 0.15);
      root.add(left, right);
      break;
    }

    case 'screen': {
      root.add(createOpticalPost(0.26));
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.76, 0.76), matte(0x1e293b, 0.5, 0.35));
      frame.position.y = 0.66;
      const sheet = new THREE.Mesh(
        new THREE.BoxGeometry(0.06, 0.68, 0.68),
        createGlassMaterial(1.52, 0xf8fafc, 0.72)
      );
      sheet.position.y = 0.66;
      root.add(frame, sheet);
      break;
    }

    case 'object-ab': {
      root.add(createOpticalPost(0.28));
      const arrowMat = new THREE.MeshStandardMaterial({
        color: 0xf59e0b,
        emissive: 0xf59e0b,
        emissiveIntensity: 0.9,
      });
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.36, 12), arrowMat);
      shaft.position.y = 0.56;
      const head = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.14, 14), arrowMat);
      head.position.y = 0.78;
      root.add(shaft, head);
      break;
    }

    case 'eye': {
      root.add(createOpticalPost(0.32));
      const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.18, 22, 18), matte(0xf8fafc, 0.22, 0.05));
      sclera.position.y = 0.58;
      const iris = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.04, 18), matte(0x0284c7, 0.2, 0.1));
      iris.rotation.z = Math.PI / 2;
      iris.position.set(-0.16, 0.58, 0);
      const pupil = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.045, 14), matte(0x020617, 0.1, 0.1));
      pupil.rotation.z = Math.PI / 2;
      pupil.position.set(-0.165, 0.58, 0);
      root.add(sclera, iris, pupil);
      break;
    }

    case 'stand': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.07, 0.42), matte(0x1e293b, 0.55, 0.65));
      base.position.y = 0.035;
      base.castShadow = true;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1.35, 14), metal(0xcbd5e1, 0.2, 0.9));
      rod.position.set(-0.16, 0.71, 0);
      rod.castShadow = true;
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.42, 12), metal(0x94a3b8));
      arm.rotation.z = Math.PI / 2;
      arm.position.set(0.04, 1.22, 0);
      root.add(base, rod, arm);
      break;
    }

    case 'spring': {
      const helix = new THREE.Mesh(
        createHelixGeometry(0.11, 0.62, 8, 0.02, false),
        metal(0xcbd5e1, 0.22, 0.88)
      );
      helix.position.y = 0.12;
      helix.castShadow = true;
      const hookTop = new THREE.Mesh(new THREE.TorusGeometry(0.05, 0.015, 8, 16), metal(0x94a3b8));
      hookTop.position.y = 0.78;
      root.add(helix, hookTop);
      break;
    }

    case 'mass': {
      const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.34, 24), metal(0xd97706, 0.22, 0.88));
      cyl.position.y = 0.17;
      cyl.castShadow = true;
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 10, 18), metal(0xf59e0b, 0.2, 0.9));
      hook.position.y = 0.38;
      root.add(cyl, hook);
      break;
    }

    case 'pendulum': {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.06, 0.38), matte(0x1e293b, 0.5, 0.5));
      base.position.y = 0.03;
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.12, 12), metal(0x94a3b8));
      pole.position.set(-0.16, 0.59, 0);
      const topBar = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.32, 12), metal(0x94a3b8));
      topBar.rotation.z = Math.PI / 2;
      topBar.position.set(0, 1.12, 0);

      const pivot = new THREE.Group();
      pivot.position.set(0.12, 1.12, 0);
      const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.76, 8), matte(0xe2e8f0));
      cord.position.y = -0.38;
      const bob = new THREE.Mesh(new THREE.SphereGeometry(0.12, 20, 16), metal(0xf59e0b, 0.2, 0.9));
      bob.position.y = -0.78;
      bob.castShadow = true;
      pivot.add(cord, bob);
      anim.pendulums.push(pivot);
      root.add(base, pole, topBar, pivot);
      break;
    }

    case 'dynamometer': {
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.68, 18), createGlassMaterial(1.52, 0xe0f2fe, 0.4));
      tube.position.y = 0.46;
      const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.34, 14), matte(0xef4444, 0.4, 0.1));
      inner.position.y = 0.56;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 16), metal(0x334155));
      cap.position.y = 0.82;
      const hook = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.014, 8, 16), metal(0xcbd5e1));
      hook.position.y = 0.08;
      root.add(tube, inner, cap, hook);
      break;
    }

    case 'incline': {
      const shape = new THREE.Shape();
      shape.moveTo(-0.55, 0);
      shape.lineTo(0.55, 0);
      shape.lineTo(0.55, 0.48);
      shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 0.44, bevelEnabled: false });
      geo.center();
      const ramp = new THREE.Mesh(geo, metal(0x64748b, 0.38, 0.68));
      ramp.position.y = 0.24;
      ramp.castShadow = true;
      root.add(ramp);
      break;
    }

    case 'puck': {
      const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.25, 0.12, 24), metal(0x0ea5e9, 0.25, 0.72));
      disc.position.y = 0.06;
      disc.castShadow = true;
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.14, 12), metal(0xe2e8f0));
      pin.position.y = 0.16;
      root.add(disc, pin);
      break;
    }

    case 'pulley': {
      const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 12, 28), metal(0xd97706, 0.24, 0.88));
      wheel.position.y = 0.32;
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 20), metal(0x94a3b8));
      hub.rotation.x = Math.PI / 2;
      hub.position.y = 0.32;
      const fork = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.14), metal(0x334155));
      fork.position.y = 0.17;
      root.add(wheel, hub, fork);
      break;
    }

    case 'ruler': {
      const stick = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.04, 0.16), matte(0xf59e0b, 0.45, 0.1));
      stick.position.y = 0.02;
      stick.castShadow = true;
      root.add(stick);
      for (let i = -5; i <= 5; i++) {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.045, i % 5 === 0 ? 0.1 : 0.06), matte(0x0f172a));
        tick.position.set(i * 0.095, 0.022, 0.03);
        root.add(tick);
      }
      break;
    }

    case 'beaker': {
      const glass = new THREE.Mesh(
        new THREE.CylinderGeometry(0.26, 0.24, 0.56, 24, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.32)
      );
      glass.position.y = 0.28;
      const bottom = new THREE.Mesh(
        new THREE.CylinderGeometry(0.24, 0.24, 0.025, 24),
        createGlassMaterial(1.52, 0xeef8ff, 0.42)
      );
      bottom.position.y = 0.015;
      const liquid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.235, 0.225, 0.32, 24),
        createLiquidMaterial(0x38bdf8, 0.74)
      );
      liquid.position.y = 0.18;
      root.add(glass, bottom, liquid);
      break;
    }

    case 'erlenmeyer': {
      const cone = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.3, 0.42, 24, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.32)
      );
      cone.position.y = 0.21;
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.1, 0.1, 0.24, 20, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.34)
      );
      neck.position.y = 0.54;
      const liquid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.19, 0.28, 0.22, 24),
        createLiquidMaterial(0x34d399, 0.74)
      );
      liquid.position.y = 0.12;
      root.add(cone, neck, liquid);
      break;
    }

    case 'burette': {
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.05, 0.05, 1.05, 18, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.34)
      );
      tube.position.y = 0.74;
      const liquid = new THREE.Mesh(
        new THREE.CylinderGeometry(0.04, 0.04, 0.62, 16),
        createLiquidMaterial(0x818cf8, 0.72)
      );
      liquid.position.y = 0.62;
      const valve = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.05, 0.05), matte(0x38bdf8, 0.35, 0.1));
      valve.position.y = 0.24;
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.14, 14), createGlassMaterial(1.52, 0xeef8ff, 0.38));
      tip.rotation.x = Math.PI;
      tip.position.y = 0.14;
      root.add(tube, liquid, valve, tip);
      break;
    }

    case 'pipette': {
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.028, 0.85, 14),
        createGlassMaterial(1.52, 0xeef8ff, 0.38)
      );
      stem.position.y = 0.46;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.085, 18, 14),
        createGlassMaterial(1.52, 0xdbeafe, 0.36)
      );
      bulb.scale.set(1, 1.5, 1);
      bulb.position.y = 0.48;
      const liq = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 12), createLiquidMaterial(0xf472b6, 0.76));
      liq.scale.set(1, 1.35, 1);
      liq.position.y = 0.46;
      root.add(stem, bulb, liq);
      break;
    }

    case 'flask': {
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.24, 24, 20),
        createGlassMaterial(1.52, 0xeef8ff, 0.32)
      );
      bulb.position.y = 0.25;
      const neck = new THREE.Mesh(
        new THREE.CylinderGeometry(0.08, 0.08, 0.34, 18, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.34)
      );
      neck.position.y = 0.58;
      const liq = new THREE.Mesh(
        new THREE.SphereGeometry(0.21, 20, 14, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
        createLiquidMaterial(0xf59e0b, 0.74)
      );
      liq.position.y = 0.25;
      root.add(bulb, neck, liq);
      break;
    }

    case 'test-tube': {
      const rack = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.24), matte(0x78350f, 0.65, 0.08));
      rack.position.y = 0.03;
      const tube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.07, 0.07, 0.62, 18, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.34)
      );
      tube.position.y = 0.36;
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.32, 16), createLiquidMaterial(0xa855f7, 0.78));
      liq.position.y = 0.22;
      root.add(rack, tube, liq);
      break;
    }

    case 'syringe': {
      const barrel = new THREE.Mesh(
        new THREE.CylinderGeometry(0.11, 0.11, 0.56, 20, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.38)
      );
      barrel.rotation.z = Math.PI / 2;
      barrel.position.y = 0.16;
      const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.07, 18), matte(0x1e293b));
      plunger.rotation.z = Math.PI / 2;
      plunger.position.set(-0.1, 0.16, 0);
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.36, 12), matte(0xcbd5e1));
      rod.rotation.z = Math.PI / 2;
      rod.position.set(-0.3, 0.16, 0);
      root.add(barrel, plunger, rod);
      break;
    }

    case 'burner': {
      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.24, 0.09, 20), metal(0x334155, 0.35, 0.75));
      base.position.y = 0.045;
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.1, 16), metal(0xd97706, 0.25, 0.88));
      collar.position.y = 0.14;
      const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.38, 18), metal(0x94a3b8, 0.22, 0.88));
      chimney.position.y = 0.34;
      root.add(base, collar, chimney);

      const flameMat = createFlameShaderMaterial();
      const flame = new THREE.Mesh(new THREE.ConeGeometry(0.095, 0.42, 18, 8, true), flameMat);
      flame.position.y = 0.72;
      flame.visible = isComplete;
      anim.flames.push(flameMat);
      flame.userData.isFlameMesh = true;
      root.add(flame);
      break;
    }

    case 'thermometer': {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 14), matte(0xef4444, 0.2, 0.1));
      bulb.position.y = 0.07;
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.025, 0.025, 0.72, 14),
        createGlassMaterial(1.52, 0xeef8ff, 0.4)
      );
      stem.position.y = 0.44;
      const mercury = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.44, 10), matte(0xef4444));
      mercury.position.y = 0.3;
      root.add(bulb, stem, mercury);
      break;
    }

    case 'stirrer': {
      const body = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.68), matte(0x1e293b, 0.45, 0.3));
      body.position.y = 0.11;
      body.castShadow = true;
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.03, 24), matte(0xf8fafc, 0.25, 0.1));
      plate.position.set(0, 0.235, -0.04);
      const bar = new THREE.Mesh(new THREE.CapsuleGeometry(0.025, 0.12, 6, 10), matte(0x38bdf8, 0.2, 0.1));
      bar.rotation.z = Math.PI / 2;
      bar.position.set(0, 0.27, -0.04);
      anim.stirrers.push(bar);
      root.add(body, plate, bar);
      break;
    }

    case 'electrode': {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.18), matte(0x1e293b));
      cap.position.y = 0.56;
      const zinc = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.48, 0.03), metal(0x94a3b8, 0.25, 0.85));
      zinc.position.set(-0.11, 0.28, 0);
      const copper = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.48, 0.03), metal(0xd97706, 0.22, 0.88));
      copper.position.set(0.11, 0.28, 0);
      root.add(cap, zinc, copper);
      break;
    }

    case 'salt-bridge': {
      const pts = [
        new THREE.Vector3(-0.28, 0.08, 0),
        new THREE.Vector3(-0.28, 0.48, 0),
        new THREE.Vector3(0, 0.58, 0),
        new THREE.Vector3(0.28, 0.48, 0),
        new THREE.Vector3(0.28, 0.08, 0),
      ];
      const curve = new THREE.CatmullRomCurve3(pts);
      const glass = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.045, 12, false),
        createGlassMaterial(1.52, 0xe0f2fe, 0.38)
      );
      const gel = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.03, 10, false),
        createLiquidMaterial(0xfef08a, 0.65)
      );
      root.add(glass, gel);
      break;
    }

    case 'filter': {
      const beaker = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.2, 0.38, 22, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.32)
      );
      beaker.position.y = 0.19;
      const funnel = new THREE.Mesh(
        new THREE.ConeGeometry(0.22, 0.28, 22, 1, true),
        createGlassMaterial(1.52, 0xeef8ff, 0.36)
      );
      funnel.rotation.x = Math.PI;
      funnel.position.y = 0.52;
      const paper = new THREE.Mesh(new THREE.ConeGeometry(0.19, 0.24, 20, 1, true), matte(0xf8fafc, 0.85, 0.02));
      paper.rotation.x = Math.PI;
      paper.position.y = 0.54;
      root.add(beaker, funnel, paper);
      break;
    }

    case 'distiller': {
      const flask = new THREE.Mesh(
        new THREE.SphereGeometry(0.2, 20, 16),
        createGlassMaterial(1.52, 0xeef8ff, 0.34)
      );
      flask.position.set(-0.22, 0.22, 0);
      const liq = new THREE.Mesh(new THREE.SphereGeometry(0.17, 16, 12), createLiquidMaterial(0x38bdf8, 0.72));
      liq.position.set(-0.22, 0.2, 0);
      const condenser = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.065, 0.64, 16, 1, true),
        createGlassMaterial(1.52, 0xdbeafe, 0.35)
      );
      condenser.rotation.z = -1.15;
      condenser.position.set(0.16, 0.44, 0);
      root.add(flask, liq, condenser);
      break;
    }

    case 'magnet': {
      const north = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.22), matte(0xef4444, 0.35, 0.25));
      north.position.set(-0.18, 0.07, 0);
      north.castShadow = true;
      const south = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.14, 0.22), matte(0x2563eb, 0.35, 0.25));
      south.position.set(0.18, 0.07, 0);
      south.castShadow = true;
      root.add(north, south);
      break;
    }

    case 'compass': {
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.28, 0.08, 24), metal(0xd97706, 0.25, 0.85));
      rim.position.y = 0.04;
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.085, 24), matte(0xf8fafc, 0.4, 0.05));
      dial.position.y = 0.042;
      const needleN = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.18, 8), matte(0xef4444));
      needleN.rotation.z = -Math.PI / 2;
      needleN.position.set(0.09, 0.1, 0);
      const needleS = new THREE.Mesh(new THREE.ConeGeometry(0.035, 0.18, 8), matte(0x334155));
      needleS.rotation.z = Math.PI / 2;
      needleS.position.set(-0.09, 0.1, 0);
      root.add(rim, dial, needleN, needleS);
      break;
    }

    case 'solar-panel': {
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.16, 0.26, 16), metal(0x64748b));
      stand.position.y = 0.13;
      const panel = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.04, 0.54), metal(0x1e3a8a, 0.18, 0.65));
      panel.position.y = 0.34;
      panel.rotation.x = 0.36;
      panel.castShadow = true;
      root.add(stand, panel);
      break;
    }

    case 'wave-tank': {
      const walls = new THREE.Mesh(
        new THREE.BoxGeometry(0.96, 0.24, 0.66),
        createGlassMaterial(1.52, 0xdbeafe, 0.3)
      );
      walls.position.y = 0.12;
      const water = new THREE.Mesh(
        new THREE.BoxGeometry(0.92, 0.14, 0.62),
        createLiquidMaterial(0x0ea5e9, 0.68)
      );
      water.position.y = 0.08;
      root.add(walls, water);
      break;
    }

    case 'molecule-kit': {
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 16), matte(0xef4444, 0.22, 0.15));
      center.position.y = 0.34;
      root.add(center);
      const offsets: [number, number, number][] = [
        [0.24, 0.16, 0.06],
        [-0.24, 0.16, -0.06],
        [0, 0.56, 0.16],
      ];
      offsets.forEach(([ox, oy, oz]) => {
        const atom = new THREE.Mesh(new THREE.SphereGeometry(0.095, 16, 14), matte(0xf8fafc, 0.22, 0.1));
        atom.position.set(ox, oy, oz);
        const mid = new THREE.Vector3(ox / 2, (oy + 0.34) / 2, oz / 2);
        const dir = new THREE.Vector3(ox, oy - 0.34, oz);
        const bond = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, dir.length(), 10), metal(0x94a3b8));
        bond.position.copy(mid);
        bond.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
        root.add(atom, bond);
      });
      break;
    }

    default: {
      const _exhaustive: never = kind;
      void _exhaustive;
      break;
    }
  }

  // Floating bilingual name tag above the placed component
  const labelText = part.symbol ? `${part.symbol} · ${part.label[lang]}` : part.label[lang];
  const label = createTextSprite(labelText, '#e2e8f0', 'rgba(15,23,42,0.88)');
  label.position.set(0, 1.05, 0);
  label.scale.set(1.35, 0.28, 1);
  root.add(label);

  return root;
}

/** Builds a 3D connection (wire, laser ray, glass fluid tube, or steel mechanical link) */
function buildConnectionMesh(
  conn: AssemblyConnection,
  fromSlot: AssemblySlot,
  toSlot: AssemblySlot,
  isComplete: boolean,
  anim: LiveAnimState
): THREE.Group {
  const group = new THREE.Group();
  const p1 = slotWorldPos(fromSlot);
  const p2 = slotWorldPos(toSlot);

  if (conn.kind === 'optical-ray') {
    const start = p1.clone().add(new THREE.Vector3(0, 0.52, 0));
    const end = p2.clone().add(new THREE.Vector3(0, 0.52, 0));
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = Math.max(dir.length(), 0.01);

    const coreMat = new THREE.MeshBasicMaterial({
      color: isComplete ? 0xfef08a : 0xf87171,
      transparent: true,
      opacity: isComplete ? 0.95 : 0.72,
    });
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: isComplete ? 0.42 : 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    const mid = start.clone().add(end).multiplyScalar(0.5);

    const core = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, len, 10), coreMat);
    core.position.copy(mid);
    core.quaternion.copy(quat);

    const halo = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, len, 12), haloMat);
    halo.position.copy(mid);
    halo.quaternion.copy(quat);

    anim.opticalRays.push(haloMat);
    group.add(core, halo);
    return group;
  }

  if (conn.kind === 'mechanical-link') {
    const start = p1.clone().add(new THREE.Vector3(0, 0.34, 0));
    const end = p2.clone().add(new THREE.Vector3(0, 0.34, 0));
    const dir = new THREE.Vector3().subVectors(end, start);
    const len = Math.max(dir.length(), 0.01);
    const rod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.022, len, 12),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.88, roughness: 0.22 })
    );
    rod.position.copy(start).add(end).multiplyScalar(0.5);
    rod.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
    rod.castShadow = true;
    group.add(rod);
    return group;
  }

  if (conn.kind === 'tube-fluid') {
    const start = p1.clone().add(new THREE.Vector3(0, 0.38, 0));
    const end = p2.clone().add(new THREE.Vector3(0, 0.38, 0));
    const mid = start.clone().add(end).multiplyScalar(0.5);
    mid.y += 0.42;
    const curve = new THREE.CatmullRomCurve3([start, mid, end]);

    const outerGlass = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 32, 0.044, 12, false),
      createGlassMaterial(1.52, 0xdbeafe, 0.34)
    );
    const innerLiq = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 32, 0.026, 10, false),
      createLiquidMaterial(0x38bdf8, 0.72)
    );
    group.add(outerGlass, innerLiq);

    if (isComplete) {
      const beads: THREE.Mesh[] = [];
      const beadGeo = new THREE.SphereGeometry(0.036, 10, 10);
      const beadMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
      for (let i = 0; i < 4; i++) {
        const b = new THREE.Mesh(beadGeo, beadMat);
        group.add(b);
        beads.push(b);
      }
      anim.flows.push({ curve, beads, speed: 0.35 });
    }
    return group;
  }

  // Electrical wires: 'wire-red' | 'wire-blue' | 'wire-black'
  const wireColor =
    conn.kind === 'wire-red' ? 0xef4444 : conn.kind === 'wire-blue' ? 0x3b82f6 : 0x1e293b;
  const start = p1.clone().add(new THREE.Vector3(0, 0.22, 0.14));
  const end = p2.clone().add(new THREE.Vector3(0, 0.22, 0.14));
  const dist = start.distanceTo(end);
  const sag = Math.min(0.32, dist * 0.14);
  const mid1 = start.clone().lerp(end, 0.33);
  const mid2 = start.clone().lerp(end, 0.67);
  mid1.y = Math.max(BENCH_TOP_Y + 0.04, mid1.y - sag);
  mid2.y = Math.max(BENCH_TOP_Y + 0.04, mid2.y - sag);
  mid1.z += 0.18;
  mid2.z += 0.18;

  const curve = new THREE.CatmullRomCurve3([start, mid1, mid2, end]);
  const cable = new THREE.Mesh(
    new THREE.TubeGeometry(curve, 36, 0.03, 10, false),
    new THREE.MeshStandardMaterial({ color: wireColor, roughness: 0.5, metalness: 0.15 })
  );
  cable.castShadow = true;
  group.add(cable);

  // Banana plugs at ends
  const plugMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.85, roughness: 0.2 });
  [start, end].forEach((pt) => {
    const plug = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.1, 10), plugMat);
    plug.position.copy(pt);
    group.add(plug);
  });

  // Animated glowing current pulses along the wire when circuit is complete
  if (isComplete) {
    const beads: THREE.Mesh[] = [];
    const pulseGeo = new THREE.SphereGeometry(0.052, 12, 10);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xfef08a,
      transparent: true,
      opacity: 0.95,
    });
    for (let i = 0; i < 5; i++) {
      const b = new THREE.Mesh(pulseGeo, pulseMat);
      group.add(b);
      beads.push(b);
    }
    anim.flows.push({ curve, beads, speed: 0.45 });
  }

  return group;
}

/** Computes a balanced camera position & target framing all slots on the bench */
function computeAutoFrame(slots: AssemblySlot[]): {
  target: THREE.Vector3;
  camPos: THREE.Vector3;
  tableW: number;
  tableD: number;
} {
  if (slots.length === 0) {
    return {
      target: new THREE.Vector3(0, 0.55, 0),
      camPos: new THREE.Vector3(0, 3.6, 6.2),
      tableW: 8.4,
      tableD: 4.4,
    };
  }

  const box = new THREE.Box3();
  slots.forEach((s) => {
    const p = slotWorldPos(s);
    box.expandByPoint(p);
    box.expandByPoint(new THREE.Vector3(p.x, p.y + 0.9, p.z));
  });

  const center = new THREE.Vector3();
  const size = new THREE.Vector3();
  box.getCenter(center);
  box.getSize(size);

  const tableW = Math.max(7.2, size.x + 3.4);
  const tableD = Math.max(4.0, size.z + 2.8);
  const span = Math.max(size.x, size.z * 1.4, 4.2);
  const dist = Math.max(5.2, span * 1.15);

  return {
    target: new THREE.Vector3(center.x, Math.max(0.45, center.y * 0.65), center.z),
    camPos: new THREE.Vector3(center.x, center.y + dist * 0.56, center.z + dist * 0.96),
    tableW,
    tableD,
  };
}

export function Assembly3DPreview({
  blueprint,
  placedBySlot,
  connectedIds,
  highlightedSlotId = null,
  isComplete,
  lang,
}: Assembly3DPreviewProps): JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null);

  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);
  const benchGroupRef = useRef<THREE.Group | null>(null);
  const slotsGroupRef = useRef<THREE.Group | null>(null);
  const partsGroupRef = useRef<THREE.Group | null>(null);
  const connectionsGroupRef = useRef<THREE.Group | null>(null);

  const prevPlacedIdsRef = useRef<Set<string>>(new Set());
  const defaultFrameRef = useRef<{ target: THREE.Vector3; camPos: THREE.Vector3 }>({
    target: new THREE.Vector3(0, 0.55, 0),
    camPos: new THREE.Vector3(0, 3.6, 6.2),
  });

  const animRef = useRef<LiveAnimState>({
    pads: [],
    dropIns: [],
    flames: [],
    lampBulbs: [],
    pendulums: [],
    stirrers: [],
    flows: [],
    opticalRays: [],
    isComplete,
    highlightedSlotId,
    placedSlotIds: new Set(Object.keys(placedBySlot)),
  });

  animRef.current.isComplete = isComplete;
  animRef.current.highlightedSlotId = highlightedSlotId;
  animRef.current.placedSlotIds = new Set(Object.keys(placedBySlot));

  const handleResetCamera = useCallback(() => {
    const cam = cameraRef.current;
    const ctrl = controlsRef.current;
    if (!cam || !ctrl) return;
    cam.position.copy(defaultFrameRef.current.camPos);
    ctrl.target.copy(defaultFrameRef.current.target);
    ctrl.update();
  }, []);

  // 1. Mount WebGLRenderer, Scene, Camera, OrbitControls, ResizeObserver & animation loop once
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = createBaseLabScene();
    sceneRef.current = scene;

    const benchGroup = new THREE.Group();
    const slotsGroup = new THREE.Group();
    const partsGroup = new THREE.Group();
    const connectionsGroup = new THREE.Group();
    scene.add(benchGroup, slotsGroup, partsGroup, connectionsGroup);
    benchGroupRef.current = benchGroup;
    slotsGroupRef.current = slotsGroup;
    partsGroupRef.current = partsGroup;
    connectionsGroupRef.current = connectionsGroup;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.domElement.style.position = 'absolute';
    renderer.domElement.style.inset = '0';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Studio IBL Environment Map for realistic glass & metal reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;
    roomEnv.dispose();
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / Math.max(height, 1), 0.1, 120);
    camera.position.copy(defaultFrameRef.current.camPos);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.4;
    controls.maxDistance = 24;
    controls.maxPolarAngle = Math.PI * 0.485;
    controls.target.copy(defaultFrameRef.current.target);
    controls.update();
    controlsRef.current = controls;

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let rafId = 0;
    const startClock = performance.now();
    const tmpVec = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) return;
      const elapsed = (now - startClock) / 1000;
      const state = animRef.current;

      // Animate mounting pad rings (sky-blue empty, bright amber highlighted, solid emerald placed)
      for (let i = 0; i < state.pads.length; i++) {
        const pad = state.pads[i];
        const isPlaced = state.placedSlotIds.has(pad.slotId);
        const isHighlighted = state.highlightedSlotId === pad.slotId;

        if (isPlaced) {
          pad.ringMat.color.setHex(0x10b981);
          pad.discMat.color.setHex(0x10b981);
          pad.ringMat.opacity = 0.85;
          pad.discMat.opacity = 0.18;
          pad.ring.scale.setScalar(1.0);
        } else if (isHighlighted) {
          const pulse = 1.06 + 0.12 * Math.sin(elapsed * 6.5);
          pad.ringMat.color.setHex(0xf59e0b);
          pad.discMat.color.setHex(0xf59e0b);
          pad.ringMat.opacity = 0.96;
          pad.discMat.opacity = 0.34;
          pad.ring.scale.setScalar(pulse);
        } else {
          const pulse = 1.0 + 0.06 * Math.sin(elapsed * 3.0 + i * 0.7);
          pad.ringMat.color.setHex(0x38bdf8);
          pad.discMat.color.setHex(0x38bdf8);
          pad.ringMat.opacity = 0.65 + 0.2 * Math.sin(elapsed * 3.0 + i * 0.7);
          pad.discMat.opacity = 0.14;
          pad.ring.scale.setScalar(pulse);
        }
      }

      // Smooth drop-in animation for newly placed components
      for (let i = state.dropIns.length - 1; i >= 0; i--) {
        const d = state.dropIns[i];
        const t = Math.min(1, (now - d.startTime) / 340);
        const ease = 1 - Math.pow(1 - t, 3);
        d.group.position.y = d.targetY + (1 - ease) * 0.48;
        const s = 0.68 + 0.32 * ease;
        d.group.scale.setScalar(s);
        if (t >= 1) {
          d.group.position.y = d.targetY;
          d.group.scale.setScalar(1);
          state.dropIns.splice(i, 1);
        }
      }

      // Update live burner flame shaders
      for (let i = 0; i < state.flames.length; i++) {
        state.flames[i].uniforms.uTime.value = elapsed;
      }

      // Pulse lamps, pendulums, stirrers, optical rays & current/fluid pulses when complete
      if (state.isComplete) {
        for (let i = 0; i < state.lampBulbs.length; i++) {
          const bulb = state.lampBulbs[i];
          bulb.mat.emissiveIntensity = 2.2 + 0.35 * Math.sin(elapsed * 5.0);
          const s = 1.0 + 0.08 * Math.sin(elapsed * 4.5);
          bulb.halo.scale.setScalar(s);
        }
        for (let i = 0; i < state.pendulums.length; i++) {
          state.pendulums[i].rotation.z = 0.28 * Math.sin(elapsed * 2.6);
        }
        for (let i = 0; i < state.stirrers.length; i++) {
          state.stirrers[i].rotation.y = elapsed * 8.0;
        }
        for (let i = 0; i < state.opticalRays.length; i++) {
          state.opticalRays[i].opacity = 0.34 + 0.14 * Math.sin(elapsed * 6.0);
        }
        for (let i = 0; i < state.flows.length; i++) {
          const flow = state.flows[i];
          const count = flow.beads.length;
          for (let j = 0; j < count; j++) {
            const u = (elapsed * flow.speed + j / count) % 1;
            flow.curve.getPointAt(u, tmpVec);
            flow.beads[j].position.copy(tmpVec);
          }
        }
      }

      controls.update();
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      disposeScene(scene);
      envRT.dispose();
      renderer.dispose();
      if (container) container.innerHTML = '';
      sceneRef.current = null;
      cameraRef.current = null;
      controlsRef.current = null;
    };
  }, []);

  // 2. Rebuild bench table & mounting pad target rings whenever the blueprint changes
  useEffect(() => {
    const benchGroup = benchGroupRef.current;
    const slotsGroup = slotsGroupRef.current;
    const camera = cameraRef.current;
    const controls = controlsRef.current;
    if (!benchGroup || !slotsGroup) return;

    disposeObject3D(benchGroup);
    disposeObject3D(slotsGroup);
    animRef.current.pads = [];
    prevPlacedIdsRef.current = new Set();

    const { target, camPos, tableW, tableD } = computeAutoFrame(blueprint.slots);
    defaultFrameRef.current = { target, camPos };

    const table = createLabTable(tableW, tableD, 1);
    table.position.set(target.x, 0, target.z);
    benchGroup.add(table);

    if (camera && controls) {
      camera.position.copy(camPos);
      controls.target.copy(target);
      controls.update();
    }

    blueprint.slots.forEach((slot) => {
      const pos = slotWorldPos(slot);
      const padGroup = new THREE.Group();
      padGroup.position.set(pos.x, BENCH_TOP_Y + 0.008, pos.z);

      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.78,
        side: THREE.DoubleSide,
      });
      const ring = new THREE.Mesh(new THREE.RingGeometry(0.36, 0.45, 32), ringMat);
      ring.rotation.x = -Math.PI / 2;

      const discMat = new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
        depthWrite: false,
      });
      const disc = new THREE.Mesh(new THREE.CircleGeometry(0.36, 32), discMat);
      disc.rotation.x = -Math.PI / 2;

      padGroup.add(ring, disc);
      slotsGroup.add(padGroup);

      animRef.current.pads.push({
        slotId: slot.id,
        ring,
        disc,
        ringMat,
        discMat,
      });
    });
  }, [blueprint]);

  // 3. Rebuild placed 3D component models & 3D connections when placedBySlot / connectedIds / isComplete / lang change
  useEffect(() => {
    const partsGroup = partsGroupRef.current;
    const connectionsGroup = connectionsGroupRef.current;
    if (!partsGroup || !connectionsGroup) return;

    disposeObject3D(partsGroup);
    disposeObject3D(connectionsGroup);

    animRef.current.dropIns = [];
    animRef.current.flames = [];
    animRef.current.lampBulbs = [];
    animRef.current.pendulums = [];
    animRef.current.stirrers = [];
    animRef.current.flows = [];
    animRef.current.opticalRays = [];

    const slotMap = new Map<string, AssemblySlot>();
    blueprint.slots.forEach((s) => slotMap.set(s.id, s));

    const now = performance.now();
    const nextPlacedIds = new Set<string>();

    Object.entries(placedBySlot).forEach(([slotId, part]) => {
      const slot = slotMap.get(slotId);
      if (!slot || !part) return;
      nextPlacedIds.add(slotId);

      const pos = slotWorldPos(slot);
      const model = buildComponentModel(part, isComplete, animRef.current, lang);
      model.position.copy(pos);
      partsGroup.add(model);

      // Trigger smooth drop-in animation only for newly placed parts
      if (!prevPlacedIdsRef.current.has(slotId)) {
        model.position.y = pos.y + 0.48;
        model.scale.setScalar(0.68);
        animRef.current.dropIns.push({
          group: model,
          targetY: pos.y,
          startTime: now,
        });
      }
    });

    prevPlacedIdsRef.current = nextPlacedIds;

    const connectedSet = new Set(connectedIds);
    blueprint.connections.forEach((conn) => {
      if (!connectedSet.has(conn.id)) return;
      const fromSlot = slotMap.get(conn.fromSlotId);
      const toSlot = slotMap.get(conn.toSlotId);
      if (!fromSlot || !toSlot) return;

      const connObj = buildConnectionMesh(conn, fromSlot, toSlot, isComplete, animRef.current);
      connectionsGroup.add(connObj);
    });
  }, [blueprint, placedBySlot, connectedIds, isComplete, lang]);

  const placedCount = Object.keys(placedBySlot).length;
  const totalSlots = blueprint.slots.length;

  return (
    <div className="relative w-full h-full min-h-[260px] rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80 select-none">
      <div ref={containerRef} className="absolute inset-0 w-full h-full" />

      {/* Top-left subtle workbench status pill */}
      <div className="pointer-events-none absolute top-2.5 left-2.5 flex items-center gap-2 z-10">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium bg-slate-900/80 text-slate-200 border border-slate-700/70 backdrop-blur-sm">
          <span
            className={`w-2 h-2 rounded-full ${
              isComplete ? 'bg-emerald-400 animate-pulse' : 'bg-sky-400'
            }`}
          />
          {lang === 'ar'
            ? `طاولة 3D • ${placedCount}/${totalSlots}`
            : `Banc 3D • ${placedCount}/${totalSlots}`}
        </span>
        {isComplete && (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 backdrop-blur-sm">
            <Sparkles className="w-3 h-3" />
            {lang === 'ar' ? 'التركيب مكتمل' : 'Montage prêt'}
          </span>
        )}
      </div>

      {/* Top-right reset camera button */}
      <button
        type="button"
        onClick={handleResetCamera}
        title={lang === 'ar' ? 'إعادة ضبط الكاميرا' : 'Recentrer la vue 3D'}
        className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-lg bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-700/70 backdrop-blur-sm transition-colors"
      >
        <RotateCcw className="w-3.5 h-3.5" />
      </button>

      {/* Bottom-left subtle orbit hint */}
      <div className="pointer-events-none absolute bottom-2 left-2.5 z-10 text-[10px] text-slate-400/85 bg-slate-950/60 px-2 py-0.5 rounded backdrop-blur-sm">
        {lang === 'ar'
          ? 'اسحب للتدوير • عجلة الفأرة للتكبير'
          : 'Glisser pour pivoter • Molette pour zoomer'}
      </div>
    </div>
  );
}
