import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  computeMolarMass,
  convertSiUnit,
  PERIODIC_ELEMENTS,
  SI_CONVERSION_CATEGORIES,
} from '../data/periodicTableData';
import { PeriodicConverterModal } from '../components/PeriodicConverterModal';

describe('Interactive Periodic Table, Molar Mass Calculator & SI Unit Converter', () => {
  it('contains >= 44 unique elements with valid Z, molarMass > 0, and FR/AR names', () => {
    expect(PERIODIC_ELEMENTS.length).toBeGreaterThanOrEqual(44);

    const zSet = new Set<number>();
    const symbolSet = new Set<string>();

    for (const el of PERIODIC_ELEMENTS) {
      expect(el.z).toBeGreaterThanOrEqual(1);
      expect(Number.isInteger(el.z)).toBe(true);
      expect(zSet.has(el.z), `Duplicate atomic number Z=${el.z}`).toBe(false);
      zSet.add(el.z);

      expect(symbolSet.has(el.symbol), `Duplicate symbol "${el.symbol}"`).toBe(false);
      symbolSet.add(el.symbol);

      expect(el.molarMass).toBeGreaterThan(0);
      expect(el.name.fr.trim().length).toBeGreaterThan(0);
      expect(el.name.ar.trim().length).toBeGreaterThan(0);
      expect(el.electronConfig.trim().length).toBeGreaterThan(0);
      expect(el.period).toBeGreaterThanOrEqual(1);
      expect(el.group).toBeGreaterThanOrEqual(1);
      expect(el.group).toBeLessThanOrEqual(18);
    }

    // Complete Z = 1..36
    for (let z = 1; z <= 36; z++) {
      expect(zSet.has(z), `Missing Z=${z}`).toBe(true);
    }

    // Key lycée/bac elements
    for (const z of [47, 50, 53, 56, 78, 79, 80, 82, 88, 92]) {
      expect(zSet.has(z), `Missing key lycée/bac element Z=${z}`).toBe(true);
    }
  });

  it('computes accurate molar masses including parenthesized groups and rejects invalid formulas safely', () => {
    const h2o = computeMolarMass('H2O');
    expect(h2o.valid).toBe(true);
    expect(h2o.totalMass).toBeCloseTo(18.015, 2);
    expect(h2o.breakdown).toHaveLength(2);

    const h2so4 = computeMolarMass('H2SO4');
    expect(h2so4.valid).toBe(true);
    expect(h2so4.totalMass).toBeCloseTo(98.08, 1);

    const caoh2 = computeMolarMass('Ca(OH)2');
    expect(caoh2.valid).toBe(true);
    expect(caoh2.totalMass).toBeCloseTo(74.09, 2);

    const al2so43 = computeMolarMass('Al2(SO4)3');
    expect(al2so43.valid).toBe(true);
    expect(al2so43.totalMass).toBeCloseTo(342.15, 1);

    const ch3cooh = computeMolarMass('CH3COOH');
    expect(ch3cooh.valid).toBe(true);
    expect(ch3cooh.totalMass).toBeCloseTo(60.05, 2);

    const fe2o3 = computeMolarMass('Fe2O3');
    expect(fe2o3.valid).toBe(true);
    expect(fe2o3.totalMass).toBeCloseTo(159.69, 2);

    // Invalid formulas must return valid: false without throwing
    const invalidCases = ['', '   ', 'Zz2O', 'Ca(OH2', 'Ca(OH))2', '()', 'H0O', '123', 'H2@O'];
    for (const formula of invalidCases) {
      const res = computeMolarMass(formula);
      expect(res.valid, `Expected "${formula}" to be invalid`).toBe(false);
      expect(res.totalMass).toBe(0);
      expect(res.breakdown).toHaveLength(0);
      expect(res.error).toBeTruthy();
    }
  });

  it('performs exact SI conversions across all 7 categories', () => {
    expect(SI_CONVERSION_CATEGORIES).toHaveLength(7);

    // Length
    expect(convertSiUnit('length', 'km', 'm', 2.5)).toBeCloseTo(2500, 9);
    expect(convertSiUnit('length', 'nm', 'm', 500)).toBeCloseTo(5e-7, 15);

    // Mass
    expect(convertSiUnit('mass', 'kg', 'g', 1.2)).toBeCloseTo(1200, 9);
    expect(convertSiUnit('mass', 't', 'kg', 3)).toBeCloseTo(3000, 9);

    // Volume
    expect(convertSiUnit('volume', 'L', 'mL', 1)).toBeCloseTo(1000, 9);
    expect(convertSiUnit('volume', 'L', 'm³', 1)).toBeCloseTo(0.001, 12);
    expect(convertSiUnit('volume', 'dm³', 'cm³', 1)).toBeCloseTo(1000, 9);

    // Temperature
    expect(convertSiUnit('temperature', '°C', 'K', 0)).toBeCloseTo(273.15, 9);
    expect(convertSiUnit('temperature', 'K', '°C', 300)).toBeCloseTo(26.85, 9);

    // Pressure
    expect(convertSiUnit('pressure', 'atm', 'Pa', 1)).toBeCloseTo(101325, 9);
    expect(convertSiUnit('pressure', 'bar', 'hPa', 1)).toBeCloseTo(1000, 9);

    // Energy
    expect(convertSiUnit('energy', 'kWh', 'J', 1)).toBeCloseTo(3.6e6, 5);
    expect(convertSiUnit('energy', 'MeV', 'J', 1)).toBeCloseTo(1.602176634e-13, 22);

    // Frequency
    expect(convertSiUnit('frequency', 'GHz', 'MHz', 2.4)).toBeCloseTo(2400, 9);
    expect(convertSiUnit('frequency', 'kHz', 'Hz', 5)).toBeCloseTo(5000, 9);
  });

  it('renders PeriodicConverterModal via SSR in both FR (LTR) and AR (RTL)', () => {
    const htmlFr = renderToStaticMarkup(
      createElement(PeriodicConverterModal, {
        lang: 'fr',
        onClose: () => {},
      })
    );
    expect(htmlFr).toContain('dir="ltr"');
    expect(htmlFr).toContain('Tableau Périodique');
    expect(htmlFr).toContain('H2SO4');

    const htmlAr = renderToStaticMarkup(
      createElement(PeriodicConverterModal, {
        lang: 'ar',
        onClose: () => {},
      })
    );
    expect(htmlAr).toContain('dir="rtl"');
    expect(htmlAr).toContain('الجدول الدوري');
    expect(htmlAr).toContain('H2SO4');
  });
});
