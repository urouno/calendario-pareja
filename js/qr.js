(function (global) {
  'use strict';

  const AG = global.AG = global.AG || {};

  /* =========================================================================
     1. Codificación compacta de vinculación en pareja (AG-...)
     Empaqueta el ID del despliegue de Apps Script + clave + perfil sugerido
     sin exponer nunca la URL en el repositorio público.
     ========================================================================= */

  const GAS_PREFIX = 'https://script.google.com/macros/s/';
  const GAS_SUFFIX = '/exec';

  function toBase64Url(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function fromBase64Url(b64u) {
    let b64 = b64u.replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function codificarCodigoPareja(url, clave, perfilSugerido) {
    const u = String(url || '').trim();
    const k = String(clave || '').trim();
    if (!u || !k) return '';

    const payload = { k };
    if (u.startsWith(GAS_PREFIX) && u.endsWith(GAS_SUFFIX)) {
      payload.i = u.slice(GAS_PREFIX.length, u.length - GAS_SUFFIX.length);
    } else {
      payload.u = u;
    }
    if (perfilSugerido) payload.p = perfilSugerido;

    return 'AG-' + toBase64Url(JSON.stringify(payload));
  }

  function decodificarCodigoPareja(texto) {
    if (!texto) return null;
    let limpio = String(texto).trim();

    // Si pegaron el enlace completo con #vincular=AG-...
    const idxHash = limpio.indexOf('vincular=');
    if (idxHash !== -1) {
      limpio = decodeURIComponent(limpio.slice(idxHash + 9).split('&')[0]);
    }
    if (limpio.startsWith('AG-')) {
      limpio = limpio.slice(3);
    }

    try {
      const obj = JSON.parse(fromBase64Url(limpio));
      const url = obj.i ? (GAS_PREFIX + obj.i + GAS_SUFFIX) : String(obj.u || '');
      const clave = String(obj.k || '');
      if (!url || !clave) return null;
      return {
        url,
        clave,
        perfilSugerido: obj.p || ''
      };
    } catch (_) {
      return null;
    }
  }

  function construirEnlacePareja(url, clave, perfilSugerido) {
    const codigo = codificarCodigoPareja(url, clave, perfilSugerido);
    if (!codigo) return '';
    const base = global.location.origin + global.location.pathname;
    return `${base}#vincular=${codigo}`;
  }

  /* =========================================================================
     2. Generador QR ISO/IEC 18004 (Nivel L, Modo Byte, Versiones 1–12)
     100% local en SVG: la URL secreta de Google Sheets jamás sale a terceros.
     ========================================================================= */

  // [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data, alignCoords]
  const TABLA_QR_L = [
    null,
    [26, 7, 1, 19, 0, 0, []],
    [44, 10, 1, 34, 0, 0, [6, 18]],
    [70, 15, 1, 55, 0, 0, [6, 22]],
    [100, 20, 1, 80, 0, 0, [6, 26]],
    [134, 26, 1, 108, 0, 0, [6, 30]],
    [172, 18, 2, 68, 0, 0, [6, 34]],
    [196, 20, 2, 78, 0, 0, [6, 22, 38]],
    [242, 24, 2, 97, 0, 0, [6, 24, 42]],
    [292, 30, 2, 116, 0, 0, [6, 26, 46]],
    [346, 18, 2, 68, 2, 69, [6, 28, 50]],
    [404, 20, 4, 81, 0, 0, [6, 30, 54]],
    [466, 24, 2, 92, 2, 93, [6, 32, 58]]
  ];

  const GF_EXP = new Uint8Array(512);
  const GF_LOG = new Uint8Array(256);
  (function initGF() {
    let x = 1;
    for (let i = 0; i < 255; i++) {
      GF_EXP[i] = x;
      GF_LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (let i = 255; i < 512; i++) GF_EXP[i] = GF_EXP[i - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return GF_EXP[GF_LOG[a] + GF_LOG[b]];
  }

  function rsGeneratorPoly(degree) {
    let poly = [1];
    for (let i = 0; i < degree; i++) {
      const next = new Array(poly.length + 1).fill(0);
      const factor = GF_EXP[i];
      for (let j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsComputeRemainder(data, ecLen) {
    const gen = rsGeneratorPoly(ecLen);
    const res = new Uint8Array(ecLen);
    for (let i = 0; i < data.length; i++) {
      const factor = data[i] ^ res[0];
      for (let j = 0; j < ecLen - 1; j++) res[j] = res[j + 1];
      res[ecLen - 1] = 0;
      if (factor !== 0) {
        for (let j = 0; j < ecLen; j++) {
          res[j] ^= gfMul(gen[j + 1], factor);
        }
      }
    }
    return res;
  }

  function elegirVersion(numBytes) {
    for (let v = 1; v < TABLA_QR_L.length; v++) {
      const spec = TABLA_QR_L[v];
      const capDataBits = (spec[2] * spec[3] + spec[4] * spec[5]) * 8;
      const countBits = v <= 9 ? 8 : 16;
      if (4 + countBits + numBytes * 8 <= capDataBits) return v;
    }
    throw new Error('Texto demasiado largo para QR compacto');
  }

  function construirCodewords(bytes, version) {
    const spec = TABLA_QR_L[version];
    const totalData = spec[2] * spec[3] + spec[4] * spec[5];
    const bits = [];
    const pushBits = (val, len) => {
      for (let i = len - 1; i >= 0; i--) bits.push((val >>> i) & 1);
    };

    // Modo Byte = 0100
    pushBits(0b0100, 4);
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (let i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    const maxBits = totalData * 8;
    const term = Math.min(4, maxBits - bits.length);
    pushBits(0, term);
    while (bits.length % 8 !== 0) bits.push(0);

    const dataCw = new Uint8Array(totalData);
    let idx = 0;
    for (let i = 0; i < bits.length; i += 8) {
      let b = 0;
      for (let j = 0; j < 8; j++) b = (b << 1) | bits[i + j];
      dataCw[idx++] = b;
    }
    let padToggle = true;
    while (idx < totalData) {
      dataCw[idx++] = padToggle ? 0xEC : 0x11;
      padToggle = !padToggle;
    }

    // Dividir en bloques y calcular Reed-Solomon
    const ecLen = spec[1];
    const blocksData = [];
    const blocksEc = [];
    let offset = 0;
    for (let b = 0; b < spec[2]; b++) {
      const slice = dataCw.slice(offset, offset + spec[3]);
      offset += spec[3];
      blocksData.push(slice);
      blocksEc.push(rsComputeRemainder(slice, ecLen));
    }
    for (let b = 0; b < spec[4]; b++) {
      const slice = dataCw.slice(offset, offset + spec[5]);
      offset += spec[5];
      blocksData.push(slice);
      blocksEc.push(rsComputeRemainder(slice, ecLen));
    }

    const finalCw = [];
    const maxBlockLen = Math.max(spec[3], spec[5]);
    for (let i = 0; i < maxBlockLen; i++) {
      for (let b = 0; b < blocksData.length; b++) {
        if (i < blocksData[b].length) finalCw.push(blocksData[b][i]);
      }
    }
    for (let i = 0; i < ecLen; i++) {
      for (let b = 0; b < blocksEc.length; b++) {
        finalCw.push(blocksEc[b][i]);
      }
    }
    return finalCw;
  }

  function calcularBitsFormato(mask) {
    // Nivel L = 01
    const data = (0b01 << 3) | mask;
    let rem = data << 10;
    for (let i = 4; i >= 0; i--) {
      if ((rem >>> (i + 10)) & 1) rem ^= (0x537 << i);
    }
    return ((data << 10) | rem) ^ 0x5412;
  }

  function calcularBitsVersion(version) {
    let rem = version << 12;
    for (let i = 5; i >= 0; i--) {
      if ((rem >>> (i + 12)) & 1) rem ^= (0x1F25 << i);
    }
    return (version << 12) | rem;
  }

  function crearMatrizBase(version) {
    const size = version * 4 + 17;
    const modules = Array.from({ length: size }, () => new Uint8Array(size));
    const isFunc = Array.from({ length: size }, () => new Uint8Array(size));

    const setFunc = (r, c, dark) => {
      if (r < 0 || r >= size || c < 0 || c >= size) return;
      modules[r][c] = dark ? 1 : 0;
      isFunc[r][c] = 1;
    };

    const drawFinder = (r0, c0) => {
      for (let dy = -1; dy <= 7; dy++) {
        for (let dx = -1; dx <= 7; dx++) {
          const dist = Math.max(Math.abs(dx - 3), Math.abs(dy - 3));
          const dark = dist !== 2 && dist !== 4;
          setFunc(r0 + dy, c0 + dx, dark);
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Timing patterns
    for (let i = 8; i < size - 8; i++) {
      setFunc(6, i, i % 2 === 0);
      setFunc(i, 6, i % 2 === 0);
    }

    // Alignment patterns
    const coords = TABLA_QR_L[version][6];
    for (let i = 0; i < coords.length; i++) {
      for (let j = 0; j < coords.length; j++) {
        const r = coords[i], c = coords[j];
        if ((r === 6 && c === 6) || (r === 6 && c === size - 7) || (r === size - 7 && c === 6)) continue;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            setFunc(r + dy, c + dx, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
          }
        }
      }
    }

    // Dark module & reservado de formato
    setFunc(size - 8, 8, true);
    for (let i = 0; i <= 8; i++) {
      if (!isFunc[8][i]) setFunc(8, i, false);
      if (!isFunc[i][8]) setFunc(i, 8, false);
    }
    for (let i = 0; i < 8; i++) {
      if (!isFunc[8][size - 1 - i]) setFunc(8, size - 1 - i, false);
      if (!isFunc[size - 1 - i][8]) setFunc(size - 1 - i, 8, false);
    }

    // Bloques de versión (para v >= 7)
    if (version >= 7) {
      const vBits = calcularBitsVersion(version);
      for (let i = 0; i < 18; i++) {
        const bit = ((vBits >>> i) & 1) === 1;
        const a = size - 11 + (i % 3);
        const b = Math.floor(i / 3);
        setFunc(a, b, bit);
        setFunc(b, a, bit);
      }
    }

    return { size, modules, isFunc };
  }

  function escribirFormato(modules, size, mask) {
    const bits = calcularBitsFormato(mask);
    // Copia superior-izquierda: bit 0..5 en col 8 filas 0..5; bit 6 en (7,8); bit 7 en (8,8); bit 8 en (8,7); bit 9..14 en fila 8 cols 5..0
    for (let i = 0; i <= 5; i++) modules[i][8] = (bits >>> i) & 1;
    modules[7][8] = (bits >>> 6) & 1;
    modules[8][8] = (bits >>> 7) & 1;
    modules[8][7] = (bits >>> 8) & 1;
    for (let i = 9; i <= 14; i++) modules[8][14 - i] = (bits >>> i) & 1;

    // Copia dividida: bit 0..7 en fila 8 cols (size-1)..(size-8); bit 8..14 en col 8 filas (size-7)..(size-1)
    for (let i = 0; i <= 7; i++) modules[8][size - 1 - i] = (bits >>> i) & 1;
    for (let i = 8; i <= 14; i++) modules[size - 15 + i][8] = (bits >>> i) & 1;
    modules[size - 8][8] = 1;
  }

  function aplicaMascara(mask, r, c) {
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
  }

  function penalizacionQR(m, size) {
    let score = 0;
    // Regla 1: rachas horizontales y verticales >= 5
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (m[r][c] === m[r][c - 1]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else run = 1;
      }
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (m[r][c] === m[r - 1][c]) {
          run++;
          if (run === 5) score += 3;
          else if (run > 5) score += 1;
        } else run = 1;
      }
    }
    // Regla 2: cuadros 2x2
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = m[r][c];
        if (v === m[r][c + 1] && v === m[r + 1][c] && v === m[r + 1][c + 1]) score += 3;
      }
    }
    return score;
  }

  function generarMatrizQR(texto) {
    const bytes = new TextEncoder().encode(String(texto));
    const version = elegirVersion(bytes.length);
    const codewords = construirCodewords(bytes, version);
    const base = crearMatrizBase(version);
    const size = base.size;

    // Colocar bits en zigzag de derecha a izquierda
    let bitIdx = 0;
    const totalBits = codewords.length * 8;
    let upward = true;
    for (let right = size - 1; right >= 1; right -= 2) {
      if (right === 6) right = 5;
      for (let vert = 0; vert < size; vert++) {
        const r = upward ? size - 1 - vert : vert;
        for (let j = 0; j < 2; j++) {
          const c = right - j;
          if (!base.isFunc[r][c]) {
            let dark = 0;
            if (bitIdx < totalBits) {
              dark = (codewords[bitIdx >>> 3] >>> (7 - (bitIdx & 7))) & 1;
              bitIdx++;
            }
            base.modules[r][c] = dark;
          }
        }
      }
      upward = !upward;
    }

    // Elegir la mejor máscara (0..7)
    let mejorMask = 0;
    let mejorScore = Infinity;
    let mejorMatriz = null;

    for (let mask = 0; mask < 8; mask++) {
      const copia = base.modules.map(fila => Uint8Array.from(fila));
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!base.isFunc[r][c] && aplicaMascara(mask, r, c)) {
            copia[r][c] ^= 1;
          }
        }
      }
      escribirFormato(copia, size, mask);
      const sc = penalizacionQR(copia, size);
      if (sc < mejorScore) {
        mejorScore = sc;
        mejorMask = mask;
        mejorMatriz = copia;
      }
    }

    return { size, matrix: mejorMatriz, version, mask: mejorMask };
  }

  function generarQRSVG(texto, margenModulos) {
    const margin = margenModulos == null ? 3 : margenModulos;
    const qr = generarMatrizQR(texto);
    const total = qr.size + margin * 2;
    let paths = '';
    for (let r = 0; r < qr.size; r++) {
      for (let c = 0; c < qr.size; c++) {
        if (qr.matrix[r][c]) {
          paths += `M${c + margin},${r + margin}h1v1h-1z`;
        }
      }
    }
    // Alto contraste blanco/negro para escaneo instantáneo desde la cámara del iPhone
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges" role="img" aria-label="Código QR de vinculación"><rect width="${total}" height="${total}" rx="2.5" fill="#FFFFFF"/><path d="${paths}" fill="#000000"/></svg>`;
  }

  AG.qr = {
    codificarCodigoPareja,
    decodificarCodigoPareja,
    construirEnlacePareja,
    generarMatrizQR,
    generarQRSVG
  };
})(window);
