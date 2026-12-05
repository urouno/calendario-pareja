/**
 * Agenda Nocturna · Calendario en Pareja — API de Google Apps Script
 *
 * El repositorio en GitHub es público, por lo que esta hoja y su URL quedan ocultas.
 * Ningún dato sale sin presentar la CLAVE_ACCESO configurada abajo.
 *
 * Pasos de instalación (solo una vez):
 * 1. Abre tu hoja PER_App_Calendario_Pareja en Google Sheets.
 * 2. Ve a Extensiones → Apps Script.
 * 3. Borra el contenido de Código.gs y pega este archivo completo.
 * 4. Cambia el valor de CLAVE_ACCESO (línea 23) por una clave propia para ustedes dos.
 * 5. Guarda (Cmd+S / Ctrl+S).
 * 6. Haz clic en Implementar → Nueva implementación:
 *    - Tipo: Aplicación web
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier persona
 * 7. Autoriza los permisos y copia la URL que termina en /exec.
 * 8. Abre la app web en tu iPhone, pega la URL /exec + tu clave, y comparte con tu pareja
 *    usando el Código QR o el código corto AG-... desde Ajustes / Sincronización.
 */

// Cambia esta clave por la que ustedes elijan (debe coincidir con la que escribas al conectar la app):
const CLAVE_ACCESO = 'pareja-2026';

const HOJAS = {
  eventos: 'Eventos',
  calendarios: 'Calendarios',
  cambios: 'Cambios',
  ajustes: 'Ajustes'
};

const ESQUEMA = {
  Eventos: [
    'id', 'tipo', 'titulo', 'calendario_id', 'todo_el_dia',
    'inicio_fecha', 'inicio_hora', 'fin_fecha', 'fin_hora',
    'repeticion', 'ubicacion', 'invitados', 'avisos', 'notas',
    'completado', 'completados_fechas', 'excepciones_fechas',
    'creado_por', 'creado_en', 'actualizado_por', 'actualizado_en', 'borrado'
  ],
  Calendarios: [
    'id', 'nombre', 'color', 'grupo', 'compartido', 'orden', 'actualizado_en', 'borrado'
  ],
  Cambios: [
    'id_cambio', 'fecha_hora', 'autor', 'accion', 'entidad_id', 'titulo', 'calendario_id', 'detalle_json'
  ],
  Ajustes: [
    'clave', 'valor', 'actualizado'
  ]
};

const CALENDARIOS_BASE = [
  ['novios', 'Novios', '#FF6B8B', 'mis', 'Compartido', 1, '2026-01-01T00:00:00.000Z', ''],
  ['arturo', 'Arturo', '#38BDF8', 'mis', '', 2, '2026-01-01T00:00:00.000Z', ''],
  ['finanzas', 'Finanzas y pagos', '#34D399', 'mis', 'Compartido', 3, '2026-01-01T00:00:00.000Z', ''],
  ['recordatorios', 'Recordatorios programados', '#FB923C', 'mis', '', 4, '2026-01-01T00:00:00.000Z', ''],
  ['mariana', 'Mariana', '#A78BFA', 'compartidos', 'Compartido', 5, '2026-01-01T00:00:00.000Z', ''],
  ['cumpleanos', 'Cumpleaños', '#FBBF24', 'compartidos', 'Compartido', 6, '2026-01-01T00:00:00.000Z', ''],
  ['festivos_mx', 'Días festivos de México', '#2DD4BF', 'compartidos', '', 7, '2026-01-01T00:00:00.000Z', '']
];

const COLS_TEXTO_PLANO = {
  inicio_fecha: true,
  fin_fecha: true,
  inicio_hora: true,
  fin_hora: true,
  creado_en: true,
  actualizado_en: true,
  fecha_hora: true,
  actualizado: true,
  completados_fechas: true,
  excepciones_fechas: true
};

function obtenerClave_() {
  try {
    const prop = PropertiesService.getScriptProperties().getProperty('CLAVE_ACCESO');
    if (prop && String(prop).trim()) return String(prop).trim();
  } catch (_) {}
  return String(CLAVE_ACCESO || '').trim();
}

function json_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Crea o repara las pestañas y encabezados si se ejecuta en una hoja en blanco.
 */
function inicializarHoja() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  asegurarEsquema_(ss);
  return 'Hoja lista para Agenda Nocturna';
}

function asegurarEsquema_(ss) {
  Object.keys(ESQUEMA).forEach(function (nombre) {
    let sh = ss.getSheetByName(nombre);
    const cols = ESQUEMA[nombre];
    if (!sh) {
      sh = ss.insertSheet(nombre);
      sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
      sh.setFrozenRows(1);
    } else if (sh.getLastRow() === 0) {
      sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold');
      sh.setFrozenRows(1);
    } else {
      // Agrega columnas nuevas al final si el esquema evolucionó
      const lastCol = Math.max(1, sh.getLastColumn());
      const actuales = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(function (c) { return String(c || '').trim(); });
      cols.forEach(function (col) {
        if (actuales.indexOf(col) === -1) {
          actuales.push(col);
          sh.getRange(1, actuales.length).setValue(col).setFontWeight('bold');
        }
      });
    }

    if (nombre === HOJAS.calendarios && sh.getLastRow() < 2) {
      sh.getRange(2, 1, CALENDARIOS_BASE.length, CALENDARIOS_BASE[0].length).setValues(CALENDARIOS_BASE);
    }
  });
}

function doGet() {
  // No expone datos en GET público; solo confirma que la URL /exec responde correctamente.
  return json_({
    ok: true,
    app: 'Agenda Nocturna · Calendario en Pareja',
    estado: 'activo'
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const cuerpo = JSON.parse(raw);

    const claveEsperada = obtenerClave_();
    if (!cuerpo || String(cuerpo.clave || '').trim() !== claveEsperada) {
      return json_({ ok: false, error: 'Clave incorrecta' });
    }

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    asegurarEsquema_(ss);

    const accion = cuerpo.accion || 'sync';
    if (accion === 'ping') {
      return json_({ ok: true, serverTime: new Date().toISOString() });
    }

    const ops = Array.isArray(cuerpo.ops) ? cuerpo.ops : [];
    const autorDefecto = String(cuerpo.autor || 'Pareja').slice(0, 40);
    let aplicados = 0;

    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if (!op || !op.hoja || !op.fila) continue;
      if (op.hoja === HOJAS.eventos) {
        if (upsertPorClave_(ss, HOJAS.eventos, 'id', op.fila, 'actualizado_en')) {
          aplicados++;
          registrarCambio_(ss, op, autorDefecto);
        }
      } else if (op.hoja === HOJAS.calendarios) {
        if (upsertPorClave_(ss, HOJAS.calendarios, 'id', op.fila, 'actualizado_en')) {
          aplicados++;
          registrarCambio_(ss, op, autorDefecto);
        }
      } else if (op.hoja === HOJAS.ajustes) {
        if (upsertPorClave_(ss, HOJAS.ajustes, 'clave', op.fila, 'actualizado')) {
          aplicados++;
        }
      }
    }

    return json_({
      ok: true,
      aplicados: aplicados,
      serverTime: new Date().toISOString(),
      eventos: leerTabla_(ss, HOJAS.eventos),
      calendarios: leerTabla_(ss, HOJAS.calendarios),
      ajustes: leerTabla_(ss, HOJAS.ajustes),
      cambiosRecientes: leerUltimosCambios_(ss, 40)
    });
  } catch (err) {
    return json_({ ok: false, error: String((err && err.message) || err) });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
}

function normalizarLectura_(col, v) {
  if (v instanceof Date) {
    const tz = Session.getScriptTimeZone() || 'America/Mexico_City';
    if (col === 'inicio_hora' || col === 'fin_hora') {
      return Utilities.formatDate(v, tz, 'HH:mm');
    }
    if (col === 'inicio_fecha' || col === 'fin_fecha') {
      return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
    }
    return v.toISOString();
  }
  return v === null || v === undefined ? '' : v;
}

function leerTabla_(ss, nombre) {
  const sh = ss.getSheetByName(nombre);
  if (!sh) return [];
  const lastRow = sh.getLastRow();
  const lastCol = sh.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return [];
  const datos = sh.getRange(1, 1, lastRow, lastCol).getValues();
  const cols = datos[0].map(function (c) { return String(c || '').trim(); });
  const out = [];
  for (let i = 1; i < datos.length; i++) {
    const fila = datos[i];
    let vacia = true;
    for (let k = 0; k < fila.length; k++) {
      if (fila[k] !== '' && fila[k] !== null) { vacia = false; break; }
    }
    if (vacia) continue;
    const obj = {};
    for (let j = 0; j < cols.length; j++) {
      if (!cols[j]) continue;
      obj[cols[j]] = normalizarLectura_(cols[j], fila[j]);
    }
    out.push(obj);
  }
  return out;
}

function leerUltimosCambios_(ss, limite) {
  const sh = ss.getSheetByName(HOJAS.cambios);
  if (!sh) return [];
  const lastRow = sh.getLastRow();
  const lastCol = sh.getLastColumn();
  if (lastRow < 2 || lastCol < 1) return [];
  const cols = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(function (c) { return String(c || '').trim(); });
  const cant = Math.min(limite || 40, lastRow - 1);
  const inicio = Math.max(2, lastRow - cant + 1);
  const datos = sh.getRange(inicio, 1, cant, lastCol).getValues();
  const out = [];
  for (let i = datos.length - 1; i >= 0; i--) {
    const obj = {};
    for (let j = 0; j < cols.length; j++) {
      if (cols[j]) obj[cols[j]] = normalizarLectura_(cols[j], datos[i][j]);
    }
    out.push(obj);
  }
  return out;
}

function mapaColumnas_(sh) {
  const lastCol = sh.getLastColumn();
  if (!lastCol) return { cols: [], idx: {} };
  const cols = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(function (c) { return String(c || '').trim(); });
  const idx = {};
  cols.forEach(function (c, i) { if (c) idx[c] = i; });
  return { cols: cols, idx: idx };
}

function upsertPorClave_(ss, nombreHoja, colClave, objFila, colTs) {
  const sh = ss.getSheetByName(nombreHoja);
  if (!sh) return false;
  const valorClave = objFila[colClave];
  if (valorClave === undefined || valorClave === null || String(valorClave) === '') return false;

  const mapa = mapaColumnas_(sh);
  const cols = mapa.cols;
  const idx = mapa.idx;
  const cKey = idx[colClave];
  if (cKey === undefined) return false;

  const lastRow = sh.getLastRow();
  let filaExistente = -1;
  if (lastRow >= 2) {
    const claves = sh.getRange(2, cKey + 1, lastRow - 1, 1).getValues();
    for (let i = 0; i < claves.length; i++) {
      if (String(claves[i][0]) === String(valorClave)) {
        filaExistente = i + 2;
        break;
      }
    }
  }

  // Si ya existe, evita sobrescribir un registro más reciente con uno viejo en cola
  if (filaExistente > 0 && colTs && idx[colTs] !== undefined && objFila[colTs]) {
    const actualRaw = sh.getRange(filaExistente, idx[colTs] + 1).getValue();
    const actualTs = normalizarLectura_(colTs, actualRaw);
    if (actualTs && String(objFila[colTs]) < String(actualTs)) {
      return false;
    }
  }

  const valores = cols.map(function (c) {
    const v = objFila[c];
    if (v === undefined || v === null) return '';
    return typeof v === 'object' ? JSON.stringify(v) : v;
  });

  const destinoFila = filaExistente > 0 ? filaExistente : lastRow + 1;
  const rango = sh.getRange(destinoFila, 1, 1, cols.length);

  // Asegura formato de texto plano en fechas y horas para evitar conversiones automáticas de Sheets
  cols.forEach(function (c, j) {
    if (COLS_TEXTO_PLANO[c]) {
      sh.getRange(destinoFila, j + 1).setNumberFormat('@');
    }
  });
  rango.setValues([valores]);
  return true;
}

function registrarCambio_(ss, op, autorDefecto) {
  const sh = ss.getSheetByName(HOJAS.cambios);
  if (!sh) return;
  const f = op.fila || {};
  const accion = op.tipoCambio || (String(f.borrado || '') === 'sí' ? 'eliminar' : 'guardar');
  const autor = String(f.actualizado_por || f.creado_por || autorDefecto || 'Pareja');
  const idCambio = 'chg_' + new Date().getTime() + '_' + Math.floor(Math.random() * 10000);
  const ahora = new Date().toISOString();
  const titulo = String(f.titulo || f.nombre || '');
  const calId = String(f.calendario_id || f.id || '');
  const resumen = JSON.stringify({
    hoja: op.hoja,
    todo_el_dia: f.todo_el_dia || '',
    inicio: (f.inicio_fecha || '') + (f.inicio_hora ? ' ' + f.inicio_hora : ''),
    completado: f.completado || ''
  });

  const prox = sh.getLastRow() + 1;
  sh.getRange(prox, 2).setNumberFormat('@');
  sh.getRange(prox, 1, 1, 8).setValues([[
    idCambio, ahora, autor, accion, String(f.id || ''), titulo, calId, resumen
  ]]);
}
