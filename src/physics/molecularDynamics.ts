/**
 * Real-time 3D Molecular Dynamics Engine for States of Matter:
 * - Velocity-Verlet symplectic integrator
 * - Softened Lennard-Jones (12-6) intermolecular attraction/repulsion
 * - Gravity + cylindrical beaker containment + Berendsen temperature thermostat
 */
export interface MDParticle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  ax: number;
  ay: number;
  az: number;
}

export interface MDConfig {
  radius: number;
  yMin: number;
  yMax: number;
  sigma: number;
  epsilon: number;
}

export class MolecularDynamicsSystem {
  particles: MDParticle[] = [];
  private cfg: MDConfig;

  constructor(count: number, cfg: MDConfig) {
    this.cfg = cfg;
    // Initialize on a compact FCC-like lattice inside the beaker
    const cols = 4;
    const rows = 4;
    for (let i = 0; i < count; i++) {
      const ix = i % cols;
      const iz = Math.floor(i / cols) % rows;
      const iy = Math.floor(i / (cols * rows));
      const spacing = cfg.sigma * 1.12;
      this.particles.push({
        x: (ix - 1.5) * spacing + (Math.random() - 0.5) * 0.05,
        y: cfg.yMin + 0.12 + iy * spacing,
        z: (iz - 1.5) * spacing + (Math.random() - 0.5) * 0.05,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        vz: (Math.random() - 0.5) * 0.4,
        ax: 0,
        ay: 0,
        az: 0,
      });
    }
    this.computeAccelerations(25);
  }

  /** Compute Lennard-Jones 12-6 pairwise forces + gravity */
  private computeAccelerations(tempC: number) {
    const n = this.particles.length;
    const sig = this.cfg.sigma;
    // Stronger cohesive well in solid/liquid, weaker effective cohesion in superheated gas
    const eps = tempC >= 100 ? this.cfg.epsilon * 0.15 : this.cfg.epsilon;
    const grav = tempC >= 100 ? -0.35 : -3.2;
    const rCut2 = (sig * 2.4) ** 2;
    const rMin2 = (sig * 0.82) ** 2;

    for (let i = 0; i < n; i++) {
      this.particles[i].ax = 0;
      this.particles[i].ay = grav;
      this.particles[i].az = 0;
    }

    for (let i = 0; i < n; i++) {
      const pi = this.particles[i];
      for (let j = i + 1; j < n; j++) {
        const pj = this.particles[j];
        const dx = pi.x - pj.x;
        const dy = pi.y - pj.y;
        const dz = pi.z - pj.z;
        let r2 = dx * dx + dy * dy + dz * dz;
        if (r2 > rCut2 || r2 < 1e-8) continue;
        if (r2 < rMin2) r2 = rMin2;

        const invR2 = 1 / r2;
        const sr2 = (sig * sig) * invR2;
        const sr6 = sr2 * sr2 * sr2;
        const sr12 = sr6 * sr6;
        // F = 24 * eps * (2 * sr12 - sr6) / r^2
        const fScalar = Math.max(-35, Math.min(35, 24 * eps * (2 * sr12 - sr6) * invR2));
        const fx = fScalar * dx;
        const fy = fScalar * dy;
        const fz = fScalar * dz;

        pi.ax += fx;
        pi.ay += fy;
        pi.az += fz;
        pj.ax -= fx;
        pj.ay -= fy;
        pj.az -= fz;
      }
    }
  }

  /** Velocity-Verlet step with Berendsen thermostat targeting physical Kelvin temperature */
  step(dt: number, tempC: number) {
    const h = Math.min(dt, 0.016);
    const n = this.particles.length;

    // 1. Half-kick velocity + full position drift
    for (let i = 0; i < n; i++) {
      const p = this.particles[i];
      p.vx += 0.5 * h * p.ax;
      p.vy += 0.5 * h * p.ay;
      p.vz += 0.5 * h * p.az;
      p.x += h * p.vx;
      p.y += h * p.vy;
      p.z += h * p.vz;

      // Cylindrical beaker wall collisions (elastic)
      if (p.y < this.cfg.yMin) {
        p.y = this.cfg.yMin;
        p.vy = Math.abs(p.vy) * 0.85;
      } else if (p.y > this.cfg.yMax) {
        p.y = this.cfg.yMax;
        p.vy = -Math.abs(p.vy) * 0.85;
      }
      const rHoriz = Math.hypot(p.x, p.z);
      if (rHoriz > this.cfg.radius) {
        const nx = p.x / rHoriz;
        const nz = p.z / rHoriz;
        p.x = nx * this.cfg.radius;
        p.z = nz * this.cfg.radius;
        const dot = p.vx * nx + p.vz * nz;
        if (dot > 0) {
          p.vx -= 1.85 * dot * nx;
          p.vz -= 1.85 * dot * nz;
        }
      }
    }

    // 2. Recompute Lennard-Jones forces at new positions
    this.computeAccelerations(tempC);

    // 3. Second half-kick velocity + kinetic energy measurement
    let keSum = 0;
    for (let i = 0; i < n; i++) {
      const p = this.particles[i];
      p.vx += 0.5 * h * p.ax;
      p.vy += 0.5 * h * p.ay;
      p.vz += 0.5 * h * p.az;
      keSum += 0.5 * (p.vx * p.vx + p.vy * p.vy + p.vz * p.vz);
    }

    // 4. Berendsen Thermostat: target mean kinetic energy proportional to T(K) and phase
    const targetKePerParticle =
      tempC < 0
        ? 0.04 + ((tempC + 20) / 20) * 0.05
        : tempC < 100
          ? 0.45 + (tempC / 100) * 0.85
          : 2.6 + ((tempC - 100) / 20) * 1.1;

    const currentKePerParticle = Math.max(keSum / n, 1e-4);
    const lambda = Math.sqrt(1 + 0.18 * (targetKePerParticle / currentKePerParticle - 1));
    const clampedLambda = Math.max(0.75, Math.min(1.25, lambda));
    for (let i = 0; i < n; i++) {
      const p = this.particles[i];
      p.vx *= clampedLambda;
      p.vy *= clampedLambda;
      p.vz *= clampedLambda;
    }
  }

  /** Instantaneous mean kinetic energy (proportional to temperature) */
  getMeanKineticEnergy(): number {
    let sum = 0;
    for (const p of this.particles) {
      sum += 0.5 * (p.vx * p.vx + p.vy * p.vy + p.vz * p.vz);
    }
    return sum / Math.max(1, this.particles.length);
  }
}
