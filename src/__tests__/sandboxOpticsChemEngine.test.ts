import { describe, expect, it } from 'vitest';
import {
  CHEM_REAGENTS,
  solveChemistrySandbox,
  solveOpticsSandbox,
} from '../data/sandboxOpticsChemEngine';

describe('solveOpticsSandbox (Descartes Thin-Lens Engine)', () => {
  it('computes a real, inverted, same-size image for a converging lens at 2f (OA = -30, f\' = +15)', () => {
    const res = solveOpticsSandbox({
      objectX: 10,
      objectHeight: 4,
      lensX: 40,
      focalLengthCm: 15,
      screenX: 70,
    });

    expect(res.lensType).toBe('converging');
    expect(res.oaCm).toBe(-30);
    expect(res.oaPrimeCm).toBeCloseTo(30, 1);
    expect(res.imageX).toBeCloseTo(70, 1);
    expect(res.magnification).toBeCloseTo(-1, 2);
    expect(res.imageHeight).toBeCloseTo(-4, 1);
    expect(res.imageKind).toBe('real');
    expect(res.orientation).toBe('inverted');
    expect(res.sharpOnScreen).toBe(true);
    expect(res.rays.length).toBe(3);
  });

  it('detects when screen is out of focus for a real image', () => {
    const res = solveOpticsSandbox({
      objectX: 10,
      objectHeight: 3,
      lensX: 40,
      focalLengthCm: 15,
      screenX: 90,
    });

    expect(res.imageKind).toBe('real');
    expect(res.sharpOnScreen).toBe(false);
    expect(res.screenErrorCm).toBeCloseTo(20, 1);
  });

  it('computes a virtual, upright, magnified image when object is between F and O (loupe)', () => {
    const res = solveOpticsSandbox({
      objectX: 30,
      objectHeight: 2,
      lensX: 40,
      focalLengthCm: 15,
      screenX: 80,
    });

    expect(res.oaCm).toBe(-10);
    expect(res.oaPrimeCm).toBeCloseTo(-30, 1);
    expect(res.imageX).toBeCloseTo(10, 1);
    expect(res.magnification).toBeCloseTo(3, 2);
    expect(res.imageKind).toBe('virtual');
    expect(res.orientation).toBe('upright');
    expect(res.sharpOnScreen).toBe(false);
  });

  it('detects image at infinity when object is placed exactly at object focus F', () => {
    const res = solveOpticsSandbox({
      objectX: 25,
      objectHeight: 3,
      lensX: 40,
      focalLengthCm: 15,
      screenX: 80,
    });

    expect(res.imageKind).toBe('at-infinity');
    expect(res.imageX).toBeNull();
    expect(res.oaPrimeCm).toBeNull();
    expect(res.magnification).toBeNull();
    expect(res.sharpOnScreen).toBe(false);
  });

  it('computes a virtual, upright, reduced image for a diverging lens (f\' = -15)', () => {
    const res = solveOpticsSandbox({
      objectX: 10,
      objectHeight: 6,
      lensX: 40,
      focalLengthCm: -15,
      screenX: 80,
    });

    expect(res.lensType).toBe('diverging');
    expect(res.oaCm).toBe(-30);
    expect(res.oaPrimeCm).toBeCloseTo(-10, 1);
    expect(res.imageX).toBeCloseTo(30, 1);
    expect(res.magnification).toBeCloseTo(0.33, 2);
    expect(res.imageHeight).toBeCloseTo(2, 1);
    expect(res.imageKind).toBe('virtual');
    expect(res.orientation).toBe('upright');
    expect(res.sharpOnScreen).toBe(false);
  });
});

describe('solveChemistrySandbox (Beaker Mixer, pH, Reactions & BBT)', () => {
  it('exposes 10 authentic Moroccan lab reagents', () => {
    expect(CHEM_REAGENTS).toHaveLength(10);
    const ids = CHEM_REAGENTS.map((r) => r.id);
    expect(ids).toEqual(
      expect.arrayContaining([
        'hcl',
        'naoh',
        'ch3cooh',
        'h2o',
        'cuso4',
        'fecl3',
        'agno3',
        'nacl',
        'caco3',
        'bbt',
      ]),
    );
  });

  it('computes exact pH for strong acid, strong base, weak acid, and exact neutralization', () => {
    const strongAcid = solveChemistrySandbox({ hcl: 20 });
    expect(strongAcid.pH).toBeCloseTo(1.0, 1);

    const strongBase = solveChemistrySandbox({ naoh: 20 });
    expect(strongBase.pH).toBeCloseTo(13.0, 1);

    const weakAcid = solveChemistrySandbox({ ch3cooh: 20 });
    expect(weakAcid.pH).toBeGreaterThan(2.5);
    expect(weakAcid.pH).toBeLessThan(3.2);

    const neutral = solveChemistrySandbox({ hcl: 20, naoh: 20 });
    expect(neutral.pH).toBeCloseTo(7.0, 1);
    expect(neutral.deltaTempC).toBeGreaterThan(0);
    expect(neutral.reactions.some((r) => r.id === 'neutralization')).toBe(true);
  });

  it('detects Cu(OH)2 blue gelatinous precipitate', () => {
    const res = solveChemistrySandbox({ cuso4: 10, naoh: 10 });
    const rx = res.reactions.find((r) => r.id === 'cu-oh');
    expect(rx).toBeDefined();
    expect(rx?.equation).toBe('Cu²⁺ + 2 HO⁻ → Cu(OH)₂(s)');
    expect(res.precipitateColors).toContain('#2563eb');
  });

  it('detects Fe(OH)3 rust precipitate', () => {
    const res = solveChemistrySandbox({ fecl3: 10, naoh: 10 });
    const rx = res.reactions.find((r) => r.id === 'fe-oh');
    expect(rx).toBeDefined();
    expect(rx?.equation).toBe('Fe³⁺ + 3 HO⁻ → Fe(OH)₃(s)');
    expect(res.precipitateColors).toContain('#b45309');
  });

  it('detects AgCl white precipitate', () => {
    const res = solveChemistrySandbox({ agno3: 10, nacl: 10 });
    const rx = res.reactions.find((r) => r.id === 'ag-cl');
    expect(rx).toBeDefined();
    expect(rx?.equation).toBe('Ag⁺ + Cl⁻ → AgCl(s)');
    expect(res.precipitateColors).toContain('#f8fafc');
  });

  it('detects CaCO3 + acid CO2 effervescence gas', () => {
    const res = solveChemistrySandbox({ caco3: 5, hcl: 20 });
    const rx = res.reactions.find((r) => r.id === 'caco3-acid');
    expect(rx).toBeDefined();
    expect(rx?.equation).toBe('CaCO₃(s) + 2 H⁺ → Ca²⁺ + CO₂(g)↑ + H₂O');
    expect(res.hasBubbles).toBe(true);
  });

  it('shifts BBT indicator color: yellow (<6), green (6..7.6), blue (>7.6)', () => {
    const acidic = solveChemistrySandbox({ hcl: 10, bbt: 2 });
    expect(acidic.solutionColorHex).toBe('#facc15');

    const neutral = solveChemistrySandbox({ h2o: 20, bbt: 2 });
    expect(neutral.solutionColorHex).toBe('#22c55e');

    const basic = solveChemistrySandbox({ naoh: 10, bbt: 2 });
    expect(basic.solutionColorHex).toBe('#2563eb');
  });
});
