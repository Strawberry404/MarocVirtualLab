import { rk4Advance } from './odeSolver';

/**
 * Real-time RK4 Electromagnetism & Circuit Differential Equation Solvers.
 */

/**
 * Series RLC / RC / RL ODE:
 *   dq/dt = i
 *   di/dt = (E_source - R_total * i - q / C) / L
 * For pure RC (L -> 0): duC/dt = (E_source - uC) / (R * C)
 * For pure RL (C -> ∞): di/dt  = (E_source - (R + r) * i) / L
 */
export function stepRC(uC: number, E: number, R: number, C: number, isCharge: boolean, dt: number): number {
  const tau = Math.max(R * C, 1e-6);
  const Esrc = isCharge ? E : 0;
  const [nextUC] = rk4Advance([uC], 0, dt, 4, ([u]) => [(Esrc - u) / tau]);
  return nextUC;
}

export function stepRL(i: number, E: number, Rtot: number, L: number, dt: number): number {
  const safeL = Math.max(L, 1e-5);
  const [nextI] = rk4Advance([i], 0, dt, 4, ([curr]) => [(E - Rtot * curr) / safeL]);
  return nextI;
}

export function stepRLC(
  uC: number,
  i: number,
  Rt: number,
  L: number,
  C: number,
  dt: number
): { uC: number; i: number } {
  const safeL = Math.max(L, 1e-5);
  const safeC = Math.max(C, 1e-9);
  const [nextUC, nextI] = rk4Advance([uC, i], 0, dt, 8, ([u, curr]) => [
    curr / safeC,
    -(Rt * curr + u) / safeL,
  ]);
  return { uC: nextUC, i: nextI };
}

/**
 * Laplace Rail Newton's 2nd Law ODE:
 *   dx/dt = v
 *   dv/dt = (I * L * B(x) - friction * v) / m
 * where B(x) is the spatial magnetic field profile inside the U-magnet gap [xCenter - halfGap, xCenter + halfGap].
 */
export function stepLaplaceRail(
  x: number,
  v: number,
  params: {
    I: number;
    L_m: number;
    B_T: number;
    mass_kg: number;
    friction: number;
    gapCenter: number;
    gapHalfWidth: number;
  },
  dt: number
): { x: number; v: number; forceN: number; inField: boolean } {
  const fieldProfile = (pos: number) => {
    const dist = Math.abs(pos - params.gapCenter);
    if (dist <= params.gapHalfWidth) return params.B_T;
    // Smooth fringe field decay over 0.15 m outside pole edges
    const edge = dist - params.gapHalfWidth;
    return edge < 0.15 ? params.B_T * Math.exp(-edge * 18) : 0;
  };

  const [nextX, nextV] = rk4Advance([x, v], 0, dt, 4, ([pos, vel]) => {
    const B = fieldProfile(pos);
    const fLaplace = params.I * params.L_m * B;
    const fDrag = -params.friction * vel;
    return [vel, (fLaplace + fDrag) / Math.max(params.mass_kg, 1e-4)];
  });

  const Bnow = fieldProfile(nextX);
  return {
    x: nextX,
    v: nextV,
    forceN: params.I * params.L_m * Bnow,
    inField: Math.abs(nextX - params.gapCenter) <= params.gapHalfWidth + 0.05,
  };
}
