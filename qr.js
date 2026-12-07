/* qr.js — Gerador de QR Code em JS puro (modo byte, correção de erro nível M, versões 1–10).
   Implementação independente, sem dependências, seguindo a ISO/IEC 18004.
   Uso: QRCode.encode(texto) -> {version, size, mask, modules}
        QRCode.draw(canvas, texto) -> desenha o QR com zona de silêncio e devolve {version, size, mask}
        QRCode.toDataURL(texto, scale) -> data URL PNG (navegador) */
(function (root) {
  "use strict";

  /* ---------- Tabelas (nível M, versões 1–10) ---------- */
  var TOTAL_CODEWORDS = [26, 44, 70, 100, 134, 172, 196, 242, 292, 346];
  var EC_PER_BLOCK    = [10, 16, 26, 18, 24, 16, 18, 22, 22, 26];
  var DATA_CODEWORDS  = [16, 28, 44, 64, 86, 108, 124, 154, 182, 216];
  /* blocos de dados (codewords por bloco; grupo 1 = blocos mais curtos) */
  var DATA_BLOCKS = [
    [16], [28], [44], [32, 32], [43, 43], [27, 27, 27, 27],
    [31, 31, 31, 31], [38, 38, 39, 39], [36, 36, 36, 37, 37], [43, 43, 43, 43, 44]
  ];
  var BYTE_CAPACITY_M = [14, 26, 42, 62, 84, 106, 122, 152, 180, 213];
  var ALIGN_POS = [
    [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34],
    [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]
  ];
  var REMAINDER_BITS = [0, 7, 7, 7, 7, 7, 0, 0, 0, 0];

  /* ---------- Galois Field GF(256), polinômio primitivo 0x11D ---------- */
  var EXP = new Array(512), LOG = new Array(256);
  (function () {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x; LOG[x] = i;
      x <<= 1; if (x & 0x100) x ^= 0x11D;
    }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();
  function gfMul(a, b) { return (a === 0 || b === 0) ? 0 : EXP[LOG[a] + LOG[b]]; }
  function gfDiv(a, b) { return a === 0 ? 0 : EXP[(LOG[a] - LOG[b] + 255) % 255]; }

  /* Polinômio gerador Reed-Solomon de grau `degree`: prod (x - α^i), i=0..degree-1 */
  function rsGeneratorPoly(degree) {
    var poly = [1];
    for (var i = 0; i < degree; i++) {
      var next = new Array(poly.length + 1).fill(0);
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j]; /* x * poly (deslocado) */
        next[j + 1] ^= gfMul(poly[j], EXP[i]); /* α^i * poly */
      }
      poly = next;
    }
    return poly; /* poly[0] = coef. de x^degree ... poly[degree] = termo constante */
  }
  /* Resto da divisão polinomial: devolve `degree` codewords de correção */
  function rsRemainder(data, degree) {
    var gen = rsGeneratorPoly(degree);
    var res = new Array(degree).fill(0);
    for (var i = 0; i < data.length; i++) {
      var factor = data[i] ^ res[0];
      res.shift(); res.push(0);
      for (var j = 0; j < degree; j++) res[j] ^= gfMul(gen[j + 1], factor);
    }
    return res;
  }

  /* ---------- BCH: informação de formato e de versão ---------- */
  function bchDigit(n) { var d = 0; while (n !== 0) { d++; n >>>= 1; } return d; }
  function getBCHTypeInfo(data) { /* 5 bits -> 15 bits (gerador 0x537), XOR máscara 0x5412 */
    var d = data << 10;
    while (bchDigit(d) - bchDigit(0x537) >= 0) d ^= (0x537 << (bchDigit(d) - bchDigit(0x537)));
    return ((data << 10) | d) ^ 0x5412;
  }
  function getBCHTypeNumber(data) { /* versão (6 bits) -> 18 bits (gerador 0x1F25) */
    var d = data << 12;
    while (bchDigit(d) - bchDigit(0x1F25) >= 0) d ^= (0x1F25 << (bchDigit(d) - bchDigit(0x1F25)));
    return (data << 12) | d;
  }

  /* ---------- Máscaras ---------- */
  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return (r * c) % 2 + (r * c) % 3 === 0;
      case 6: return ((r * c) % 2 + (r * c) % 3) % 2 === 0;
      case 7: return ((r + c) % 2 + (r * c) % 3) % 2 === 0;
    }
    return false;
  }

  /* ---------- UTF-8 ---------- */
  function utf8Bytes(str) {
    var bytes = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) bytes.push(c);
      else if (c < 0x800) bytes.push(0xC0 | (c >> 6), 0x80 | (c & 0x3F));
      else if (c >= 0xD800 && c <= 0xDBFF && i + 1 < str.length) {
        var c2 = str.charCodeAt(i + 1);
        if (c2 >= 0xDC00 && c2 <= 0xDFFF) {
          var cp = 0x10000 + ((c - 0xD800) << 10) + (c2 - 0xDC00);
          bytes.push(0xF0 | (cp >> 18), 0x80 | ((cp >> 12) & 0x3F), 0x80 | ((cp >> 6) & 0x3F), 0x80 | (cp & 0x3F));
          i++;
        } else bytes.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F));
      } else bytes.push(0xE0 | (c >> 12), 0x80 | ((c >> 6) & 0x3F), 0x80 | (c & 0x3F));
    }
    return bytes;
  }

  /* ---------- Montagem do fluxo de bits de dados ---------- */
  function buildDataCodewords(text, version) {
    var bytes = utf8Bytes(text);
    var countBits = version <= 9 ? 8 : 16;
    var totalBits = DATA_CODEWORDS[version - 1] * 8;
    var bits = [];
    function put(val, len) { for (var i = len - 1; i >= 0; i--) bits.push((val >> i) & 1); }
    put(0x4, 4);                 /* modo byte */
    put(bytes.length, countBits); /* contagem de caracteres */
    for (var i = 0; i < bytes.length; i++) put(bytes[i], 8);
    var term = Math.min(4, totalBits - bits.length);
    for (var t = 0; t < term; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);
    var pad = [0xEC, 0x11], pi = 0;
    while (bits.length < totalBits) { put(pad[pi % 2], 8); pi++; }
    var cw = [];
    for (var b = 0; b < bits.length; b += 8) {
      var v = 0;
      for (var k = 0; k < 8; k++) v = (v << 1) | bits[b + k];
      cw.push(v);
    }
    return cw;
  }
  function interleave(dataCw, version) {
    var ecLen = EC_PER_BLOCK[version - 1];
    var blocks = DATA_BLOCKS[version - 1];
    var dataBlocks = [], ecBlocks = [], off = 0;
    for (var i = 0; i < blocks.length; i++) {
      var chunk = dataCw.slice(off, off + blocks[i]); off += blocks[i];
      dataBlocks.push(chunk);
      ecBlocks.push(rsRemainder(chunk, ecLen));
    }
    var out = [];
    var maxData = Math.max.apply(null, blocks);
    for (var c = 0; c < maxData; c++)
      for (var b = 0; b < dataBlocks.length; b++)
        if (c < dataBlocks[b].length) out.push(dataBlocks[b][c]);
    for (var e = 0; e < ecLen; e++)
      for (var b2 = 0; b2 < ecBlocks.length; b2++) out.push(ecBlocks[b2][e]);
    return out;
  }

  /* ---------- Matriz ---------- */
  function emptyMatrix(size) {
    var m = [], f = [];
    for (var r = 0; r < size; r++) { m.push(new Array(size).fill(null)); f.push(new Array(size).fill(false)); }
    return { modules: m, isFunction: f, size: size };
  }
  function placeFinder(mat, r0, c0) {
    for (var r = -1; r <= 7; r++) for (var c = -1; c <= 7; c++) {
      var rr = r0 + r, cc = c0 + c;
      if (rr < 0 || cc < 0 || rr >= mat.size || cc >= mat.size) continue;
      var onSep = (r === -1 || r === 7 || c === -1 || c === 7);
      var dark;
      if (onSep) dark = false;
      else dark = (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
      mat.modules[rr][cc] = dark; mat.isFunction[rr][cc] = true;
    }
  }
  function placeAlignment(mat, r, c) {
    for (var dr = -2; dr <= 2; dr++) for (var dc = -2; dc <= 2; dc++) {
      var dark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
      mat.modules[r + dr][c + dc] = dark; mat.isFunction[r + dr][c + dc] = true;
    }
  }
  function setupFunctionPatterns(mat, version) {
    var size = mat.size;
    placeFinder(mat, 0, 0);
    placeFinder(mat, 0, size - 7);
    placeFinder(mat, size - 7, 0);
    for (var i = 8; i < size - 8; i++) { /* timing */
      var dark = i % 2 === 0;
      mat.modules[6][i] = dark; mat.isFunction[6][i] = true;
      mat.modules[i][6] = dark; mat.isFunction[i][6] = true;
    }
    var pos = ALIGN_POS[version - 1];
    for (var a = 0; a < pos.length; a++) for (var b = 0; b < pos.length; b++) {
      var r = pos[a], c = pos[b];
      /* pula só os centros que caem sobre os finders (6,6), (6,size-7) e (size-7,6);
         sobrepor a linha/coluna de timing é correto — o padrão de alinhamento prevalece */
      if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
      placeAlignment(mat, r, c);
    }
    /* informação de formato (reserva com valor falso; escrita depois) + versão */
    for (var i = 0; i < 15; i++) {
      var r1, c1, r2, c2;
      if (i < 6) { r1 = i; c1 = 8; }
      else if (i < 8) { r1 = i + 1; c1 = 8; }
      else { r1 = size - 15 + i; c1 = 8; }
      if (i < 8) { r2 = 8; c2 = size - i - 1; }
      else if (i < 9) { r2 = 8; c2 = 15 - i; }
      else { r2 = 8; c2 = 15 - i - 1; }
      mat.modules[r1][c1] = false; mat.isFunction[r1][c1] = true;
      mat.modules[r2][c2] = false; mat.isFunction[r2][c2] = true;
    }
    mat.modules[size - 8][8] = true; mat.isFunction[size - 8][8] = true; /* módulo escuro */
    if (version >= 7) {
      for (var v = 0; v < 18; v++) {
        mat.modules[Math.floor(v / 3)][(v % 3) + size - 11] = false;
        mat.isFunction[Math.floor(v / 3)][(v % 3) + size - 11] = true;
        mat.modules[(v % 3) + size - 11][Math.floor(v / 3)] = false;
        mat.isFunction[(v % 3) + size - 11][Math.floor(v / 3)] = true;
      }
    }
  }
  function writeFormatInfo(mat, mask) {
    var data = getBCHTypeInfo(mask); /* nível M = 00 */
    var size = mat.size;
    for (var i = 0; i < 15; i++) {
      var mod = ((data >> i) & 1) === 1;
      if (i < 6) mat.modules[i][8] = mod;
      else if (i < 8) mat.modules[i + 1][8] = mod;
      else mat.modules[size - 15 + i][8] = mod;
      if (i < 8) mat.modules[8][size - i - 1] = mod;
      else if (i < 9) mat.modules[8][15 - i] = mod;
      else mat.modules[8][15 - i - 1] = mod;
    }
    mat.modules[size - 8][8] = true; /* módulo escuro */
  }
  function writeVersionInfo(mat, version) {
    if (version < 7) return;
    var bits = getBCHTypeNumber(version);
    var size = mat.size;
    for (var i = 0; i < 18; i++) {
      var mod = ((bits >> i) & 1) === 1;
      mat.modules[Math.floor(i / 3)][(i % 3) + size - 11] = mod;
      mat.modules[(i % 3) + size - 11][Math.floor(i / 3)] = mod;
    }
  }
  /* ---------- Penalidade (escolha da melhor máscara) ---------- */
  function penalty(mat) {
    var size = mat.size, m = mat.modules, score = 0;
    function runScore(line) {
      var s = 0, run = 1, prev = line[0];
      for (var i = 1; i < line.length; i++) {
        if (line[i] === prev) run++;
        else { if (run >= 5) s += 3 + (run - 5); run = 1; prev = line[i]; }
      }
      if (run >= 5) s += 3 + (run - 5);
      return s;
    }
    for (var r = 0; r < size; r++) score += runScore(m[r]);
    for (var c = 0; c < size; c++) {
      var col = []; for (var rr = 0; rr < size; rr++) col.push(m[rr][c]);
      score += runScore(col);
    }
    for (var r2 = 0; r2 < size - 1; r2++) for (var c2 = 0; c2 < size - 1; c2++) {
      var v = m[r2][c2];
      if (v === m[r2][c2 + 1] && v === m[r2 + 1][c2] && v === m[r2 + 1][c2 + 1]) score += 3;
    }
    var pat1 = [true, false, true, true, true, false, true, false, false, false, false];
    var pat2 = [false, false, false, false, true, false, true, true, true, false, true];
    function patScore(line) {
      var s = 0;
      for (var i = 0; i <= line.length - 11; i++) {
        var ok1 = true, ok2 = true;
        for (var k = 0; k < 11; k++) {
          if (line[i + k] !== pat1[k]) ok1 = false;
          if (line[i + k] !== pat2[k]) ok2 = false;
        }
        if (ok1 || ok2) s += 40;
      }
      return s;
    }
    for (var r3 = 0; r3 < size; r3++) score += patScore(m[r3]);
    for (var c3 = 0; c3 < size; c3++) {
      var col3 = []; for (var rr3 = 0; rr3 < size; rr3++) col3.push(m[rr3][c3]);
      score += patScore(col3);
    }
    var dark = 0;
    for (var r4 = 0; r4 < size; r4++) for (var c4 = 0; c4 < size; c4++) if (m[r4][c4]) dark++;
    var pct = dark * 100 / (size * size);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  /* ---------- API pública ---------- */
  function chooseVersion(text) {
    var len = utf8Bytes(text).length;
    for (var v = 1; v <= 10; v++) {
      var countBits = v <= 9 ? 8 : 16;
      if (4 + countBits + len * 8 <= DATA_CODEWORDS[v - 1] * 8) return v;
    }
    return 0; /* não cabe nas versões 1–10 (nível M) */
  }
  function encode(text) {
    if (typeof text !== "string") text = String(text);
    var version = chooseVersion(text);
    if (!version) throw new Error("QR: texto longo demais para as versões 1–10 (nível M, máx. " + BYTE_CAPACITY_M[9] + " bytes)");
    var size = 21 + 4 * (version - 1);
    var dataCw = buildDataCodewords(text, version);
    var allCw = interleave(dataCw, version);
    var bitCount = allCw.length * 8 + REMAINDER_BITS[version - 1];
    var bits = [];
    for (var i = 0; i < allCw.length; i++)
      for (var b = 7; b >= 0; b--) bits.push((allCw[i] >> b) & 1);
    for (var rb = 0; rb < REMAINDER_BITS[version - 1]; rb++) bits.push(0);
    if (bits.length !== bitCount) throw new Error("QR: inconsistência interna no fluxo de bits");
    /* monta o fluxo final como codewords + bits de resto para o mapeamento */
    var finalCw = allCw.slice();
    var best = null;
    for (var mask = 0; mask < 8; mask++) {
      var mat = emptyMatrix(size);
      setupFunctionPatterns(mat, version);
      mapDataBits(mat, bits, mask);
      writeFormatInfo(mat, mask);
      writeVersionInfo(mat, version);
      var sc = penalty(mat);
      if (!best || sc < best.score) best = { mask: mask, score: sc, modules: mat.modules };
    }
    return { version: version, size: size, mask: best.mask, penalty: best.score, modules: best.modules, ecLevel: "M" };
  }
  function mapDataBits(mat, bits, mask) {
    var size = mat.size;
    var inc = -1, row = size - 1, idx = 0;
    for (var col = size - 1; col > 0; col -= 2) {
      if (col === 6) col -= 1;
      for (;;) {
        for (var c = 0; c < 2; c++) {
          if (mat.modules[row][col - c] === null) {
            var dark = idx < bits.length ? bits[idx] === 1 : false;
            if (maskBit(mask, row, col - c)) dark = !dark;
            mat.modules[row][col - c] = dark;
            idx++;
          }
        }
        row += inc;
        if (row < 0 || size <= row) { row -= inc; inc = -inc; break; }
      }
    }
  }
  function draw(canvas, text, opts) {
    opts = opts || {};
    var info = encode(text);
    var quiet = opts.quiet == null ? 4 : opts.quiet;
    var scale = opts.scale || Math.max(2, Math.floor((opts.pixels || 220) / (info.size + quiet * 2)));
    var px = (info.size + quiet * 2) * scale;
    canvas.width = px; canvas.height = px;
    var ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, px, px);
    ctx.fillStyle = "#000000";
    for (var r = 0; r < info.size; r++)
      for (var c = 0; c < info.size; c++)
        if (info.modules[r][c]) ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
    return info;
  }
  function toDataURL(text, opts) {
    var cv = document.createElement("canvas");
    draw(cv, text, opts);
    return cv.toDataURL("image/png");
  }

  var QRCode = {
    encode: encode, draw: draw, toDataURL: toDataURL,
    chooseVersion: chooseVersion, byteCapacity: BYTE_CAPACITY_M.slice(),
    /* expostos para validação/testes */
    _internals: { getBCHTypeInfo: getBCHTypeInfo, getBCHTypeNumber: getBCHTypeNumber, maskBit: maskBit, utf8Bytes: utf8Bytes, buildDataCodewords: buildDataCodewords, interleave: interleave, rsRemainder: rsRemainder, penalty: penalty }
  };
  root.QRCode = QRCode;
  if (typeof module !== "undefined" && module.exports) module.exports = QRCode;
})(typeof window !== "undefined" ? window : globalThis);
