/**
 * CODATA 2018 / SI Fundamental Physical Constants
 * Used across both numerical computations and real-time 3D physics integration.
 */
export const SI = {
  /** Standard Earth gravity (m·s⁻²) */
  g_EARTH: 9.81,
  /** Moon surface gravity (m·s⁻²) */
  g_MOON: 1.62,
  /** Mars surface gravity (m·s⁻²) */
  g_MARS: 3.72,
  /** Universal gravitational constant (m³·kg⁻¹·s⁻²) */
  G: 6.6743e-11,
  /** Earth standard gravitational parameter GM_T (m³·s⁻²) */
  GM_EARTH: 3.986004418e14,
  /** Mean Earth radius (m) */
  R_EARTH: 6.371e6,
  /** Speed of light in vacuum (m·s⁻¹) */
  c: 2.99792458e8,
  /** Vacuum magnetic permeability μ₀ (T·m·A⁻¹) */
  MU_0: 4 * Math.PI * 1e-7,
  /** Faraday constant F (C·mol⁻¹) */
  FARADAY: 96500,
  /** Ideal gas constant R (J·mol⁻¹·K⁻¹) */
  R_GAS: 8.314462618,
  /** Boltzmann constant k_B (J·K⁻¹) */
  K_B: 1.380649e-23,
  /** Avogadro constant N_A (mol⁻¹) */
  N_A: 6.02214076e23,
  /** Standard atmospheric pressure (Pa) */
  P_ATM: 101325,
} as const;
