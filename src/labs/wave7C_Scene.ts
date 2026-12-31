import * as THREE from 'three';
import { LabMode } from '../types/lab';
import {
  createBaseLabScene,
  createDynamicLabel,
  createGlassMaterial,
  createLabTable,
  createLiquidMaterial,
  createOscilloscope,
  disposeScene,
} from './sceneHelpers';
import {
  createBrushedMetalTexture,
  createSoftContactShadow,
  createWaterWaveShaderMaterial,
} from './realisticShaders';
import {
  computeAcidEquilibrium,
  computeEsterReflux,
  computeKineticsState,
} from './wave7C_Labs';

// ============================================================================
// SHARED LOCAL HELPERS
// ============================================================================

/** Compact benchtop digital pH-meter with live updating LCD texture */
function createPhMeterUnit(
  position: [number, number, number],
  header: string
): {
  group: THREE.Group;
  texture: THREE.CanvasTexture;
  setDisplay: (pH: number, tauPct: number, accentHex: string) => void;
} {
  const group = new THREE.Group();
  group.position.set(...position);

  const housing = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.56, 0.78),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.35 })
  );
  housing.position.y = 0.28;
  housing.castShadow = true;
  housing.receiveShadow = true;
  group.add(housing);

  const bezel = new THREE.Mesh(
    new THREE.BoxGeometry(1.06, 0.42, 0.05),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5, metalness: 0.25 })
  );
  bezel.position.set(0, 0.31, 0.38);
  group.add(bezel);

  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;

  const lcd = new THREE.Mesh(
    new THREE.PlaneGeometry(0.96, 0.36),
    new THREE.MeshBasicMaterial({ map: texture })
  );
  lcd.position.set(0, 0.31, 0.41);
  group.add(lcd);

  let lastKey = '';
  const setDisplay = (pH: number, tauPct: number, accentHex: string) => {
    const key = `${pH.toFixed(2)}|${tauPct.toFixed(1)}|${accentHex}`;
    if (key === lastKey) return;
    lastKey = key;

    ctx.fillStyle = '#05131c';
    ctx.fillRect(0, 0, 256, 128);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 4;
    ctx.strokeRect(3, 3, 250, 122);

    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(header, 128, 28);

    ctx.fillStyle = accentHex;
    ctx.font = 'bold 42px JetBrains Mono, monospace';
    ctx.fillText(`pH ${pH.toFixed(2)}`, 128, 76);

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px JetBrains Mono, monospace';
    ctx.fillText(`τ = ${tauPct.toFixed(1)} %`, 128, 112);

    texture.needsUpdate = true;
  };
  setDisplay(3.03, 1.9, '#fbbf24');

  return { group, texture, setDisplay };
}

/** Map acid pH (0.7..4.5) to realistic universal-indicator aqueous color */
function acidPhColor(pH: number): THREE.Color {
  const cStrong = new THREE.Color(0xef4444); // deep crimson (pH <= 1.2)
  const cMid = new THREE.Color(0xf97316); // orange (pH ~ 2.4)
  const cWeak = new THREE.Color(0xfacc15); // amber-yellow (pH >= 3.8)
  if (pH <= 2.4) {
    const t = THREE.MathUtils.clamp((pH - 1.0) / 1.4, 0, 1);
    return cStrong.clone().lerp(cMid, t);
  }
  const t = THREE.MathUtils.clamp((pH - 2.4) / 1.5, 0, 1);
  return cMid.clone().lerp(cWeak, t);
}

// ============================================================================
// MAIN SCENE FACTORY — WAVE 7C (LYCÉE TC & 2BAC)
// ============================================================================

export function createWave7CScene(labId: string, labMode: LabMode = 'lab') {
  const isReal = labMode === 'real';
  const textures: THREE.Texture[] = [];

  // ==========================================================================
  // 1. REFLUX SYNTHESIS OF BANANA AROMA ESTER (TC — S1)
  // ==========================================================================
  if (labId === 'reflux-synthesis-ester') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.2, 4.6);
    scene.add(table);

    const tableY = 0.16;
    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);

    const steelMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.78,
      roughness: 0.25,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.6,
      roughness: 0.38,
    });

    // Contact shadow under reflux stand & mantle
    const shadow = createSoftContactShadow(1.55, 0.44);
    shadow.position.set(0, tableY + 0.006, 0);
    scene.add(shadow);

    // Retort stand (Potence) behind flask
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.1, 1.4), darkMetalMat);
    standBase.position.set(-0.25, tableY + 0.05, -0.35);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    scene.add(standBase);

    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 4.35, 14), steelMat);
    standRod.position.set(-1.05, tableY + 2.22, -0.35);
    standRod.castShadow = true;
    scene.add(standRod);

    // Two bosshead clamps holding flask neck & vertical condenser
    [2.15, 3.55].forEach((cy) => {
      const clampArm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1.08, 10), steelMat);
      clampArm.rotation.z = Math.PI / 2;
      clampArm.position.set(-0.52, tableY + cy, -0.18);
      clampArm.castShadow = true;
      const boss = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.16), darkMetalMat);
      boss.position.set(-1.05, tableY + cy, -0.35);
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.032, 10, 24),
        darkMetalMat
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, tableY + cy, 0);
      scene.add(clampArm, boss, collar);
    });

    // Electric heating mantle (Chauffe-ballon)
    const mantleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.96, 0.72, 28),
      new THREE.MeshStandardMaterial({
        color: isReal ? 0x0f766e : 0x1e3a5f,
        roughness: 0.38,
        metalness: 0.42,
      })
    );
    mantleBody.position.set(0, tableY + 0.46, 0);
    mantleBody.castShadow = true;
    mantleBody.receiveShadow = true;
    scene.add(mantleBody);

    // Glowing ceramic heating well
    const heaterCoilMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 0.9,
      roughness: 0.4,
    });
    const heaterRim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.055, 12, 28), heaterCoilMat);
    heaterRim.rotation.x = Math.PI / 2;
    heaterRim.position.set(0, tableY + 0.82, 0);
    scene.add(heaterRim);

    const dialKnob = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.12, 0.08, 16),
      darkMetalMat
    );
    dialKnob.rotation.x = Math.PI / 2;
    dialKnob.position.set(0.32, tableY + 0.38, 0.9);
    scene.add(dialKnob);

    const powerLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.045, 10, 10),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 1.4 })
    );
    powerLed.position.set(-0.28, tableY + 0.38, 0.9);
    scene.add(powerLed);

    // Borosilicate round-bottom flask (Ballon à fond rond) — ALWAYS 3 args with ior FIRST!
    const flaskGlassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    const flaskCenterY = tableY + 1.18;
    const flaskRadius = 0.66;
    const flaskBulb = new THREE.Mesh(new THREE.SphereGeometry(flaskRadius, 32, 24), flaskGlassMat);
    flaskBulb.position.set(0, flaskCenterY, 0);
    flaskBulb.castShadow = true;
    scene.add(flaskBulb);

    const flaskNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.21, 0.56, 20, 1, true),
      flaskGlassMat
    );
    flaskNeck.position.set(0, flaskCenterY + 0.78, 0);
    scene.add(flaskNeck);

    // Liquid inside flask (lower hemisphere + shimmering surface)
    const liquidMat = createLiquidMaterial(0xfef08a, 0.82, 0.08);
    const flaskLiquid = new THREE.Mesh(
      new THREE.SphereGeometry(flaskRadius - 0.045, 28, 18, 0, Math.PI * 2, Math.PI * 0.48, Math.PI * 0.52),
      liquidMat
    );
    flaskLiquid.position.set(0, flaskCenterY, 0);
    scene.add(flaskLiquid);

    const liquidTopMat = createWaterWaveShaderMaterial({
      deepColor: 0xd97706,
      shallowColor: 0xfef08a,
      opacity: 0.78,
      mode: 2,
    });
    const liquidTop = new THREE.Mesh(new THREE.CircleGeometry(flaskRadius - 0.055, 28), liquidTopMat);
    liquidTop.rotation.x = -Math.PI / 2;
    liquidTop.position.set(0, flaskCenterY + 0.03, 0);
    scene.add(liquidTop);

    // Boiling chips (pierre ponce) at bottom of flask
    const chipMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.9 });
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      const chip = new THREE.Mesh(new THREE.DodecahedronGeometry(0.05, 0), chipMat);
      chip.position.set(Math.cos(a) * 0.16, flaskCenterY - 0.52, Math.sin(a) * 0.16);
      scene.add(chip);
    }

    // Vertical Liebig / Allihn bulb reflux condenser (Réfrigérant vertical)
    const condBottomY = flaskCenterY + 1.02;
    const condHeight = 2.05;
    const condMidY = condBottomY + condHeight / 2;

    const innerTubeMat = createGlassMaterial(1.52, 0xf8fafc, 0.30);
    const innerTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, condHeight + 0.3, 18, 1, true),
      innerTubeMat
    );
    innerTube.position.set(0, condMidY, 0);
    scene.add(innerTube);

    // 3 Allihn glass condensation bulbs inside condenser
    for (let i = 0; i < 3; i++) {
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.165, 18, 14), innerTubeMat);
      bulb.position.set(0, condBottomY + 0.42 + i * 0.58, 0);
      scene.add(bulb);
    }

    // Outer glass cooling jacket
    const jacketGlassMat = createGlassMaterial(1.52, 0x7dd3fc, 0.24);
    const outerJacket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.27, 0.27, condHeight - 0.16, 22, 1, true),
      jacketGlassMat
    );
    outerJacket.position.set(0, condMidY, 0);
    outerJacket.castShadow = true;
    scene.add(outerJacket);

    // Animated cooling water column inside jacket
    const coolWaterMat = createLiquidMaterial(0x38bdf8, 0.32, 0.06);
    const coolWaterCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.25, 0.25, condHeight - 0.2, 20),
      coolWaterMat
    );
    coolWaterCol.position.set(0, condMidY, 0);
    scene.add(coolWaterCol);

    // Silicone water hoses: bottom inlet (blue, cold water in) & top outlet (cyan, warm water out)
    const inletCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(2.45, tableY + 0.12, 0.55),
      new THREE.Vector3(1.5, tableY + 0.5, 0.32),
      new THREE.Vector3(0.75, condBottomY + 0.14, 0.12),
      new THREE.Vector3(0.27, condBottomY + 0.22, 0),
    ]);
    const outletCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.27, condBottomY + condHeight - 0.22, 0),
      new THREE.Vector3(0.85, condBottomY + condHeight - 0.28, -0.15),
      new THREE.Vector3(1.65, tableY + 1.35, -0.4),
      new THREE.Vector3(2.45, tableY + 0.12, -0.55),
    ]);
    const inletHose = new THREE.Mesh(
      new THREE.TubeGeometry(inletCurve, 28, 0.048, 10, false),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 })
    );
    const outletHose = new THREE.Mesh(
      new THREE.TubeGeometry(outletCurve, 28, 0.048, 10, false),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.45 })
    );
    inletHose.castShadow = true;
    outletHose.castShadow = true;
    scene.add(inletHose, outletHose);

    // Animated water-flow beads travelling along inlet -> jacket -> outlet
    const waterBeads: THREE.Mesh[] = [];
    const beadGeo = new THREE.SphereGeometry(0.052, 10, 10);
    const beadMat = new THREE.MeshStandardMaterial({
      color: 0x7dd3fc,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.7,
    });
    for (let i = 0; i < 14; i++) {
      const m = new THREE.Mesh(beadGeo, beadMat);
      scene.add(m);
      waterBeads.push(m);
    }

    // Catalyst reagent bottle (H2SO4) on bench right
    const bottleGroup = new THREE.Group();
    bottleGroup.position.set(2.3, tableY, 1.05);
    const bottleGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.28, 0.28, 0.68, 18),
      createGlassMaterial(1.52, 0xfef3c7, 0.34)
    );
    bottleGlass.position.y = 0.34;
    bottleGlass.castShadow = true;
    const bottleLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.24, 0.44, 16),
      createLiquidMaterial(0xfbbf24, 0.78)
    );
    bottleLiquid.position.y = 0.24;
    const bottleCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 0.18, 14),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
    );
    bottleCap.position.y = 0.77;
    const catRingMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.8,
    });
    const catRing = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.025, 8, 24), catRingMat);
    catRing.rotation.x = Math.PI / 2;
    catRing.position.y = 0.04;
    bottleGroup.add(bottleGlass, bottleLiquid, bottleCap, catRing);
    scene.add(bottleGroup);

    // Rising vapor particles + falling condensed ester drops + boiling bubbles
    const vaporMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.52,
      roughness: 0.9,
      depthWrite: false,
    });
    const vaporPuffs: { mesh: THREE.Mesh; offset: number; radial: number; angle: number }[] = [];
    for (let i = 0; i < 16; i++) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), vaporMat);
      scene.add(mesh);
      vaporPuffs.push({
        mesh,
        offset: i / 16,
        radial: 0.03 + (i % 3) * 0.018,
        angle: i * 1.9,
      });
    }

    const dropMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.35,
      roughness: 0.1,
    });
    const condDrops: { mesh: THREE.Mesh; offset: number; angle: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), dropMat);
      scene.add(mesh);
      condDrops.push({ mesh, offset: i / 10, angle: i * 2.1 });
    }

    const bubbleMat = new THREE.MeshStandardMaterial({
      color: 0xfef9c3,
      transparent: true,
      opacity: 0.65,
      roughness: 0.15,
    });
    const bubbles: { mesh: THREE.Mesh; offset: number; rx: number; rz: number }[] = [];
    for (let i = 0; i < 12; i++) {
      const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), bubbleMat);
      scene.add(mesh);
      const a = (i / 12) * Math.PI * 2;
      const rad = 0.12 + (i % 3) * 0.12;
      bubbles.push({ mesh, offset: i / 12, rx: Math.cos(a) * rad, rz: Math.sin(a) * rad });
    }

    // Crisp floating labels (scale.x >= 1.1, positioned cleanly below top HUD pill)
    const lblMain = createDynamicLabel('Reflux · η = 63,0 %', '#fbbf24');
    lblMain.sprite.scale.set(2.4, 0.44, 1);
    lblMain.sprite.position.set(2.2, tableY + 3.25, 0);
    scene.add(lblMain.sprite);

    const lblWater = createDynamicLabel('Eau froide : ON (bas → haut)', '#38bdf8');
    lblWater.sprite.scale.set(2.2, 0.4, 1);
    lblWater.sprite.position.set(2.3, tableY + 2.35, 0);
    scene.add(lblWater.sprite);

    const lblCat = createDynamicLabel('H₂SO₄ (Catalyseur)', '#f59e0b');
    lblCat.sprite.scale.set(1.6, 0.34, 1);
    lblCat.sprite.position.set(2.3, tableY + 1.15, 1.05);
    scene.add(lblCat.sprite);

    let animT = 0;
    const tmpVec = new THREE.Vector3();

    return {
      scene,
      cameraPos: [0.65, 3.15, 7.6] as [number, number, number],
      targetPos: [0.35, 2.05, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const r = computeEsterReflux(
          params.tempC ?? 95,
          params.waterFlow ?? 1,
          params.catalyst ?? 1
        );

        if (playing) animT += dt;

        // Heating mantle glow & knob angle
        const heatFrac = THREE.MathUtils.clamp((r.theta - 40) / 80, 0, 1);
        heaterCoilMat.emissiveIntensity = 0.15 + heatFrac * 2.1;
        dialKnob.rotation.y = heatFrac * Math.PI * 1.4;

        // Liquid tint transitions from pale clear to golden banana aroma with yield
        const aromaFrac = THREE.MathUtils.clamp(r.yield60 / 67, 0, 1);
        const liquidColor = new THREE.Color(0xe0f2fe).lerp(new THREE.Color(0xf59e0b), aromaFrac * 0.85);
        liquidMat.color.copy(liquidColor);
        liquidTopMat.uniforms.uTime.value = elapsed;
        liquidTopMat.uniforms.uAmplitude.value = 0.008 + heatFrac * 0.032;
        liquidTopMat.uniforms.uShallowColor.value.copy(liquidColor);

        // Boiling bubbles inside flask
        bubbles.forEach((b) => {
          const u = (b.offset + animT * (0.25 + heatFrac * 1.35)) % 1;
          b.mesh.visible = r.theta >= 55;
          b.mesh.position.set(b.rx * (1 - u * 0.2), flaskCenterY - 0.5 + u * 0.54, b.rz * (1 - u * 0.2));
          const sc = 0.6 + Math.sin(u * Math.PI) * 0.7;
          b.mesh.scale.setScalar(sc);
        });

        // Cooling jacket & animated water beads
        coolWaterCol.visible = r.waterOn;
        waterBeads.forEach((m, idx) => {
          m.visible = r.waterOn;
          if (!r.waterOn) return;
          const phase = (idx / waterBeads.length + animT * 0.32) % 1;
          if (phase < 0.34) {
            inletCurve.getPointAt(phase / 0.34, tmpVec);
            m.position.copy(tmpVec);
          } else if (phase < 0.68) {
            const jU = (phase - 0.34) / 0.34;
            const ang = jU * Math.PI * 4 + idx;
            m.position.set(Math.cos(ang) * 0.19, condBottomY + 0.15 + jU * (condHeight - 0.3), Math.sin(ang) * 0.19);
          } else {
            outletCurve.getPointAt((phase - 0.68) / 0.32, tmpVec);
            m.position.copy(tmpVec);
          }
        });

        // Rising vapor & either reflux condensation or top escape plume
        const vaporSpeed = 0.28 + heatFrac * 0.95;
        const vaporEscaping = !r.waterOn && r.theta > 65;
        vaporMat.color.setHex(vaporEscaping ? 0xfda4af : 0xe2e8f0);

        vaporPuffs.forEach((p) => {
          p.mesh.visible = r.theta >= 60;
          if (!p.mesh.visible) return;
          const u = (p.offset + animT * vaporSpeed) % 1;
          const maxRise = vaporEscaping ? condHeight + 1.45 : condHeight * 0.76;
          const y = flaskCenterY + 0.2 + u * (maxRise + 0.85);
          const spread = vaporEscaping && y > condBottomY + condHeight
            ? (y - (condBottomY + condHeight)) * 0.26
            : p.radial;
          const ang = p.angle + animT * 1.4;
          p.mesh.position.set(Math.cos(ang) * spread, y, Math.sin(ang) * spread);
          const scale = vaporEscaping && y > condBottomY + condHeight
            ? 1.0 + (y - (condBottomY + condHeight)) * 1.15
            : 0.55 + Math.sin(u * Math.PI) * 0.55;
          p.mesh.scale.setScalar(scale);
        });

        // Falling condensate drops when condenser is active
        condDrops.forEach((d) => {
          d.mesh.visible = r.waterOn && r.theta >= 65;
          if (!d.mesh.visible) return;
          const u = (d.offset + animT * (0.45 + heatFrac * 0.65)) % 1;
          const y = condBottomY + condHeight * 0.78 - u * (condHeight * 0.78 + 0.82);
          d.mesh.position.set(Math.cos(d.angle) * 0.065, y, Math.sin(d.angle) * 0.065);
        });

        // Catalyst indicator ring
        catRingMat.emissiveIntensity = r.catOn ? 1.1 : 0.05;
        catRingMat.color.setHex(r.catOn ? 0x34d399 : 0x475569);

        const goalOk = isReal && r.waterOn && r.vaporLossPct < 5 && r.yield60 >= 60;
        lblMain.setText(
          goalOk
            ? `SYNTHÈSE VALIDÉE ! η = ${r.yield60.toFixed(1)} % (${r.theta} °C)`
            : vaporEscaping
              ? `FUITE VAPEUR ! η = ${r.yield60.toFixed(1)} % · Pertes ${r.vaporLossPct.toFixed(0)} %`
              : `θ = ${r.theta} °C · Rendement η = ${r.yield60.toFixed(1)} %`,
          goalOk ? '#4ade80' : vaporEscaping ? '#fb7185' : '#fbbf24'
        );
        lblWater.setText(
          r.waterOn
            ? `Eau froide ON · Cond. ${r.condEff.toFixed(0)} %`
            : 'RÉFRIGÉRANT COUPÉ !',
          r.waterOn ? '#38bdf8' : '#fb7185'
        );
        lblCat.setText(
          r.catOn ? 'H₂SO₄ : Actif' : 'H₂SO₄ : Absent',
          r.catOn ? '#34d399' : '#94a3b8'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 2. PROGRESSIVE MECHANICAL WAVE & TIME DELAY τ (2BAC — S1)
  // ==========================================================================
  if (labId === 'progressive-wave-delay') {
    const scene = createBaseLabScene();
    const table = createLabTable(10.6, 4.4);
    scene.add(table);

    const tableY = 0.16;
    const ropeStartX = -4.2;
    const ropeLen = 8.4; // represents 0..10 m
    const ropeBaseY = tableY + 1.28;

    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);
    const railMat = new THREE.MeshStandardMaterial({
      map: brushedTex,
      color: 0xcbd5e1,
      metalness: 0.72,
      roughness: 0.28,
    });

    // Graduated aluminum metric guide rail under the rope
    const rail = new THREE.Mesh(new THREE.BoxGeometry(ropeLen + 0.6, 0.1, 0.56), railMat);
    rail.position.set(0, tableY + 0.05, 0);
    rail.receiveShadow = true;
    rail.castShadow = true;
    scene.add(rail);

    // Tick marks every 1 m (0..10 m)
    const tickMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let m = 0; m <= 10; m++) {
      const tx = ropeStartX + (m / 10) * ropeLen;
      const tick = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, m % 2 === 0 ? 0.44 : 0.26), tickMat);
      tick.position.set(tx, tableY + 0.11, 0);
      scene.add(tick);
    }

    // Left pulse exciter tower at Source S (x = -4.2)
    const exciterTower = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 1.52, 0.68),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, metalness: 0.55, roughness: 0.35 })
    );
    exciterTower.position.set(ropeStartX - 0.32, tableY + 0.76, 0);
    exciterTower.castShadow = true;
    scene.add(exciterTower);

    const pistonRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.85, 12),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.7, roughness: 0.25 })
    );
    pistonRod.position.set(ropeStartX, ropeBaseY - 0.35, 0);
    pistonRod.castShadow = true;
    scene.add(pistonRod);

    // Right absorbing damper & tension pulley at x = +4.2
    const rightTower = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 1.48, 0.58),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.5, roughness: 0.4 })
    );
    rightTower.position.set(ropeStartX + ropeLen + 0.26, tableY + 0.74, 0);
    rightTower.castShadow = true;
    scene.add(rightTower);

    const pulley = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 0.12, 20),
      new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.25 })
    );
    pulley.rotation.x = Math.PI / 2;
    pulley.position.set(ropeStartX + ropeLen + 0.06, ropeBaseY, 0);
    pulley.castShadow = true;
    scene.add(pulley);

    // Deformable 3D taut braided rope (pre-allocated cylindrical tube buffer, zero GC churn)
    const segs = 110;
    const radial = 8;
    const ropeRadius = 0.045;
    const vertCount = (segs + 1) * radial;
    const ropePositions = new Float32Array(vertCount * 3);
    const ropeIndices: number[] = [];
    for (let i = 0; i < segs; i++) {
      for (let j = 0; j < radial; j++) {
        const nextJ = (j + 1) % radial;
        const a = i * radial + j;
        const b = (i + 1) * radial + j;
        const c = (i + 1) * radial + nextJ;
        const d = i * radial + nextJ;
        ropeIndices.push(a, b, d, b, c, d);
      }
    }
    const ropeGeo = new THREE.BufferGeometry();
    ropeGeo.setAttribute('position', new THREE.BufferAttribute(ropePositions, 3));
    ropeGeo.setIndex(ropeIndices);
    const ropeMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.16,
      roughness: 0.42,
      metalness: 0.18,
    });
    const ropeMesh = new THREE.Mesh(ropeGeo, ropeMat);
    ropeMesh.castShadow = true;
    scene.add(ropeMesh);

    // Reference equilibrium dashed axis line
    const axisGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(ropeStartX, ropeBaseY, 0),
      new THREE.Vector3(ropeStartX + ropeLen, ropeBaseY, 0),
    ]);
    const axisLine = new THREE.Line(
      axisGeo,
      new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.55 })
    );
    scene.add(axisLine);

    // Optical sensor gates at S (fixed) and M (movable along rail)
    const createSensorGate = (hex: number) => {
      const g = new THREE.Group();
      const mat = new THREE.MeshStandardMaterial({
        color: hex,
        emissive: hex,
        emissiveIntensity: 0.5,
        roughness: 0.3,
        metalness: 0.4,
      });
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.56), mat);
      base.position.y = tableY + 0.14;
      const postF = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.55, 10), mat);
      postF.position.set(0, tableY + 0.92, 0.22);
      const postB = postF.clone();
      postB.position.z = -0.22;
      g.add(base, postF, postB);
      return g;
    };

    const gateS = createSensorGate(0x38bdf8);
    gateS.position.x = ropeStartX;
    scene.add(gateS);

    const gateM = createSensorGate(0x34d399);
    scene.add(gateM);

    // Glowing transverse beads riding on rope at S and M
    const beadS = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.95 })
    );
    const beadM = new THREE.Mesh(
      new THREE.SphereGeometry(0.115, 18, 18),
      new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x34d399, emissiveIntensity: 0.95 })
    );
    beadS.castShadow = true;
    beadM.castShadow = true;
    scene.add(beadS, beadM);

    // Traveling wave-front indicator cone on rail
    const frontMarker = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.26, 12),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.85 })
    );
    frontMarker.position.set(ropeStartX, tableY + 0.34, 0.34);
    scene.add(frontMarker);

    // Bench oscilloscope on back of table showing live y_M(t) waveform
    const scope = createOscilloscope([0, tableY, -1.45]);
    scene.add(scope.group);

    // Crisp floating labels (scale.x >= 1.1, positioned cleanly below top HUD pill)
    const lblS = createDynamicLabel('Source S (0 m)', '#38bdf8');
    lblS.sprite.scale.set(1.5, 0.34, 1);
    lblS.sprite.position.set(ropeStartX, ropeBaseY + 1.05, 0);
    scene.add(lblS.sprite);

    const lblM = createDynamicLabel('Point M (4,0 m)', '#34d399');
    lblM.sprite.scale.set(1.6, 0.34, 1);
    lblM.sprite.position.set(0, ropeBaseY + 1.05, 0);
    scene.add(lblM.sprite);

    const lblDelay = createDynamicLabel('τ = SM / v = 0,500 s', '#fbbf24');
    lblDelay.sprite.scale.set(2.55, 0.44, 1);
    lblDelay.sprite.position.set(0, tableY + 2.85, -1.2);
    scene.add(lblDelay.sprite);

    let simT = 0;

    return {
      scene,
      cameraPos: [0.0, 3.05, 7.9] as [number, number, number],
      targetPos: [0.0, 1.35, -0.25] as [number, number, number],
      update: (dt: number, _elapsed: number, params: Record<string, number>, playing: boolean) => {
        const v = Math.min(20, Math.max(2, params.speed ?? 8));
        const distSM = Math.min(10, Math.max(1, params.distSM ?? 4));
        const pulseL = Math.min(1.2, Math.max(0.3, params.pulseWidth ?? 0.6));

        if (playing) simT += dt;

        const tau = distSM / v;
        const dtPulse = pulseL / v;
        const sigma = Math.max(0.015, dtPulse / 3.2);
        const t0 = dtPulse * 0.65;
        const cycleT = Math.max(2.2, 11.2 / v + dtPulse + 0.35);
        const tLoc = ((simT % cycleT) + cycleT) % cycleT;

        const evalPulse = (tVal: number) => {
          if (tVal < 0) return 0;
          const u = (tVal - t0) / sigma;
          if (Math.abs(u) > 4.2) return 0;
          return 0.78 * Math.exp(-0.5 * u * u);
        };

        // Update 3D braided rope mesh vertices
        for (let i = 0; i <= segs; i++) {
          const frac = i / segs;
          const xMeters = frac * 10;
          const wx = ropeStartX + frac * ropeLen;
          const dy = evalPulse(tLoc - xMeters / v);
          const wy = ropeBaseY + dy;

          for (let j = 0; j < radial; j++) {
            const ang = (j / radial) * Math.PI * 2;
            const idx = (i * radial + j) * 3;
            ropePositions[idx] = wx;
            ropePositions[idx + 1] = wy + Math.cos(ang) * ropeRadius;
            ropePositions[idx + 2] = Math.sin(ang) * ropeRadius;
          }
        }
        ropeGeo.attributes.position.needsUpdate = true;
        ropeGeo.computeVertexNormals();

        // Update S & M markers and movable sensor gate
        const yS = evalPulse(tLoc);
        const yM = evalPulse(tLoc - tau);
        const mx = ropeStartX + (distSM / 10) * ropeLen;

        pistonRod.position.set(ropeStartX, ropeBaseY + yS - 0.42, 0);
        beadS.position.set(ropeStartX, ropeBaseY + yS, 0);
        gateM.position.x = mx;
        beadM.position.set(mx, ropeBaseY + yM, 0);

        const xFrontMeters = Math.min(10, v * tLoc);
        frontMarker.position.x = ropeStartX + (xFrontMeters / 10) * ropeLen;

        // Draw delayed signal y_M(t) on 3D bench oscilloscope
        const pts: { x: number; y: number }[] = [];
        const winT = Math.max(1.2, tau + dtPulse * 1.8 + 0.2);
        for (let k = 0; k <= 64; k++) {
          const tk = (k / 64) * winT;
          pts.push({ x: tk, y: evalPulse(tk - tau) + evalPulse(tk) * 0.45 });
        }
        scope.drawWave(pts, -0.1, 1.0, `τ = ${tau.toFixed(2)} s · v = ${v.toFixed(1)} m/s`, '#34d399');

        const inGoal = isReal && Math.abs(distSM - 6.0) <= 0.5 && tau >= 0.48 && tau <= 0.52;
        lblM.sprite.position.set(mx, ropeBaseY + 1.05, 0);
        lblM.setText(`M (${distSM.toFixed(1)} m)`, '#34d399');
        lblDelay.setText(
          inGoal
            ? `CALIBRÉ ! SM=${distSM.toFixed(1)} m · τ=${tau.toFixed(3)} s`
            : `τ = SM / v = ${tau.toFixed(3)} s · x_F = ${xFrontMeters.toFixed(1)} m`,
          inGoal ? '#4ade80' : '#fbbf24'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 3. FAST VS SLOW CHEMICAL KINETICS (2BAC — S1)
  // ==========================================================================
  if (labId === 'fast-slow-kinetics') {
    const scene = createBaseLabScene();
    const table = createLabTable(9.6, 4.6);
    scene.add(table);

    const tableY = 0.16;
    const leftX = -2.25;
    const rightX = 2.25;
    const plateTopY = tableY + 0.32;

    const brushedTex = createBrushedMetalTexture('#94a3b8');
    textures.push(brushedTex);

    // Dual magnetic stirrer / hotplate bases
    const buildStirrer = (xPos: number, accentColor: number) => {
      const g = new THREE.Group();
      g.position.set(xPos, tableY, 0);

      const shadow = createSoftContactShadow(1.25, 0.4);
      shadow.position.y = 0.005;
      g.add(shadow);

      const body = new THREE.Mesh(
        new THREE.BoxGeometry(1.95, 0.28, 1.85),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.42, metalness: 0.45 })
      );
      body.position.y = 0.14;
      body.castShadow = true;
      body.receiveShadow = true;
      g.add(body);

      const plateMat = new THREE.MeshStandardMaterial({
        map: brushedTex,
        color: 0xe2e8f0,
        emissive: accentColor,
        emissiveIntensity: 0.08,
        roughness: 0.32,
        metalness: 0.55,
      });
      const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.8, 0.05, 28), plateMat);
      plate.position.y = 0.305;
      plate.receiveShadow = true;
      g.add(plate);

      return { group: g, plateMat };
    };

    const leftStir = buildStirrer(leftX, 0x38bdf8);
    const rightStir = buildStirrer(rightX, 0xf97316);
    scene.add(leftStir.group, rightStir.group);

    // Dual borosilicate beakers — ALWAYS 3 args with ior FIRST!
    const buildBeaker = (xPos: number, liqColor: number) => {
      const g = new THREE.Group();
      g.position.set(xPos, plateTopY, 0);

      const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
      const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.65, 1.55, 28, 1, true), glassMat);
      wall.position.y = 0.78;
      wall.castShadow = true;
      const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.04, 28), glassMat);
      bottom.position.y = 0.02;
      const lip = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.026, 10, 28), glassMat);
      lip.rotation.x = Math.PI / 2;
      lip.position.y = 1.55;
      g.add(wall, bottom, lip);

      // Volume graduation ticks
      const gradMat = new THREE.MeshBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: 0.55 });
      for (let i = 1; i <= 4; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.675, 0.008, 6, 20, Math.PI * 0.25), gradMat);
        ring.rotation.x = Math.PI / 2;
        ring.rotation.z = -Math.PI * 0.12;
        ring.position.y = i * 0.3;
        g.add(ring);
      }

      const liqMat = createLiquidMaterial(liqColor, 0.72, 0.08);
      const liqCol = new THREE.Mesh(new THREE.CylinderGeometry(0.625, 0.605, 1.05, 26), liqMat);
      liqCol.position.y = 0.56;
      g.add(liqCol);

      const meniscusMat = createWaterWaveShaderMaterial({
        deepColor: liqColor,
        shallowColor: liqColor,
        opacity: 0.72,
        mode: 2,
      });
      const meniscus = new THREE.Mesh(new THREE.CircleGeometry(0.62, 24), meniscusMat);
      meniscus.rotation.x = -Math.PI / 2;
      meniscus.position.y = 1.09;
      g.add(meniscus);

      // PTFE magnetic stir bar at bottom
      const stirBar = new THREE.Mesh(
        new THREE.CapsuleGeometry(0.042, 0.26, 6, 10),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.25 })
      );
      stirBar.rotation.z = Math.PI / 2;
      stirBar.position.y = 0.09;
      stirBar.castShadow = true;
      g.add(stirBar);

      return { group: g, liqMat, meniscusMat, stirBar };
    };

    const leftBeaker = buildBeaker(leftX, 0xdff6ff);
    const rightBeaker = buildBeaker(rightX, 0xdff6ff);
    scene.add(leftBeaker.group, rightBeaker.group);

    // Left beaker: swirling white AgCl micro-precipitate cloud (65 particles)
    const agClMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0xe2e8f0,
      emissiveIntensity: 0.28,
      roughness: 0.75,
    });
    const agClParticles: { mesh: THREE.Mesh; radius: number; angle: number; yBase: number; speed: number }[] = [];
    for (let i = 0; i < 65; i++) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.036 + (i % 3) * 0.01, 8, 8), agClMat);
      scene.add(m);
      agClParticles.push({
        mesh: m,
        radius: 0.08 + ((i * 37) % 100) / 100 * 0.48,
        angle: i * 1.47,
        yBase: plateTopY + 0.14 + ((i * 53) % 100) / 100 * 0.85,
        speed: 0.6 + (i % 5) * 0.22,
      });
    }

    // Right beaker: 24 suspended reagent/product indicator spheres (I- -> amber I2)
    const rightParticles: { mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; r: number; a: number; y: number }[] = [];
    for (let i = 0; i < 24; i++) {
      const mat = new THREE.MeshStandardMaterial({ color: 0x93c5fd, roughness: 0.28, metalness: 0.1 });
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 10), mat);
      scene.add(m);
      rightParticles.push({
        mesh: m,
        mat,
        r: 0.1 + ((i * 29) % 100) / 100 * 0.44,
        a: i * 2.1,
        y: plateTopY + 0.18 + ((i * 41) % 100) / 100 * 0.78,
      });
    }

    // Thermometer probe dipped in right beaker
    const thermoProbe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 1.8, 10),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.2 })
    );
    thermoProbe.position.set(rightX + 0.36, plateTopY + 1.15, -0.2);
    thermoProbe.castShadow = true;
    scene.add(thermoProbe);

    // Center digital chronometer pylon
    const chronoStand = new THREE.Mesh(
      new THREE.BoxGeometry(1.55, 0.92, 0.56),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45, metalness: 0.4 })
    );
    chronoStand.position.set(0, tableY + 0.46, -0.55);
    chronoStand.castShadow = true;
    scene.add(chronoStand);

    const chronoCanvas = document.createElement('canvas');
    chronoCanvas.width = 256;
    chronoCanvas.height = 128;
    const chronoCtx = chronoCanvas.getContext('2d')!;
    const chronoTex = new THREE.CanvasTexture(chronoCanvas);
    chronoTex.colorSpace = THREE.SRGBColorSpace;
    textures.push(chronoTex);

    const chronoScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(1.38, 0.72),
      new THREE.MeshBasicMaterial({ map: chronoTex })
    );
    chronoScreen.position.set(0, tableY + 0.46, -0.26);
    scene.add(chronoScreen);

    // Crisp floating labels (scale.x >= 1.1, below top HUD pill)
    const lblLeft = createDynamicLabel('Ag⁺ + Cl⁻ → AgCl (Rapide)', '#38bdf8');
    lblLeft.sprite.scale.set(2.35, 0.42, 1);
    lblLeft.sprite.position.set(leftX, plateTopY + 2.05, 0);
    scene.add(lblLeft.sprite);

    const lblRight = createDynamicLabel('2I⁻ + S₂O₈²⁻ → I₂ (Lente)', '#f59e0b');
    lblRight.sprite.scale.set(2.35, 0.42, 1);
    lblRight.sprite.position.set(rightX, plateTopY + 2.05, 0);
    scene.add(lblRight.sprite);

    const lblStatus = createDynamicLabel('[I₂] = 8,1 mmol/L · t₁/₂ = 40,0 s', '#fbbf24');
    lblStatus.sprite.scale.set(2.55, 0.42, 1);
    lblStatus.sprite.position.set(0, plateTopY + 2.55, -0.4);
    scene.add(lblStatus.sprite);

    let lastChronoKey = '';
    const colorClear = new THREE.Color(0xdff6ff);
    const colorWhite = new THREE.Color(0xf8fafc);
    const colorYellow = new THREE.Color(0xfde047);
    const colorAmber = new THREE.Color(0xd97706);
    const colorBrown = new THREE.Color(0x78350f);

    return {
      scene,
      cameraPos: [0.0, 3.1, 7.6] as [number, number, number],
      targetPos: [0.0, 1.35, 0] as [number, number, number],
      update: (dt: number, elapsed: number, params: Record<string, number>, playing: boolean) => {
        const k = computeKineticsState(
          params.tempC ?? 25,
          params.concI ?? 0.2,
          params.timeSec ?? 30
        );

        if (playing) {
          leftBeaker.stirBar.rotation.y += dt * 7.5;
          rightBeaker.stirBar.rotation.y += dt * (6.0 + (k.theta - 15) * 0.14);
        }

        // Left beaker: instant milky-white AgCl precipitation when t > 0
        const hasPrecip = k.t > 0;
        leftBeaker.liqMat.color.copy(hasPrecip ? colorWhite : colorClear);
        leftBeaker.liqMat.opacity = hasPrecip ? 0.88 : 0.42;
        leftBeaker.meniscusMat.uniforms.uTime.value = elapsed;
        leftBeaker.meniscusMat.uniforms.uShallowColor.value.copy(hasPrecip ? colorWhite : colorClear);
        leftBeaker.meniscusMat.uniforms.uDeepColor.value.copy(hasPrecip ? colorWhite : colorClear);

        agClParticles.forEach((p) => {
          p.mesh.visible = hasPrecip;
          if (!hasPrecip) return;
          const ang = p.angle + elapsed * p.speed;
          const settle = Math.sin(elapsed * 0.9 + p.angle) * 0.04;
          p.mesh.position.set(
            leftX + Math.cos(ang) * p.radius,
            p.yBase + settle,
            Math.sin(ang) * p.radius
          );
        });

        // Right beaker: hotplate glow + progressive iodine amber-browning
        const heatFrac = THREE.MathUtils.clamp((k.theta - 15) / 50, 0, 1);
        rightStir.plateMat.emissiveIntensity = 0.06 + heatFrac * 1.1;

        const prog = THREE.MathUtils.clamp(k.slowPct / 100, 0, 1);
        const rightCol = new THREE.Color();
        if (prog < 0.25) {
          rightCol.copy(colorClear).lerp(colorYellow, prog / 0.25);
        } else if (prog < 0.65) {
          rightCol.copy(colorYellow).lerp(colorAmber, (prog - 0.25) / 0.4);
        } else {
          rightCol.copy(colorAmber).lerp(colorBrown, (prog - 0.65) / 0.35);
        }
        rightBeaker.liqMat.color.copy(rightCol);
        rightBeaker.liqMat.opacity = 0.48 + prog * 0.44;
        rightBeaker.meniscusMat.uniforms.uTime.value = elapsed;
        rightBeaker.meniscusMat.uniforms.uAmplitude.value = 0.012 + heatFrac * 0.022;
        rightBeaker.meniscusMat.uniforms.uShallowColor.value.copy(rightCol);
        rightBeaker.meniscusMat.uniforms.uDeepColor.value.copy(rightCol);

        const convertedCount = Math.round(prog * rightParticles.length);
        rightParticles.forEach((p, idx) => {
          const ang = p.a + elapsed * (0.7 + heatFrac * 1.4);
          p.mesh.position.set(
            rightX + Math.cos(ang) * p.r,
            p.y + Math.sin(elapsed * 1.6 + idx) * 0.05,
            Math.sin(ang) * p.r
          );
          if (idx < convertedCount) {
            p.mat.color.setHex(0x92400e);
            p.mat.emissive.setHex(0xd97706);
            p.mat.emissiveIntensity = 0.45;
          } else {
            p.mat.color.setHex(0x93c5fd);
            p.mat.emissive.setHex(0x000000);
            p.mat.emissiveIntensity = 0;
          }
        });

        // Update center digital chronometer canvas
        const cKey = `${k.t}|${k.theta}|${k.tHalf.toFixed(1)}`;
        if (cKey !== lastChronoKey) {
          lastChronoKey = cKey;
          chronoCtx.fillStyle = '#04121b';
          chronoCtx.fillRect(0, 0, 256, 128);
          chronoCtx.strokeStyle = '#38bdf8';
          chronoCtx.lineWidth = 4;
          chronoCtx.strokeRect(3, 3, 250, 122);
          chronoCtx.fillStyle = '#94a3b8';
          chronoCtx.font = 'bold 20px Inter, sans-serif';
          chronoCtx.textAlign = 'center';
          chronoCtx.fillText(`θ = ${k.theta} °C`, 128, 30);
          chronoCtx.fillStyle = '#38bdf8';
          chronoCtx.font = 'bold 44px JetBrains Mono, monospace';
          chronoCtx.fillText(`t = ${k.t} s`, 128, 82);
          chronoCtx.fillStyle = '#fbbf24';
          chronoCtx.font = 'bold 20px JetBrains Mono, monospace';
          chronoCtx.fillText(`t₁/₂ = ${k.tHalf > 240 ? '>240' : k.tHalf.toFixed(1)} s`, 128, 114);
          chronoTex.needsUpdate = true;
        }

        const inGoal = isReal && k.theta <= 55 && k.tHalf <= 12.0;
        lblLeft.setText(
          hasPrecip ? 'AgCl : 100 % (< 0,1 s)' : 'Ag⁺ + Cl⁻ (t = 0 s)',
          '#38bdf8'
        );
        lblRight.setText(
          `I₂ : ${k.i2Now.toFixed(1)} mmol/L (${k.slowPct.toFixed(0)} %)`,
          '#f59e0b'
        );
        lblStatus.setText(
          inGoal
            ? `OBJECTIF ATTEINT ! t₁/₂ = ${k.tHalf.toFixed(1)} s (θ = ${k.theta} °C)`
            : `θ = ${k.theta} °C · [I⁻]₀ = ${k.cI.toFixed(2)} mol/L · t₁/₂ = ${k.tHalf > 240 ? '>240' : k.tHalf.toFixed(1)} s`,
          inGoal ? '#4ade80' : '#fbbf24'
        );
      },
      dispose: () => {
        textures.forEach((t) => t.dispose());
        disposeScene(scene);
      },
    };
  }

  // ==========================================================================
  // 4. WEAK VS STRONG ACID & FINAL ADVANCEMENT RATE τ (2BAC — S1)
  // ==========================================================================
  const scene = createBaseLabScene();
  const table = createLabTable(9.8, 4.6);
  scene.add(table);

  const tableY = 0.16;
  const leftX = -2.25;
  const rightX = 2.25;
  const brushedTex = createBrushedMetalTexture('#94a3b8');
  textures.push(brushedTex);

  const steelMat = new THREE.MeshStandardMaterial({
    map: brushedTex,
    color: 0xcbd5e1,
    metalness: 0.8,
    roughness: 0.24,
  });

  // Build dual pH-meter analytical stations (Left: HCl reference, Right: selected acid)
  const buildAcidStation = (xPos: number, meterHeader: string) => {
    const group = new THREE.Group();
    group.position.set(xPos, tableY, 0);

    const shadow = createSoftContactShadow(1.3, 0.42);
    shadow.position.set(0, 0.006, 0.2);
    group.add(shadow);

    // Borosilicate beaker — ALWAYS 3 args with ior FIRST!
    const glassMat = createGlassMaterial(1.52, 0xeef8ff, 0.28);
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(0.76, 0.72, 1.56, 30, 1, true), glassMat);
    wall.position.set(0, 0.79, 0.35);
    wall.castShadow = true;
    const bottom = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.04, 28), glassMat);
    bottom.position.set(0, 0.02, 0.35);
    const lip = new THREE.Mesh(new THREE.TorusGeometry(0.76, 0.026, 10, 30), glassMat);
    lip.rotation.x = Math.PI / 2;
    lip.position.set(0, 1.57, 0.35);
    group.add(wall, bottom, lip);

    // Acidic aqueous solution
    const liqMat = createLiquidMaterial(0xef4444, 0.56, 0.07);
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.71, 0.68, 1.12, 26), liqMat);
    liq.position.set(0, 0.58, 0.35);
    group.add(liq);

    const meniscusMat = createWaterWaveShaderMaterial({
      deepColor: 0xef4444,
      shallowColor: 0xf87171,
      opacity: 0.64,
      mode: 2,
    });
    const meniscus = new THREE.Mesh(new THREE.CircleGeometry(0.7, 24), meniscusMat);
    meniscus.rotation.x = -Math.PI / 2;
    meniscus.position.set(0, 1.15, 0.35);
    group.add(meniscus);

    // Electrode stand + glass pH probe
    const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 2.35, 12), steelMat);
    standPole.position.set(-0.98, 1.18, -0.32);
    standPole.castShadow = true;
    const standArm = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.2, 10), steelMat);
    standArm.rotation.z = Math.PI / 2;
    standArm.position.set(-0.42, 2.08, 0.02);
    const probeBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.052, 0.048, 1.55, 14),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.3, metalness: 0.4 })
    );
    probeBody.position.set(0.22, 1.32, 0.35);
    probeBody.castShadow = true;
    const probeBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 14, 14),
      createGlassMaterial(1.52, 0x7dd3fc, 0.65)
    );
    probeBulb.position.set(0.22, 0.52, 0.35);
    group.add(standPole, standArm, probeBody, probeBulb);

    // Benchtop digital pH-meter behind beaker
    const meter = createPhMeterUnit([0, 0, -1.05], meterHeader);
    textures.push(meter.texture);
    group.add(meter.group);

    // 24 proton-dissociation indicator pairs inside liquid (AH bound vs A- + H3O+ dissociated)
    const pairs: {
      anion: THREE.Mesh;
      anionMat: THREE.MeshStandardMaterial;
      proton: THREE.Mesh;
      protonMat: THREE.MeshStandardMaterial;
      r: number;
      angle: number;
      y: number;
    }[] = [];

    const anionGeo = new THREE.SphereGeometry(0.052, 12, 12);
    const protonGeo = new THREE.SphereGeometry(0.032, 10, 10);
    for (let i = 0; i < 24; i++) {
      const anionMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.25 });
      const protonMat = new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        emissive: 0xf43f5e,
        emissiveIntensity: 0.7,
      });
      const anion = new THREE.Mesh(anionGeo, anionMat);
      const proton = new THREE.Mesh(protonGeo, protonMat);
      group.add(anion, proton);
      pairs.push({
        anion,
        anionMat,
        proton,
        protonMat,
        r: 0.1 + ((i * 31) % 100) / 100 * 0.48,
        angle: i * 1.83,
        y: 0.18 + ((i * 47) % 100) / 100 * 0.84,
      });
    }

    return { group, liqMat, meniscusMat, meter, pairs };
  };

  const refStation = buildAcidStation(leftX, 'TÉMOIN HCl (FORT)');
  const testStation = buildAcidStation(rightX, 'ACIDE ÉTUDIÉ');
  scene.add(refStation.group, testStation.group);

  // Crisp floating labels (scale.x >= 1.1, below top HUD pill)
  const lblRef = createDynamicLabel('HCl (Fort) · τ = 100 %', '#fb7185');
  lblRef.sprite.scale.set(2.35, 0.42, 1);
  lblRef.sprite.position.set(leftX, tableY + 2.55, 0.2);
  scene.add(lblRef.sprite);

  const lblTest = createDynamicLabel('CH₃COOH · τ = 1,9 % (Limitée)', '#34d399');
  lblTest.sprite.scale.set(2.5, 0.42, 1);
  lblTest.sprite.position.set(rightX, tableY + 2.55, 0.2);
  scene.add(lblTest.sprite);

  const lblCenter = createDynamicLabel('C = 0,050 mol/L · Comparaison τ', '#38bdf8');
  lblCenter.sprite.scale.set(2.55, 0.42, 1);
  lblCenter.sprite.position.set(0, tableY + 2.95, -0.5);
  scene.add(lblCenter.sprite);

  const updateMolecularPairs = (
    pairs: typeof refStation.pairs,
    tau: number,
    elapsed: number
  ) => {
    const dissocCount = tau >= 0.99 ? pairs.length : Math.max(1, Math.round(tau * pairs.length));
    pairs.forEach((p, idx) => {
      const ang = p.angle + elapsed * (0.45 + (idx % 4) * 0.14);
      const ax = Math.cos(ang) * p.r;
      const az = 0.35 + Math.sin(ang) * p.r;
      const ay = p.y + Math.sin(elapsed * 1.4 + idx) * 0.04;
      p.anion.position.set(ax, ay, az);

      const isDissociated = idx < dissocCount;
      if (isDissociated) {
        // Separated A- (cyan) + glowing H3O+ (rose/crimson)
        p.anionMat.color.setHex(0x38bdf8);
        p.anionMat.emissive.setHex(0x0284c7);
        p.anionMat.emissiveIntensity = 0.45;
        p.protonMat.color.setHex(0xfb7185);
        p.protonMat.emissive.setHex(0xf43f5e);
        p.protonMat.emissiveIntensity = 1.05;

        const sepAng = ang + 1.8 + Math.sin(elapsed * 1.8 + idx) * 0.5;
        p.proton.position.set(
          THREE.MathUtils.clamp(ax + Math.cos(sepAng) * 0.24, -0.56, 0.56),
          THREE.MathUtils.clamp(ay + Math.cos(elapsed * 1.6 + idx) * 0.12, 0.14, 1.05),
          THREE.MathUtils.clamp(az + Math.sin(sepAng) * 0.24, -0.2, 0.9)
        );
      } else {
        // Undissociated intact AH molecule (amber core + tightly bound white H)
        p.anionMat.color.setHex(0xf59e0b);
        p.anionMat.emissive.setHex(0x92400e);
        p.anionMat.emissiveIntensity = 0.2;
        p.protonMat.color.setHex(0xf8fafc);
        p.protonMat.emissive.setHex(0x000000);
        p.protonMat.emissiveIntensity = 0;

        p.proton.position.set(ax + 0.068, ay + 0.02, az);
      }
    });
  };

  return {
    scene,
    cameraPos: [0.0, 3.15, 7.8] as [number, number, number],
    targetPos: [0.0, 1.35, -0.1] as [number, number, number],
    update: (_dt: number, elapsed: number, params: Record<string, number>) => {
      const C = Math.min(0.2, Math.max(0.001, params.conc ?? 0.05));
      const refEq = computeAcidEquilibrium(0, C);
      const testEq = computeAcidEquilibrium(params.acidType ?? 1, C);

      // Update reference HCl station
      const refCol = acidPhColor(refEq.pH);
      refStation.liqMat.color.copy(refCol);
      refStation.meniscusMat.uniforms.uTime.value = elapsed;
      refStation.meniscusMat.uniforms.uShallowColor.value.copy(refCol);
      refStation.meniscusMat.uniforms.uDeepColor.value.copy(refCol);
      refStation.meter.setDisplay(refEq.pH, 100.0, '#fb7185');
      updateMolecularPairs(refStation.pairs, 1.0, elapsed);

      // Update selected acid station
      const testCol = acidPhColor(testEq.pH);
      const testAccent = testEq.isTotal ? '#fb7185' : testEq.type === 2 ? '#38bdf8' : '#34d399';
      testStation.liqMat.color.copy(testCol);
      testStation.meniscusMat.uniforms.uTime.value = elapsed;
      testStation.meniscusMat.uniforms.uShallowColor.value.copy(testCol);
      testStation.meniscusMat.uniforms.uDeepColor.value.copy(testCol);
      testStation.meter.setDisplay(testEq.pH, testEq.tauPct, testAccent);
      updateMolecularPairs(testStation.pairs, testEq.tau, elapsed);

      const inGoal = isReal && testEq.type === 1 && testEq.tauPct >= 8.0;
      lblRef.setText(`HCl : pH ${refEq.pH.toFixed(2)} · τ = 100 % (Totale)`, '#fb7185');
      lblTest.setText(
        `${testEq.formula} : pH ${testEq.pH.toFixed(2)} · τ = ${testEq.tauPct.toFixed(1)} % (${testEq.isTotal ? 'Totale' : 'Limitée'})`,
        testAccent
      );
      lblCenter.setText(
        inGoal
          ? `OSTWALD VALIDÉ ! CH₃COOH · τ = ${testEq.tauPct.toFixed(1)} %`
          : `C = ${C.toFixed(3)} mol/L · Dissociés : ${Math.round(testEq.tau * 24)}/24`,
        inGoal ? '#4ade80' : '#38bdf8'
      );
    },
    dispose: () => {
      textures.forEach((t) => t.dispose());
      disposeScene(scene);
    },
  };
}
