import { describe, expect, it } from 'vitest';
import { ALL_LABS } from '../labs';
import { ALL_REAL_WORLD } from '../labs/pedagogyData';
import { LabDefinition, LabOutput } from '../types/lab';

function getLab(id: string): LabDefinition {
  const lab = ALL_LABS.find((l) => l.id === id);
  if (!lab) {
    throw new Error(`TP introuvable dans ALL_LABS : "${id}"`);
  }
  return lab;
}

function getOutput(outputs: LabOutput[], symbol: string): LabOutput {
  const out = outputs.find((o) => o.symbol === symbol);
  if (!out) {
    throw new Error(
      `Sortie "${symbol}" introuvable (disponibles : ${outputs.map((o) => o.symbol).join(', ')})`
    );
  }
  return out;
}

function getNum(outputs: LabOutput[], symbol: string): number {
  const raw = getOutput(outputs, symbol).value;
  const val = Number(raw);
  expect(Number.isFinite(val), `Sortie "${symbol}" non numérique : "${raw}"`).toBe(true);
  return val;
}

function expectRealWorldChallenge(id: string, solution: Record<string, number>) {
  const lab = getLab(id);
  const rw = ALL_REAL_WORLD[id];
  expect(rw, `ALL_REAL_WORLD["${id}"] manquant`).toBeDefined();
  expect(rw.checkGoal, `ALL_REAL_WORLD["${id}"].checkGoal manquant`).toBeDefined();

  // Vérifier que la solution respecte les bornes [min, max] et options du TP
  for (const p of lab.params) {
    expect(solution[p.key], `${id}: solution sans "${p.key}"`).toBeDefined();
    expect(solution[p.key]).toBeGreaterThanOrEqual(p.min);
    expect(solution[p.key]).toBeLessThanOrEqual(p.max);
    if (p.type === 'select' && p.options) {
      expect(p.options.map((o) => o.value)).toContain(solution[p.key]);
    }
  }

  // Preset initial : défi non résolu
  const initialRes = rw.checkGoal!(rw.presetParams);
  expect(initialRes.passed).toBe(false);

  // Solution numérique exacte : défi réussi
  const solvedRes = rw.checkGoal!(solution);
  expect(solvedRes.passed).toBe(true);
}

describe('1. [ohm-law] Loi d’Ohm & Circuit en courant continu', () => {
  const lab = getLab('ohm-law');

  it('Mode Labo : U=12V, R=220Ω → I≈54.5 mA, P≈0.655 W ; K ouvert → I=0.0 mA', () => {
    const closed = lab.compute({ U: 12, R: 220, closed: 1 }, 0);
    expect(getNum(closed.outputs, 'I')).toBeCloseTo(54.5, 1);
    expect(getNum(closed.outputs, 'P')).toBeCloseTo(0.655, 3);
    expect(getNum(closed.outputs, 'R')).toBe(220);

    const open = lab.compute({ U: 12, R: 220, closed: 0 }, 0);
    expect(getNum(open.outputs, 'I')).toBe(0);
    expect(getNum(open.outputs, 'P')).toBe(0);
  });

  it('Mode Application Réelle : protection LED 12V (I ∈ [18, 32] mA)', () => {
    // U=12V, R=480Ω → I = 25.0 mA
    expectRealWorldChallenge('ohm-law', { U: 12, R: 480, closed: 1 });
  });
});

describe('2. [dipole-rc] Dipôle RC — Charge et décharge', () => {
  const lab = getLab('dipole-rc');

  it('Mode Labo : E=10V, R=1000Ω, C=100µF → τ=0.100 s et uC(τ)≈6.32 V en charge', () => {
    const charge = lab.compute({ E: 10, R: 1000, C: 100, mode: 1 }, 0.1);
    expect(getNum(charge.outputs, 'τ')).toBeCloseTo(0.1, 3);
    expect(getNum(charge.outputs, 'uC')).toBeCloseTo(10 * (1 - Math.exp(-1)), 2);

    const discharge = lab.compute({ E: 10, R: 1000, C: 100, mode: 0 }, 0.1);
    expect(getNum(discharge.outputs, 'uC')).toBeCloseTo(10 * Math.exp(-1), 2);
  });

  it('Mode Application Réelle : flash photo calibré (τ ∈ [0.45, 0.55] s en charge)', () => {
    // R=2500Ω, C=200µF → τ = 0.50 s
    expectRealWorldChallenge('dipole-rc', { E: 12, R: 2500, C: 200, mode: 1 });
  });
});

describe('3. [dipole-rl] Dipôle RL — Établissement et rupture', () => {
  const lab = getLab('dipole-rl');

  it('Mode Labo : E=10V, R=90Ω, r=10Ω, L=0.5H → τ=5.00 ms, I₀=100.0 mA', () => {
    const res = lab.compute({ E: 10, R: 90, r: 10, L: 0.5 }, 0);
    expect(getNum(res.outputs, 'τ')).toBeCloseTo(5.0, 2);
    expect(getNum(res.outputs, 'I₀')).toBeCloseTo(100.0, 1);
  });

  it('Mode Application Réelle : bobine d’allumage (τ ∈ [8.0, 12.0] ms)', () => {
    // R=90Ω, r=10Ω, L=1.0H → τ = 10.0 ms
    expectRealWorldChallenge('dipole-rl', { E: 12, R: 90, r: 10, L: 1.0 });
  });
});

describe('4. [circuit-rlc] Oscillations libres — Circuit RLC série', () => {
  const lab = getLab('circuit-rlc');

  it('Mode Labo : L=0.4H, C=40µF → T₀≈25.13 ms, Rc=200.0 Ω et 3 régimes d’amortissement', () => {
    const pseudo = lab.compute({ E: 8, Rt: 40, L: 0.4, C: 40 }, 0);
    expect(getNum(pseudo.outputs, 'T₀')).toBeCloseTo(25.13, 2);
    expect(getNum(pseudo.outputs, 'Rc')).toBeCloseTo(200.0, 1);
    expect(getOutput(pseudo.outputs, 'Type').value).toBe('Pseudopériodique');

    const crit = lab.compute({ E: 8, Rt: 200, L: 0.4, C: 40 }, 0);
    expect(getOutput(crit.outputs, 'Type').value).toBe('Critique');

    const aper = lab.compute({ E: 8, Rt: 450, L: 0.4, C: 40 }, 0);
    expect(getOutput(aper.outputs, 'Type').value).toBe('Apériodique');
  });

  it('Mode Application Réelle : amortissement critique d’un capteur (Rt ≈ Rc = 200 Ω)', () => {
    expectRealWorldChallenge('circuit-rlc', { E: 8, Rt: 200, L: 0.4, C: 40 });
  });
});

describe('5. [resistor-association] Association des conducteurs ohmiques', () => {
  const lab = getLab('resistor-association');

  it('Mode Labo : R1=100Ω, R2=200Ω, U=12V → Série Req=300.0Ω (40.0 mA), Parallèle Req≈66.7Ω (180.0 mA)', () => {
    const series = lab.compute({ R1: 100, R2: 200, U: 12, config: 0 }, 0);
    expect(getNum(series.outputs, 'Req')).toBeCloseTo(300.0, 1);
    expect(getNum(series.outputs, 'I')).toBeCloseTo(40.0, 1);

    const parallel = lab.compute({ R1: 100, R2: 200, U: 12, config: 1 }, 0);
    expect(getNum(parallel.outputs, 'Req')).toBeCloseTo(66.7, 1);
    expect(getNum(parallel.outputs, 'I')).toBeCloseTo(180.0, 1);
  });

  it('Mode Application Réelle : dégivrage vitre arrière en parallèle (Req ∈ [75, 85] Ω)', () => {
    // 120 // 240 = 80.0 Ω
    expectRealWorldChallenge('resistor-association', { R1: 120, R2: 240, U: 12, config: 1 });
  });
});

describe('6. [amplitude-modulation] Modulation d’amplitude (AM)', () => {
  const lab = getLab('amplitude-modulation');

  it('Mode Labo : m=0.6 → Valide ; m=1.3 → Distordu', () => {
    const valid = lab.compute({ m: 0.6, ratio: 12 }, 0);
    expect(getNum(valid.outputs, 'm')).toBeCloseTo(0.6, 2);
    expect(getOutput(valid.outputs, 'État').value).toBe('Valide');

    const over = lab.compute({ m: 1.3, ratio: 12 }, 0);
    expect(getNum(over.outputs, 'm')).toBeCloseTo(1.3, 2);
    expect(getOutput(over.outputs, 'État').value).toBe('Distordu');
  });

  it('Mode Application Réelle : émetteur radio AM sans distorsion (m ∈ [0.40, 0.85], fp/fs ≥ 10)', () => {
    expectRealWorldChallenge('amplitude-modulation', { m: 0.65, ratio: 12 });
  });
});

describe('7. [thin-lens] Lentille mince convergente — Conjugaison', () => {
  const lab = getLab('thin-lens');

  it('Mode Labo : f=20, d=40, h=6 → C=5.00 δ, OA′=+40.0 cm, γ=-1.00 ; loupe f=25, d=16 → OA′<0', () => {
    const sym = lab.compute({ f: 20, d: 40, h: 6 }, 0);
    expect(getNum(sym.outputs, 'C')).toBeCloseTo(5.0, 2);
    expect(getNum(sym.outputs, "OA'")).toBeCloseTo(40.0, 1);
    expect(getNum(sym.outputs, 'γ')).toBeCloseTo(-1.0, 2);
    expect(getNum(sym.outputs, "A'B'")).toBeCloseTo(-6.0, 1);

    const loupe = lab.compute({ f: 25, d: 16, h: 5 }, 0);
    expect(getNum(loupe.outputs, "OA'")).toBeLessThan(0);
    expect(getNum(loupe.outputs, 'γ')).toBeGreaterThan(1);
  });

  it('Mode Application Réelle : vidéoprojecteur (image réelle OA′>0 et |γ| ≥ 2)', () => {
    // f=20, d=28 → OA' = +70.0 cm, |γ| = 2.50
    expectRealWorldChallenge('thin-lens', { f: 20, d: 28, h: 6 });
  });
});

describe('8. [diffraction] Diffraction d’une onde lumineuse', () => {
  const lab = getLab('diffraction');

  it('Mode Labo : λ=632 nm, a=80 µm, D=1.5 m → θ≈7.90 mrad, L≈2.37 cm', () => {
    const res = lab.compute({ lambda: 632, a: 80, D: 1.5 }, 0);
    expect(getNum(res.outputs, 'θ')).toBeCloseTo(7.9, 2);
    expect(getNum(res.outputs, 'L')).toBeCloseTo(2.37, 2);
  });

  it('Mode Application Réelle : mesure d’un cheveu par laser (L ∈ [2.8, 3.4] cm)', () => {
    // λ=630 nm, a=60 µm, D=1.5 m → L = 3.15 cm
    expectRealWorldChallenge('diffraction', { lambda: 630, a: 60, D: 1.5 });
  });
});

describe('9. [prism-dispersion] Dispersion de la lumière blanche par un prisme', () => {
  const lab = getLab('prism-dispersion');

  it('Mode Labo : i=45°, A=60° → DV > DR (le violet est plus dévié que le rouge)', () => {
    const res = lab.compute({ i: 45, A: 60 }, 0);
    const dR = getNum(res.outputs, 'DR');
    const dV = getNum(res.outputs, 'DV');
    const deltaD = getNum(res.outputs, 'ΔD');
    expect(dV).toBeGreaterThan(dR);
    expect(deltaD).toBeCloseTo(dV - dR, 1);
  });

  it('Mode Application Réelle : spectroscope résolu (ΔD ≥ 2.2° sans réflexion totale)', () => {
    // i=45°, A=60° → ΔD ≈ 2.91°
    expectRealWorldChallenge('prism-dispersion', { i: 45, A: 60 });
  });
});

describe('10. [projectile] Mouvement d’un projectile dans le champ de pesanteur', () => {
  const lab = getLab('projectile');

  it('Mode Labo : v0=16, α=45°, h0=0, g=9.81 → xP≈26.10 m, yS≈6.52 m ; Lune portée ~6× plus grande', () => {
    const earth = lab.compute({ v0: 16, alpha: 45, h0: 0, g: 9.81 }, 0);
    const xPearth = getNum(earth.outputs, 'xP');
    const ySearth = getNum(earth.outputs, 'yS');
    expect(xPearth).toBeCloseTo(26.1, 2);
    expect(ySearth).toBeCloseTo(6.52, 2);

    const moon = lab.compute({ v0: 16, alpha: 45, h0: 0, g: 1.62 }, 0);
    const xPmoon = getNum(moon.outputs, 'xP');
    expect(xPmoon / xPearth).toBeCloseTo(9.81 / 1.62, 1);
  });

  it('Mode Application Réelle : tir au panier de basketball à x=14 m (y = 3.05 ± 0.45 m)', () => {
    // v0=13 m/s, α=34°, h0=2 m, g=9.81 → y(14 m) ≈ 3.17 m
    expectRealWorldChallenge('projectile', { v0: 13, alpha: 34, h0: 2, g: 9.81 });
  });
});

describe('11. [elastic-pendulum] Pendule élastique horizontal', () => {
  const lab = getLab('elastic-pendulum');

  it('Mode Labo : m=0.8 kg, k=20 N/m, x0=0.4 m → T₀≈1.26 s, Em₀=1.600 J', () => {
    const res = lab.compute({ m: 0.8, k: 20, x0: 0.4, b: 0 }, 0);
    expect(getNum(res.outputs, 'T₀')).toBeCloseTo(1.26, 2);
    expect(getNum(res.outputs, 'Em₀')).toBeCloseTo(1.6, 3);
  });

  it('Mode Application Réelle : suspension automobile (T₀ ∈ [0.8, 1.6] s et γ ≥ 0.80 s⁻¹)', () => {
    // m=0.8, k=20 → T₀=1.26 s ; b=1.6 → γ = 1.00 s⁻¹
    expectRealWorldChallenge('elastic-pendulum', { m: 0.8, k: 20, x0: 0.4, b: 1.6 });
  });
});

describe('12. [simple-pendulum] Pendule simple — Isochronisme', () => {
  const lab = getLab('simple-pendulum');

  it('Mode Labo : L=1.5 m, g=9.81 → T₀≈2.46 s ; grands angles θ₀=75° → T > T₀', () => {
    const small = lab.compute({ L: 1.5, theta0: 15, g: 9.81 }, 0);
    expect(getNum(small.outputs, 'T₀')).toBeCloseTo(2.46, 2);

    const large = lab.compute({ L: 1.5, theta0: 75, g: 9.81 }, 0);
    const t0 = getNum(large.outputs, 'T₀');
    const tReal = getNum(large.outputs, 'T');
    expect(t0).toBeCloseTo(2.46, 2);
    expect(tReal).toBeGreaterThan(t0);
  });

  it('Mode Application Réelle : horloge battant la seconde (T₀ ∈ [1.95, 2.05] s, θ₀ ≤ 20°)', () => {
    // L=1.0 m, g=9.81 → T₀ = 2.01 s
    expectRealWorldChallenge('simple-pendulum', { L: 1.0, theta0: 15, g: 9.81 });
  });
});

describe('13. [vertical-fall] Chute verticale avec frottement fluide', () => {
  const lab = getLab('vertical-fall');

  it('Mode Labo : m=0.1 kg, k=0.2 kg/s → τ=0.50 s, vlim≈4.32 m/s', () => {
    const res = lab.compute({ m: 0.1, k: 0.2 }, 0);
    expect(getNum(res.outputs, 'τ')).toBeCloseTo(0.5, 2);
    expect(getNum(res.outputs, 'vlim')).toBeCloseTo(4.32, 2);
  });

  it('Mode Application Réelle : viscosimètre huile d’olive (vlim ∈ [2.2, 2.8] m/s)', () => {
    // m=0.1, k=0.35 → vlim = 9.81 * 0.88 * (0.1/0.35) ≈ 2.47 m/s
    expectRealWorldChallenge('vertical-fall', { m: 0.1, k: 0.35 });
  });
});

describe('14. [weight-mass] Le poids et la masse — Dynamomètre 3D', () => {
  const lab = getLab('weight-mass');

  it('Mode Labo : m=2 kg → Terre P=19.62 N ; Lune (g=1.62) P=3.24 N', () => {
    const earth = lab.compute({ m: 2, g: 9.81 }, 0);
    expect(getNum(earth.outputs, 'P')).toBeCloseTo(19.62, 2);
    expect(getNum(earth.outputs, 'm')).toBeCloseTo(2.0, 1);

    const moon = lab.compute({ m: 2, g: 1.62 }, 0);
    expect(getNum(moon.outputs, 'P')).toBeCloseTo(3.24, 2);
    expect(getNum(moon.outputs, 'm')).toBeCloseTo(2.0, 1);
  });

  it('Mode Application Réelle : colis lunaire (g=1.62 N/kg, P ∈ [8.8, 10.6] N)', () => {
    // m=6 kg, g=1.62 → P = 9.72 N
    expectRealWorldChallenge('weight-mass', { m: 6, g: 1.62 });
  });
});

describe('15. [acid-base-titration] Dosage / Titrage acido-basique', () => {
  const lab = getLab('acid-base-titration');

  it('Mode Labo : Ca=0.1, Va=20, Cb=0.1 → VbE=20.0 mL, pH(20)=7.00, pH(10)<7, pH(30)>7', () => {
    const eq = lab.compute({ Ca: 0.1, Va: 20, Cb: 0.1, Vb: 20 }, 0);
    expect(getNum(eq.outputs, 'VbE')).toBeCloseTo(20.0, 1);
    expect(getNum(eq.outputs, 'pH')).toBeCloseTo(7.0, 2);

    const before = lab.compute({ Ca: 0.1, Va: 20, Cb: 0.1, Vb: 10 }, 0);
    expect(getNum(before.outputs, 'pH')).toBeLessThan(7);

    const after = lab.compute({ Ca: 0.1, Va: 20, Cb: 0.1, Vb: 30 }, 0);
    expect(getNum(after.outputs, 'pH')).toBeGreaterThan(7);
  });

  it('Mode Application Réelle : dosage vinaigre à l’équivalence (|Vb − VbE| ≤ 0.6 mL)', () => {
    // Ca=0.12, Va=20, Cb=0.1 → VbE = 24.0 mL
    expectRealWorldChallenge('acid-base-titration', { Ca: 0.12, Va: 20, Cb: 0.1, Vb: 24 });
  });
});

describe('16. [daniell-cell] Pile Daniell (Zn / Cu) — Production d’énergie', () => {
  const lab = getLab('daniell-cell');

  it('Mode Labo : I=180 mA, 30 min → Q=324.0 C, Δm(Zn)≈0.110 g, Δm(Cu)≈0.107 g', () => {
    const res = lab.compute({ I: 180, minutes: 30 }, 0);
    expect(getNum(res.outputs, 'Q')).toBeCloseTo(324.0, 1);
    expect(getNum(res.outputs, 'Δm(Zn)')).toBeCloseTo(0.11, 3);
    expect(getNum(res.outputs, 'Δm(Cu)')).toBeCloseTo(0.107, 3);
  });

  it('Mode Application Réelle : capteur météo Atlas (I ≤ 300 mA et Q ≥ 1200 C)', () => {
    // I=260 mA, 90 min → Q = 1404 C
    expectRealWorldChallenge('daniell-cell', { I: 260, minutes: 90 });
  });
});

describe('17. [chemical-kinetics] Cinétique chimique — Suivi temporel & t₁/₂', () => {
  const lab = getLab('chemical-kinetics');

  it('Mode Labo : T=60°C a un temps de demi-réaction t₁/₂ strictement inférieur à T=25°C', () => {
    const cold = lab.compute({ temp: 25, conc: 1 }, 0);
    const hot = lab.compute({ temp: 60, conc: 1 }, 0);
    expect(getNum(hot.outputs, 't₁/₂')).toBeLessThan(getNum(cold.outputs, 't₁/₂'));
  });

  it('Mode Application Réelle : synthèse industrielle rapide (t₁/₂ ≤ 6.0 s)', () => {
    // T=60°C, conc=1.5 → t₁/₂ ≈ 4.0 s
    expectRealWorldChallenge('chemical-kinetics', { temp: 60, conc: 1.5 });
  });
});

describe('18. [mechanical-wave] Onde mécanique progressive périodique', () => {
  const lab = getLab('mechanical-wave');

  it('Mode Labo : v=4 m/s, N=2 Hz → λ=2.00 m, T=0.50 s', () => {
    const res = lab.compute({ v: 4, N: 2, A: 20 }, 0);
    expect(getNum(res.outputs, 'λ')).toBeCloseTo(2.0, 2);
    expect(getNum(res.outputs, 'T')).toBeCloseTo(0.5, 2);
  });

  it('Mode Application Réelle : accordage d’une corde de oud (λ ∈ [1.90, 2.10] m)', () => {
    // v=4, N=2 → λ = 2.00 m
    expectRealWorldChallenge('mechanical-wave', { v: 4, N: 2, A: 20 });
  });
});

describe('19. [radioactive-decay] Décroissance radioactive & Demi-vie t₁/₂', () => {
  const lab = getLab('radioactive-decay');

  it('Mode Labo : N0=80, tHalf=5 s → λ≈0.139 s⁻¹ et à t=5 s, N(t)≈40', () => {
    const res = lab.compute({ N0: 80, tHalf: 5 }, 5);
    expect(getNum(res.outputs, 'λ')).toBeCloseTo(0.139, 3);
    expect(getNum(res.outputs, 'N(t)')).toBe(40);
  });

  it('Mode Application Réelle : traceur médical (t₁/₂ ≤ 6 s et a₀ ∈ [12, 18] Bq)', () => {
    // N0=100, tHalf=5 → a0 = 13.86 Bq
    expectRealWorldChallenge('radioactive-decay', { N0: 100, tHalf: 5 });
  });
});

describe('20. [primary-circuit] Circuit électrique simple — Conducteurs & Isolants', () => {
  const lab = getLab('primary-circuit');

  it('Mode Labo : Cuivre+fermé → Allumée ; Plastique+fermé → Éteinte ; Cuivre+ouvert → Éteinte', () => {
    const cuClosed = lab.compute({ material: 0, closed: 1 }, 0);
    expect(getOutput(cuClosed.outputs, 'Type').value).toBe('Conducteur');
    expect(getOutput(cuClosed.outputs, 'L').value).toBe('Allumée');

    const plasticClosed = lab.compute({ material: 2, closed: 1 }, 0);
    expect(getOutput(plasticClosed.outputs, 'Type').value).toBe('Isolant');
    expect(getOutput(plasticClosed.outputs, 'L').value).toBe('Éteinte');

    const cuOpen = lab.compute({ material: 0, closed: 0 }, 0);
    expect(getOutput(cuOpen.outputs, 'Type').value).toBe('Conducteur');
    expect(getOutput(cuOpen.outputs, 'L').value).toBe('Éteinte');
  });

  it('Mode Application Réelle : réparation lampe de poche (conducteur + K fermé)', () => {
    expectRealWorldChallenge('primary-circuit', { material: 0, closed: 1 });
  });
});

describe('21. [states-of-matter] États de la matière & Changements d’état', () => {
  const lab = getLab('states-of-matter');

  it('Mode Labo : -10°C → Solide, 25°C → Liquide, 110°C → Gaz', () => {
    const ice = lab.compute({ temp: -10 }, 0);
    expect(getOutput(ice.outputs, 'État').value).toContain('Solide');

    const water = lab.compute({ temp: 25 }, 0);
    expect(getOutput(water.outputs, 'État').value).toBe('Liquide');

    const steam = lab.compute({ temp: 110 }, 0);
    expect(getOutput(steam.outputs, 'État').value).toContain('Gaz');
  });

  it('Mode Application Réelle : bouilloire pour le thé marocain (palier d’ébullition T=100°C)', () => {
    expectRealWorldChallenge('states-of-matter', { temp: 100 });
  });
});

describe('22. [laplace-force] Force électromagnétique de Laplace (Rails)', () => {
  const lab = getLab('laplace-force');

  it('Mode Labo : I=5A, B=100mT, L=15cm → F=75.0 mN (Droite) ; I=-5A → Gauche', () => {
    const pos = lab.compute({ I: 5, B: 100, L: 15 }, 0);
    expect(getNum(pos.outputs, 'F')).toBeCloseTo(75.0, 1);
    expect(getOutput(pos.outputs, 'Dir').value).toContain('Droite');

    const neg = lab.compute({ I: -5, B: 100, L: 15 }, 0);
    expect(getNum(neg.outputs, 'F')).toBeCloseTo(75.0, 1);
    expect(getOutput(neg.outputs, 'Dir').value).toContain('Gauche');
  });

  it('Mode Application Réelle : actionneur électromagnétique (I > 0 et F ∈ [180, 220] mN)', () => {
    // I=10 A, B=100 mT, L=20 cm → F = 200.0 mN
    expectRealWorldChallenge('laplace-force', { I: 10, B: 100, L: 20 });
  });
});

describe('23. [levers-balance] Les leviers et l’équilibre — Loi des moments (6AP)', () => {
  const lab = getLab('levers-balance');

  it('Mode Labo : F₁=10N, d₁=1m, F₂=5N, d₂=2m → M₁=M₂=10 N·m, AM=2.00 (Équilibre) ; déséquilibres Gauche/Droite', () => {
    const balanced = lab.compute({ F1: 10, d1: 1.0, F2: 5, d2: 2.0 }, 0);
    expect(getNum(balanced.outputs, 'M₁')).toBeCloseTo(10.0, 2);
    expect(getNum(balanced.outputs, 'M₂')).toBeCloseTo(10.0, 2);
    expect(getNum(balanced.outputs, 'AM')).toBeCloseTo(2.0, 2);
    expect(getOutput(balanced.outputs, 'État').value).toBe('Équilibre');

    // Cas examen 6AP : F1=12 N à d1=0.5 m équilibrée par F2=4 N à d2=1.5 m (AM=3)
    const exam = lab.compute({ F1: 12, d1: 0.5, F2: 4, d2: 1.5 }, 0);
    expect(getNum(exam.outputs, 'M₁')).toBeCloseTo(6.0, 2);
    expect(getNum(exam.outputs, 'M₂')).toBeCloseTo(6.0, 2);
    expect(getNum(exam.outputs, 'AM')).toBeCloseTo(3.0, 2);
    expect(getOutput(exam.outputs, 'État').value).toBe('Équilibre');

    const left = lab.compute({ F1: 16, d1: 0.5, F2: 4, d2: 0.8 }, 0);
    expect(getOutput(left.outputs, 'État').value).toBe('Gauche');

    const right = lab.compute({ F1: 6, d1: 0.5, F2: 8, d2: 1.0 }, 0);
    expect(getOutput(right.outputs, 'État').value).toBe('Droite');
  });

  it('Mode Application Réelle : soulever une pierre lourde avec une barre à mine (F₁≥15 N, F₂≤5 N, |M₁−M₂|≤0.3)', () => {
    // F1=16 N, d1=0.5 m (M1=8.0 N·m) ; F2=4 N, d2=2.0 m (M2=8.0 N·m)
    expectRealWorldChallenge('levers-balance', { F1: 16, d1: 0.5, F2: 4, d2: 2.0 });
  });
});

describe('24. [combustion-reaction] Combustion complète et incomplète du butane (6AP / 2AC)', () => {
  const lab = getLab('combustion-reaction');

  it('Mode Labo : air=80%, Q=2 → Complète (CO=0 ppm, flamme chaude) ; air=15%, Q=2 → Incomplète (CO>0, T plus basse)', () => {
    const complete = lab.compute({ air: 80, fuel: 2 }, 0);
    expect(getNum(complete.outputs, 'r')).toBeCloseTo(80 / 36, 2);
    expect(getNum(complete.outputs, 'CO')).toBe(0);
    expect(getOutput(complete.outputs, 'Type').value).toBe('Complète');

    const incomplete = lab.compute({ air: 15, fuel: 2 }, 0);
    expect(getNum(incomplete.outputs, 'r')).toBeCloseTo(15 / 36, 2);
    expect(getNum(incomplete.outputs, 'CO')).toBeGreaterThan(0);
    expect(getNum(incomplete.outputs, 'T')).toBeLessThan(getNum(complete.outputs, 'T'));
    expect(getOutput(incomplete.outputs, 'Type').value).toBe('Incomplète');
  });

  it('Mode Application Réelle : sécurité chauffe-eau à gaz (Q≥3 et combustion complète CO=0 ppm)', () => {
    // Q=3 → seuil stœchiométrique 18×3 = 54 % ; air=60 % → r=1.11 ≥ 1, CO=0 ppm
    expectRealWorldChallenge('combustion-reaction', { air: 60, fuel: 3 });
  });
});

describe('25. [work-kinetic-energy] Travail et théorème de l’énergie cinétique — TEC (1BAC)', () => {
  const lab = getLab('work-kinetic-energy');

  it('Mode Labo : m=2 kg, α=30°, L=4 m sans frottement → W(P)=ΔEc=39.24 J, vB≈6.26 m/s ; avec μ=0.2 → ΔEc=W(P)+W(f) ; blocage μ>tan(α)', () => {
    const noFric = lab.compute({ m: 2, angle: 30, mu: 0, L: 4 }, 0);
    expect(getNum(noFric.outputs, 'W(P)')).toBeCloseTo(39.24, 2);
    expect(getNum(noFric.outputs, 'W(f)')).toBeCloseTo(0, 2);
    expect(getNum(noFric.outputs, 'ΔEc')).toBeCloseTo(39.24, 2);
    expect(getNum(noFric.outputs, 'vB')).toBeCloseTo(Math.sqrt(39.24), 2);

    const withFric = lab.compute({ m: 2, angle: 30, mu: 0.2, L: 4 }, 0);
    const wp = getNum(withFric.outputs, 'W(P)');
    const wf = getNum(withFric.outputs, 'W(f)');
    const dEc = getNum(withFric.outputs, 'ΔEc');
    expect(wf).toBeCloseTo(-0.2 * 2 * 9.81 * Math.cos(Math.PI / 6) * 4, 2);
    expect(dEc).toBeCloseTo(wp + wf, 1);
    expect(getNum(withFric.outputs, 'vB')).toBeLessThan(getNum(noFric.outputs, 'vB'));

    // α=15°, μ=0.30 > tan(15°) ≈ 0.268 → solide bloqué (vB = 0)
    const blocked = lab.compute({ m: 2, angle: 15, mu: 0.3, L: 8 }, 0);
    expect(getNum(blocked.outputs, 'ΔEc')).toBe(0);
    expect(getNum(blocked.outputs, 'vB')).toBe(0);
  });

  it('Mode Application Réelle : sécurité routière en descente (α≥15°, L≥8 m, μ≥0.25, vB≤4.5 m/s)', () => {
    // m=2 kg, α=15°, μ=0.25, L=8 m → vB ≈ 1.65 m/s ≤ 4.5 m/s
    expectRealWorldChallenge('work-kinetic-energy', { m: 2, angle: 15, mu: 0.25, L: 8 });
  });
});

describe('26. [magnetic-field-solenoid] Champ magnétique créé par un solénoïde (1BAC)', () => {
  const lab = getLab('magnetic-field-solenoid');

  it('Mode Labo : N=500, L=25 cm, I=±5 A → n=2000 m⁻¹, B≈12.57 mT et inversion du sens de B ; I=0 → Nul', () => {
    const pos = lab.compute({ I: 5, N: 500, L: 25 }, 0);
    expect(getNum(pos.outputs, 'n')).toBe(2000);
    expect(getNum(pos.outputs, 'B')).toBeCloseTo(4 * Math.PI, 2);
    expect(getOutput(pos.outputs, 'Sens').value).toContain('Droite');

    const neg = lab.compute({ I: -5, N: 500, L: 25 }, 0);
    expect(getNum(neg.outputs, 'B')).toBeCloseTo(4 * Math.PI, 2);
    expect(getOutput(neg.outputs, 'Sens').value).toContain('Gauche');

    const zero = lab.compute({ I: 0, N: 500, L: 25 }, 0);
    expect(getNum(zero.outputs, 'B')).toBe(0);
    expect(getOutput(zero.outputs, 'Sens').value).toBe('Nul');
  });

  it('Mode Application Réelle : calibrage d’un électroaimant (I>0 et B ∈ [18, 25] mT)', () => {
    // I=8 A, N=600, L=30 cm → n=2000 m⁻¹, B ≈ 20.11 mT
    expectRealWorldChallenge('magnetic-field-solenoid', { I: 8, N: 600, L: 30 });
  });
});

describe('27. [kepler-satellites] Satellites artificiels et lois de Kepler (2BAC)', () => {
  const lab = getLab('kepler-satellites');

  it('Mode Labo : LEO h=800 km → v≈7.46 km/s, T≈1.68 h ; GEO h=35600 km → v≈3.08 km/s, T≈23.77 h ; T²/r³ constant (9.90)', () => {
    const leo = lab.compute({ h: 800 }, 0);
    expect(getNum(leo.outputs, 'r')).toBe(7171);
    expect(getNum(leo.outputs, 'v')).toBeCloseTo(7.46, 2);
    expect(getNum(leo.outputs, 'T')).toBeCloseTo(1.68, 2);
    expect(getNum(leo.outputs, 'T²/r³')).toBeCloseTo(9.9, 2);

    const geo = lab.compute({ h: 35600 }, 0);
    expect(getNum(geo.outputs, 'r')).toBe(41971);
    expect(getNum(geo.outputs, 'v')).toBeCloseTo(3.08, 2);
    expect(getNum(geo.outputs, 'T')).toBeCloseTo(23.77, 2);
    expect(getNum(geo.outputs, 'T²/r³')).toBeCloseTo(9.9, 2);

    // 3e loi de Kepler et monotonie v(h), T(h)
    expect(getNum(geo.outputs, 'v')).toBeLessThan(getNum(leo.outputs, 'v'));
    expect(getNum(geo.outputs, 'T')).toBeGreaterThan(getNum(leo.outputs, 'T'));
    expect(getNum(geo.outputs, 'T²/r³')).toBe(getNum(leo.outputs, 'T²/r³'));
  });

  it('Mode Application Réelle : satellite géostationnaire de télécommunication (T ∈ [23.5, 24.5] h)', () => {
    // h=35600 km → T ≈ 23.77 h
    expectRealWorldChallenge('kepler-satellites', { h: 35600 });
  });
});

describe('28. [electrolysis] Transformations forcées — Électrolyse et loi de Faraday (2BAC)', () => {
  const lab = getLab('electrolysis');

  it('Mode Labo : I=2.0 A, Δt=30 min → Q=3600 C, n(e⁻)≈37.31 mmol, m(Cu)≈1.184 g, V(H₂)≈0.448 L', () => {
    const exam = lab.compute({ I: 2.0, minutes: 30 }, 0);
    expect(getNum(exam.outputs, 'Q')).toBe(3600);
    expect(getNum(exam.outputs, 'n(e⁻)')).toBeCloseTo(37.31, 2);
    expect(getNum(exam.outputs, 'm(Cu)')).toBeCloseTo(1.184, 3);
    expect(getNum(exam.outputs, 'V(H₂)')).toBeCloseTo(0.448, 3);

    // Même charge Q=6000 C par deux combinaisons différentes → même masse m(Cu) ≈ 1.974 g
    const comboA = lab.compute({ I: 2.0, minutes: 50 }, 0);
    const comboB = lab.compute({ I: 5.0, minutes: 20 }, 0);
    expect(getNum(comboA.outputs, 'Q')).toBe(6000);
    expect(getNum(comboB.outputs, 'Q')).toBe(6000);
    expect(getNum(comboA.outputs, 'm(Cu)')).toBeCloseTo(1.974, 3);
    expect(getNum(comboB.outputs, 'm(Cu)')).toBeCloseTo(getNum(comboA.outputs, 'm(Cu)'), 3);
  });

  it('Mode Application Réelle : galvanoplastie industrielle — cuivrage (m(Cu) ∈ [1.50, 2.50] g)', () => {
    // I=2.0 A, 50 min → Q=6000 C, m(Cu)=1.974 g
    expectRealWorldChallenge('electrolysis', { I: 2.0, minutes: 50 });
  });
});

describe('29. [light-shadows] Propagation rectiligne de la lumière et ombres — Thalès (3AP / 2AC)', () => {
  const lab = getLab('light-shadows');

  it('Mode Labo : d₁=d₂=1.5 m, r=0.25 m → G=2.00, R_ombre=0.50 m ; cas examen d₁=1.0, d₂=2.0, r=0.20 → R_ombre=0.60 m', () => {
    const sym = lab.compute({ dSource: 1.5, dScreen: 1.5, rObj: 0.25 }, 0);
    expect(getNum(sym.outputs, 'D')).toBeCloseTo(3.0, 1);
    expect(getNum(sym.outputs, 'G')).toBeCloseTo(2.0, 2);
    expect(getNum(sym.outputs, 'R_ombre')).toBeCloseTo(0.5, 2);
    expect(getNum(sym.outputs, 'D_ombre')).toBeCloseTo(1.0, 2);

    const thales = lab.compute({ dSource: 1.0, dScreen: 2.0, rObj: 0.2 }, 0);
    expect(getNum(thales.outputs, 'G')).toBeCloseTo(3.0, 2);
    expect(getNum(thales.outputs, 'R_ombre')).toBeCloseTo(0.6, 2);
    expect(getNum(thales.outputs, 'D_ombre')).toBeCloseTo(1.2, 2);
  });

  it('Mode Application Réelle : théâtre d’ombres & maquette d’éclipse (r=0.25 m, R_ombre ∈ [0.85, 1.05] m)', () => {
    // dSource=0.8 m, dScreen=2.4 m, rObj=0.25 m → G=4.00, R_ombre=1.00 m
    expectRealWorldChallenge('light-shadows', { dSource: 0.8, dScreen: 2.4, rObj: 0.25 });
  });
});

describe('30. [density-buoyancy] Masse volumique ρ = m / V et flottabilité (1AC)', () => {
  const lab = getLab('density-buoyancy');

  it('Mode Labo : Aluminium V=50 cm³ → ρ=2.70 g/cm³ (2700 kg/m³), m=135 g (Coule) ; Glace → 0.92 g/cm³ (Flotte) ; Or pur V=60 → 1158 g', () => {
    const alu = lab.compute({ material: 2, vol: 50 }, 0);
    expect(getNum(alu.outputs, 'ρ')).toBeCloseTo(2.7, 2);
    expect(getNum(alu.outputs, 'ρ (SI)')).toBe(2700);
    expect(getNum(alu.outputs, 'm')).toBeCloseTo(135.0, 1);
    expect(getOutput(alu.outputs, 'État').value).toBe('Coule');

    const ice = lab.compute({ material: 1, vol: 50 }, 0);
    expect(getNum(ice.outputs, 'ρ')).toBeCloseTo(0.92, 2);
    expect(getNum(ice.outputs, 'ρ (SI)')).toBe(920);
    expect(getNum(ice.outputs, 'm')).toBeCloseTo(46.0, 1);
    expect(getOutput(ice.outputs, 'État').value).toBe('Flotte');

    const gold = lab.compute({ material: 5, vol: 60 }, 0);
    expect(getNum(gold.outputs, 'ρ')).toBeCloseTo(19.3, 2);
    expect(getNum(gold.outputs, 'm')).toBeCloseTo(1158.0, 1);
    expect(getOutput(gold.outputs, 'État').value).toBe('Coule');
  });

  it('Mode Application Réelle : test de la couronne d’Archimède à Fès (Or pur et m ≥ 900 g)', () => {
    // Or pur (material=5), V=50 cm³ → m = 965.0 g ≥ 900 g
    expectRealWorldChallenge('density-buoyancy', { material: 5, vol: 50 });
  });
});

describe('31. [solutions-ph-scale] Solutions acides, basiques et dilution sur le pH (3AC)', () => {
  const lab = getLab('solutions-ph-scale');

  it('Mode Labo : Citron D=1→10 (pH 2.40→3.40, Acide, H⁺) ; Eau pure (7.00, Neutre) ; Soude D=1→10 (13.00→12.00, Basique, HO⁻) ; asymptote près de 7', () => {
    const lemonPure = lab.compute({ sample: 0, dilution: 1 }, 0);
    const lemonDil10 = lab.compute({ sample: 0, dilution: 10 }, 0);
    expect(getNum(lemonPure.outputs, 'pH')).toBeCloseTo(2.4, 2);
    expect(getNum(lemonDil10.outputs, 'pH')).toBeCloseTo(3.4, 2);
    expect(getOutput(lemonDil10.outputs, 'Nature').value).toBe('Acide');
    expect(getOutput(lemonDil10.outputs, 'Ion').value).toBe('H⁺');

    const water = lab.compute({ sample: 2, dilution: 50 }, 0);
    expect(getNum(water.outputs, 'pH')).toBeCloseTo(7.0, 2);
    expect(getOutput(water.outputs, 'Nature').value).toBe('Neutre');
    expect(getOutput(water.outputs, 'Ion').value).toBe('H⁺ = HO⁻');

    const naohPure = lab.compute({ sample: 5, dilution: 1 }, 0);
    const naohDil10 = lab.compute({ sample: 5, dilution: 10 }, 0);
    expect(getNum(naohPure.outputs, 'pH')).toBeCloseTo(13.0, 2);
    expect(getNum(naohDil10.outputs, 'pH')).toBeCloseTo(12.0, 2);
    expect(getOutput(naohDil10.outputs, 'Nature').value).toBe('Basique');
    expect(getOutput(naohDil10.outputs, 'Ion').value).toBe('HO⁻');

    // Une base très diluée ne franchit jamais la neutralité (pH > 7)
    const seaDil100 = lab.compute({ sample: 3, dilution: 100 }, 0);
    expect(getNum(seaDil100.outputs, 'pH')).toBeCloseTo(7.05, 2);
    expect(getNum(seaDil100.outputs, 'pH')).toBeGreaterThan(7);
  });

  it('Mode Application Réelle : dilution sécurisée de l’eau de Javel (sample=4, pH < 10.0)', () => {
    // Eau de Javel (pH₀=11.5) diluée ×40 → pH = 11.5 − log10(40) ≈ 9.90 < 10.0
    expectRealWorldChallenge('solutions-ph-scale', { sample: 4, dilution: 40 });
  });
});

describe('32. [hooke-equilibrium] Équilibre à deux forces — Loi de Hooke (TC)', () => {
  const lab = getLab('hooke-equilibrium');

  it('Mode Labo : m=0.8 kg, k=40 N/m → T=P=7.85 N, Δℓ≈19.6 cm ; doubler k divise Δℓ par 2', () => {
    const res = lab.compute({ m: 0.8, k: 40 }, 0);
    expect(getNum(res.outputs, 'T')).toBeCloseTo(7.85, 2);
    expect(getNum(res.outputs, 'P')).toBeCloseTo(7.85, 2);
    expect(getNum(res.outputs, 'Δℓ')).toBeCloseTo(19.6, 1);
    expect(getNum(res.outputs, 'k')).toBe(40);

    const soft = lab.compute({ m: 1.0, k: 25 }, 0);
    const stiff = lab.compute({ m: 1.0, k: 50 }, 0);
    expect(getNum(soft.outputs, 'Δℓ')).toBeCloseTo(39.2, 1);
    expect(getNum(stiff.outputs, 'Δℓ')).toBeCloseTo(19.6, 1);
    expect(getNum(soft.outputs, 'Δℓ') / getNum(stiff.outputs, 'Δℓ')).toBeCloseTo(2.0, 1);
  });

  it('Mode Application Réelle : calibration d’un peson à ressort (m=1.0 kg, Δℓ ∈ [19, 21] cm)', () => {
    // m=1.0 kg, k=50 N/m → Δℓ = 19.62 cm
    expectRealWorldChallenge('hooke-equilibrium', { m: 1.0, k: 50 });
  });
});

describe('33. [molar-concentration] Concentration molaire par dissolution de CuSO₄·5H₂O (TC / 1BAC)', () => {
  const lab = getLab('molar-concentration');

  it('Mode Labo : m=12 g dans V=0.50 L → n≈48.1 mmol, C≈0.096 mol/L, Cm=24.0 g/L (Cm = C·M) ; doubler V divise C par 2', () => {
    const res = lab.compute({ mSolute: 12, V: 0.5 }, 0);
    const cVal = getNum(res.outputs, 'C');
    const cmVal = getNum(res.outputs, 'Cm');
    const mMolar = getNum(res.outputs, 'M');
    expect(mMolar).toBeCloseTo(249.7, 1);
    expect(getNum(res.outputs, 'n')).toBeCloseTo(48.1, 1);
    expect(cVal).toBeCloseTo(0.096, 3);
    expect(cmVal).toBeCloseTo(24.0, 1);
    expect(cmVal).toBeCloseTo(cVal * mMolar, 0);

    const v250 = lab.compute({ mSolute: 10, V: 0.25 }, 0);
    const v500 = lab.compute({ mSolute: 10, V: 0.5 }, 0);
    expect(getNum(v250.outputs, 'C')).toBeCloseTo(0.16, 3);
    expect(getNum(v500.outputs, 'C')).toBeCloseTo(0.08, 3);
  });

  it('Mode Application Réelle : bouillie bordelaise agricole (V=0.50 L, C ∈ [0.095, 0.105] mol/L)', () => {
    // m=12 g dans 0.50 L → C = 0.0961 mol/L ∈ [0.095, 0.105]
    expectRealWorldChallenge('molar-concentration', { mSolute: 12, V: 0.5 });
  });
});

describe('34. [esterification-hydrolysis] Estérification et hydrolyse — Équilibre K=4 & rendement (2BAC)', () => {
  const lab = getLab('esterification-hydrolysis');

  it('Mode Labo : 1:1 → x_eq=0.667 mol, r=66.7% (H₂SO₄ divise t₁/₂ par 4 sans changer r) ; excès 1:5 → r=94.5% ; symétrie 1:3 = 3:1', () => {
    const eqNoCat = lab.compute({ nAcid: 1, nAlcohol: 1, temp: 70, catalyst: 0 }, 0);
    const eqCat = lab.compute({ nAcid: 1, nAlcohol: 1, temp: 70, catalyst: 1 }, 0);
    expect(getNum(eqNoCat.outputs, 'K')).toBeCloseTo(4.0, 2);
    expect(getNum(eqNoCat.outputs, 'x_eq')).toBeCloseTo(0.667, 3);
    expect(getNum(eqNoCat.outputs, 'r')).toBeCloseTo(66.7, 1);
    expect(getNum(eqCat.outputs, 'x_eq')).toBeCloseTo(0.667, 3);
    expect(getNum(eqCat.outputs, 'r')).toBeCloseTo(66.7, 1);
    expect(getNum(eqNoCat.outputs, 't₁/₂')).toBeCloseTo(30.0, 1);
    expect(getNum(eqCat.outputs, 't₁/₂')).toBeCloseTo(7.5, 1);

    const excess = lab.compute({ nAcid: 1, nAlcohol: 5, temp: 85, catalyst: 1 }, 0);
    expect(getNum(excess.outputs, 'x_eq')).toBeCloseTo(0.945, 3);
    expect(getNum(excess.outputs, 'r')).toBeCloseTo(94.5, 1);

    const symA = lab.compute({ nAcid: 1, nAlcohol: 3, temp: 75, catalyst: 1 }, 0);
    const symB = lab.compute({ nAcid: 3, nAlcohol: 1, temp: 75, catalyst: 1 }, 0);
    expect(getNum(symA.outputs, 'r')).toBeCloseTo(90.3, 1);
    expect(getNum(symB.outputs, 'r')).toBeCloseTo(getNum(symA.outputs, 'r'), 1);
  });

  it('Mode Application Réelle : synthèse d’arôme de banane (r ≥ 88 %, H₂SO₄ actif et θ ≥ 75 °C)', () => {
    // nAcid=1, nAlcohol=5, temp=85°C, catalyst=1 → r = 94.5 %
    expectRealWorldChallenge('esterification-hydrolysis', {
      nAcid: 1,
      nAlcohol: 5,
      temp: 85,
      catalyst: 1,
    });
  });
});
