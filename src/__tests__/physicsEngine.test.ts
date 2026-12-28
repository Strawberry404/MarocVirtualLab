import { describe, expect, it } from 'vitest';
import { stepLaplaceRail, stepRC, stepRL, stepRLC } from '../physics/electromagnetism';
import {
  stepElasticPendulum,
  stepInclinedPlaneRK4,
  stepKeplerVerlet,
  stepProjectileRK4,
  stepSimplePendulum,
  stepVerticalFall,
} from '../physics/mechanics';
import { MolecularDynamicsSystem } from '../physics/molecularDynamics';

describe('Moteur physique RK4 & Dynamique Moléculaire (src/physics/)', () => {
  it('RC RK4 correspond à la solution analytique exacte uC(t) = E(1 - e^-t/τ) à < 10⁻⁵ V', () => {
    const E = 10;
    const R = 1000;
    const C = 100e-6;
    const tau = R * C;
    let uC = 0;
    for (let i = 0; i < 100; i++) {
      uC = stepRC(uC, E, R, C, true, tau / 100);
    }
    const exact = E * (1 - Math.exp(-1));
    expect(Math.abs(uC - exact)).toBeLessThan(1e-5);
  });

  it('RL RK4 correspond à i(t) = (E/Rtot)(1 - e^-t/τ) à < 10⁻⁵ A', () => {
    const E = 10;
    const Rtot = 100;
    const L = 0.5;
    const tau = L / Rtot;
    let i = 0;
    for (let k = 0; k < 100; k++) {
      i = stepRL(i, E, Rtot, L, tau / 100);
    }
    const exact = (E / Rtot) * (1 - Math.exp(-1));
    expect(Math.abs(i - exact)).toBeLessThan(1e-5);
  });

  it('RLC idéal (Rt = 0) conserve l’énergie totale Ee + Em à < 10⁻⁵ J sur une période complète', () => {
    const L = 0.4;
    const C = 40e-6;
    const T0 = 2 * Math.PI * Math.sqrt(L * C);
    let uC = 8;
    let i = 0;
    const E0 = 0.5 * C * uC * uC;
    for (let k = 0; k < 200; k++) {
      const next = stepRLC(uC, i, 0, L, C, T0 / 200);
      uC = next.uC;
      i = next.i;
    }
    const E1 = 0.5 * C * uC * uC + 0.5 * L * i * i;
    expect(Math.abs(E1 - E0)).toBeLessThan(1e-5);
  });

  it('Pendule élastique sans frottement (b = 0) conserve l’énergie mécanique Em à < 10⁻⁵ J', () => {
    const m = 0.8;
    const k = 20;
    const T0 = 2 * Math.PI * Math.sqrt(m / k);
    let x = 0.4;
    let v = 0;
    const Em0 = 0.5 * k * x * x;
    let Em = Em0;
    for (let s = 0; s < 200; s++) {
      const next = stepElasticPendulum(x, v, m, k, 0, T0 / 200);
      x = next.x;
      v = next.v;
      Em = next.Em;
    }
    expect(Math.abs(Em - Em0)).toBeLessThan(1e-5);
  });

  it('Pendule simple non-linéaire RK4 conserve l’énergie mécanique aux grands angles (75°)', () => {
    const L = 1.5;
    const g = 9.81;
    let th = (75 * Math.PI) / 180;
    let w = 0;
    const E0 = g * L * (1 - Math.cos(th));
    for (let s = 0; s < 200; s++) {
      const next = stepSimplePendulum(th, w, L, g, 0.015);
      th = next.theta;
      w = next.omega;
    }
    const E1 = 0.5 * L * L * w * w + g * L * (1 - Math.cos(th));
    expect(Math.abs(E1 - E0)).toBeLessThan(1e-4);
  });

  it('Chute verticale Stokes RK4 converge vers la vitesse limite vlim = m·gEff/k', () => {
    const m = 0.1;
    const k = 0.2;
    const gEff = 9.81 * 0.88;
    let y = 0;
    let v = 0;
    for (let s = 0; s < 400; s++) {
      const next = stepVerticalFall(y, v, m, k, gEff, 0.01);
      y = next.y;
      v = next.v;
    }
    const vLim = (m * gEff) / k;
    expect(Math.abs(v - vLim)).toBeLessThan(0.01);
  });

  it('Rails de Laplace RK4 accélère selon a = I·L·B/m dans le champ et annule F hors champ', () => {
    const resIn = stepLaplaceRail(
      0.45,
      0,
      { I: 5, L_m: 0.15, B_T: 0.1, mass_kg: 0.05, friction: 0, gapCenter: 0.45, gapHalfWidth: 0.8 },
      0.1
    );
    expect(resIn.inField).toBe(true);
    expect(resIn.forceN).toBeCloseTo(0.075, 5);
    expect(resIn.v).toBeCloseTo((0.075 / 0.05) * 0.1, 4);

    const resOut = stepLaplaceRail(
      2.4,
      0.5,
      { I: 5, L_m: 0.15, B_T: 0.1, mass_kg: 0.05, friction: 0, gapCenter: 0.45, gapHalfWidth: 0.8 },
      0.1
    );
    expect(resOut.inField).toBe(false);
    expect(resOut.forceN).toBe(0);
  });

  it('Dynamique moléculaire Lennard-Jones (Verlet + thermostat) augmente Ec moyenne entre solide (-15°C), liquide (25°C) et gaz (115°C)', () => {
    const mdSolid = new MolecularDynamicsSystem(24, { radius: 1.0, yMin: 0.5, yMax: 2.5, sigma: 0.3, epsilon: 0.6 });
    const mdLiq = new MolecularDynamicsSystem(24, { radius: 1.0, yMin: 0.5, yMax: 2.5, sigma: 0.3, epsilon: 0.6 });
    const mdGas = new MolecularDynamicsSystem(24, { radius: 1.0, yMin: 0.5, yMax: 2.5, sigma: 0.3, epsilon: 0.6 });
    for (let s = 0; s < 60; s++) {
      mdSolid.step(0.015, -15);
      mdLiq.step(0.015, 25);
      mdGas.step(0.015, 115);
    }
    expect(mdSolid.getMeanKineticEnergy()).toBeLessThan(mdLiq.getMeanKineticEnergy());
    expect(mdLiq.getMeanKineticEnergy()).toBeLessThan(mdGas.getMeanKineticEnergy());
  });

  it('Projectile RK4 (stepProjectileRK4) retrouve la portée analytique xP = v0²·sin(2α)/g à < 0.02 m et décroît avec la traînée', () => {
    const v0 = 16;
    const alphaDeg = 45;
    const alphaRad = (alphaDeg * Math.PI) / 180;
    const g = 9.81;
    const dt = 0.005;

    const simulateRange = (dragCoeff: number): number => {
      let x = 0;
      let y = 0;
      let vx = v0 * Math.cos(alphaRad);
      let vy = v0 * Math.sin(alphaRad);

      for (let step = 0; step < 2000; step++) {
        const prevX = x;
        const prevY = y;
        const next = stepProjectileRK4(x, y, vx, vy, g, dt, dragCoeff);
        x = next.x;
        y = next.y;
        vx = next.vx;
        vy = next.vy;

        if (step > 0 && y <= 0) {
          const frac = prevY / (prevY - y);
          return prevX + (x - prevX) * frac;
        }
      }
      return x;
    };

    const xPAnalytical = (v0 * v0 * Math.sin(2 * alphaRad)) / g;
    const rangeNoDrag = simulateRange(0);
    const rangeWithDrag = simulateRange(0.02);

    expect(Math.abs(rangeNoDrag - xPAnalytical)).toBeLessThan(0.02);
    expect(rangeWithDrag).toBeLessThan(rangeNoDrag);
  });

  it('Plan incliné RK4 (stepInclinedPlaneRK4) vérifie le TEC ½·m·vB² = m·g·L·(sin α - μ·cos α) à < 10⁻³ J et l’immobilisation si μ > tan α', () => {
    const m = 1.5;
    const L = 2.0;
    const angleDeg = 30;
    const angleRad = (angleDeg * Math.PI) / 180;
    const mu = 0.15;
    const g = 9.81;

    const aExact = g * (Math.sin(angleRad) - mu * Math.cos(angleRad));
    const tB = Math.sqrt((2 * L) / aExact);
    const steps = 200;
    const dt = tB / steps;

    let s = 0;
    let v = 0;
    for (let i = 0; i < steps; i++) {
      const next = stepInclinedPlaneRK4(s, v, angleDeg, mu, g, dt);
      s = next.s;
      v = next.v;
    }

    const EcB = 0.5 * m * v * v;
    const workNet = m * g * L * (Math.sin(angleRad) - mu * Math.cos(angleRad));
    expect(Math.abs(s - L)).toBeLessThan(1e-6);
    expect(Math.abs(EcB - workNet)).toBeLessThan(1e-3);

    // Cas μ > tan(α) : le solide reste immobile (v = 0)
    const muStatic = Math.tan(angleRad) + 0.15;
    let sBlocked = 0;
    let vBlocked = 0;
    let aBlocked = 0;
    for (let i = 0; i < 50; i++) {
      const next = stepInclinedPlaneRK4(sBlocked, vBlocked, angleDeg, muStatic, g, 0.02);
      sBlocked = next.s;
      vBlocked = next.v;
      aBlocked = next.a;
    }
    expect(aBlocked).toBe(0);
    expect(vBlocked).toBe(0);
    expect(sBlocked).toBe(0);
  });

  it('Kepler Velocity-Verlet (stepKeplerVerlet) conserve le rayon orbital |r - 1| < 10⁻³ et le moment cinétique |x·vz - z·vx - 1| < 10⁻⁴ sur une orbite circulaire complète', () => {
    const GM = 1;
    const T = 2 * Math.PI;
    const steps = 600;
    const dt = T / steps;

    let rx = 1;
    let rz = 0;
    let vx = 0;
    let vz = 1;

    let maxRadiusErr = 0;
    let maxAngMomErr = 0;

    for (let i = 0; i < steps; i++) {
      const next = stepKeplerVerlet(rx, rz, vx, vz, GM, dt);
      rx = next.rx;
      rz = next.rz;
      vx = next.vx;
      vz = next.vz;

      const radiusErr = Math.abs(next.r - 1);
      const angMomErr = Math.abs(rx * vz - rz * vx - 1);
      if (radiusErr > maxRadiusErr) maxRadiusErr = radiusErr;
      if (angMomErr > maxAngMomErr) maxAngMomErr = angMomErr;
    }

    expect(maxRadiusErr).toBeLessThan(1e-3);
    expect(maxAngMomErr).toBeLessThan(1e-4);
  });
});
