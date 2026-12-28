/**
 * Classical 4th-Order Runge-Kutta (RK4) Numerical ODE Integrator.
 * Solves any coupled first-order differential system: dy/dt = f(y, t).
 */
export type DerivativeFn = (state: readonly number[], t: number) => number[];

/** Advance state vector by one RK4 step of size dt */
export function rk4Step(
  state: readonly number[],
  t: number,
  dt: number,
  derivs: DerivativeFn
): number[] {
  const n = state.length;
  const k1 = derivs(state, t);

  const s2 = new Array<number>(n);
  for (let i = 0; i < n; i++) s2[i] = state[i] + 0.5 * dt * k1[i];
  const k2 = derivs(s2, t + 0.5 * dt);

  const s3 = new Array<number>(n);
  for (let i = 0; i < n; i++) s3[i] = state[i] + 0.5 * dt * k2[i];
  const k3 = derivs(s3, t + 0.5 * dt);

  const s4 = new Array<number>(n);
  for (let i = 0; i < n; i++) s4[i] = state[i] + dt * k3[i];
  const k4 = derivs(s4, t + dt);

  const next = new Array<number>(n);
  for (let i = 0; i < n; i++) {
    next[i] = state[i] + (dt / 6) * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]);
  }
  return next;
}

/** Sub-stepped RK4 integrator for stiff or fast dynamics */
export function rk4Advance(
  state: readonly number[],
  t: number,
  dt: number,
  substeps: number,
  derivs: DerivativeFn
): number[] {
  let curr = state.slice();
  const h = dt / Math.max(1, substeps);
  let tc = t;
  for (let s = 0; s < substeps; s++) {
    curr = rk4Step(curr, tc, h, derivs);
    tc += h;
  }
  return curr;
}
