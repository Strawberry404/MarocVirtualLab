import { describe, expect, it } from 'vitest';
import {
  SANDBOX_CATALOG,
  SANDBOX_PRESETS,
  SandboxNode,
  SandboxWire,
  solveSandboxCircuit,
} from '../data/assemblyEngine';

describe('Free-Build Electrical Sandbox Engine (assemblyEngine)', () => {
  it('returns empty status when bench has no components', () => {
    const res = solveSandboxCircuit([], []);
    expect(res.status).toBe('empty');
    expect(res.currentA).toBe(0);
    expect(res.powerW).toBe(0);
    expect(res.activeNodeIds).toEqual([]);
  });

  it('returns no-generator status when no generator is placed', () => {
    const nodes: SandboxNode[] = [
      { id: 'r1', type: 'resistor', label: 'R1', value: 100, unit: 'Ω', x: 30, y: 50 },
      { id: 'l1', type: 'lamp', label: 'L1', value: 24, unit: 'Ω', x: 70, y: 50 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'r1', toId: 'l1', color: 'red' },
      { id: 'w2', fromId: 'l1', toId: 'r1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('no-generator');
    expect(res.currentA).toBe(0);
    expect(res.warnings.length).toBeGreaterThan(0);
  });

  it('returns open-circuit when switch in loop is open', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'k1', type: 'switch', label: 'K', value: 0, unit: '', x: 50, y: 20, closed: false },
      { id: 'r1', type: 'resistor', label: 'R', value: 100, unit: 'Ω', x: 80, y: 50 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'k1', color: 'red' },
      { id: 'w2', fromId: 'k1', toId: 'r1', color: 'red' },
      { id: 'w3', fromId: 'r1', toId: 'g1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('open-circuit');
    expect(res.currentA).toBe(0);
    expect(res.lampBrightness).toBe(0);
    expect(res.warnings.length).toBeGreaterThan(0);
  });

  it('detects short-circuit when generator + closed switch only form a loop', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'k1', type: 'switch', label: 'K', value: 0, unit: '', x: 80, y: 50, closed: true },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'k1', color: 'red' },
      { id: 'w2', fromId: 'k1', toId: 'g1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('short-circuit');
    expect(res.equivalentResistanceOhm).toBe(0);
    expect(res.warnings.length).toBeGreaterThan(0);
    expect(res.warnings[0].fr.toLowerCase()).toContain('court-circuit');
  });

  it('computes exact Ohm law values for E=12V, R=100Ω (I=0.12A, P=1.44W)', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'r1', type: 'resistor', label: 'R', value: 100, unit: 'Ω', x: 80, y: 50 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'r1', color: 'red' },
      { id: 'w2', fromId: 'r1', toId: 'g1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('closed-dc');
    expect(res.voltageV).toBeCloseTo(12, 6);
    expect(res.equivalentResistanceOhm).toBeCloseTo(100, 6);
    expect(res.currentA).toBeCloseTo(0.12, 6);
    expect(res.powerW).toBeCloseTo(1.44, 6);
    expect(res.tauSeconds).toBeNull();
    expect(res.f0Hz).toBeNull();
    expect(res.activeNodeIds).toEqual(expect.arrayContaining(['g1', 'r1']));
  });

  it('solves series resistors + lamp and computes lamp brightness', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 15, y: 50 },
      { id: 'r1', type: 'resistor', label: 'R1', value: 100, unit: 'Ω', x: 40, y: 20 },
      { id: 'r2', type: 'resistor', label: 'R2', value: 50, unit: 'Ω', x: 65, y: 20 },
      { id: 'l1', type: 'lamp', label: 'L1', value: 24, unit: 'Ω', x: 85, y: 50 },
      { id: 'v1', type: 'voltmeter', label: 'V', value: 0, unit: 'V', x: 50, y: 85 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'r1', color: 'red' },
      { id: 'w2', fromId: 'r1', toId: 'r2', color: 'red' },
      { id: 'w3', fromId: 'r2', toId: 'l1', color: 'blue' },
      { id: 'w4', fromId: 'l1', toId: 'g1', color: 'black' },
      // Voltmeter wired in parallel across the lamp (ideal R_V -> infinity, excluded from series)
      { id: 'w5', fromId: 'r2', toId: 'v1', color: 'blue' },
      { id: 'w6', fromId: 'l1', toId: 'v1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('closed-dc');
    expect(res.equivalentResistanceOhm).toBeCloseTo(174, 6);
    expect(res.currentA).toBeCloseTo(12 / 174, 6);
    expect(res.powerW).toBeCloseTo(12 * (12 / 174), 6);
    expect(res.lampBrightness).toBeGreaterThan(0);
    expect(res.lampBrightness).toBeLessThanOrEqual(1);
    expect(res.activeNodeIds).not.toContain('v1');
  });

  it('excludes ideal voltmeter placed in series and reports open-circuit with warning', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'v1', type: 'voltmeter', label: 'V', value: 0, unit: 'V', x: 50, y: 20 },
      { id: 'r1', type: 'resistor', label: 'R', value: 100, unit: 'Ω', x: 80, y: 50 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'v1', color: 'red' },
      { id: 'w2', fromId: 'v1', toId: 'r1', color: 'red' },
      { id: 'w3', fromId: 'r1', toId: 'g1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('open-circuit');
    expect(res.warnings.length).toBeGreaterThan(0);
  });

  it('computes RC time constant tau = 0.1 s for R=1000Ω, C=100µF', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'r1', type: 'resistor', label: 'R', value: 1000, unit: 'Ω', x: 50, y: 20 },
      { id: 'c1', type: 'capacitor', label: 'C', value: 100, unit: 'µF', x: 80, y: 50 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'r1', color: 'red' },
      { id: 'w2', fromId: 'r1', toId: 'c1', color: 'blue' },
      { id: 'w3', fromId: 'c1', toId: 'g1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('rc-transient');
    expect(res.tauSeconds).not.toBeNull();
    expect(res.tauSeconds!).toBeCloseTo(0.1, 6);
    expect(res.f0Hz).toBeNull();
  });

  it('computes RL time constant tau = 0.01 s for R=50Ω, L=0.5H', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'r1', type: 'resistor', label: 'R', value: 50, unit: 'Ω', x: 50, y: 20 },
      { id: 'l1', type: 'inductor', label: 'L', value: 0.5, unit: 'H', x: 80, y: 50 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'r1', color: 'red' },
      { id: 'w2', fromId: 'r1', toId: 'l1', color: 'blue' },
      { id: 'w3', fromId: 'l1', toId: 'g1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    expect(res.status).toBe('rl-transient');
    expect(res.tauSeconds).not.toBeNull();
    expect(res.tauSeconds!).toBeCloseTo(0.01, 6);
    expect(res.f0Hz).toBeNull();
  });

  it('computes RLC resonant frequency f0 ≈ 159.15 Hz for L=0.1H, C=10µF', () => {
    const nodes: SandboxNode[] = [
      { id: 'g1', type: 'generator', label: 'E', value: 12, unit: 'V', x: 20, y: 50 },
      { id: 'r1', type: 'resistor', label: 'R', value: 50, unit: 'Ω', x: 40, y: 20 },
      { id: 'l1', type: 'inductor', label: 'L', value: 0.1, unit: 'H', x: 70, y: 20 },
      { id: 'c1', type: 'capacitor', label: 'C', value: 10, unit: 'µF', x: 80, y: 70 },
    ];
    const wires: SandboxWire[] = [
      { id: 'w1', fromId: 'g1', toId: 'r1', color: 'red' },
      { id: 'w2', fromId: 'r1', toId: 'l1', color: 'red' },
      { id: 'w3', fromId: 'l1', toId: 'c1', color: 'blue' },
      { id: 'w4', fromId: 'c1', toId: 'g1', color: 'black' },
    ];
    const res = solveSandboxCircuit(nodes, wires);
    const expectedF0 = 1 / (2 * Math.PI * Math.sqrt(0.1 * 10e-6));
    expect(res.status).toBe('rlc-oscillator');
    expect(res.f0Hz).not.toBeNull();
    expect(res.f0Hz!).toBeCloseTo(expectedF0, 4);
    expect(res.f0Hz!).toBeCloseTo(159.1549, 3);
  });

  it('exports complete bilingual SANDBOX_CATALOG and valid SANDBOX_PRESETS', () => {
    expect(SANDBOX_CATALOG).toHaveLength(8);
    for (const item of SANDBOX_CATALOG) {
      expect(item.name.fr.length).toBeGreaterThan(0);
      expect(item.name.ar.length).toBeGreaterThan(0);
    }

    expect(SANDBOX_PRESETS).toHaveLength(3);
    const statuses = SANDBOX_PRESETS.map((p) => solveSandboxCircuit(p.nodes, p.wires).status);
    expect(statuses).toEqual(['closed-dc', 'rc-transient', 'rlc-oscillator']);
  });
});
