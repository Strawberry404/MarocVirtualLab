/**
 * 100% Offline ISO/IEC 18004 QR Code Model 2 Generator (ECC Level L, Byte Mode, Versions 1–10).
 * Zero external dependencies, zero network requests — designed for Moroccan classrooms & DataShow projection.
 *
 * Capacity (ECC Level L, UTF-8 byte mode):
 *   V1 (21×21): 17 bytes    V6 (41×41): 134 bytes
 *   V2 (25×25): 32 bytes    V7 (45×45): 154 bytes
 *   V3 (29×29): 53 bytes    V8 (49×49): 192 bytes
 *   V4 (33×33): 78 bytes    V9 (53×53): 230 bytes
 *   V5 (37×37): 106 bytes   V10 (57×57): 271 bytes
 */

interface VersionSpec {
  version: number;
  size: number;
  maxBytes: number;
  totalDataCodewords: number;
  ecPerBlock: number;
  group1Blocks: number;
  group1DataLen: number;
  group2Blocks: number;
  group2DataLen: number;
  alignmentCoords: readonly number[];
}

const VERSION_SPECS: readonly VersionSpec[] = [
  { version: 1, size: 21, maxBytes: 17, totalDataCodewords: 19, ecPerBlock: 7, group1Blocks: 1, group1DataLen: 19, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [] },
  { version: 2, size: 25, maxBytes: 32, totalDataCodewords: 34, ecPerBlock: 10, group1Blocks: 1, group1DataLen: 34, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 18] },
  { version: 3, size: 29, maxBytes: 53, totalDataCodewords: 55, ecPerBlock: 15, group1Blocks: 1, group1DataLen: 55, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 22] },
  { version: 4, size: 33, maxBytes: 78, totalDataCodewords: 80, ecPerBlock: 20, group1Blocks: 1, group1DataLen: 80, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 26] },
  { version: 5, size: 37, maxBytes: 106, totalDataCodewords: 108, ecPerBlock: 26, group1Blocks: 1, group1DataLen: 108, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 30] },
  { version: 6, size: 41, maxBytes: 134, totalDataCodewords: 136, ecPerBlock: 18, group1Blocks: 2, group1DataLen: 68, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 34] },
  { version: 7, size: 45, maxBytes: 154, totalDataCodewords: 156, ecPerBlock: 20, group1Blocks: 2, group1DataLen: 78, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 22, 38] },
  { version: 8, size: 49, maxBytes: 192, totalDataCodewords: 194, ecPerBlock: 24, group1Blocks: 2, group1DataLen: 97, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 24, 42] },
  { version: 9, size: 53, maxBytes: 230, totalDataCodewords: 232, ecPerBlock: 30, group1Blocks: 2, group1DataLen: 116, group2Blocks: 0, group2DataLen: 0, alignmentCoords: [6, 26, 46] },
  { version: 10, size: 57, maxBytes: 271, totalDataCodewords: 274, ecPerBlock: 18, group1Blocks: 2, group1DataLen: 68, group2Blocks: 2, group2DataLen: 69, alignmentCoords: [6, 28, 50] },
];

export const QR_MAX_BYTES = VERSION_SPECS[VERSION_SPECS.length - 1].maxBytes;

// GF(256) lookup tables with primitive polynomial x^8 + x^4 + x^3 + x^2 + 1 (0x11D)
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255];
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

const rsPolyCache = new Map<number, Uint8Array>();

function getRsGeneratorPoly(degree: number): Uint8Array {
  const cached = rsPolyCache.get(degree);
  if (cached) return cached;

  let poly = [1];
  for (let i = 0; i < degree; i++) {
    const next = new Array<number>(poly.length + 1).fill(0);
    const alpha = GF_EXP[i];
    for (let j = 0; j < poly.length; j++) {
      next[j] ^= poly[j];
      next[j + 1] ^= gfMul(poly[j], alpha);
    }
    poly = next;
  }
  const result = Uint8Array.from(poly.slice(1));
  rsPolyCache.set(degree, result);
  return result;
}

function computeRsRemainder(data: Uint8Array, ecCount: number): Uint8Array {
  const gen = getRsGeneratorPoly(ecCount);
  const rem = new Uint8Array(ecCount);
  for (let i = 0; i < data.length; i++) {
    const factor = data[i] ^ rem[0];
    for (let j = 0; j < ecCount - 1; j++) {
      rem[j] = rem[j + 1] ^ gfMul(gen[j], factor);
    }
    rem[ecCount - 1] = gfMul(gen[ecCount - 1], factor);
  }
  return rem;
}

function encodeUtf8Bytes(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

function selectVersion(byteLength: number): VersionSpec {
  for (const spec of VERSION_SPECS) {
    if (byteLength <= spec.maxBytes) {
      return spec;
    }
  }
  throw new RangeError(
    `QR payload too long (${byteLength} UTF-8 bytes; maximum supported is ${QR_MAX_BYTES} bytes for QR Version 10-L).`
  );
}

function buildDataCodewords(payload: Uint8Array, spec: VersionSpec): Uint8Array {
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Mode indicator: Byte mode = 0100
  pushBits(0b0100, 4);

  // Character count indicator: 8 bits for V1–V9, 16 bits for V10+
  const countBits = spec.version <= 9 ? 8 : 16;
  pushBits(payload.length, countBits);

  // Payload bytes
  for (let i = 0; i < payload.length; i++) {
    pushBits(payload[i], 8);
  }

  const capacityBits = spec.totalDataCodewords * 8;

  // Terminator (up to 4 zero bits)
  const terminatorLen = Math.min(4, capacityBits - bits.length);
  for (let i = 0; i < terminatorLen; i++) {
    bits.push(0);
  }

  // Pad to byte boundary
  while (bits.length % 8 !== 0) {
    bits.push(0);
  }

  // Convert to bytes and add alternating 0xEC / 0x11 pad codewords
  const out = new Uint8Array(spec.totalDataCodewords);
  const dataByteCount = bits.length / 8;
  for (let i = 0; i < dataByteCount; i++) {
    let b = 0;
    for (let bit = 0; bit < 8; bit++) {
      b = (b << 1) | bits[i * 8 + bit];
    }
    out[i] = b;
  }

  let padToggle = true;
  for (let i = dataByteCount; i < spec.totalDataCodewords; i++) {
    out[i] = padToggle ? 0xec : 0x11;
    padToggle = !padToggle;
  }

  return out;
}

function interleaveCodewords(dataCodewords: Uint8Array, spec: VersionSpec): Uint8Array {
  const dataBlocks: Uint8Array[] = [];
  const eccBlocks: Uint8Array[] = [];
  let offset = 0;

  for (let i = 0; i < spec.group1Blocks; i++) {
    const block = dataCodewords.slice(offset, offset + spec.group1DataLen);
    offset += spec.group1DataLen;
    dataBlocks.push(block);
    eccBlocks.push(computeRsRemainder(block, spec.ecPerBlock));
  }

  for (let i = 0; i < spec.group2Blocks; i++) {
    const block = dataCodewords.slice(offset, offset + spec.group2DataLen);
    offset += spec.group2DataLen;
    dataBlocks.push(block);
    eccBlocks.push(computeRsRemainder(block, spec.ecPerBlock));
  }

  const totalBlocks = dataBlocks.length;
  const maxDataLen = Math.max(spec.group1DataLen, spec.group2DataLen);
  const totalCodewords = spec.totalDataCodewords + totalBlocks * spec.ecPerBlock;
  const interleaved = new Uint8Array(totalCodewords);
  let idx = 0;

  // Interleave data codewords across blocks
  for (let i = 0; i < maxDataLen; i++) {
    for (let b = 0; b < totalBlocks; b++) {
      if (i < dataBlocks[b].length) {
        interleaved[idx++] = dataBlocks[b][i];
      }
    }
  }

  // Interleave ECC codewords across blocks
  for (let i = 0; i < spec.ecPerBlock; i++) {
    for (let b = 0; b < totalBlocks; b++) {
      interleaved[idx++] = eccBlocks[b][i];
    }
  }

  return interleaved;
}

function computeFormatBits(mask: number): number {
  // ECC Level L format indicator = 01
  const data = (0b01 << 3) | (mask & 7);
  let rem = data;
  for (let i = 0; i < 10; i++) {
    rem = (rem << 1) ^ ((rem >>> 9) * 0x537);
  }
  return ((data << 10) | rem) ^ 0x5412;
}

function computeVersionBits(version: number): number {
  let rem = version;
  for (let i = 0; i < 12; i++) {
    rem = (rem << 1) ^ ((rem >>> 11) * 0x1f25);
  }
  return (version << 12) | rem;
}

function drawFinderPattern(
  modules: boolean[][],
  isFunction: boolean[][],
  top: number,
  left: number
): void {
  const size = modules.length;
  for (let dr = -1; dr <= 7; dr++) {
    for (let dc = -1; dc <= 7; dc++) {
      const r = top + dr;
      const c = left + dc;
      if (r < 0 || r >= size || c < 0 || c >= size) continue;
      const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
      const dist = Math.max(Math.abs(dr - 3), Math.abs(dc - 3));
      const dark = inOuter && dist !== 2;
      modules[r][c] = dark;
      isFunction[r][c] = true;
    }
  }
}

function drawAlignmentPattern(
  modules: boolean[][],
  isFunction: boolean[][],
  centerR: number,
  centerC: number
): void {
  for (let dr = -2; dr <= 2; dr++) {
    for (let dc = -2; dc <= 2; dc++) {
      const dist = Math.max(Math.abs(dr), Math.abs(dc));
      modules[centerR + dr][centerC + dc] = dist !== 1;
      isFunction[centerR + dr][centerC + dc] = true;
    }
  }
}

function drawFormatInfo(
  modules: boolean[][],
  isFunction: boolean[][],
  mask: number
): void {
  const size = modules.length;
  const bits = computeFormatBits(mask);

  const setBit = (r: number, c: number, dark: boolean) => {
    modules[r][c] = dark;
    isFunction[r][c] = true;
  };

  // Copy 1: around top-left finder
  for (let i = 0; i <= 5; i++) setBit(i, 8, ((bits >>> i) & 1) !== 0);
  setBit(7, 8, ((bits >>> 6) & 1) !== 0);
  setBit(8, 8, ((bits >>> 7) & 1) !== 0);
  setBit(8, 7, ((bits >>> 8) & 1) !== 0);
  for (let i = 9; i < 15; i++) setBit(8, 14 - i, ((bits >>> i) & 1) !== 0);

  // Copy 2: top-right & bottom-left
  for (let i = 0; i < 8; i++) setBit(8, size - 1 - i, ((bits >>> i) & 1) !== 0);
  for (let i = 8; i < 15; i++) setBit(size - 15 + i, 8, ((bits >>> i) & 1) !== 0);

  // Always-dark module at (4*version + 9, 8) === (size - 8, 8)
  setBit(size - 8, 8, true);
}

function drawVersionInfo(
  modules: boolean[][],
  isFunction: boolean[][],
  version: number
): void {
  if (version < 7) return;
  const size = modules.length;
  const bits = computeVersionBits(version);

  for (let i = 0; i < 18; i++) {
    const dark = ((bits >>> i) & 1) !== 0;
    const a = size - 11 + (i % 3);
    const b = Math.floor(i / 3);
    // Bottom-left block
    modules[a][b] = dark;
    isFunction[a][b] = true;
    // Top-right block
    modules[b][a] = dark;
    isFunction[b][a] = true;
  }
}

function drawFunctionPatterns(
  modules: boolean[][],
  isFunction: boolean[][],
  spec: VersionSpec
): void {
  const { size, alignmentCoords, version } = spec;

  // Timing patterns (row 6 and col 6)
  for (let i = 0; i < size; i++) {
    const dark = i % 2 === 0;
    modules[6][i] = dark;
    isFunction[6][i] = true;
    modules[i][6] = dark;
    isFunction[i][6] = true;
  }

  // Three 7×7 finder patterns + 1-module white separators
  drawFinderPattern(modules, isFunction, 0, 0);
  drawFinderPattern(modules, isFunction, 0, size - 7);
  drawFinderPattern(modules, isFunction, size - 7, 0);

  // Alignment patterns (skip corners overlapping the 3 finders)
  const numAlign = alignmentCoords.length;
  for (let i = 0; i < numAlign; i++) {
    for (let j = 0; j < numAlign; j++) {
      if (
        (i === 0 && j === 0) ||
        (i === 0 && j === numAlign - 1) ||
        (i === numAlign - 1 && j === 0)
      ) {
        continue;
      }
      drawAlignmentPattern(modules, isFunction, alignmentCoords[i], alignmentCoords[j]);
    }
  }

  // Reserve format info (placeholder mask 0) & version info
  drawFormatInfo(modules, isFunction, 0);
  drawVersionInfo(modules, isFunction, version);
}

function placeCodewords(
  modules: boolean[][],
  isFunction: boolean[][],
  codewords: Uint8Array
): void {
  const size = modules.length;
  const totalBits = codewords.length * 8;
  let bitIdx = 0;
  let upward = true;

  for (let rightCol = size - 1; rightCol >= 1; rightCol -= 2) {
    if (rightCol === 6) rightCol = 5; // Skip vertical timing column

    for (let step = 0; step < size; step++) {
      const row = upward ? size - 1 - step : step;
      for (let dx = 0; dx < 2; dx++) {
        const col = rightCol - dx;
        if (isFunction[row][col]) continue;
        let dark = false;
        if (bitIdx < totalBits) {
          const byteVal = codewords[bitIdx >>> 3];
          dark = ((byteVal >>> (7 - (bitIdx & 7))) & 1) !== 0;
          bitIdx++;
        }
        modules[row][col] = dark;
      }
    }
    upward = !upward;
  }
}

function maskCondition(mask: number, r: number, c: number): boolean {
  switch (mask) {
    case 0:
      return (r + c) % 2 === 0;
    case 1:
      return r % 2 === 0;
    case 2:
      return c % 3 === 0;
    case 3:
      return (r + c) % 3 === 0;
    case 4:
      return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
    case 5:
      return ((r * c) % 2) + ((r * c) % 3) === 0;
    case 6:
      return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
    case 7:
      return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    default:
      return false;
  }
}

function applyMask(
  baseModules: boolean[][],
  isFunction: boolean[][],
  mask: number
): boolean[][] {
  const size = baseModules.length;
  const masked = baseModules.map((row, r) =>
    row.map((val, c) => (isFunction[r][c] ? val : maskCondition(mask, r, c) ? !val : val))
  );
  // Write matching format info bits for this mask
  const dummyFunc = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  drawFormatInfo(masked, dummyFunc, mask);
  return masked;
}

const FINDER_LIKE_A = [true, false, true, true, true, false, true, false, false, false, false];
const FINDER_LIKE_B = [false, false, false, false, true, false, true, true, true, false, true];

function matchesPattern(line: boolean[], start: number, pattern: readonly boolean[]): boolean {
  for (let i = 0; i < pattern.length; i++) {
    if (line[start + i] !== pattern[i]) return false;
  }
  return true;
}

function computePenaltyScore(matrix: boolean[][]): number {
  const size = matrix.length;
  let penalty = 0;

  // Rule N1 (runs of 5+ in rows & cols) and Rule N3 (finder-like 1:1:3:1:1 + 4 light)
  const scoreLine = (line: boolean[]) => {
    let runColor = line[0];
    let runLen = 1;
    for (let i = 1; i < size; i++) {
      if (line[i] === runColor) {
        runLen++;
      } else {
        if (runLen >= 5) penalty += 3 + (runLen - 5);
        runColor = line[i];
        runLen = 1;
      }
    }
    if (runLen >= 5) penalty += 3 + (runLen - 5);

    for (let i = 0; i <= size - 11; i++) {
      if (matchesPattern(line, i, FINDER_LIKE_A) || matchesPattern(line, i, FINDER_LIKE_B)) {
        penalty += 40;
      }
    }
  };

  for (let r = 0; r < size; r++) {
    scoreLine(matrix[r]);
  }
  const colBuf = new Array<boolean>(size);
  for (let c = 0; c < size; c++) {
    for (let r = 0; r < size; r++) colBuf[r] = matrix[r][c];
    scoreLine(colBuf);
  }

  // Rule N2: 2×2 blocks of same color
  for (let r = 0; r < size - 1; r++) {
    for (let c = 0; c < size - 1; c++) {
      const v = matrix[r][c];
      if (v === matrix[r][c + 1] && v === matrix[r + 1][c] && v === matrix[r + 1][c + 1]) {
        penalty += 3;
      }
    }
  }

  // Rule N4: balance of dark vs light modules
  let darkCount = 0;
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if (matrix[r][c]) darkCount++;
    }
  }
  const total = size * size;
  const darkPct = (darkCount * 100) / total;
  const k = Math.floor(Math.abs(darkPct - 50) / 5);
  penalty += k * 10;

  return penalty;
}

/**
 * Generates an ISO/IEC 18004 QR Code Model 2 boolean matrix (ECC Level L, Byte Mode, Versions 1–10).
 * `true` = dark module, `false` = light module.
 */
export function generateQrMatrix(text: string): boolean[][] {
  const payload = encodeUtf8Bytes(text);
  const spec = selectVersion(payload.length);
  const dataCodewords = buildDataCodewords(payload, spec);
  const fullCodewords = interleaveCodewords(dataCodewords, spec);

  const size = spec.size;
  const baseModules = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));
  const isFunction = Array.from({ length: size }, () => new Array<boolean>(size).fill(false));

  drawFunctionPatterns(baseModules, isFunction, spec);
  placeCodewords(baseModules, isFunction, fullCodewords);

  let bestMask = 0;
  let bestScore = Infinity;
  let bestMatrix: boolean[][] = baseModules;

  for (let mask = 0; mask < 8; mask++) {
    const candidate = applyMask(baseModules, isFunction, mask);
    const score = computePenaltyScore(candidate);
    if (score < bestScore) {
      bestScore = score;
      bestMask = mask;
      bestMatrix = candidate;
    }
  }

  void bestMask;
  return bestMatrix;
}

/**
 * Generates a crisp, self-contained, 100% offline SVG string for a scannable QR code
 * with a standard 4-module white quiet zone.
 */
export function generateQrSvg(text: string, size = 220): string {
  const matrix = generateQrMatrix(text);
  const quietZone = 4;
  const dim = matrix.length + quietZone * 2;

  const pathParts: string[] = [];
  for (let r = 0; r < matrix.length; r++) {
    const row = matrix[r];
    let c = 0;
    while (c < row.length) {
      if (row[c]) {
        const startC = c;
        while (c < row.length && row[c]) c++;
        const runLen = c - startC;
        pathParts.push(`M${startC + quietZone} ${r + quietZone}h${runLen}v1h-${runLen}z`);
      } else {
        c++;
      }
    }
  }

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${dim} ${dim}" role="img" aria-label="QR Code" shape-rendering="crispEdges">` +
    `<rect width="${dim}" height="${dim}" fill="#ffffff"/>` +
    `<path d="${pathParts.join('')}" fill="#000000"/>` +
    `</svg>`
  );
}
