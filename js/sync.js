(function (global) {
  'use strict';

  const AG = global.AG = global.AG || {};

  const LS_DATOS = 'agenda_pareja.datos.v1';
  const LS_PREFS = 'agenda_pareja.prefs.v1';

  const CALENDARIOS_INICIALES = [
    { id: 'novios', nombre: 'Novios', color: '#FF6B8B', grupo: 'mis', compartido: 'Compartido', orden: 1, actualizado_en: '2026-01-01T00:00:00.000Z', borrado: false },
    { id: 'arturo', nombre: 'Arturo', color: '#38BDF8', grupo: 'mis', compartido: '', orden: 2, actualizado_en: '2026-01-01T00:00:00.000Z', borrado: false },
    { id: 'finanzas', nombre: 'Finanzas y pagos', color: '#34D399', grupo: 'mis', compartido: 'Compartido', orden: 3, actualizado_en: '2026-01-01T00:00:00.000Z', borrado: false },
    { id: 'recordatorios', nombre: 'Recordatorios programados', color: '#FB923C', grupo: 'mis', compartido: '', orden: 4, actualizado_en: '2026-01-01T00:00:00.000Z', borrado: false },
    { id: 'mariana', nombre: 'Mariana', color: '#A78BFA', grupo: 'compartidos', compartido: 'Compartido', orden: 5, actualizado_en: '2026-01-01T00:00:00.000Z', borrado: false },
    { id: 'cumpleanos', nombre: 'Cumpleaños', color: '#FBBF24', grupo: 'compartidos', compartido: 'Compartido', orden: 6, actualizado_en: '2026-01-01T00:00:00.000Z', borrado: false },
    { id: 'festivos_mx', nombre: 'Días festivos de México', color: '#2DD4BF', grupo: 'compartidos', compartido: '', orden: 7, actualizado_en: '2026-01-01T00:00:00.000Z', borrado: false }
  ];

  const IDS_CALENDARIOS_BASE = new Set(CALENDARIOS_INICIALES.map(c => c.id));

  // Filtros rápidos: qué calendarios deja ver cada uno. «lista» es lo que se eligió uno por uno
  const FOCOS = {
    arturo: calId => duenoCalendario(calId) === 'Arturo',
    mariana: calId => duenoCalendario(calId) === 'Mariana',
    juntos: calId => calId === 'novios' || (!IDS_CALENDARIOS_BASE.has(calId) && !duenoCalendario(calId)),
    lista: calId => (P.focoCals || []).indexOf(calId) >= 0
  };
  // Ya no se muestran en la app. La hoja conserva el calendario y sus eventos, sin tocarlos
  const RETIRADOS = new Set(['finanzas']);
  const COLOR_DEFECTO = '#FF6B8B';
  // Sincronización completa (no incremental) al menos cada 6 horas
  const INTERVALO_SYNC_COMPLETA_MS = 6 * 3600 * 1000;

  /** Acepta solo colores hexadecimales para que un valor raro en la hoja no rompa el HTML. */
  function colorSeguro(c) {
    const s = String(c || '').trim();
    return /^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(s) ? s : COLOR_DEFECTO;
  }

  function uid(pref) {
    return (pref || 'ev_') + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  function esVerdadero(v) {
    if (typeof v === 'boolean') return v;
    const s = String(v || '').trim().toLowerCase();
    return s === 'true' || s === '1' || s === 'sí' || s === 'si';
  }

  const ESTADOS_PROPUESTA = ['pendiente', 'aceptada', 'rechazada'];
  function normalizarEstadoPropuesta(v) {
    const s = String(v || '').trim().toLowerCase();
    return ESTADOS_PROPUESTA.indexOf(s) >= 0 ? s : '';
  }

  /** Lista de notas entre los dos guardada como JSON en la columna `comentarios`. */
  function leerComentarios(ev) {
    let lista = [];
    try { lista = JSON.parse((ev && ev.comentarios) || '[]'); } catch (_) {}
    if (!Array.isArray(lista)) return [];
    return lista
      .filter(c => c && c.id && c.texto)
      .map(c => ({ id: String(c.id), autor: String(c.autor || ''), texto: String(c.texto), en: String(c.en || '') }))
      .sort((a, b) => (a.en < b.en ? -1 : a.en > b.en ? 1 : 0));
  }

  /* ================= Calendarios que solo ve su dueño =================
   * `privado_de` dice quién lo ve: en el teléfono de la otra persona no aparecen ni el calendario
   * ni sus eventos. Es un filtro de la app: en la hoja se guarda todo en claro.
   *
   * Antes, además, se cifraban con una frase (AES-GCM). Ya no se crean así, pero los que quedaron
   * (los que tienen `verificador`) siguen cifrados hasta que su dueño toca «Quitar la frase».
   */
  const TITULO_PRIVADO = '🔒 Privado';
  const CAMPOS_CIFRADOS = ['titulo', 'ubicacion', 'invitados', 'notas', 'monto'];
  const MARCA_VERIFICADOR = 'agenda-pareja:frase-ok';
  const ITERACIONES_PBKDF2 = 150000;
  const PERSONAS_VALIDAS = ['Arturo', 'Mariana'];
  const llavesCache = new Map();

  function cifradoDisponible() {
    return !!(global.crypto && global.crypto.subtle && global.TextEncoder);
  }

  function aB64(buf) {
    const bytes = new Uint8Array(buf);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  function deB64(txt) {
    const bin = atob(txt);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function derivarLlave(frase, calId) {
    const enc = new TextEncoder();
    return global.crypto.subtle.importKey('raw', enc.encode(frase), 'PBKDF2', false, ['deriveKey'])
      .then(base => global.crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: enc.encode('agenda-pareja:' + calId), iterations: ITERACIONES_PBKDF2, hash: 'SHA-256' },
        base,
        { name: 'AES-GCM', length: 256 },
        false,
        ['encrypt', 'decrypt']
      ));
  }

  function llaveConFrase(calId, frase) {
    const k = calId + '\n' + frase;
    if (!llavesCache.has(k)) {
      const p = derivarLlave(frase, calId);
      p.catch(() => llavesCache.delete(k));
      llavesCache.set(k, p);
    }
    return llavesCache.get(k);
  }

  function fraseDe(calId) {
    return (P.frasesPrivadas && P.frasesPrivadas[calId]) || '';
  }

  async function cifrarTexto(llave, texto) {
    const iv = global.crypto.getRandomValues(new Uint8Array(12));
    const ct = await global.crypto.subtle.encrypt({ name: 'AES-GCM', iv }, llave, new TextEncoder().encode(texto));
    return 'v1:' + aB64(iv) + ':' + aB64(ct);
  }

  async function descifrarTexto(llave, cifrado) {
    const partes = String(cifrado || '').split(':');
    if (partes.length !== 3 || partes[0] !== 'v1') throw new Error('Formato cifrado desconocido');
    const claro = await global.crypto.subtle.decrypt({ name: 'AES-GCM', iv: deB64(partes[1]) }, llave, deB64(partes[2]));
    return new TextDecoder().decode(claro);
  }

  function calendarioPorId(calId) {
    return S.calendarios.find(c => c.id === calId) || null;
  }

  /** Dueño del calendario si es privado ('Arturo' | 'Mariana'), o ''. */
  function duenoPrivado(calId) {
    const c = calendarioPorId(calId);
    return c && !c.borrado && c.privado_de ? c.privado_de : '';
  }

  function esPrivadoDeOtro(calId) {
    const d = duenoPrivado(calId);
    return !!d && d !== (P.perfil || '');
  }

  /** Lo que este teléfono no enseña en ningún lado: lo privado de la otra persona y lo retirado. */
  function fueraDeVista(calId) {
    return RETIRADOS.has(calId) || esPrivadoDeOtro(calId);
  }

  function esPrivadoMio(calId) {
    const d = duenoPrivado(calId);
    return !!d && d === (P.perfil || '');
  }

  /**
   * De quién es un calendario: 'Arturo', 'Mariana' o '' si es compartido. Se guarda en la columna
   * `grupo`; uno que solo ve una persona es suyo aunque la hoja no lo diga.
   */
  function duenoCalendario(calId) {
    if (calId === 'arturo') return 'Arturo';
    if (calId === 'mariana') return 'Mariana';
    const c = calendarioPorId(calId);
    if (!c) return '';
    return c.privado_de || (c.grupo === 'arturo' ? 'Arturo' : c.grupo === 'mariana' ? 'Mariana' : '');
  }

  /** Calendarios que existen para este teléfono: ni los que la pareja dejó solo para sí ni los retirados. */
  function calendariosActivos() {
    return S.calendarios.filter(c => !c.borrado && !fueraDeVista(c.id));
  }

  /** El filtro rápido en uso, o null. Uno que ya no deja ver ningún calendario no cuenta. */
  function focoEnUso() {
    const f = FOCOS[P.foco];
    return f && (P.foco === 'lista' || calendariosActivos().some(c => f(c.id))) ? f : null;
  }

  /** Qué se ve ahora: ni lo oculto con la palomita ni lo que quita el filtro rápido. */
  function filtroVisibilidad() {
    const ocultos = new Set(P.ocultos || []);
    const foco = focoEnUso();
    const yaVistos = new Map();        // se pregunta una vez por evento: cada calendario se revisa una sola vez
    return calId => {
      let ve = yaVistos.get(calId);
      if (ve === undefined) {
        ve = !ocultos.has(calId) && !fueraDeVista(calId) && (!foco || foco(calId));
        yaVistos.set(calId, ve);
      }
      return ve;
    };
  }

  /** Mío y de los de antes: sus eventos siguen cifrados con frase. */
  function esCifradoMio(calId) {
    return esPrivadoMio(calId) && !!calendarioPorId(calId).verificador;
  }

  /** Cifrado mío pero este teléfono aún no tiene la frase para leerlo. */
  function estaBloqueado(calId) {
    return esCifradoMio(calId) && !fraseDe(calId);
  }

  /**
   * Por qué una operación no puede subirse todavía: sin frase en este teléfono, o con una
   * hoja cuyo Apps Script aún no guarda la columna `cifrado` (se perderían los datos).
   */
  function motivoBloqueoOp(o) {
    if (!o || o.hoja !== 'Eventos' || !o.fila || !esCifradoMio(o.fila.calendario_id)) return '';
    if (!cifradoDisponible()) return 'sin-cripto';
    if (!fraseDe(o.fila.calendario_id)) return 'sin-frase';
    if (S.conn.url && S.servidorV5 === false) return 'script-viejo';
    return '';
  }

  async function prepararFilaParaEnvio(o) {
    const fila = Object.assign({}, o.fila);
    if (o.hoja !== 'Eventos') return fila;
    // Un evento que este teléfono no pudo abrir conserva su contenido cifrado tal cual
    const loc = S.eventos.find(e => e.id === fila.id);
    const sinAbrir = fila.titulo === TITULO_PRIVADO && loc && loc.cifrado;
    if (!esCifradoMio(fila.calendario_id)) {
      fila.cifrado = sinAbrir ? loc.cifrado : '';
      return fila;
    }
    fila.comentarios = '';
    fila.llegada = '';
    if (sinAbrir) {
      fila.cifrado = loc.cifrado;
      return fila;
    }
    const llave = await llaveConFrase(fila.calendario_id, fraseDe(fila.calendario_id));
    const datos = {};
    CAMPOS_CIFRADOS.forEach(k => { datos[k] = fila[k] || ''; });
    fila.cifrado = await cifrarTexto(llave, JSON.stringify(datos));
    fila.titulo = TITULO_PRIVADO;
    fila.ubicacion = '';
    fila.invitados = '';
    fila.notas = '';
    fila.monto = '';
    fila.horarios = '';
    fila.comentarios = '';
    fila.llegada = '';
    return fila;
  }

  /* Datos que dependen uno del otro: si cambia uno van todos, para no mezclar dos horarios */
  const DATOS_JUNTOS = [
    ['tipo', 'todo_el_dia', 'inicio_fecha', 'inicio_hora', 'fin_fecha', 'fin_hora', 'repeticion', 'propuesta', 'propuesta_para', 'horarios'],
    ['calendario_id', 'invitados']
  ];
  const tomar = (obj, claves) => Object.fromEntries(Array.from(claves, k => [k, obj[k]]));

  /**
   * Qué cambió entre dos filas y cómo estaba antes: { dato: valor anterior }.
   * `datos` es lo que se pidió guardar: cuenta aunque sea igual, y una propuesta siempre va completa.
   */
  function loQueCambio(antes, despues, datos) {
    const propio = k => k !== 'id' && !k.startsWith('actualizado_');
    let cambio = Object.keys(despues).filter(k => antes[k] !== despues[k] && propio(k));
    if (!cambio.length) cambio = Object.keys(datos).filter(k => k in despues && propio(k));
    if (datos.propuesta === 'pendiente') cambio.push('propuesta');
    DATOS_JUNTOS.forEach(grupo => { if (grupo.some(k => cambio.includes(k))) cambio = cambio.concat(grupo); });
    return tomar(antes, new Set(cambio));
  }

  const CALENDARIOS_FIJOS = new Set(['novios', 'arturo', 'mariana', 'festivos_mx']);

  /** La fila con solo los datos que cambiaron: la hoja conserva los que no van. */
  function soloCampos(fila, campos) {
    // `nombre` no es una columna: es el título que enseña el historial cuando el título no cambió
    const parte = Object.assign({ nombre: fila.titulo }, tomar(fila, ['id', 'actualizado_por', 'actualizado_en'].concat(campos)));
    // El historial se tapa por calendario: si este es o puede volverse privado, tiene que saber cuál es
    if (!CALENDARIOS_FIJOS.has(fila.calendario_id) || duenoPrivado(fila.calendario_id)) parte.calendario_id = fila.calendario_id;
    return parte;
  }

  /** Abre con mi frase los eventos cifrados que llegan de la hoja; el resto se queda igual. */
  async function descifrarEventos(lista) {
    if (!cifradoDisponible()) return;
    for (let i = 0; i < lista.length; i++) {
      const ev = lista[i];
      if (!ev || !ev.cifrado) continue;
      const frase = fraseDe(String(ev.calendario_id || ''));
      if (!frase) continue;
      try {
        const llave = await llaveConFrase(String(ev.calendario_id), frase);
        const datos = JSON.parse(await descifrarTexto(llave, ev.cifrado));
        CAMPOS_CIFRADOS.forEach(k => { ev[k] = String((datos && datos[k]) || ''); });
      } catch (_) {
        // Frase distinta o dato dañado: se queda como «Privado» sin romper la sincronización
      }
    }
  }

  /** «1,250.5», «$850» → '1250.5', '850'. Vacío si no es una cantidad. */
  function normalizarMonto(v) {
    const n = Number(String(v ?? '').replace(/[$,\s]/g, ''));
    return n > 0 && n < 1e9 ? String(Math.round(n * 100) / 100) : '';
  }

  /** Otros horarios de una propuesta: «2026-12-18 19:00|2026-12-19» → [{ fecha, hora }], máximo 2. */
  function leerHorarios(texto) {
    return String(texto || '').split('|')
      .map(x => /^(\d{4}-\d\d-\d\d)(?: (\d\d:\d\d))?$/.exec(x.trim()))
      .filter(Boolean)
      .slice(0, 2)
      .map(m => ({ fecha: m[1], hora: m[2] || '' }));
  }

  function normalizarEventoRemoto(r) {
    const ev = {
      id: String(r.id || ''),
      tipo: r.tipo === 'recordatorio' ? 'recordatorio' : 'evento',
      titulo: String(r.titulo || '').trim(),
      calendario_id: String(r.calendario_id || 'novios'),
      todo_el_dia: esVerdadero(r.todo_el_dia),
      inicio_fecha: String(r.inicio_fecha || '').slice(0, 10),
      inicio_hora: String(r.inicio_hora || '').slice(0, 5),
      fin_fecha: String(r.fin_fecha || r.inicio_fecha || '').slice(0, 10),
      fin_hora: String(r.fin_hora || '').slice(0, 5),
      repeticion: String(r.repeticion || 'nunca'),
      ubicacion: String(r.ubicacion || ''),
      invitados: String(r.invitados || ''),
      avisos: String(r.avisos ?? '15'),
      notas: String(r.notas || ''),
      propuesta: normalizarEstadoPropuesta(r.propuesta),
      propuesta_para: String(r.propuesta_para || ''),
      llegada: String(r.llegada || ''),
      comentarios: String(r.comentarios || ''),
      cifrado: String(r.cifrado || ''),
      completado: esVerdadero(r.completado),
      completados_fechas: String(r.completados_fechas || ''),
      excepciones_fechas: String(r.excepciones_fechas || ''),
      creado_por: String(r.creado_por || ''),
      creado_en: String(r.creado_en || ''),
      actualizado_por: String(r.actualizado_por || ''),
      actualizado_en: String(r.actualizado_en || ''),
      borrado: esVerdadero(r.borrado)
    };
    // Una hoja con el Apps Script anterior no trae estas columnas: no se borra lo local
    if (r.monto !== undefined) ev.monto = normalizarMonto(r.monto);
    if (r.horarios !== undefined) ev.horarios = String(r.horarios || '');
    return ev;
  }

  function serializarEventoFila(ev) {
    return {
      id: ev.id,
      tipo: ev.tipo || 'evento',
      titulo: ev.titulo || '',
      calendario_id: ev.calendario_id || 'novios',
      todo_el_dia: ev.todo_el_dia ? 'sí' : '',
      inicio_fecha: ev.inicio_fecha || '',
      inicio_hora: ev.todo_el_dia ? '' : (ev.inicio_hora || ''),
      fin_fecha: ev.fin_fecha || ev.inicio_fecha || '',
      fin_hora: ev.todo_el_dia ? '' : (ev.fin_hora || ''),
      repeticion: ev.repeticion || 'nunca',
      ubicacion: ev.ubicacion || '',
      invitados: ev.invitados || '',
      avisos: String(ev.avisos ?? '15'),
      notas: ev.notas || '',
      propuesta: ev.propuesta || '',
      propuesta_para: ev.propuesta_para || '',
      llegada: ev.llegada || '',
      comentarios: ev.comentarios || '',
      cifrado: '',
      monto: ev.monto || '',
      horarios: ev.horarios || '',
      completado: ev.completado ? 'sí' : '',
      completados_fechas: Array.isArray(ev.completados_fechas) ? ev.completados_fechas.join(',') : String(ev.completados_fechas || ''),
      excepciones_fechas: Array.isArray(ev.excepciones_fechas) ? ev.excepciones_fechas.join(',') : String(ev.excepciones_fechas || ''),
      creado_por: ev.creado_por || '',
      creado_en: ev.creado_en || '',
      actualizado_por: ev.actualizado_por || '',
      actualizado_en: ev.actualizado_en || '',
      borrado: ev.borrado ? 'sí' : ''
    };
  }

  // 'mis' y 'compartidos' son de antes y los ven los dos; los otros dicen de quién es
  const GRUPOS = ['mis', 'compartidos', 'arturo', 'mariana'];

  function normalizarCalendarioRemoto(c) {
    const out = {
      id: String(c.id || ''),
      nombre: String(c.nombre || '').trim(),
      color: colorSeguro(c.color),
      grupo: GRUPOS.indexOf(c.grupo) >= 0 ? c.grupo : 'mis',
      compartido: String(c.compartido || ''),
      orden: Number(c.orden) || 99,
      actualizado_en: String(c.actualizado_en || ''),
      borrado: esVerdadero(c.borrado)
    };
    // Una hoja con el Apps Script anterior no trae estas columnas: no se borra lo local
    if (Object.prototype.hasOwnProperty.call(c, 'privado_de')) {
      const d = String(c.privado_de || '').trim();
      out.privado_de = PERSONAS_VALIDAS.indexOf(d) >= 0 ? d : '';
    }
    if (Object.prototype.hasOwnProperty.call(c, 'verificador')) out.verificador = String(c.verificador || '');
    return out;
  }

  function cargarEstadoInicial() {
    let guardado = null;
    try { guardado = JSON.parse(localStorage.getItem(LS_DATOS) || 'null'); } catch (_) {}

    let prefs = null;
    try { prefs = JSON.parse(localStorage.getItem(LS_PREFS) || 'null'); } catch (_) {}

    const estado = {
      conn: (guardado && guardado.conn) || { url: '', clave: '' },
      calendarios: (guardado && Array.isArray(guardado.calendarios) && guardado.calendarios.length)
        ? guardado.calendarios
        : CALENDARIOS_INICIALES.map(c => Object.assign({}, c)),
      eventos: (guardado && Array.isArray(guardado.eventos)) ? guardado.eventos : [],
      cambiosRecientes: (guardado && Array.isArray(guardado.cambiosRecientes)) ? guardado.cambiosRecientes : [],
      cola: (guardado && Array.isArray(guardado.cola)) ? guardado.cola : [],
      ultSync: (guardado && guardado.ultSync) || '',
      // URL de la hoja a la que pertenecen los datos locales (se fija tras la primera sincronización)
      urlDatos: (guardado && guardado.urlDatos) || '',
      // Marca del servidor para pedir solo lo que cambió desde la última vez
      cursor: (guardado && guardado.cursor) || '',
      ultSyncCompleta: (guardado && guardado.ultSyncCompleta) || 0,
      // Diferencia entre el reloj del servidor y el de este teléfono (ms)
      desfaseMs: (guardado && Number(guardado.desfaseMs)) || 0,
      // ¿El Apps Script ya guarda calendarios privados? (undefined hasta la primera sincronización)
      servidorV5: guardado ? guardado.servidorV5 : undefined,
      // ¿Ya guarda montos y varios horarios por propuesta?
      servidorV6: guardado ? guardado.servidorV6 : undefined
    };

    // Migración: quien ya sincronizaba con la versión anterior tiene datos de esa hoja
    if (!estado.urlDatos && estado.conn.url && estado.ultSync) {
      estado.urlDatos = estado.conn.url;
    }

    // Las operaciones que quedaron "en vuelo" al cerrar la app se reintentan
    estado.cola.forEach(op => { delete op.enVuelo; });
    estado.calendarios.forEach(c => { c.color = colorSeguro(c.color); });

    // Asegurar que los 7 calendarios base siempre existan aunque la hoja tuviera menos
    const idsCal = new Set(estado.calendarios.map(c => c.id));
    CALENDARIOS_INICIALES.forEach(base => {
      if (!idsCal.has(base.id)) estado.calendarios.push(Object.assign({}, base));
    });
    estado.calendarios.sort((a, b) => (a.orden || 99) - (b.orden || 99));

    const preferencias = Object.assign({
      perfil: 'Arturo',          // 'Arturo' | 'Mariana'
      perfilConfirmado: false,   // la persona eligió quién es en este teléfono (no es el valor por omisión)
      dispositivo: '',           // id al azar de este teléfono, para detectar dos teléfonos con el mismo perfil
      modoMes: 'detallada',      // 'compacta' | 'apilada' | 'detallada' | 'lista'
      avisosCal: {},             // Aviso de los eventos nuevos en cada calendario (solo este teléfono)
      ocultos: [],               // IDs de calendarios ocultos localmente con la palomita
      foco: 'todos',             // filtro rápido: ver FOCOS
      focoCals: [],              // con el filtro «lista»: los calendarios que se eligieron
      tema: 'claro',             // 'claro' | 'oscuro' | 'auto' (la apariencia del iPhone)
      hora24: false,             // horas como 17:00 en lugar de 5 pm
      sabeArrastrar: false,      // ya se explicó cómo mover un evento con el dedo
      sabeMoverDia: false,       // ya se explicó que se arrastra a otro día
      frasesPrivadas: {},        // calId -> frase de los calendarios privados propios (solo este teléfono)
      cambiosVistos: '',         // hasta cuándo se han visto los cambios de la pareja
      avisosScriptable: false,   // los avisos los pone el widget de Scriptable, no la app
      avisosLocales: false
    }, prefs || {});
    if (!preferencias.frasesPrivadas || typeof preferencias.frasesPrivadas !== 'object') preferencias.frasesPrivadas = {};
    if (!preferencias.dispositivo) {
      preferencias.dispositivo = uid('tel_');
      try { localStorage.setItem(LS_PREFS, JSON.stringify(preferencias)); } catch (_) {}
    }

    return { estado, preferencias };
  }

  const cargado = cargarEstadoInicial();
  const S = cargado.estado;
  const P = cargado.preferencias;

  let oyentes = [];
  let syncEnCurso = false;
  let promesaSync = null;
  let syncPendiente = false;
  let syncTimer = null;
  let estadoRed = S.conn.url ? 'ok' : 'off'; // 'off' | 'run' | 'ok' | 'pend' | 'err'
  let mensajeError = '';

  // Texto de la última copia guardada o leída aquí: si cambia, la escribió otra ventana de la agenda
  let ultimosDatos = null;
  try { ultimosDatos = localStorage.getItem(LS_DATOS); } catch (_) {}
  let qidsEnVuelo = new Set();

  function notificar(motivo) {
    for (let i = 0; i < oyentes.length; i++) {
      try { oyentes[i](motivo); } catch (_) {}
    }
  }

  /** `deLaPersona`: alguien acaba de guardar algo; si no cabe, se avisa siempre. */
  function guardarLocal(deLaPersona) {
    try {
      const texto = JSON.stringify({
        conn: S.conn,
        calendarios: S.calendarios,
        eventos: S.eventos,
        cambiosRecientes: S.cambiosRecientes.slice(0, 80),
        cola: S.cola,
        ultSync: S.ultSync,
        urlDatos: S.urlDatos,
        cursor: S.cursor,
        ultSyncCompleta: S.ultSyncCompleta,
        desfaseMs: S.desfaseMs,
        servidorV5: S.servidorV5,
        servidorV6: S.servidorV6
      });
      localStorage.setItem(LS_DATOS, texto);
      ultimosDatos = texto;
    } catch (_) { avisarMemoria(deLaPersona === true); }
  }
  // La memoria del teléfono se llenó: se avisa en cada cambio de la persona y, si es de fondo, una vez por minuto
  let avisoMemoria = 0;
  function avisarMemoria(siempre) {
    if (!siempre && Date.now() - avisoMemoria < 60000) return;
    avisoMemoria = Date.now();
    setTimeout(() => notificar('memoria'), 0);
  }

  /**
   * La agenda abierta en dos ventanas comparte la misma copia guardada. Antes de volver a escribirla,
   * esta ventana toma lo que guardó la otra; si no, le borraría los cambios que aún no suben.
   */
  function tomarDatosDeOtraVentana() {
    let texto = null;
    try { texto = localStorage.getItem(LS_DATOS); } catch (_) { return; }
    if (!texto || texto === ultimosDatos) return;
    ultimosDatos = texto;
    const visto = () => JSON.stringify([S.eventos, S.calendarios, S.cambiosRecientes]);
    const antes = visto();
    const nuevo = cargarEstadoInicial().estado;
    // Los eventos ya conocidos siguen siendo los mismos objetos: puede haber una ventana abierta con uno
    const conocidos = new Map(S.eventos.map(e => [e.id, e]));
    nuevo.eventos = nuevo.eventos.map(e => (conocidos.has(e.id) ? Object.assign(conocidos.get(e.id), e) : e));
    Object.assign(S, nuevo);
    S.cola.forEach(o => { if (qidsEnVuelo.has(o.qid)) o.enVuelo = true; });
    if (!syncEnCurso) estadoRed = !S.conn.url ? 'off' : S.cola.some(o => !motivoBloqueoOp(o)) ? 'pend' : 'ok';
    notificar(visto() !== antes ? 'datos' : 'sync-status');
  }

  function tomarPrefsDeOtraVentana() {
    const nuevas = cargarEstadoInicial().preferencias;
    // El filtro rápido y cómo se ve el mes son de cada ventana
    delete nuevas.foco;
    delete nuevas.focoCals;
    delete nuevas.modoMes;
    Object.assign(P, nuevas);
    if (AG.tema) AG.tema.aplicar(P.tema);
    AG.dates.usarFormato24(P.hora24);
    notificar('filtros');
  }

  function guardarPrefs() {
    try {
      localStorage.setItem(LS_PREFS, JSON.stringify(P));
    } catch (_) {}
  }

  /** Hora actual corregida con el reloj del servidor (evita conflictos por teléfonos con otra hora). */
  function ahoraIso() {
    return new Date(Date.now() + (S.desfaseMs || 0)).toISOString();
  }

  /**
   * Encola un cambio. `delta` (opcional) describe un cambio puntual
   * ({ campo, fecha, marcar }) que el servidor aplica sobre su copia actual en vez de
   * sobrescribir el registro completo; así dos personas pueden marcar fechas distintas
   * de una serie sin pisarse.
   * `base` (opcional) son los datos que cambiaron, con su valor anterior (ver loQueCambio): solo esos
   * se suben, y la hoja conserva lo que la pareja haya cambiado en los demás.
   */
  function encolarOperacion(hoja, fila, tipoCambio, delta, base) {
    const clase = op => (op.completa === false && Array.isArray(op.deltas) ? 'delta' : op.base ? 'partes' : 'entera');
    // Pendientes aún no enviadas sobre el mismo registro
    const previas = S.cola.filter(op => op.hoja === hoja && !op.enVuelo && op.fila && op.fila.id === fila.id);
    const op = { qid: uid('q_'), hoja, fila, tipoCambio: tipoCambio || 'guardar', completa: true };
    let reemplaza = previas;
    if ((delta || base) && !previas.some(p => clase(p) === 'entera')) {
      // Se junta con la última si es de la misma clase; si no, suben una tras otra
      const ultima = previas[previas.length - 1];
      const junta = ultima && clase(ultima) === (delta ? 'delta' : 'partes') ? ultima : null;
      reemplaza = junta ? [junta] : [];
      if (delta) Object.assign(op, { completa: false, deltas: (junta ? junta.deltas : []).concat([delta]) });
      else Object.assign(op, junta && { enviada: junta.enviada, otraVez: junta.otraVez }, { base: Object.assign({}, base, junta && junta.base) });
    } else {
      // Un registro creado sin conexión sigue siendo una creación aunque luego se edite
      const alta = previas.filter(p => p.tipoCambio === 'crear' || p.tipoCambio === 'importar').pop();
      if (alta && op.tipoCambio !== 'eliminar') op.tipoCambio = alta.tipoCambio;
    }
    S.cola = S.cola.filter(p => !reemplaza.includes(p));
    S.cola.push(op);
    guardarLocal(true);
    programarSync(900);
  }

  function programarSync(ms) {
    clearTimeout(syncTimer);
    if (!S.conn.url || !S.conn.clave) {
      estadoRed = 'off';
      notificar('sync-status');
      return;
    }
    if (S.cola.some(o => !motivoBloqueoOp(o)) && estadoRed !== 'run') estadoRed = 'pend';
    syncTimer = setTimeout(() => sincronizar(false, false), ms == null ? 1200 : ms);
  }

  function fusionarDesdeServidor(resp) {
    let huboCambios = false;

    const pendientesEv = new Set(
      S.cola.filter(o => o.hoja === 'Eventos').map(o => String(o.fila.id))
    );
    const mapaEv = new Map(S.eventos.map(e => [e.id, e]));

    (resp.eventos || []).forEach(raw => {
      if (!raw || !raw.id) return;
      const rem = normalizarEventoRemoto(raw);
      if (pendientesEv.has(rem.id)) return;
      const loc = mapaEv.get(rem.id);
      if (!loc) {
        if (!rem.borrado) {
          S.eventos.push(rem);
          mapaEv.set(rem.id, rem);
          huboCambios = true;
        }
      } else {
        // Sin cambios locales pendientes, la hoja manda: ella ya resolvió los conflictos
        // con su propio reloj, así que no se compara con la hora de este teléfono.
        const antes = JSON.stringify(loc);
        Object.assign(loc, rem);
        if (JSON.stringify(loc) !== antes) huboCambios = true;
      }
    });

    const pendientesCal = new Set(
      S.cola.filter(o => o.hoja === 'Calendarios').map(o => String(o.fila.id))
    );
    const mapaCal = new Map(S.calendarios.map(c => [c.id, c]));

    (resp.calendarios || []).forEach(raw => {
      if (!raw || !raw.id) return;
      const rem = normalizarCalendarioRemoto(raw);
      if (pendientesCal.has(rem.id)) return;
      const loc = mapaCal.get(rem.id);
      if (!loc) {
        if (!rem.borrado) {
          S.calendarios.push(rem);
          mapaCal.set(rem.id, rem);
          huboCambios = true;
        }
      } else {
        const antes = JSON.stringify(loc);
        Object.assign(loc, rem);
        if (JSON.stringify(loc) !== antes) huboCambios = true;
      }
    });

    S.calendarios.sort((a, b) => (a.orden || 99) - (b.orden || 99));

    if (Array.isArray(resp.cambiosRecientes)) {
      S.cambiosRecientes = resp.cambiosRecientes;
    }

    return huboCambios;
  }

  /**
   * ¿Hay otro teléfono usando mi mismo perfil? Solo cuenta si ese otro teléfono se ha
   * conectado después de que este se registró (un teléfono viejo que se borró no cuenta).
   */
  function revisarDispositivos(lista) {
    const yo = lista.find(d => d && d.id === P.dispositivo);
    const miAlta = yo ? String(yo.desde || '') : '';
    const hace7 = new Date(Date.now() - 7 * 86400000).toISOString();
    const otro = lista.find(d => d && d.id !== P.dispositivo && d.perfil === P.perfil &&
      String(d.visto || '') > hace7 && (!miAlta || String(d.visto || '') > miAlta));
    const antes = S.perfilDuplicado || '';
    S.perfilDuplicado = otro ? P.perfil : '';
    if (antes !== S.perfilDuplicado) notificar('perfil');
  }

  /** Cambia quién usa este teléfono. Los cambios de aquí en adelante quedan a su nombre. */
  function fijarPerfil(perfil) {
    P.perfil = perfil === 'Mariana' ? 'Mariana' : 'Arturo';
    P.perfilConfirmado = true;
    S.perfilDuplicado = '';
    guardarPrefs();
    notificar('datos');
    programarSync(300);
  }

  async function sincronizar(manual, alSalir) {
    if (!S.conn.url || !S.conn.clave) {
      estadoRed = 'off';
      notificar('sync-status');
      return { ok: false, error: 'Sin configurar' };
    }
    if (syncEnCurso) {
      if (manual && promesaSync) {
        // Una sincronización pedida por la persona espera a la que está en curso y luego corre
        try { await promesaSync; } catch (_) {}
        return sincronizar(manual, alSalir);
      }
      syncPendiente = true;
      return { ok: false, enCurso: true };
    }

    syncEnCurso = true;
    let liberar;
    promesaSync = new Promise(r => { liberar = r; });
    estadoRed = 'run';
    notificar('sync-status');

    const lote = S.cola.filter(o => !motivoBloqueoOp(o)).slice(0, 100);
    lote.forEach(o => { o.enVuelo = true; });
    qidsEnVuelo = new Set(lote.map(o => o.qid));
    const urlEnvio = S.conn.url;
    const completa = !!manual || !S.cursor || S.urlDatos !== urlEnvio ||
      (Date.now() - (S.ultSyncCompleta || 0)) > INTERVALO_SYNC_COMPLETA_MS;
    const tEnvio = Date.now();

    let timerAbort = null;
    try {
      const ctrl = new AbortController();
      timerAbort = setTimeout(() => ctrl.abort(), 20000);

      const ops = [];
      for (let i = 0; i < lote.length; i++) {
        const o = lote[i];
        const fila = await prepararFilaParaEnvio(o);
        const porPartes = S.servidorV6 && o.base && o.tipoCambio !== 'importar' && !esCifradoMio(o.fila.calendario_id);
        // Sin nada que aplicar, la hoja solo la crea si alguien quitó esa fila: una parte sola dejaría un evento incompleto
        if (porPartes) ops.push({ hoja: o.hoja, fila, tipoCambio: o.tipoCambio, completa: false, deltas: [] });
        ops.push({
          hoja: o.hoja,
          fila: porPartes ? soloCampos(fila, Object.keys(o.base)) : fila,
          tipoCambio: o.tipoCambio,
          completa: o.completa !== false,
          // Las notas de un evento cifrado no se suben (en claro irían a la hoja)
          deltas: o.completa === false
            ? (o.hoja === 'Eventos' && esCifradoMio(o.fila.calendario_id) ? o.deltas.filter(d => d.campo !== 'comentarios') : o.deltas)
            : undefined
        });
      }
      const cuerpo = JSON.stringify({
        clave: S.conn.clave,
        accion: 'sync',
        autor: P.perfil || 'Pareja',
        dispositivo: P.dispositivo || '',
        desde: completa ? '' : S.cursor,
        ops
      });

      // Sin header Content-Type explícito para evitar preflight CORS OPTIONS en Google Apps Script desde Safari iOS
      const enviar = async () => {
        const res = await fetch(S.conn.url, {
          method: 'POST',
          body: cuerpo,
          signal: ctrl.signal,
          keepalive: !!alSalir && cuerpo.length < 60000
        });
        if (!res.ok) {
          throw new Error(`El servidor respondió con código ${res.status}.`);
        }
        try {
          return await res.json();
        } catch (_) {
          throw new Error('La URL no devolvió JSON válido. Verifica que termine en /exec y tenga acceso para «Cualquier persona».');
        }
      };

      // Si la respuesta se pierde, al reintentar hay que saber que este envío pudo haber llegado
      const reintentos = new Set(lote.filter(o => o.enviada));
      const seRevisa = o => o.base || o.tipoCambio === 'eliminar';
      if (navigator.onLine !== false && lote.some(o => seRevisa(o) && !o.enviada)) {
        lote.forEach(o => { if (seRevisa(o)) o.enviada = o.enviada || ahoraIso(); });
        guardarLocal();
      }
      let json = await enviar();
      // La hoja se quedó sin clave (por ejemplo, al pegar un Code.gs nuevo): se le devuelve la nuestra
      if (json && !json.ok && json.sinClave) {
        const r = await reclamarHoja(S.conn.url, S.conn.clave);
        if (r.ok && r.clave === S.conn.clave) json = await enviar();
      }

      if (!json.ok) {
        throw new Error(json.error === 'Clave incorrecta'
          ? 'Este teléfono ya no está autorizado. Vuelve a vincularlo con el código de pareja.'
          : (json.error || 'Error en el servidor de Google Sheets.'));
      }

      const qidsEnviados = new Set(lote.map(o => o.qid));
      if (Array.isArray(json.calendarios) && json.calendarios.length) {
        S.servidorV5 = Object.prototype.hasOwnProperty.call(json.calendarios[0], 'privado_de');
      }
      if (Array.isArray(json.eventos)) await descifrarEventos(json.eventos);
      S.cola = S.cola.filter(o => !qidsEnviados.has(o.qid));

      // La hoja cambió mientras esperábamos la respuesta: descartar esta respuesta
      if (S.conn.url !== urlEnvio) {
        return { ok: false, error: 'La hoja vinculada cambió durante la sincronización.' };
      }

      if (json.serverTime) {
        const tRecibido = Date.now();
        const servidorMs = Date.parse(json.serverTime);
        if (!isNaN(servidorMs)) {
          S.desfaseMs = Math.round(servidorMs - (tEnvio + tRecibido) / 2);
        }
      }

      const eraV6 = S.servidorV6;
      S.servidorV6 = Number(json.esquema) >= 6;
      // La hoja acaba de aprender a guardar montos: suben los que se escribieron antes
      const porSubir = S.servidorV6 && eraV6 === false
        ? S.eventos.filter(e => !e.borrado && (e.monto || e.horarios) && !esCifradoMio(e.calendario_id) &&
            !(json.eventos || []).some(r => r && r.id === e.id && (r.monto || r.horarios))).map(e => ({ id: e.id, monto: e.monto || '', horarios: e.horarios || '' }))
        : [];
      const editados = lote.filter(o => o.base).map(o => S.eventos.find(e => e.id === o.fila.id)).filter(e => e && !e.borrado);
      const cambiosAntes = JSON.stringify([S.cambiosRecientes, S.servidorV5]);
      const huboCambios = fusionarDesdeServidor(json) || eraV6 !== S.servidorV6 ||
        JSON.stringify([S.cambiosRecientes, S.servidorV5]) !== cambiosAntes;
      const borrado = editados.find(e => e.borrado);
      const rechazo = S.servidorV6 && eraV6 ? reponerRechazados(lote, reintentos, json) : {};
      S.avisoPareja = borrado ? { id: borrado.id, borrado: true } : rechazo.gano ? { id: rechazo.gano }
        : rechazo.sigueBorrado ? { id: rechazo.sigueBorrado, sigueBorrado: true } : null;
      if (S.avisoPareja) setTimeout(() => notificar('pareja'), 0);
      if (Array.isArray(json.dispositivos)) revisarDispositivos(json.dispositivos);
      porSubir.forEach(x => {
        const ev = S.eventos.find(e => e.id === x.id);
        if (ev && !ev.borrado) guardarEvento(x, false);
      });
      if (json.cursor) S.cursor = String(json.cursor);
      if (!json.parcial) S.ultSyncCompleta = Date.now();
      S.urlDatos = urlEnvio;
      S.ultSync = new Date().toISOString();
      estadoRed = S.cola.some(o => !motivoBloqueoOp(o)) ? 'pend' : 'ok';
      mensajeError = '';
      guardarLocal();
      // Sin novedades no se redibuja la agenda: solo el estado de la sincronización
      notificar(huboCambios ? 'datos' : 'sync-status');

      return { ok: true };
    } catch (err) {
      lote.concat(S.cola).forEach(o => { delete o.enVuelo; });
      estadoRed = 'err';
      mensajeError = !navigator.onLine
        ? 'Sin conexión a internet. Tus cambios están seguros aquí y se subirán solos al reconectar.'
        : err.name === 'AbortError'
          ? 'Google Sheets tardó demasiado en responder. Reintentaremos enseguida.'
          : (err.message === 'Failed to fetch' || err.message === 'Load failed')
            ? 'No se pudo conectar con Apps Script. Revisa la URL /exec y que esté publicada para «Cualquier persona».'
            : String(err.message || err);
      notificar('sync-status');
      return { ok: false, error: mensajeError };
    } finally {
      clearTimeout(timerAbort);
      syncEnCurso = false;
      qidsEnVuelo = new Set();
      promesaSync = null;
      liberar();
      if (syncPendiente || (estadoRed === 'ok' && S.cola.some(o => !motivoBloqueoOp(o)))) {
        syncPendiente = false;
        programarSync(500);
      }
    }
  }

  /**
   * La hoja rechaza un cambio hecho antes que el último que ya tiene: pasa si se guardó sin señal y la pareja
   * cambió ese evento después. Lo que la pareja no tocó se manda otra vez; en lo que tocaron los dos se queda
   * lo de la pareja, que es más reciente. Un borrado sí se vuelve a mandar: lo borrado no reaparece.
   * Regresa { gano, sigueBorrado } con el id del evento del que hay que avisar.
   */
  function reponerRechazados(lote, reintentos, json) {
    const mios = (json.cambiosRecientes || []).filter(c => c && c.autor === P.perfil);
    // La hoja anota cada cambio que acepta: así se sabe cuáles de estos sí entraron, ahora o en un envío anterior
    const anotados = (o, desde, hasta) => mios.filter(c => String(c.entidad_id) === o.fila.id && c.accion === o.tipoCambio &&
      String(c.fecha_hora) >= desde && (!hasta || String(c.fecha_hora) < hasta)).length;
    const entraron = {};
    const vistos = {};
    let gano = '';
    let sigueBorrado = '';
    lote.filter(o => o.base || o.tipoCambio === 'eliminar').reverse().forEach(o => {
      const id = o.fila.id;
      const cuenta = `${id} ${o.tipoCambio}`;
      const ya = vistos[id] = vistos[id] || new Set();
      const campos = Object.keys(o.base || {}).filter(k => !ya.has(k));
      campos.forEach(k => ya.add(k));
      if (!(cuenta in entraron)) entraron[cuenta] = anotados(o, String(json.cursor));
      if (entraron[cuenta]-- > 0 || o.otraVez) return;
      if (reintentos.has(o) && anotados(o, new Date(Date.parse(o.enviada) - 5000).toISOString(), String(json.cursor))) return;
      const enHoja = (json.eventos || []).find(r => r && String(r.id) === id);
      if (!enHoja) return;
      if (o.tipoCambio === 'eliminar') {
        const ev = S.eventos.find(e => e.id === id);
        // Si ya se deshizo el borrado aquí, hay un cambio pendiente y ese manda
        if (!ev || ev.borrado || S.cola.some(q => q.hoja === 'Eventos' && q.fila.id === id)) return;
        ev.borrado = true;
        ev.actualizado_por = P.perfil || 'Pareja';
        ev.actualizado_en = ahoraIso() > String(ev.actualizado_en) ? ahoraIso() : ev.actualizado_en;
        encolarOperacion('Eventos', serializarEventoFila(ev), 'eliminar');
        S.cola[S.cola.length - 1].otraVez = true;
        sigueBorrado = id;
        return;
      }
      const fila = serializarEventoFila(normalizarEventoRemoto(enHoja));
      const igual = (grupo, otra) => grupo.every(k => fila[k] === otra[k]);
      const reponer = [];
      DATOS_JUNTOS.map(g => g.filter(k => campos.includes(k)))
        .concat(campos.filter(k => !DATOS_JUNTOS.some(g => g.includes(k))).map(k => [k]))
        .forEach(grupo => {
          if (igual(grupo, o.fila)) return;
          if (igual(grupo, o.base)) reponer.push(...grupo);
          else gano = id;
        });
      if (!reponer.length) return;
      guardarEvento(Object.assign({ id }, tomar(normalizarEventoRemoto(o.fila), reponer)), false);
      Object.assign(S.cola[S.cola.length - 1], { tipoCambio: o.tipoCambio, otraVez: true });
    });
    return { gano, sigueBorrado };
  }

  /* ================= Operaciones CRUD de negocio ================= */

  function guardarEvento(datosEvento, esNuevo) {
    const ahora = ahoraIso();
    const autor = P.perfil || 'Pareja';
    const idBuscado = datosEvento && datosEvento.id ? String(datosEvento.id) : '';
    let existente = idBuscado ? S.eventos.find(e => e.id === idBuscado) : null;
    let tipo = esNuevo ? 'crear' : 'editar';
    let base = null;

    if (!existente) {
      const nuevoId = idBuscado || uid('ev_');
      existente = Object.assign({
        tipo: 'evento',
        titulo: '',
        calendario_id: 'novios',
        todo_el_dia: false,
        inicio_fecha: AG.dates.hoyYmd(),
        inicio_hora: '18:00',
        fin_fecha: AG.dates.hoyYmd(),
        fin_hora: '19:00',
        repeticion: 'nunca',
        ubicacion: '',
        invitados: '',
        avisos: '15',
        notas: '',
        propuesta: '',
        propuesta_para: '',
        llegada: '',
        comentarios: '',
        monto: '',
        horarios: '',
        completado: false,
        completados_fechas: '',
        excepciones_fechas: '',
        creado_por: autor,
        creado_en: ahora,
        borrado: false
      }, datosEvento, {
        id: nuevoId,
        actualizado_por: autor,
        actualizado_en: ahora
      });
      S.eventos.push(existente);
    } else {
      const antes = serializarEventoFila(existente);
      const entera = esNuevo || esCifradoMio(existente.calendario_id);
      const reglaAntes = {
        repeticion: existente.repeticion || 'nunca',
        inicio_fecha: existente.inicio_fecha
      };
      Object.assign(existente, datosEvento, {
        id: existente.id,
        actualizado_por: autor,
        // Nunca anterior a lo que ya se tenía: la hoja rechaza un cambio más viejo que el suyo
        actualizado_en: ahora > antes.actualizado_en ? ahora : antes.actualizado_en
      });
      limpiarFechasHuerfanas(existente, reglaAntes);
      if (!esNuevo && Boolean(antes.borrado) !== Boolean(existente.borrado)) tipo = existente.borrado ? 'eliminar' : 'restaurar';
      else if (!entera) base = loQueCambio(antes, serializarEventoFila(existente), datosEvento);
    }

    encolarOperacion('Eventos', serializarEventoFila(existente), tipo, null, base);
    notificar('datos');
    return existente;
  }

  /** Deshace un guardado: regresa solo lo que ese guardado cambió; lo que la pareja haya cambiado después se queda. */
  function deshacerGuardado(antes, despues) {
    const datos = { id: antes.id };
    Object.keys(Object.assign({}, antes, despues)).forEach(k => {
      if (antes[k] !== despues[k] && !k.startsWith('actualizado_')) datos[k] = antes[k] ?? '';
    });
    return guardarEvento(datos, false);
  }

  /**
   * Al cambiar la repetición o la fecha de inicio de una serie, quita de completados/excepciones
   * las fechas que ya no corresponden a ninguna ocurrencia de la nueva regla.
   */
  function limpiarFechasHuerfanas(ev, reglaAntes) {
    const repNueva = ev.repeticion || 'nunca';
    if (reglaAntes.repeticion === repNueva && reglaAntes.inicio_fecha === ev.inicio_fecha) return;
    if (repNueva === 'nunca') {
      ev.completados_fechas = '';
      ev.excepciones_fechas = '';
      return;
    }
    const filtrar = val => Array.from(AG.dates.aConjuntoFechas(val))
      .filter(f => AG.dates.esOcurrencia(ev, f))
      .sort()
      .join(',');
    ev.completados_fechas = filtrar(ev.completados_fechas);
    ev.excepciones_fechas = filtrar(ev.excepciones_fechas);
    if (reglaAntes.repeticion === 'nunca') ev.completado = false;
  }

  /**
   * Marca o desmarca como completada una ocurrencia.
   * `fechaOcurrencia` es el día en que EMPIEZA la ocurrencia (no el día que se ve en pantalla).
   */
  function alternarCompletadoInstancia(eventoId, fechaOcurrencia) {
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return null;
    const ahora = ahoraIso();
    const autor = P.perfil || 'Pareja';
    const esSerie = ev.repeticion && ev.repeticion !== 'nunca';
    let delta;

    if (esSerie) {
      const conj = AG.dates.aConjuntoFechas(ev.completados_fechas);
      const marcar = !conj.has(fechaOcurrencia);
      if (marcar) conj.add(fechaOcurrencia);
      else conj.delete(fechaOcurrencia);
      ev.completados_fechas = Array.from(conj).sort().join(',');
      delta = { campo: 'completados_fechas', fecha: fechaOcurrencia, marcar };
    } else {
      ev.completado = !ev.completado;
      delta = { campo: 'completado', marcar: ev.completado };
    }

    ev.actualizado_por = autor;
    ev.actualizado_en = ahora;
    encolarOperacion('Eventos', serializarEventoFila(ev), 'completar', delta);
    notificar('datos');
    return ev;
  }

  function eliminarEvento(eventoId, modoSerie, fechaInstanciaYmd) {
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return false;
    const ahora = ahoraIso();
    const autor = P.perfil || 'Pareja';

    if (modoSerie === 'solo_este' && fechaInstanciaYmd && ev.repeticion && ev.repeticion !== 'nunca') {
      const exc = AG.dates.aConjuntoFechas(ev.excepciones_fechas);
      exc.add(fechaInstanciaYmd);
      ev.excepciones_fechas = Array.from(exc).sort().join(',');
      ev.actualizado_por = autor;
      ev.actualizado_en = ahora;
      encolarOperacion('Eventos', serializarEventoFila(ev), 'omitir_fecha',
        { campo: 'excepciones_fechas', fecha: fechaInstanciaYmd, marcar: true });
    } else if (modoSerie === 'siguientes') {
      guardarEvento(cortarSerieAntes(ev, fechaInstanciaYmd), false);
      return true;
    } else {
      ev.borrado = true;
      ev.actualizado_por = autor;
      ev.actualizado_en = ahora;
      encolarOperacion('Eventos', serializarEventoFila(ev), 'eliminar');
    }

    notificar('datos');
    return true;
  }

  /** Campos de una serie que se corta un día antes de `fecha`. */
  function cortarSerieAntes(ev, fecha) {
    const r = Object.assign({}, AG.dates.leerRegla(ev.repeticion), { hasta: AG.dates.sumarDias(fecha, -1) });
    delete r.veces;
    return { id: ev.id, repeticion: AG.dates.escribirRegla(r) };
  }

  /** Recorre una lista de fechas (completadas u omitidas) y deja solo las que siguen en la serie. */
  function correrFechas(ev, lista, desde, dias) {
    return Array.from(AG.dates.aConjuntoFechas(lista))
      .filter(f => f >= desde)
      .map(f => (dias ? AG.dates.sumarDias(f, dias) : f))
      .filter(f => AG.dates.esOcurrencia(ev, f))
      .sort()
      .join(',');
  }

  /**
   * Cambia una serie: 'solo' en la fecha `occ`, 'siguientes' (esa y las que vienen) o 'todos'.
   * `datos` trae lo que cambia, visto en esa fecha; lo demás se queda como está. Regresa { evento, deshacer }.
   */
  function guardarEnSerie(eventoId, alcance, occ, datos) {
    const D = AG.dates;
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return null;
    const antes = Object.assign({}, ev);
    const nuevo = Object.assign({}, antes, {
      inicio_fecha: occ,
      fin_fecha: D.sumarDias(antes.fin_fecha || antes.inicio_fecha, D.diferenciaDias(antes.inicio_fecha, occ))
    }, datos);
    const dias = D.diferenciaDias(occ, nuevo.inicio_fecha);
    const hechas = D.aConjuntoFechas(antes.completados_fechas);
    const yaOmitida = D.aConjuntoFechas(antes.excepciones_fechas).has(occ);

    if (alcance === 'todos') {
      const cambios = Object.assign({}, datos, { id: eventoId });
      if (datos.inicio_fecha) {
        const largo = D.diferenciaDias(nuevo.inicio_fecha, nuevo.fin_fecha || nuevo.inicio_fecha);
        nuevo.inicio_fecha = D.sumarDias(antes.inicio_fecha, dias);
        nuevo.fin_fecha = D.sumarDias(nuevo.inicio_fecha, Math.max(0, largo));
        empezarEnPrimeraFecha(nuevo);
        if (D.esSerieEvento(nuevo)) {
          nuevo.completados_fechas = correrFechas(nuevo, antes.completados_fechas, '', dias);
          nuevo.excepciones_fechas = correrFechas(nuevo, antes.excepciones_fechas, '', dias);
        }
        ['inicio_fecha', 'fin_fecha', 'repeticion', 'completados_fechas', 'excepciones_fechas'].forEach(k => { cambios[k] = nuevo[k]; });
      }
      const evento = guardarEvento(cambios, false);
      const despues = Object.assign({}, evento);
      return { evento, deshacer: () => deshacerGuardado(antes, despues) };
    }

    ['id', 'creado_en', 'cifrado'].forEach(k => delete nuevo[k]);
    nuevo.creado_por = P.perfil || 'Pareja';
    if (alcance === 'solo') nuevo.repeticion = 'nunca';
    const regla = D.leerRegla(nuevo.repeticion);
    if (regla) {
      // Lo que ya pasó de un «10 veces» se descuenta de la parte nueva
      if (regla.veces && nuevo.repeticion === antes.repeticion) {
        nuevo.repeticion = D.escribirRegla(Object.assign({}, regla, { veces: Math.max(1, regla.veces - D.ocurrenciasAntes(antes, occ)) }));
      }
      empezarEnPrimeraFecha(nuevo);
      nuevo.completado = false;
      nuevo.completados_fechas = correrFechas(nuevo, antes.completados_fechas, occ, dias);
      nuevo.excepciones_fechas = correrFechas(nuevo, antes.excepciones_fechas, occ, dias);
    } else {
      nuevo.repeticion = 'nunca';
      nuevo.completado = hechas.has(occ);
      nuevo.completados_fechas = '';
      nuevo.excepciones_fechas = '';
    }
    const creado = guardarEvento(nuevo, true);
    let cortada;
    if (alcance === 'solo') yaOmitida || eliminarEvento(eventoId, 'solo_este', occ);
    else cortada = Object.assign({}, guardarEvento(cortarSerieAntes(antes, occ), false));
    return {
      evento: creado,
      deshacer: () => {
        eliminarEvento(creado.id, 'todos');
        if (alcance === 'solo') yaOmitida || deshacerEliminacion(eventoId, 'solo_este', occ);
        else deshacerGuardado(antes, cortada);
      }
    };
  }

  /** Si la fecha de inicio no cumple la repetición, la recorre a la primera que sí. False si no hay ninguna. */
  function empezarEnPrimeraFecha(ev) {
    const D = AG.dates;
    if (!D.leerRegla(ev.repeticion)) return true;
    const primera = D.siguienteOcurrencia(ev, ev.inicio_fecha);
    if (!primera) return false;
    if (primera !== ev.inicio_fecha) {
      ev.fin_fecha = D.sumarDias(primera, Math.max(0, D.diferenciaDias(ev.inicio_fecha, ev.fin_fecha || ev.inicio_fecha)));
      ev.inicio_fecha = primera;
    }
    ev.repeticion = D.simplificarRepeticion(ev.repeticion, ev.inicio_fecha);
    return true;
  }

  /** Agrega muchos eventos de un archivo en un solo guardado. Regresa los ids agregados. */
  function importarEventos(lista) {
    const ahora = ahoraIso();
    const autor = P.perfil || 'Pareja';
    const porId = new Map(S.eventos.map(e => [e.id, e]));
    const ids = [];
    lista.forEach(datos => {
      let ev = porId.get(datos.id);
      if (ev && !ev.borrado) return;
      const campos = Object.assign(normalizarEventoRemoto(datos), {
        creado_por: autor, creado_en: ahora, actualizado_por: autor, actualizado_en: ahora, borrado: false
      });
      if (ev) Object.assign(ev, campos);
      else {
        ev = campos;
        S.eventos.push(ev);
        porId.set(ev.id, ev);
      }
      S.cola = S.cola.filter(o => o.enVuelo || o.hoja !== 'Eventos' || o.fila.id !== ev.id);
      S.cola.push({ qid: uid('q_'), hoja: 'Eventos', fila: serializarEventoFila(ev), tipoCambio: 'importar', completa: true });
      ids.push(ev.id);
    });
    guardarLocal(true);
    programarSync(900);
    notificar('datos');
    return ids;
  }

  function deshacerImportacion(ids) {
    const quitar = new Set(ids);
    const sinSubir = new Set(S.cola.filter(o => !o.enVuelo && o.tipoCambio === 'importar' && quitar.has(o.fila.id)).map(o => o.fila.id));
    S.cola = S.cola.filter(o => o.enVuelo || !sinSubir.has(o.fila.id));
    const ahora = ahoraIso();
    S.eventos.forEach(ev => {
      if (!quitar.has(ev.id)) return;
      ev.borrado = true;
      ev.actualizado_en = ahora;
      if (!sinSubir.has(ev.id)) {
        S.cola.push({ qid: uid('q_'), hoja: 'Eventos', fila: serializarEventoFila(ev), tipoCambio: 'eliminar', completa: true });
      }
    });
    guardarLocal(true);
    programarSync(900);
    notificar('datos');
  }

  /** Revierte eliminarEvento(): recupera el evento, la serie o la fecha omitida. */
  function deshacerEliminacion(eventoId, modoSerie, fechaInstanciaYmd) {
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return false;
    const ahora = ahoraIso();
    ev.actualizado_por = P.perfil || 'Pareja';
    // Nunca anterior al borrado: la hoja se queda con el cambio más reciente
    ev.actualizado_en = ahora > String(ev.actualizado_en || '') ? ahora : ev.actualizado_en;

    if (modoSerie === 'solo_este' && fechaInstanciaYmd && ev.repeticion && ev.repeticion !== 'nunca') {
      const exc = AG.dates.aConjuntoFechas(ev.excepciones_fechas);
      exc.delete(fechaInstanciaYmd);
      ev.excepciones_fechas = Array.from(exc).sort().join(',');
      encolarOperacion('Eventos', serializarEventoFila(ev), 'restaurar',
        { campo: 'excepciones_fechas', fecha: fechaInstanciaYmd, marcar: false });
    } else {
      ev.borrado = false;
      encolarOperacion('Eventos', serializarEventoFila(ev), 'restaurar');
    }
    notificar('datos');
    return true;
  }

  /**
   * Responde una propuesta de la pareja: 'aceptada' o 'rechazada'.
   * `horario` es el elegido cuando trae varios: 0 es el del evento; 1 y 2, los de `horarios`.
   */
  function responderPropuesta(eventoId, estado, horario) {
    const D = AG.dates;
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return null;
    const antes = serializarEventoFila(ev);
    const elegido = estado === 'aceptada' && horario > 0 ? leerHorarios(ev.horarios)[horario - 1] : null;
    if (elegido) {
      const dias = D.diferenciaDias(ev.inicio_fecha, ev.fin_fecha || ev.inicio_fecha);
      if (ev.todo_el_dia || !elegido.hora) {
        ev.fin_fecha = D.sumarDias(elegido.fecha, Math.max(0, dias));
      } else {
        const largo = Math.max(0, dias * 1440 + D.hmAMinutos(ev.fin_hora) - D.hmAMinutos(ev.inicio_hora));
        const fin = D.hmAMinutos(elegido.hora) + largo;
        ev.fin_fecha = D.sumarDias(elegido.fecha, Math.floor(fin / 1440));
        ev.fin_hora = D.minutosAHm(fin % 1440);
        ev.inicio_hora = elegido.hora;
      }
      ev.inicio_fecha = elegido.fecha;
    }
    ev.horarios = '';
    ev.propuesta = normalizarEstadoPropuesta(estado);
    ev.actualizado_por = P.perfil || 'Pareja';
    ev.actualizado_en = ahoraIso();
    encolarOperacion('Eventos', serializarEventoFila(ev), estado === 'aceptada' ? 'aceptar' : 'rechazar', null, tomar(antes, DATOS_JUNTOS[0]));
    notificar('datos');
    return ev;
  }

  /** ¿Llegamos juntos?: '' | 'recoge_arturo' | 'recoge_mariana' | 'alla' */
  function fijarLlegada(eventoId, valor) {
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return null;
    const base = { llegada: ev.llegada || '' };
    ev.llegada = ev.llegada === valor ? '' : String(valor || '');
    ev.actualizado_por = P.perfil || 'Pareja';
    ev.actualizado_en = ahoraIso();
    encolarOperacion('Eventos', serializarEventoFila(ev), 'editar', null, base);
    notificar('datos');
    return ev;
  }

  /**
   * Agrega una nota al hilo del evento. Se envía como cambio puntual: la hoja la suma a las
   * que ya tenga, así que si los dos escriben a la vez no se pierde ninguna.
   */
  function agregarComentario(eventoId, texto) {
    const ev = S.eventos.find(e => e.id === eventoId);
    const limpio = String(texto || '').trim().slice(0, 500);
    if (!ev || !limpio) return null;
    const comentario = { id: uid('c_'), autor: P.perfil || 'Pareja', texto: limpio, en: ahoraIso() };
    const lista = leerComentarios(ev);
    lista.push(comentario);
    ev.comentarios = JSON.stringify(lista.slice(-100));
    ev.actualizado_por = comentario.autor;
    ev.actualizado_en = comentario.en;
    encolarOperacion('Eventos', serializarEventoFila(ev), 'comentar', { campo: 'comentarios', comentario });
    notificar('datos');
    return comentario;
  }

  function agregarOEditarCalendario(datosCal) {
    const ahora = ahoraIso();
    let cal = S.calendarios.find(c => c.id === datosCal.id);
    if (!cal) {
      const ordenMax = S.calendarios.reduce((m, c) => Math.max(m, Number(c.orden) || 0), 0);
      cal = {
        id: datosCal.id || uid('cal_'),
        nombre: String(datosCal.nombre || 'Nuevo calendario').trim(),
        color: colorSeguro(datosCal.color),
        grupo: datosCal.grupo || 'mis',
        compartido: datosCal.privado_de ? '' : datosCal.compartido || 'Compartido',
        orden: ordenMax + 1,
        actualizado_en: ahora,
        borrado: false
      };
      if (datosCal.privado_de) cal.privado_de = datosCal.privado_de;
      S.calendarios.push(cal);
    } else {
      Object.assign(cal, datosCal, { id: cal.id, actualizado_en: ahora });
      cal.color = colorSeguro(cal.color);
      cal.nombre = String(cal.nombre || '').trim() || 'Calendario';
    }
    S.calendarios.sort((a, b) => (a.orden || 99) - (b.orden || 99));
    // Quién lo ve solo se manda si cambió aquí: así, renombrarlo no muestra lo que la pareja acaba de ocultar
    const tocaPrivado = 'privado_de' in datosCal || 'verificador' in datosCal ||
      S.cola.some(o => o.hoja === 'Calendarios' && o.fila.id === cal.id && 'privado_de' in o.fila);
    encolarOperacion('Calendarios', Object.assign({
      id: cal.id,
      nombre: cal.nombre,
      color: cal.color,
      grupo: cal.grupo,
      compartido: cal.compartido,
      orden: cal.orden,
      actualizado_en: cal.actualizado_en,
      borrado: cal.borrado ? 'sí' : ''
    }, tocaPrivado ? { privado_de: cal.privado_de || '', verificador: cal.verificador || '' } : null), 'calendario');
    notificar('datos');
    return cal;
  }

  /**
   * Elimina un calendario creado por ustedes. Sus eventos pasan al calendario «Novios»
   * para que no desaparezcan.
   */
  function eliminarCalendario(calId) {
    if (IDS_CALENDARIOS_BASE.has(calId)) return false;
    const cal = S.calendarios.find(c => c.id === calId);
    if (!cal) return false;
    const ahora = ahoraIso();
    const autor = P.perfil || 'Pareja';
    S.eventos.forEach(ev => {
      if (ev.calendario_id === calId && !ev.borrado) {
        ev.calendario_id = 'novios';
        ev.actualizado_por = autor;
        ev.actualizado_en = ahora;
        encolarOperacion('Eventos', serializarEventoFila(ev), 'editar');
      }
    });
    agregarOEditarCalendario({ id: calId, borrado: true });
    P.ocultos = (P.ocultos || []).filter(id => id !== calId);
    guardarPrefs();
    return true;
  }

  /** Vuelve a subir todos los eventos del calendario, ya sin cifrar. */
  function resubirEventosDe(calId) {
    const ahora = ahoraIso();
    S.eventos.forEach(ev => {
      if (ev.calendario_id !== calId) return;
      ev.actualizado_en = ahora > String(ev.actualizado_en) ? ahora : ev.actualizado_en;
      encolarOperacion('Eventos', serializarEventoFila(ev), ev.borrado ? 'eliminar' : 'editar');
    });
  }

  /** ¿Puedo dejarlo solo para mí? Lo de los dos, los festivos y el personal de la pareja, no. */
  function puedeSerPrivado(calId) {
    return calId === String(P.perfil).toLowerCase() || !CALENDARIOS_FIJOS.has(calId);
  }

  /** Por qué ahora no se puede ocultar un calendario, o ''. */
  function motivoSinOcultar() {
    return S.conn.url && S.servidorV5 === false ? 'Primero actualiza el Apps Script de la hoja (versión 5) y sincroniza.' : '';
  }

  /**
   * Los datos que cambian para que un calendario sea de `dueno` ('Arturo', 'Mariana' o '' si es
   * compartido) y, con `solo`, para que en el teléfono de la pareja no aparezca. Sin `calId`, uno nuevo.
   */
  function datosDeDueno(calId, dueno, solo) {
    const cal = calendarioPorId(calId) || {};
    const privado = solo && dueno === P.perfil && (!calId || puedeSerPrivado(calId)) ? P.perfil : '';
    const grupo = dueno ? dueno.toLowerCase() : 'compartidos';
    const datos = {};
    if (!CALENDARIOS_FIJOS.has(calId) && (cal.grupo === 'mis' ? 'compartidos' : cal.grupo) !== grupo) datos.grupo = grupo;
    // Quién lo ve va aparte: solo se manda si cambió
    if (!calId || (cal.privado_de || '') !== privado) {
      Object.assign(datos, { privado_de: privado, verificador: '', compartido: privado ? '' : 'Compartido' });
    }
    return datos;
  }

  /**
   * Un calendario de los de antes deja de usar frase: sus eventos suben otra vez, sin cifrar.
   * Sigue siendo solo de su dueño. `frase` hace falta si este teléfono no la tiene guardada.
   */
  async function quitarFrase(calId, frase) {
    const cal = calendarioPorId(calId);
    if (!cal || !esCifradoMio(calId)) return { ok: false, error: 'Este calendario ya no usa frase.' };
    if (!cifradoDisponible()) return { ok: false, error: 'Este navegador no permite descifrar.' };
    const f = fraseDe(calId) || String(frase || '');
    try {
      if (await descifrarTexto(await llaveConFrase(calId, f), cal.verificador) !== MARCA_VERIFICADOR) throw new Error('x');
    } catch (_) {
      return { ok: false, error: 'La frase no coincide.' };
    }
    P.frasesPrivadas = Object.assign({}, P.frasesPrivadas, { [calId]: f });
    guardarPrefs();
    // Solo se abre lo que este teléfono aún no había podido leer: lo demás puede tener cambios más nuevos
    await descifrarEventos(S.eventos.filter(e => e.calendario_id === calId && e.titulo === TITULO_PRIVADO));
    agregarOEditarCalendario({ id: calId, verificador: '' });
    resubirEventosDe(calId);
    notificar('datos');
    return { ok: true };
  }

  function contarEventosCalendario(calId) {
    return S.eventos.filter(ev => ev.calendario_id === calId && !ev.borrado).length;
  }

  /**
   * Describe qué pasará con los datos locales al vincular `url`:
   * - 'misma': es la hoja que ya se usaba; no se re-sube nada.
   * - 'otra': los datos locales son de otra hoja; se descartan (y los cambios pendientes también).
   * - 'nueva': nunca se ha sincronizado; los eventos creados sin conexión pueden subirse.
   */
  function analizarVinculo(url) {
    const u = String(url || '').trim();
    const pendientes = S.cola.length;
    const locales = S.eventos.filter(e => !e.borrado).length;
    if (S.urlDatos && S.urlDatos === u) return { tipo: 'misma', pendientes, locales };
    if (S.urlDatos) return { tipo: 'otra', pendientes, locales };
    return { tipo: 'nueva', pendientes, locales };
  }

  function reiniciarDatosLocales() {
    S.cola = [];
    S.eventos = [];
    S.calendarios = CALENDARIOS_INICIALES.map(c => Object.assign({}, c));
    S.cambiosRecientes = [];
    S.cursor = '';
    S.ultSyncCompleta = 0;
    S.ultSync = '';
  }

  /**
   * opciones.subirLocales: en una hoja 'nueva', true sube los eventos creados sin conexión
   * (como una sola importación) y false los descarta.
   */
  /**
   * Primer teléfono: con solo la URL /exec, la hoja genera su clave y nos la entrega.
   * Si la hoja ya tiene dueño, avisa que hay que usar el código de pareja.
   */
  async function reclamarHoja(url, clavePropuesta) {
    if (!/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) {
      return { ok: false, error: 'Pega la URL de Apps Script que termina en /exec.' };
    }
    const sinRed = 'Sin conexión a internet. Conecta la hoja cuando vuelva la señal.';
    if (navigator.onLine === false) return { ok: false, error: sinRed };
    const ctrl = new AbortController();
    const reloj = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(url, { method: 'POST', body: JSON.stringify({ accion: 'reclamar', clave: clavePropuesta || '' }), signal: ctrl.signal });
      const json = await res.json();
      if (json && json.ok && json.clave) return { ok: true, clave: String(json.clave) };
      if (json && json.ok) {
        return { ok: false, error: 'Tu Apps Script está desactualizado: pega el Code.gs nuevo e implementa una nueva versión.' };
      }
      if (json && json.yaVinculada) {
        return { ok: false, error: 'Tu Apps Script es de la versión anterior. Pega el Code.gs nuevo, implementa una nueva versión y vuelve a pegar el link. O usa el código del otro teléfono.' };
      }
      return { ok: false, error: (json && json.error) || 'No se pudo conectar la hoja.' };
    } catch (_) {
      return { ok: false, error: 'No se pudo conectar. Revisa tu internet y que la URL termine en /exec con acceso para «Cualquier persona».' };
    } finally {
      clearTimeout(reloj);
    }
  }

  async function configurarConexion(url, clave, perfilOpcional, opciones) {
    const u = String(url || '').trim();
    let k = String(clave || '').trim();
    const opts = opciones || {};
    if (!k) {
      const r = await reclamarHoja(u);
      if (!r.ok) return r;
      k = r.clave;
    }
    const vinculo = analizarVinculo(u);

    if (vinculo.tipo === 'otra') {
      // Los datos y la cola eran de la hoja anterior: no deben subirse a la nueva
      reiniciarDatosLocales();
    } else if (vinculo.tipo === 'nueva') {
      if (opts.subirLocales === false) {
        reiniciarDatosLocales();
      } else {
        // Todo lo creado sin conexión ya está en la cola: se sube como una importación
        const idsEnCola = new Set(S.cola.filter(o => o.hoja === 'Eventos').map(o => o.fila.id));
        S.eventos.filter(e => !e.borrado && !idsEnCola.has(e.id)).forEach(ev => {
          S.cola.push({ qid: uid('q_'), hoja: 'Eventos', fila: serializarEventoFila(ev), tipoCambio: 'importar', completa: true });
        });
        S.cola.forEach(o => {
          if (o.hoja === 'Eventos' && (o.tipoCambio === 'crear' || o.tipoCambio === 'editar')) o.tipoCambio = 'importar';
        });
      }
    }

    S.conn = { url: u, clave: k };
    if (perfilOpcional) {
      P.perfil = perfilOpcional === 'Mariana' ? 'Mariana' : 'Arturo';
      P.perfilConfirmado = true;
      guardarPrefs();
    }
    guardarLocal();
    notificar('datos');

    return sincronizar(true, false);
  }

  function desconectarHoja() {
    S.conn = { url: '', clave: '' };
    estadoRed = 'off';
    mensajeError = '';
    guardarLocal();
    notificar('sync-status');
  }

  function obtenerInfoEstado() {
    const pend = S.cola.length;
    if (!S.conn.url || !S.conn.clave) {
      return {
        codigo: 'off',
        titulo: 'Modo local (sin hoja vinculada)',
        detalle: 'Pega el código de pareja (AG-…) para sincronizar con el otro iPhone.'
      };
    }
    if (estadoRed === 'run') {
      return {
        codigo: 'run',
        titulo: 'Sincronizando…',
        detalle: 'Actualizando eventos y cambios con Google Sheets.'
      };
    }
    if (estadoRed === 'err') {
      return {
        codigo: 'err',
        titulo: 'Pendiente de conexión',
        detalle: mensajeError || 'Se reintentará automáticamente.'
      };
    }
    const bloqueadas = S.cola.map(motivoBloqueoOp).filter(Boolean);
    if (bloqueadas.length && bloqueadas.length === pend) {
      return {
        codigo: 'pend',
        titulo: `${pend} ${pend === 1 ? 'cambio' : 'cambios'} en espera`,
        detalle: bloqueadas.indexOf('script-viejo') >= 0
          ? 'Actualiza el Apps Script de la hoja (versión 5) para subirlos cifrados.'
          : bloqueadas.indexOf('sin-frase') >= 0
            ? 'Un calendario tuyo todavía usa frase: escríbela en Ajustes.'
            : 'Este navegador no permite cifrar.'
      };
    }
    if (pend > 0) {
      return {
        codigo: 'pend',
        titulo: `${pend} ${pend === 1 ? 'cambio' : 'cambios'} por subir`,
        detalle: 'Se enviarán automáticamente en unos segundos.'
      };
    }
    return {
      codigo: 'ok',
      titulo: 'Sincronizado en pareja',
      detalle: S.ultSync ? `Última actualización: ${new Date(S.ultSync).toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' })}` : 'Conectado a Google Sheets.'
    };
  }

  // Hooks automáticos de ciclo de vida en iOS Safari / PWA
  global.addEventListener('online', () => {
    if (S.conn.url) programarSync(300);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      tomarDatosDeOtraVentana();
      if (S.conn.url) sincronizar(false, false);
    } else if (S.cola.length && S.conn.url) {
      sincronizar(false, true);
    }
  });

  global.addEventListener('storage', ev => {
    if (ev.key === LS_DATOS) tomarDatosDeOtraVentana();
    else if (ev.key === LS_PREFS && ev.newValue) tomarPrefsDeOtraVentana();
  });

  global.addEventListener('pagehide', () => {
    tomarDatosDeOtraVentana();
    guardarLocal();
    if (S.cola.length && S.conn.url) sincronizar(false, true);
  });

  // Refresco silencioso cada 45s cuando la pantalla está visible para ver al instante lo que agregue tu pareja
  setInterval(() => {
    if (document.visibilityState === 'visible' && S.conn.url && !syncEnCurso) {
      sincronizar(false, false);
    }
  }, 45000);

  AG.store = {
    S,
    P,
    uid,
    suscribir: fn => { oyentes.push(fn); },
    guardarLocal,
    guardarPrefs,
    sincronizar,
    guardarEvento,
    deshacerGuardado,
    guardarEnSerie,
    empezarEnPrimeraFecha,
    importarEventos,
    deshacerImportacion,
    alternarCompletadoInstancia,
    eliminarEvento,
    deshacerEliminacion,
    responderPropuesta,
    fijarLlegada,
    agregarComentario,
    leerComentarios,
    leerHorarios,
    normalizarMonto,
    agregarOEditarCalendario,
    eliminarCalendario,
    contarEventosCalendario,
    esCalendarioBase: calId => IDS_CALENDARIOS_BASE.has(calId),
    colorSeguro,
    analizarVinculo,
    configurarConexion,
    fijarPerfil,
    desconectarHoja,
    obtenerInfoEstado,
    calendariosActivos,
    duenoCalendario,
    calendariosVisiblesSet: () => {
      const ocultos = new Set(P.ocultos || []);
      return new Set(calendariosActivos().filter(c => !ocultos.has(c.id)).map(c => c.id));
    },
    eventosVisibles: () => {
      const ajenos = new Set(S.calendarios.filter(c => esPrivadoDeOtro(c.id)).map(c => c.id).concat(...RETIRADOS));
      return S.eventos.filter(e => !ajenos.has(e.calendario_id));
    },
    /** Historial sin lo oculto, también si el evento pasó después a un calendario oculto. */
    cambiosVisibles: () => {
      const porId = new Map(S.eventos.map(e => [e.id, e]));
      return (S.cambiosRecientes || []).filter(ch => {
        const ev = porId.get(String(ch.entidad_id));
        return !fueraDeVista(String(ch.calendario_id || '')) && !(ev && fueraDeVista(ev.calendario_id));
      }).map(ch => {
        // La hoja tapa estos títulos para los dos: su dueño los toma de su propia copia
        const ev = ch.titulo === TITULO_PRIVADO && porId.get(String(ch.entidad_id));
        return ev ? Object.assign({}, ch, { titulo: ev.titulo }) : ch;
      });
    },
    TITULO_PRIVADO,
    puedeSerPrivado,
    esPrivadoMio,
    esPrivadoDeOtro,
    esCifradoMio,
    estaBloqueado,
    motivoSinOcultar,
    datosDeDueno,
    quitarFrase,
    /**
     * Filtro para expandir eventos. Un evento de un calendario que este teléfono aún no conoce
     * se sigue mostrando.
     */
    filtroVisibilidad,
    /** Para los avisos: el filtro rápido es para mirar, no debe callar a los demás calendarios. */
    filtroAvisos: () => {
      const ocultos = new Set(P.ocultos || []);
      return calId => !ocultos.has(calId) && !fueraDeVista(calId);
    },
    /** ¿Ese filtro rápido dejaría ver algún calendario? */
    hayFoco: foco => calendariosActivos().some(c => FOCOS[foco](c.id)),
    /** Filtro rápido: 'todos' | 'arturo' | 'mariana' | 'juntos' */
    fijarFoco: foco => {
      P.foco = FOCOS[foco] ? foco : 'todos';
      guardarPrefs();
      notificar('filtros');
    },
    /**
     * Muestra u oculta un calendario y deja los demás como se ven. Con un filtro rápido puesto,
     * cambia lo filtrado y no lo oculto: así no se callan los avisos de los que quedaron fuera.
     */
    toggleCalendarioVisible: calId => {
      const ocultos = new Set(P.ocultos || []);
      if (focoEnUso()) {
        const activos = calendariosActivos();
        const ve = filtroVisibilidad();
        const vistos = new Set(activos.map(c => c.id).filter(ve));
        if (!vistos.delete(calId)) {
          vistos.add(calId);
          ocultos.delete(calId);
        }
        P.foco = vistos.size === activos.length ? 'todos' : 'lista';
        P.focoCals = P.foco === 'lista' ? Array.from(vistos) : [];
      } else if (!ocultos.delete(calId)) {
        ocultos.add(calId);
      }
      P.ocultos = Array.from(ocultos);
      guardarPrefs();
      notificar('filtros');
    },
    establecerVisibilidadTodos: mostrarTodos => {
      P.ocultos = mostrarTodos ? [] : calendariosActivos().map(c => c.id);
      P.foco = 'todos';
      guardarPrefs();
      notificar('filtros');
    }
  };
})(window);
