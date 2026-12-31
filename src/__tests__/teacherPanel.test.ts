import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { generateQrMatrix, generateQrSvg, QR_MAX_BYTES } from '../utils/qrCodeSvg';
import {
  buildClassShareUrl,
  buildPrintableMenWorksheetHtml,
  TeacherPanel,
} from '../components/TeacherPanel';
import { ALL_LABS } from '../labs';
import { CourseSheet } from '../types/lab';

// Standard 7×7 ISO/IEC 18004 finder pattern
const EXPECTED_FINDER: boolean[][] = [
  [true, true, true, true, true, true, true],
  [true, false, false, false, false, false, true],
  [true, false, true, true, true, false, true],
  [true, false, true, true, true, false, true],
  [true, false, true, true, true, false, true],
  [true, false, false, false, false, false, true],
  [true, true, true, true, true, true, true],
];

// Valid 15-bit format info values for ECC Level L (01) and masks 0..7 (ISO/IEC 18004 Table C.1)
const VALID_LEVEL_L_FORMAT_CODES = new Set([
  0x77c4, // L, mask 0
  0x72f3, // L, mask 1
  0x7daa, // L, mask 2
  0x789d, // L, mask 3
  0x662f, // L, mask 4
  0x6318, // L, mask 5
  0x6c41, // L, mask 6
  0x6976, // L, mask 7
]);

// Valid 18-bit version info values for versions 7..10 (ISO/IEC 18004 Table D.1)
const EXPECTED_VERSION_CODES: Record<number, number> = {
  7: 0x07c94,
  8: 0x085bc,
  9: 0x09a99,
  10: 0x0a4d3,
};

function assertFinderAt(matrix: boolean[][], top: number, left: number, label: string) {
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 7; c++) {
      expect(matrix[top + r][left + c], `${label} finder mismatch at (${r},${c})`).toBe(
        EXPECTED_FINDER[r][c]
      );
    }
  }
}

function readFormatCopy1(matrix: boolean[][]): number {
  let bits = 0;
  for (let i = 0; i <= 5; i++) if (matrix[i][8]) bits |= 1 << i;
  if (matrix[7][8]) bits |= 1 << 6;
  if (matrix[8][8]) bits |= 1 << 7;
  if (matrix[8][7]) bits |= 1 << 8;
  for (let i = 9; i < 15; i++) if (matrix[8][14 - i]) bits |= 1 << i;
  return bits;
}

function readFormatCopy2(matrix: boolean[][]): number {
  const size = matrix.length;
  let bits = 0;
  for (let i = 0; i < 8; i++) if (matrix[8][size - 1 - i]) bits |= 1 << i;
  for (let i = 8; i < 15; i++) if (matrix[size - 15 + i][8]) bits |= 1 << i;
  return bits;
}

describe('Offline ISO/IEC 18004 QR Code SVG Generator (qrCodeSvg)', () => {
  it('generates valid square odd-sized matrices (21×21 through 57×57) across Versions 1–10', () => {
    const versionSamples: { version: number; expectedSize: number; payload: string }[] = [
      { version: 1, expectedSize: 21, payload: 'https://mvl.ma/1' },
      { version: 2, expectedSize: 25, payload: 'https://maroc-virtuallab.ma/lab' },
      { version: 3, expectedSize: 29, payload: 'https://maroc-virtuallab.vercel.app/lab/ohm-3ac' },
      { version: 4, expectedSize: 33, payload: 'https://maroc-virtuallab.vercel.app/lab/phy-2bac-rc?mode=lab&hide=1' },
      { version: 5, expectedSize: 37, payload: 'https://maroc-virtuallab.vercel.app/lab/phy-2bac-rc?mode=lab&hide=1&p=%7B%22R%22%3A1000%7D' },
      { version: 6, expectedSize: 41, payload: 'https://maroc-virtuallab.vercel.app/lab/phy-2bac-rc-dipole?mode=lab&hide=1&p=%7B%22R%22%3A1000%2C%22C%22%3A100%2C%22E%22%3A12%7D' },
      { version: 7, expectedSize: 45, payload: 'A'.repeat(145) },
      { version: 8, expectedSize: 49, payload: 'B'.repeat(180) },
      { version: 9, expectedSize: 53, payload: 'C'.repeat(215) },
      { version: 10, expectedSize: 57, payload: 'D'.repeat(271) },
    ];

    for (const sample of versionSamples) {
      const matrix = generateQrMatrix(sample.payload);
      const n = matrix.length;

      // Square odd matrix matching exact ISO version size
      expect(n).toBe(sample.expectedSize);
      expect(n % 2).toBe(1);
      expect(n).toBeGreaterThanOrEqual(21);
      expect(n).toBeLessThanOrEqual(57);
      for (const row of matrix) {
        expect(row.length).toBe(n);
      }

      // Three 7×7 finder patterns at top-left, top-right, bottom-left corners
      assertFinderAt(matrix, 0, 0, `V${sample.version} top-left`);
      assertFinderAt(matrix, 0, n - 7, `V${sample.version} top-right`);
      assertFinderAt(matrix, n - 7, 0, `V${sample.version} bottom-left`);

      // White 1-module separators around finders
      for (let i = 0; i < 8; i++) {
        expect(matrix[7][i]).toBe(false);
        expect(matrix[i][7]).toBe(false);
        expect(matrix[7][n - 8 + i]).toBe(false);
        expect(matrix[i][n - 8]).toBe(false);
        expect(matrix[n - 8][i]).toBe(false);
        expect(matrix[n - 8 + i][7]).toBe(false);
      }

      // Alternating timing patterns on row 6 and col 6
      for (let i = 8; i <= n - 9; i++) {
        expect(matrix[6][i]).toBe(i % 2 === 0);
        expect(matrix[i][6]).toBe(i % 2 === 0);
      }

      // Always-dark module at (4*version + 9, 8) === (n - 8, 8)
      expect(matrix[n - 8][8]).toBe(true);

      // Matching, BCH-valid Level L format info in both copies
      const fmt1 = readFormatCopy1(matrix);
      const fmt2 = readFormatCopy2(matrix);
      expect(fmt1).toBe(fmt2);
      expect(VALID_LEVEL_L_FORMAT_CODES.has(fmt1)).toBe(true);

      // Version information blocks for V7–V10
      if (sample.version >= 7) {
        let blBits = 0;
        let trBits = 0;
        for (let i = 0; i < 18; i++) {
          const a = n - 11 + (i % 3);
          const b = Math.floor(i / 3);
          if (matrix[a][b]) blBits |= 1 << i;
          if (matrix[b][a]) trBits |= 1 << i;
        }
        expect(blBits).toBe(EXPECTED_VERSION_CODES[sample.version]);
        expect(trBits).toBe(EXPECTED_VERSION_CODES[sample.version]);
      }
    }
  });

  it('produces valid offline <svg> markup with 4-module quiet zone for short and long Maroc VirtualLab URLs', () => {
    const shortUrl = 'https://maroc-virtuallab.vercel.app/lab/ohm';
    const longUrl =
      'https://maroc-virtuallab.vercel.app/lab/phy-2bac-rc-dipole?mode=lab&hide=1&p=%7B%22R%22%3A2200%2C%22C%22%3A470%2C%22E%22%3A12%2C%22switch%22%3A1%7D';

    for (const url of [shortUrl, longUrl]) {
      const matrix = generateQrMatrix(url);
      const expectedDim = matrix.length + 8; // 4-module quiet zone on each side
      const svg = generateQrSvg(url, 260);

      expect(svg.startsWith('<svg ')).toBe(true);
      expect(svg.endsWith('</svg>')).toBe(true);
      expect(svg).toContain(`width="260"`);
      expect(svg).toContain(`height="260"`);
      expect(svg).toContain(`viewBox="0 0 ${expectedDim} ${expectedDim}"`);
      expect(svg).toContain(`fill="#ffffff"`);
      expect(svg).toContain(`fill="#000000"`);
      expect(svg).toContain('<path d="M');
      // Strictly offline — zero external image/network references inside SVG
      expect(svg).not.toContain('<image');
      expect(svg).not.toContain('href=');
      expect(svg).not.toContain('https://');
    }
  });

  it('round-trips a Version 1 QR matrix back to the exact payload with zero Reed-Solomon syndromes', () => {
    const payload = 'https://mvl.ma/tp';
    const matrix = generateQrMatrix(payload);
    const n = matrix.length;
    expect(n).toBe(21);

    const fmt = readFormatCopy1(matrix);
    const formatTable = [0x77c4, 0x72f3, 0x7daa, 0x789d, 0x662f, 0x6318, 0x6c41, 0x6976];
    const mask = formatTable.indexOf(fmt);
    expect(mask).toBeGreaterThanOrEqual(0);

    const isFn = (r: number, c: number): boolean => {
      if (r <= 8 && c <= 8) return true; // Top-left finder + separator + format
      if (r <= 8 && c >= n - 8) return true; // Top-right finder + separator + format
      if (r >= n - 8 && c <= 8) return true; // Bottom-left finder + separator + format + dark module
      if (r === 6 || c === 6) return true; // Timing patterns
      return false;
    };

    const maskBit = (r: number, c: number): boolean => {
      switch (mask) {
        case 0: return (r + c) % 2 === 0;
        case 1: return r % 2 === 0;
        case 2: return c % 3 === 0;
        case 3: return (r + c) % 3 === 0;
        case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
        case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
        case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
        case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
        default: return false;
      }
    };

    const bits: number[] = [];
    let upward = true;
    for (let rightCol = n - 1; rightCol >= 1; rightCol -= 2) {
      if (rightCol === 6) rightCol = 5;
      for (let step = 0; step < n; step++) {
        const row = upward ? n - 1 - step : step;
        for (let dx = 0; dx < 2; dx++) {
          const col = rightCol - dx;
          if (isFn(row, col)) continue;
          const unmasked = matrix[row][col] !== maskBit(row, col);
          bits.push(unmasked ? 1 : 0);
        }
      }
      upward = !upward;
    }

    expect(bits.length).toBe(208); // 26 codewords × 8 bits for V1
    const cw = new Uint8Array(26);
    for (let i = 0; i < 26; i++) {
      let b = 0;
      for (let k = 0; k < 8; k++) b = (b << 1) | bits[i * 8 + k];
      cw[i] = b;
    }

    // Verify all 7 GF(256) Reed-Solomon syndromes evaluate to 0 at alpha^0..alpha^6
    const exp = new Uint8Array(512);
    const log = new Uint8Array(256);
    let x = 1;
    for (let i = 0; i < 255; i++) {
      exp[i] = x;
      log[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) exp[i] = exp[i - 255];
    const mul = (a: number, b: number) => (a === 0 || b === 0 ? 0 : exp[log[a] + log[b]]);

    for (let rootIdx = 0; rootIdx < 7; rootIdx++) {
      const alpha = exp[rootIdx];
      let syndrome = 0;
      for (let i = 0; i < cw.length; i++) {
        syndrome = mul(syndrome, alpha) ^ cw[i];
      }
      expect(syndrome, `RS syndrome S_${rootIdx} must be 0`).toBe(0);
    }

    // Decode Byte Mode header & payload from data codewords
    const mode = cw[0] >>> 4;
    expect(mode).toBe(0b0100);
    const len = ((cw[0] & 0x0f) << 4) | (cw[1] >>> 4);
    expect(len).toBe(payload.length);

    const decodedBytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
      decodedBytes[i] = ((cw[1 + i] & 0x0f) << 4) | (cw[2 + i] >>> 4);
    }
    expect(new TextDecoder().decode(decodedBytes)).toBe(payload);
  });

  it('rejects payloads longer than Version 10-L capacity (271 UTF-8 bytes)', () => {
    expect(QR_MAX_BYTES).toBe(271);
    expect(() => generateQrMatrix('x'.repeat(QR_MAX_BYTES + 1))).toThrow(RangeError);
  });
});

describe('TeacherPanel — Offline QR DataShow & MEN Printable Worksheet', () => {
  const sampleLab = ALL_LABS[0];
  const sampleSheet: CourseSheet = {
    officialFile: 'docs/curriculum/sample.md',
    stream: 'PC / SVT / SM',
    objectives: [
      { fr: 'Vérifier la relation expérimentale en unités SI.', ar: 'التحقق التجريبي من العلاقة بالوحدات العالمية SI.' },
      { fr: 'Exploiter un tableau de mesures et conclure.', ar: 'استثمار جدول القياسات وصياغة الاستنتاج.' },
    ],
    summary: { fr: 'Résumé du cours officiel.', ar: 'ملخص الدرس الرسمي.' },
    keyPoints: [{ fr: 'Point clé 1', ar: 'نقطة أساسية 1' }],
    observations: [
      { fr: 'La grandeur mesurée varie proportionnellement.', ar: 'يتغير المقدار المقاس تناسبياً.' },
    ],
    interpretations: [
      { fr: 'La loi physique est vérifiée aux incertitudes près.', ar: 'القانون الفيزيائي محقق في حدود الارتياب التجريبي.' },
    ],
    toTest: [
      { fr: 'Régler les paramètres initiaux et noter la mesure.', ar: 'اضبط الإعدادات الأولية وسجل القياس.' },
      { fr: 'Doubler la valeur du paramètre principal et comparer.', ar: 'ضاعف قيمة المتغير الرئيسي وقارن النتيجة.' },
    ],
    quiz: [
      {
        question: { fr: 'Quelle unité SI utilise-t-on ?', ar: 'ما هي الوحدة العالمية المستعملة؟' },
        options: [
          { fr: 'Unité SI officielle', ar: 'الوحدة العالمية الرسمية' },
          { fr: 'Unité non standard', ar: 'وحدة غير قياسية' },
        ],
        correctIndex: 0,
        explanation: { fr: 'Toujours convertir dans le système international.', ar: 'يجب دائماً التحويل إلى النظام العالمي للوحدات.' },
      },
    ],
  };

  it('renders cleanly in French (LTR) via SSR with QR Code and MEN printable worksheet controls', () => {
    const html = renderToStaticMarkup(
      React.createElement(TeacherPanel, {
        lab: sampleLab,
        sheet: sampleSheet,
        lang: 'fr',
        hideResults: true,
        onToggleHideResults: () => {},
        projectorMode: false,
        onToggleProjectorMode: () => {},
        params: Object.fromEntries(sampleLab.params.map((p) => [p.key, p.defaultValue])),
        labMode: 'lab',
      })
    );

    expect(html).toContain('dir="ltr"');
    expect(html).toContain('Studio Enseignant');
    expect(html).toContain('QR Code Classe (DataShow)');
    expect(html).toContain('Fiche Élève à Imprimer (PDF)');
    expect(html).toContain('Avec Corrigé Professeur');
    expect(html).toContain('Copier lien TP (Classe)');
    expect(html).toContain('Copier Fiche (.md)');
    expect(html).toContain('Révéler résultats');
  });

  it('renders cleanly in Arabic (RTL) via SSR with QR Code and MEN printable worksheet controls', () => {
    const html = renderToStaticMarkup(
      React.createElement(TeacherPanel, {
        lab: sampleLab,
        sheet: sampleSheet,
        lang: 'ar',
        hideResults: false,
        onToggleHideResults: () => {},
        projectorMode: true,
        onToggleProjectorMode: () => {},
        params: Object.fromEntries(sampleLab.params.map((p) => [p.key, p.defaultValue])),
        labMode: 'real',
      })
    );

    expect(html).toContain('dir="rtl"');
    expect(html).toContain('فضاء الأستاذ');
    expect(html).toContain('رمز QR للقسم (DataShow)');
    expect(html).toContain('ورقة التلميذ للطباعة (PDF)');
    expect(html).toContain('مع تصحيح الأستاذ');
    expect(html).toContain('نسخ رابط التجربة للتلاميذ');
  });

  it('renders the expanded offline QR Code SVG and fullscreen DataShow button when open', () => {
    const htmlFr = renderToStaticMarkup(
      React.createElement(TeacherPanel, {
        lab: sampleLab,
        sheet: sampleSheet,
        lang: 'fr',
        hideResults: true,
        onToggleHideResults: () => {},
        projectorMode: false,
        onToggleProjectorMode: () => {},
        params: Object.fromEntries(sampleLab.params.map((p) => [p.key, p.defaultValue])),
        labMode: 'lab',
        defaultQrOpen: true,
      })
    );

    expect(htmlFr).toContain('<svg ');
    expect(htmlFr).toContain('aria-label="QR Code"');
    expect(htmlFr).toContain('Agrandir QR (Plein écran DataShow)');
    expect(htmlFr).toContain('Résultats masqués');

    const htmlAr = renderToStaticMarkup(
      React.createElement(TeacherPanel, {
        lab: sampleLab,
        sheet: sampleSheet,
        lang: 'ar',
        hideResults: false,
        onToggleHideResults: () => {},
        projectorMode: false,
        onToggleProjectorMode: () => {},
        defaultQrOpen: true,
      })
    );

    expect(htmlAr).toContain('<svg ');
    expect(htmlAr).toContain('تكبير QR (ملء الشاشة DataShow)');
  });

  it('generates official Moroccan MEN printable HTML worksheet with and without Teacher Answer Key', () => {
    const shareUrl = buildClassShareUrl(sampleLab.id, 'lab', true, {}, 'https://maroc-virtuallab.vercel.app');

    // Student-only version (no answer key leaked)
    const studentHtml = buildPrintableMenWorksheetHtml({
      lab: sampleLab,
      sheet: sampleSheet,
      lang: 'fr',
      includeTeacherKey: false,
      shareUrl,
    });

    const escapeForHtml = (s: string) =>
      s
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');

    expect(studentHtml).toContain('Royaume du Maroc');
    expect(studentHtml).toContain('Nom &amp; Prénom');
    expect(studentHtml).toContain('Classe :');
    expect(studentHtml).toContain(sampleLab.curriculumId);
    expect(studentHtml).toContain(escapeForHtml(sampleLab.title.fr));
    expect(studentHtml).toContain(escapeForHtml(sampleLab.title.ar));
    expect(studentHtml).toContain('Tableau des mesures');
    expect(studentHtml).toContain('Questions d’exploitation');
    expect(studentHtml).toContain('<svg ');
    expect(studentHtml).not.toContain('CORRIGÉ PROFESSEUR');

    // Teacher version (with answer key & KaTeX formulas)
    const teacherHtml = buildPrintableMenWorksheetHtml({
      lab: sampleLab,
      sheet: sampleSheet,
      lang: 'fr',
      includeTeacherKey: true,
      shareUrl,
    });

    expect(teacherHtml).toContain('CORRIGÉ PROFESSEUR');
    expect(teacherHtml).toContain('Constats expérimentaux attendus');
    expect(teacherHtml).toContain('Interprétations scientifiques');
    expect(teacherHtml).toContain('katex');

    // Arabic RTL version with teacher key
    const arHtml = buildPrintableMenWorksheetHtml({
      lab: sampleLab,
      sheet: sampleSheet,
      lang: 'ar',
      includeTeacherKey: true,
      shareUrl,
    });

    expect(arHtml).toContain('dir="rtl"');
    expect(arHtml).toContain('المملكة المغربية');
    expect(arHtml).toContain('الاسم والنسب');
    expect(arHtml).toContain('جدول القياسات');
    expect(arHtml).toContain('خاص بالأستاذ');
  });
});
