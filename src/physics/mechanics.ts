import { rk4Advance } from './odeSolver';

/**
 * Real-time RK4 & Symplectic Velocity-Verlet Classical Mechanics Solvers.
 */

/** Nonlinear Simple Pendulum: d²θ/dt² + (g/L) * sin(θ) = 0 */
export function stepSimplePendulum(
  theta: number,
  omega: number,
  L: number,
  g: number,
  dt: number
): { theta: number; omega: number } {
  const gOverL = g / Math.max(L, 0.05);
  const [nextTh, nextW] = rk4Advance([theta, omega], 0, dt, 4, ([th, w]) => [
    w,
    -gOverL * Math.sin(th),
  ]);
  return { theta: nextTh, omega: nextW };
}

/** Damped Harmonic Oscillator (Elastic Pendulum): m*ẍ + b*ẋ + k*x = 0 */
export function stepElasticPendulum(
  x: number,
  v: number,
  m: number,
  k: number,
  b: number,
  dt: number
): { x: number; v: number; Ec: number; Epe: number; Em: number } {
  const safeM = Math.max(m, 0.05);
  const [nextX, nextV] = rk4Advance([x, v], 0, dt, 4, ([pos, vel]) => [
    vel,
    (-k * pos - b * vel) / safeM,
  ]);
  const Ec = 0.5 * safeM * nextV * nextV;
  const Epe = 0.5 * k * nextX * nextX;
  return { x: nextX, v: nextV, Ec, Epe, Em: Ec + Epe };
}

/** Vertical Fall with Stokes Fluid Drag & Buoyancy: m*dv/dt = m*gEff - k*v */
export function stepVerticalFall(
  y: number,
  v: number,
  m: number,
  k: number,
  gEff: number,
  dt: number
): { y: number; v: number } {
  const safeM = Math.max(m, 0.01);
  const [nextY, nextV] = rk4Advance([y, v], 0, dt, 4, ([, vel]) => [
    vel,
    gEff - (k / safeM) * vel,
  ]);
  return { y: nextY, v: nextV };
}

/** 2D Projectile RK4 Solver with optional quadratic air drag + elastic floor/rim collision */
export function stepProjectileRK4(
  x: number,
  y: number,
  vx: number,
  vy: number,
  g: number,
  dt: number,
  dragCoeff = 0
): { x: number; y: number; vx: number; vy: number } {
  const [nx, ny, nvx, nvy] = rk4Advance([x, y, vx, vy], 0, dt, 4, ([, , curVx, curVy]) => {
    const speed = Math.hypot(curVx, curVy);
    return [curVx, curVy, -dragCoeff * speed * curVx, -g - dragCoeff * speed * curVy];
  });
  return { x: nx, y: ny, vx: nvx, vy: nvy };
}

/** Inclined Plane Newton's 2nd Law RK4: ds/dt = v, dv/dt = max(0, g*(sin α - μ*cos α)) */
export function stepInclinedPlaneRK4(
  s: number,
  v: number,
  angleDeg: number,
  mu: number,
  g: number,
  dt: number
): { s: number; v: number; a: number } {
  const rad = (angleDeg * Math.PI) / 180;
  const aNet = Math.max(0, g * (Math.sin(rad) - mu * Math.cos(rad)));
  const [ns, nv] = rk4Advance([s, v], 0, dt, 4, ([, vel]) => [vel, aNet]);
  return { s: ns, v: nv, a: aNet };
}

/** Symplectic Velocity-Verlet 2-Body Kepler Orbital Integrator: a = -GM * r / |r|³ */
export function stepKeplerVerlet(
  rx: number,
  rz: number,
  vx: number,
  vz: number,
  GM: number,
  dt: number
): { rx: number; rz: number; vx: number; vz: number; r: number; speed: number } {
  const accel = (px: number, pz: number) => {
    const r2 = px * px + pz * pz;
    const r = Math.sqrt(Math.max(r2, 1e-6));
    const fac = -GM / (r2 * r);
    return [fac * px, fac * pz];
  };
  const [ax0, az0] = accel(rx, rz);
  const nrx = rx + vx * dt + 0.5 * ax0 * dt * dt;
  const nrz = rz + vz * dt + 0.5 * az0 * dt * dt;
  const [ax1, az1] = accel(nrx, nrz);
  const nvx = vx + 0.5 * (ax0 + ax1) * dt;
  const nvz = vz + 0.5 * (az0 + az1) * dt;
  return {
    rx: nrx,
    rz: nrz,
    vx: nvx,
    vz: nvz,
    r: Math.hypot(nrx, nrz),
    speed: Math.hypot(nvx, nvz),
  };
}
