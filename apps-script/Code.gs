/**
 * Agenda Nocturna · Calendario en Pareja — API de Google Apps Script
 *
 * El repositorio en GitHub es público, por lo que esta hoja y su URL quedan ocultas.
 * Ningún dato sale sin presentar la clave de acceso. No tienes que inventarla: se genera
 * sola y se entrega a quien pegue la URL /exec en la app.
 *
 * Pasos de instalación (solo una vez):
 * 1. Abre tu hoja PER_App_Calendario_Pareja en Google Sheets.
 * 2. Ve a Extensiones → Apps Script.
 * 3. Borra el contenido de Código.gs y pega este archivo completo.
 * 4. (Ya no hace falta definir una clave: se crea sola al conectar el primer teléfono.)
 * 5. Guarda (Cmd+S / Ctrl+S).
 * 6. Haz clic en Implementar → Nueva implementación:
 *    - Tipo: Aplicación web
 *    - Ejecutar como: Yo
 *    - Quién tiene acceso: Cualquier persona
 * 7. Autoriza los permisos y copia la URL que termina en /exec.
 * 8. Abre la app en tu iPhone y pega solo la URL /exec. Después tu pareja se vincula
 *    con el código de pareja AG-… (o el QR / enlace) que muestra tu teléfono.
 *
 * Puedes volver a vincular cualquier teléfono pegando la URL /exec cuando quieras.
 * La URL da acceso a la agenda: compártela (o el código AG-…) solo con tu pareja.
 *
 * Al actualizar este archivo: Implementar → Administrar implementaciones → editar (lápiz) →
 * Versión: «Nueva versión». Así se conserva la misma URL /exec.
 */

// Déjalo vacío: la clave se genera sola (propiedad CLAVE_ACCESO). Nunca uses una clave de ejemplo.
const CLAVE_ACCESO = '';

// Claves de ejemplo publicadas en el repositorio: se rechazan siempre.
const CLAVES_PROHIBIDAS = ['pareja-2026', 'cambia-esta-clave', 'clave', '1234', 'password'];
const LONGITUD_MINIMA_CLAVE = 12;

const PERSONAS = ['Arturo', 'Mariana'];

// Margen de tolerancia para relojes adelantados de los teléfonos.
const MARGEN_RELOJ_MS = 2 * 60 * 1000;

// Súbelo si cambian columnas o formatos para que la hoja se revise una vez.
const ESQUEMA_VERSION = '6';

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
    'creado_por', 'creado_en', 'actualizado_por', 'actualizado_en', 'borrado', 'servidor_en',
    'propuesta', 'propuesta_para', 'llegada', 'comentarios', 'cifrado',
    'monto', 'horarios'
  ],
  Calendarios: [
    'id', 'nombre', 'color', 'grupo', 'compartido', 'orden', 'actualizado_en', 'borrado', 'servidor_en',
    'privado_de', 'verificador'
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
  servidor_en: true,
  completados_fechas: true,
  excepciones_fechas: true,
  monto: true,
  horarios: true
};

// Campos que se explican en la bandeja de cambios (qué decía antes y qué dice ahora).
const CAMPOS_CON_DETALLE = ['titulo', 'ubicacion', 'monto', 'calendario_id', 'repeticion', 'llegada', 'todo_el_dia'];

function obtenerClave_() {
  let clave = '';
  try {
    const prop = PropertiesService.getScriptProperties().getProperty('CLAVE_ACCESO');
    if (prop && String(prop).trim()) clave = String(prop).trim();
  } catch (_) {}
  if (!clave) clave = String(CLAVE_ACCESO || '').trim();
  return clave;
}

function claveEsSegura_(clave) {
  if (!clave || clave.length < LONGITUD_MINIMA_CLAVE) return false;
  return CLAVES_PROHIBIDAS.indexOf(clave.toLowerCase()) === -1;
}

function generarClave_() {
  return Utilities.getUuid().replace(/-/g, '');
}

/**
 * Vincular con solo la URL /exec: quien tiene la URL es el dueño de la agenda.
 * Si la agenda aún no tiene clave, se crea una al azar; si ya tiene, se entrega la misma,
 * así cualquier teléfono del dueño se vincula cuantas veces quiera.
 * La URL /exec es lo que da acceso: compártela (o el código AG-…) solo con tu pareja.
 */
function reclamar_(propuesta) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const actual = obtenerClave_();
    if (claveEsSegura_(actual)) return json_({ ok: true, clave: actual });
    // Un teléfono ya vinculado puede devolverle a la hoja su clave (si se borró al pegar un Code.gs nuevo)
    const p = String(propuesta || '').trim();
    const clave = claveEsSegura_(p) ? p : generarClave_();
    PropertiesService.getScriptProperties().setProperty('CLAVE_ACCESO', clave);
    return json_({ ok: true, clave: clave });
  } finally {
    try { lock.releaseLock(); } catch (_) {}
  }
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
  asegurarEsquema_(ss, true);
  return 'Hoja lista para Agenda Nocturna';
}

/**
 * Revisa pestañas, encabezados y formato. Solo trabaja de verdad cuando cambia
 * ESQUEMA_VERSION o falta alguna pestaña, para no gastar tiempo en cada petición.
 */
function asegurarEsquema_(ss, forzar) {
  const props = PropertiesService.getDocumentProperties();
  const faltaHoja = Object.keys(ESQUEMA).some(function (n) { return !ss.getSheetByName(n); });
  if (!forzar && !faltaHoja && props.getProperty('esquema_version') === ESQUEMA_VERSION) return;

  Object.keys(ESQUEMA).forEach(function (nombre) {
    let sh = ss.getSheetByName(nombre);
    const cols = ESQUEMA[nombre];
    if (!sh) {
      sh = ss.insertSheet(nombre);
    }
    if (sh.getLastRow() === 0) {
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

    // Formato de texto plano por columna completa (una sola vez) para que Sheets no convierta fechas ni horas
    const encabezados = sh.getRange(1, 1, 1, sh.getLastColumn()).getValues()[0];
    const filasMax = Math.max(1, sh.getMaxRows() - 1);
    encabezados.forEach(function (c, j) {
      if (COLS_TEXTO_PLANO[String(c || '').trim()]) {
        sh.getRange(2, j + 1, filasMax, 1).setNumberFormat('@');
      }
    });

    if (nombre === HOJAS.calendarios && sh.getLastRow() < 2) {
      sh.getRange(2, 1, CALENDARIOS_BASE.length, CALENDARIOS_BASE[0].length).setValues(CALENDARIOS_BASE);
    }
  });

  props.setProperty('esquema_version', ESQUEMA_VERSION);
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
    const raw = (e && e.postData && e.postData.contents) || '{}';
    const cuerpo = JSON.parse(raw);

    if (cuerpo && cuerpo.accion === 'reclamar') return reclamar_(cuerpo.clave);

    const claveEsperada = obtenerClave_();
    if (!claveEsSegura_(claveEsperada)) {
      return json_({
        ok: false,
        sinClave: true,
        error: 'Esta agenda aún no está vinculada. Pega la URL /exec en la app para conectarla.'
      });
    }
    if (!cuerpo || String(cuerpo.clave || '').trim() !== claveEsperada) {
      return json_({ ok: false, error: 'Clave incorrecta' });
    }

    const accion = cuerpo.accion || 'sync';
    if (accion === 'ping') {
      return json_({ ok: true, serverTime: new Date().toISOString() });
    }

    lock.waitLock(25000);

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    asegurarEsquema_(ss, false);

    const inicioPeticion = new Date();
    const ahoraIso = inicioPeticion.toISOString();
    const limiteFuturo = new Date(inicioPeticion.getTime() + MARGEN_RELOJ_MS).toISOString();

    const ops = Array.isArray(cuerpo.ops) ? cuerpo.ops : [];
    const autorDefecto = String(cuerpo.autor || 'Pareja').slice(0, 40);
    // Quien envía la petición es quien hizo los cambios: así el historial no se confunde
    const autorPersona = PERSONAS.indexOf(autorDefecto) >= 0 ? autorDefecto : '';
    const desde = typeof cuerpo.desde === 'string' ? cuerpo.desde : '';

    const tablas = {};
    tablas[HOJAS.eventos] = cargarTabla_(ss, HOJAS.eventos, 'id');
    tablas[HOJAS.calendarios] = cargarTabla_(ss, HOJAS.calendarios, 'id');

    const cambios = [];
    // IDs que este teléfono envió: se devuelven siempre, aunque el servidor haya rechazado
    // el cambio por ser más viejo, para que el teléfono se corrija sin esperar una sincronización completa.
    const tocados = {};
    let aplicados = 0;
    let importados = 0;

    for (let i = 0; i < ops.length; i++) {
      const op = ops[i];
      if (!op || !op.hoja || !op.fila) continue;
      const tabla = tablas[op.hoja];
      if (!tabla) continue;
      const fila = op.fila;
      if (fila.id) tocados[String(fila.id)] = true;
      if (autorPersona && op.hoja === HOJAS.eventos) {
        fila.actualizado_por = autorPersona;
        if ((op.tipoCambio === 'crear' || op.tipoCambio === 'importar') && !fila.creado_por) fila.creado_por = autorPersona;
      }

      // El reloj del teléfono no puede adelantarse al del servidor: evita que un iPhone con
      // la hora adelantada gane siempre los conflictos.
      if (!fila.actualizado_en || String(fila.actualizado_en) > limiteFuturo) {
        fila.actualizado_en = ahoraIso;
      }

      const aplicado = op.completa === false && Array.isArray(op.deltas)
        ? aplicarDeltas_(tabla, fila, op.deltas, ahoraIso)
        : upsertEnTabla_(tabla, fila, ahoraIso);

      if (aplicado) {
        aplicados++;
        if (op.tipoCambio === 'importar') importados++;
        else cambios.push(filaCambio_(op, autorDefecto, tabla.diferencias));
      }
    }

    if (importados) {
      cambios.push(filaCambio_({
        hoja: HOJAS.eventos,
        tipoCambio: 'importar',
        fila: { id: '', titulo: importados + ' eventos subidos desde un teléfono' }
      }, autorDefecto));
    }

    guardarTabla_(tablas[HOJAS.eventos]);
    guardarTabla_(tablas[HOJAS.calendarios]);
    agregarCambios_(ss, cambios);
    const dispositivos = registrarDispositivo_(ss, cuerpo.dispositivo, autorPersona, ahoraIso);

    const calendarios = filasComoObjetos_(tablas[HOJAS.calendarios], '');
    return json_({
      ok: true,
      esquema: Number(ESQUEMA_VERSION),
      aplicados: aplicados,
      serverTime: new Date().toISOString(),
      cursor: ahoraIso,
      parcial: !!desde,
      eventos: filasComoObjetos_(tablas[HOJAS.eventos], desde, tocados),
      calendarios: calendarios,
      cambiosRecientes: ocultarCambiosPrivados_(leerUltimosCambios_(ss, 80), calendarios),
      dispositivos: dispositivos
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

/**
 * Lee una pestaña completa a memoria con una sola llamada.
 */
function cargarTabla_(ss, nombre, colClave) {
  const sh = ss.getSheetByName(nombre);
  const lastRow = sh.getLastRow();
  const lastCol = sh.getLastColumn();
  const cols = sh.getRange(1, 1, 1, lastCol).getValues()[0].map(function (c) { return String(c || '').trim(); });
  const idx = {};
  cols.forEach(function (c, i) { if (c) idx[c] = i; });
  const filas = lastRow >= 2 ? sh.getRange(2, 1, lastRow - 1, lastCol).getValues() : [];
  const porClave = {};
  const cKey = idx[colClave];
  for (let i = 0; i < filas.length; i++) {
    const k = String(filas[i][cKey]);
    if (k) porClave[k] = i;
  }
  return { sh: sh, nombre: nombre, cols: cols, idx: idx, filas: filas, porClave: porClave, colClave: colClave, modificadas: {}, totalOriginal: filas.length };
}

function valorCelda_(v) {
  if (v === undefined || v === null) return '';
  return typeof v === 'object' ? JSON.stringify(v) : v;
}

/**
 * Qué cambió entre la fila guardada y la nueva, para explicarlo en la bandeja de la pareja.
 * Las notas solo dicen que cambiaron: su texto no se copia al historial.
 */
function diferencias_(tabla, antes, despues) {
  const val = function (fila, c) {
    const i = tabla.idx[c];
    return i === undefined ? '' : String(normalizarLectura_(c, fila[i]));
  };
  const junto = function (fila, f, h) {
    return (val(fila, f) + ' ' + val(fila, h)).trim();
  };
  const out = [];
  const agregar = function (campo, a, d) {
    if (a !== d) out.push({ c: campo, a: a.slice(0, 120), d: d.slice(0, 120) });
  };
  agregar('inicio', junto(antes, 'inicio_fecha', 'inicio_hora'), junto(despues, 'inicio_fecha', 'inicio_hora'));
  agregar('fin', junto(antes, 'fin_fecha', 'fin_hora'), junto(despues, 'fin_fecha', 'fin_hora'));
  CAMPOS_CON_DETALLE.forEach(function (c) { agregar(c, val(antes, c), val(despues, c)); });
  if (val(antes, 'notas') !== val(despues, 'notas')) out.push({ c: 'notas' });
  if (val(antes, 'avisos') !== val(despues, 'avisos')) out.push({ c: 'avisos' });
  return out;
}

function upsertEnTabla_(tabla, objFila, ahoraIso) {
  tabla.diferencias = undefined;
  const valorClave = objFila[tabla.colClave];
  if (valorClave === undefined || valorClave === null || String(valorClave) === '') return false;

  const pos = tabla.porClave[String(valorClave)];
  const iTs = tabla.idx.actualizado_en;

  // Si ya existe, evita sobrescribir un registro más reciente con uno viejo en cola
  if (pos !== undefined && iTs !== undefined) {
    const actualTs = String(normalizarLectura_('actualizado_en', tabla.filas[pos][iTs]) || '');
    if (actualTs && String(objFila.actualizado_en || '') < actualTs) {
      return false;
    }
  }

  const fila = tabla.cols.map(function (c) {
    if (c === 'servidor_en') return ahoraIso;
    // Un teléfono con la app anterior no conoce las columnas nuevas: no debe borrarlas
    if (objFila[c] === undefined && pos !== undefined) return tabla.filas[pos][tabla.idx[c]];
    return valorCelda_(objFila[c]);
  });

  if (pos !== undefined) {
    if (tabla.nombre === HOJAS.eventos) tabla.diferencias = diferencias_(tabla, tabla.filas[pos], fila);
    tabla.filas[pos] = fila;
    tabla.modificadas[pos] = true;
  } else {
    tabla.filas.push(fila);
    tabla.porClave[String(valorClave)] = tabla.filas.length - 1;
    tabla.modificadas[tabla.filas.length - 1] = true;
  }
  return true;
}

/**
 * Aplica cambios puntuales (marcar/desmarcar una fecha como completada u omitida) sobre la fila
 * actual del servidor, sin pisar lo que haya cambiado la otra persona.
 */
function aplicarDeltas_(tabla, objFila, deltas, ahoraIso) {
  tabla.diferencias = undefined;
  const pos = tabla.porClave[String(objFila[tabla.colClave] || '')];
  if (pos === undefined) {
    // La fila aún no existe en la hoja: se crea completa
    return upsertEnTabla_(tabla, objFila, ahoraIso);
  }
  const fila = tabla.filas[pos];
  const idx = tabla.idx;
  let cambio = false;

  deltas.forEach(function (d) {
    if (!d || !d.campo || idx[d.campo] === undefined) return;
    if (d.campo === 'completado' || d.campo === 'borrado') {
      fila[idx[d.campo]] = d.marcar ? 'sí' : '';
      cambio = true;
      return;
    }
    if (d.campo === 'comentarios' && d.comentario && d.comentario.id && d.comentario.texto) {
      // Suma la nota a las que ya hay en la hoja (sin pisar las de la otra persona)
      let lista = [];
      try { lista = JSON.parse(String(fila[idx.comentarios] || '[]')); } catch (_) { lista = []; }
      if (!Array.isArray(lista)) lista = [];
      const id = String(d.comentario.id);
      if (!lista.some(function (c) { return c && String(c.id) === id; })) {
        lista.push({
          id: id,
          autor: String(d.comentario.autor || '').slice(0, 40),
          texto: String(d.comentario.texto).slice(0, 500),
          en: String(d.comentario.en || ahoraIso)
        });
        fila[idx.comentarios] = JSON.stringify(lista.slice(-100));
        cambio = true;
      }
      return;
    }
    if ((d.campo === 'completados_fechas' || d.campo === 'excepciones_fechas') && d.fecha) {
      const actuales = String(fila[idx[d.campo]] || '').split(',').map(function (x) { return x.trim(); }).filter(Boolean);
      const conj = {};
      actuales.forEach(function (x) { conj[x] = true; });
      if (d.marcar) conj[String(d.fecha)] = true;
      else delete conj[String(d.fecha)];
      fila[idx[d.campo]] = Object.keys(conj).sort().join(',');
      cambio = true;
    }
  });

  if (!cambio) return false;
  if (idx.actualizado_por !== undefined && objFila.actualizado_por) fila[idx.actualizado_por] = objFila.actualizado_por;
  if (idx.actualizado_en !== undefined) {
    const actual = String(normalizarLectura_('actualizado_en', fila[idx.actualizado_en]) || '');
    const nuevo = String(objFila.actualizado_en || ahoraIso);
    fila[idx.actualizado_en] = nuevo > actual ? nuevo : actual;
  }
  if (idx.servidor_en !== undefined) fila[idx.servidor_en] = ahoraIso;
  tabla.modificadas[pos] = true;
  return true;
}

/**
 * Escribe en la hoja solo lo que cambió: fila por fila si son pocas, o el bloque completo en una llamada.
 */
function guardarTabla_(tabla) {
  const indices = Object.keys(tabla.modificadas).map(Number).sort(function (a, b) { return a - b; });
  if (!indices.length) return;
  const ancho = tabla.cols.length;
  if (indices.length <= 8) {
    indices.forEach(function (i) {
      tabla.sh.getRange(i + 2, 1, 1, ancho).setValues([tabla.filas[i]]);
    });
  } else {
    const desde = indices[0];
    const bloque = tabla.filas.slice(desde);
    tabla.sh.getRange(desde + 2, 1, bloque.length, ancho).setValues(bloque);
  }
}

function filasComoObjetos_(tabla, desde, tocados) {
  const out = [];
  const cols = tabla.cols;
  const iSrv = tabla.idx.servidor_en;
  const iKey = tabla.idx[tabla.colClave];
  for (let i = 0; i < tabla.filas.length; i++) {
    const fila = tabla.filas[i];
    const forzada = tocados && tocados[String(fila[iKey])];
    if (desde && iSrv !== undefined && !forzada) {
      const srv = String(normalizarLectura_('servidor_en', fila[iSrv]) || '');
      if (!srv || srv < desde) continue;
    }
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

/**
 * El historial guarda el título en texto plano. Si el calendario es privado de alguien,
 * los títulos se tapan antes de enviarlos para que no lleguen al teléfono de la pareja.
 */
function ocultarCambiosPrivados_(cambios, calendarios) {
  const privados = {};
  (calendarios || []).forEach(function (c) {
    if (c && c.id && String(c.privado_de || '').trim()) privados[String(c.id)] = true;
  });
  return cambios.map(function (ch) {
    if (privados[String(ch.calendario_id || '')] && String(ch.entidad_id || '') !== String(ch.calendario_id || '')) {
      ch.titulo = '🔒 Privado';
      ch.detalle_json = '';
    }
    return ch;
  });
}

function filaCambio_(op, autorDefecto, diferencias) {
  const f = op.fila || {};
  const accion = op.tipoCambio || (String(f.borrado || '') === 'sí' ? 'eliminar' : 'guardar');
  const autor = PERSONAS.indexOf(autorDefecto) >= 0
    ? autorDefecto
    : String(f.actualizado_por || f.creado_por || autorDefecto || 'Pareja');
  const idCambio = 'chg_' + new Date().getTime() + '_' + Math.floor(Math.random() * 100000);
  const titulo = String(f.titulo || f.nombre || '');
  const calId = String(f.calendario_id || (op.hoja === HOJAS.calendarios ? f.id : '') || '');
  const resumen = JSON.stringify({
    hoja: op.hoja,
    todo_el_dia: f.todo_el_dia || '',
    inicio: (f.inicio_fecha || '') + (f.inicio_hora ? ' ' + f.inicio_hora : ''),
    completado: f.completado || '',
    deltas: op.deltas || undefined,
    propuesta: f.propuesta || undefined,
    cambios: diferencias
  });
  return [idCambio, new Date().toISOString(), autor, accion, String(f.id || ''), titulo, calId, resumen];
}

function agregarCambios_(ss, filas) {
  if (!filas.length) return;
  const sh = ss.getSheetByName(HOJAS.cambios);
  if (!sh) return;
  const prox = sh.getLastRow() + 1;
  sh.getRange(prox, 2, filas.length, 1).setNumberFormat('@');
  sh.getRange(prox, 1, filas.length, 8).setValues(filas);
}

/**
 * Anota qué perfil usa cada teléfono (pestaña Ajustes, filas «dispositivo:…») y devuelve
 * los de los últimos 30 días. Con eso la app avisa si dos teléfonos dicen ser la misma persona.
 */
function registrarDispositivo_(ss, id, perfil, ahoraIso) {
  const sh = ss.getSheetByName(HOJAS.ajustes);
  if (!sh) return [];
  const idLimpio = String(id || '').replace(/[^\w-]/g, '').slice(0, 40);
  const n = sh.getLastRow();
  const datos = n > 1 ? sh.getRange(2, 1, n - 1, 3).getValues() : [];
  const lista = [];
  let filaMia = -1;
  let mio = null;
  datos.forEach(function (r, i) {
    const k = String(r[0] || '');
    if (k.indexOf('dispositivo:') !== 0) return;
    let v = {};
    try { v = JSON.parse(String(r[1] || '{}')); } catch (_) {}
    const d = { id: k.slice(12), perfil: String(v.perfil || ''), desde: String(v.desde || ''), visto: String(v.visto || '') };
    if (d.id === idLimpio) { filaMia = i + 2; mio = d; }
    lista.push(d);
  });
  if (idLimpio && perfil) {
    const cambioPerfil = !mio || mio.perfil !== perfil;
    // Un teléfono que cambia de perfil cuenta como nuevo desde ahora
    const desde = cambioPerfil ? ahoraIso : mio.desde;
    const viejo = mio ? Date.parse(mio.visto) : 0;
    if (cambioPerfil || !viejo || Date.now() - viejo > 10 * 60 * 1000) {
      const fila = [['dispositivo:' + idLimpio, JSON.stringify({ perfil: perfil, desde: desde, visto: ahoraIso }), ahoraIso]];
      if (filaMia > 0) sh.getRange(filaMia, 1, 1, 3).setValues(fila);
      else {
        sh.getRange(sh.getLastRow() + 1, 1, 1, 3).setNumberFormat('@').setValues(fila);
      }
      if (mio) { mio.perfil = perfil; mio.desde = desde; mio.visto = ahoraIso; }
      else lista.push({ id: idLimpio, perfil: perfil, desde: desde, visto: ahoraIso });
    }
  }
  const hace30 = new Date(Date.now() - 30 * 86400000).toISOString();
  return lista.filter(function (d) { return d.visto > hace30; });
}
