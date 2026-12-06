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

  // Calendarios que deja ver cada filtro rápido por persona
  const FOCOS = {
    arturo: ['arturo'],
    mariana: ['mariana'],
    juntos: ['novios'],
    finanzas: ['finanzas']
  };

  const IDS_CALENDARIOS_BASE = new Set(CALENDARIOS_INICIALES.map(c => c.id));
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

  function normalizarEventoRemoto(r) {
    return {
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
      completado: esVerdadero(r.completado),
      completados_fechas: String(r.completados_fechas || ''),
      excepciones_fechas: String(r.excepciones_fechas || ''),
      creado_por: String(r.creado_por || ''),
      creado_en: String(r.creado_en || ''),
      actualizado_por: String(r.actualizado_por || ''),
      actualizado_en: String(r.actualizado_en || ''),
      borrado: esVerdadero(r.borrado)
    };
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

  function normalizarCalendarioRemoto(c) {
    return {
      id: String(c.id || ''),
      nombre: String(c.nombre || '').trim(),
      color: colorSeguro(c.color),
      grupo: c.grupo === 'compartidos' ? 'compartidos' : 'mis',
      compartido: String(c.compartido || ''),
      orden: Number(c.orden) || 99,
      actualizado_en: String(c.actualizado_en || ''),
      borrado: esVerdadero(c.borrado)
    };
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
      desfaseMs: (guardado && Number(guardado.desfaseMs)) || 0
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
      modoMes: 'detallada',      // 'compacta' | 'apilada' | 'detallada' | 'lista'
      ocultos: [],               // IDs de calendarios ocultos localmente con la palomita
      foco: 'todos',             // filtro rápido por persona
      avisosLocales: false
    }, prefs || {});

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

  function notificar(motivo) {
    for (let i = 0; i < oyentes.length; i++) {
      try { oyentes[i](motivo); } catch (_) {}
    }
  }

  function guardarLocal() {
    try {
      localStorage.setItem(LS_DATOS, JSON.stringify({
        conn: S.conn,
        calendarios: S.calendarios,
        eventos: S.eventos,
        cambiosRecientes: S.cambiosRecientes.slice(0, 40),
        cola: S.cola,
        ultSync: S.ultSync,
        urlDatos: S.urlDatos,
        cursor: S.cursor,
        ultSyncCompleta: S.ultSyncCompleta,
        desfaseMs: S.desfaseMs
      }));
    } catch (_) {}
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
   */
  function encolarOperacion(hoja, fila, tipoCambio, delta) {
    const claveId = fila.id;
    let completa = !delta;
    let deltas = [];
    let tipo = tipoCambio || 'guardar';
    // Reemplaza operaciones pendientes aún no enviadas sobre el mismo registro, combinándolas
    S.cola = S.cola.filter(op => {
      const mismo = op.hoja === hoja && !op.enVuelo && op.fila && op.fila.id === claveId;
      if (!mismo) return true;
      if (op.completa === false && Array.isArray(op.deltas)) {
        deltas = deltas.concat(op.deltas);
      } else {
        completa = true;
        // Un registro creado sin conexión sigue siendo una creación aunque luego se edite
        if ((op.tipoCambio === 'crear' || op.tipoCambio === 'importar') && tipo !== 'eliminar') tipo = op.tipoCambio;
      }
      return false;
    });
    const op = { qid: uid('q_'), hoja, fila, tipoCambio: tipo, completa };
    if (!completa) op.deltas = deltas.concat([delta]);
    S.cola.push(op);
    guardarLocal();
    programarSync(900);
  }

  function programarSync(ms) {
    clearTimeout(syncTimer);
    if (!S.conn.url || !S.conn.clave) {
      estadoRed = 'off';
      notificar('sync-status');
      return;
    }
    if (S.cola.length && estadoRed !== 'run') estadoRed = 'pend';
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

    const lote = S.cola.slice(0, 100);
    lote.forEach(o => { o.enVuelo = true; });
    const urlEnvio = S.conn.url;
    const completa = !!manual || !S.cursor || S.urlDatos !== urlEnvio ||
      (Date.now() - (S.ultSyncCompleta || 0)) > INTERVALO_SYNC_COMPLETA_MS;
    const tEnvio = Date.now();

    let timerAbort = null;
    try {
      const ctrl = new AbortController();
      timerAbort = setTimeout(() => ctrl.abort(), 20000);

      const cuerpo = JSON.stringify({
        clave: S.conn.clave,
        accion: 'sync',
        autor: P.perfil || 'Pareja',
        desde: completa ? '' : S.cursor,
        ops: lote.map(o => ({
          hoja: o.hoja,
          fila: o.fila,
          tipoCambio: o.tipoCambio,
          completa: o.completa !== false,
          deltas: o.completa === false ? o.deltas : undefined
        }))
      });

      // Sin header Content-Type explícito para evitar preflight CORS OPTIONS en Google Apps Script desde Safari iOS
      const res = await fetch(S.conn.url, {
        method: 'POST',
        body: cuerpo,
        signal: ctrl.signal,
        keepalive: !!alSalir && cuerpo.length < 60000
      });

      if (!res.ok) {
        throw new Error(`El servidor respondió con código ${res.status}.`);
      }

      let json;
      try {
        json = await res.json();
      } catch (_) {
        throw new Error('La URL no devolvió JSON válido. Verifica que termine en /exec y tenga acceso para «Cualquier persona».');
      }

      if (!json.ok) {
        throw new Error(json.error === 'Clave incorrecta'
          ? 'La clave no coincide con CLAVE_ACCESO de tu Apps Script.'
          : (json.error || 'Error en el servidor de Google Sheets.'));
      }

      const qidsEnviados = new Set(lote.map(o => o.qid));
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

      fusionarDesdeServidor(json);
      if (json.cursor) S.cursor = String(json.cursor);
      if (!json.parcial) S.ultSyncCompleta = Date.now();
      S.urlDatos = urlEnvio;
      S.ultSync = new Date().toISOString();
      estadoRed = S.cola.length ? 'pend' : 'ok';
      mensajeError = '';
      guardarLocal();
      notificar('datos');

      return { ok: true };
    } catch (err) {
      lote.forEach(o => { delete o.enVuelo; });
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
      promesaSync = null;
      liberar();
      if (syncPendiente || (estadoRed === 'ok' && S.cola.length)) {
        syncPendiente = false;
        programarSync(500);
      }
    }
  }

  /* ================= Operaciones CRUD de negocio ================= */

  function guardarEvento(datosEvento, esNuevo) {
    const ahora = ahoraIso();
    const autor = P.perfil || 'Pareja';
    const idBuscado = datosEvento && datosEvento.id ? String(datosEvento.id) : '';
    let existente = idBuscado ? S.eventos.find(e => e.id === idBuscado) : null;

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
      const reglaAntes = {
        repeticion: existente.repeticion || 'nunca',
        inicio_fecha: existente.inicio_fecha
      };
      Object.assign(existente, datosEvento, {
        id: existente.id,
        actualizado_por: autor,
        actualizado_en: ahora
      });
      limpiarFechasHuerfanas(existente, reglaAntes);
    }

    encolarOperacion('Eventos', serializarEventoFila(existente), esNuevo ? 'crear' : 'editar');
    notificar('datos');
    return existente;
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
    } else {
      ev.borrado = true;
      ev.actualizado_por = autor;
      ev.actualizado_en = ahora;
      encolarOperacion('Eventos', serializarEventoFila(ev), 'eliminar');
    }

    notificar('datos');
    return true;
  }

  /** Responde una propuesta de la pareja: 'aceptada' o 'rechazada'. */
  function responderPropuesta(eventoId, estado) {
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return null;
    ev.propuesta = normalizarEstadoPropuesta(estado);
    ev.actualizado_por = P.perfil || 'Pareja';
    ev.actualizado_en = ahoraIso();
    encolarOperacion('Eventos', serializarEventoFila(ev), estado === 'aceptada' ? 'aceptar' : 'rechazar');
    notificar('datos');
    return ev;
  }

  /** ¿Llegamos juntos?: '' | 'recoge_arturo' | 'recoge_mariana' | 'alla' */
  function fijarLlegada(eventoId, valor) {
    const ev = S.eventos.find(e => e.id === eventoId);
    if (!ev) return null;
    ev.llegada = ev.llegada === valor ? '' : String(valor || '');
    ev.actualizado_por = P.perfil || 'Pareja';
    ev.actualizado_en = ahoraIso();
    encolarOperacion('Eventos', serializarEventoFila(ev), 'editar');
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
        compartido: datosCal.compartido || 'Compartido',
        orden: ordenMax + 1,
        actualizado_en: ahora,
        borrado: false
      };
      S.calendarios.push(cal);
    } else {
      Object.assign(cal, datosCal, { id: cal.id, actualizado_en: ahora });
      cal.color = colorSeguro(cal.color);
      cal.nombre = String(cal.nombre || '').trim() || 'Calendario';
    }
    S.calendarios.sort((a, b) => (a.orden || 99) - (b.orden || 99));
    encolarOperacion('Calendarios', {
      id: cal.id,
      nombre: cal.nombre,
      color: cal.color,
      grupo: cal.grupo,
      compartido: cal.compartido,
      orden: cal.orden,
      actualizado_en: cal.actualizado_en,
      borrado: cal.borrado ? 'sí' : ''
    }, 'calendario');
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
  async function configurarConexion(url, clave, perfilOpcional, opciones) {
    const u = String(url || '').trim();
    const k = String(clave || '').trim();
    const opts = opciones || {};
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
      P.perfil = perfilOpcional;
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
        detalle: 'Conecta tu hoja oculta de Google Sheets o pega el código de tu pareja para sincronizar ambos iPhones.'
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
      if (S.conn.url) sincronizar(false, false);
    } else if (S.cola.length && S.conn.url) {
      sincronizar(false, true);
    }
  });

  global.addEventListener('pagehide', () => {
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
    alternarCompletadoInstancia,
    eliminarEvento,
    responderPropuesta,
    fijarLlegada,
    agregarComentario,
    leerComentarios,
    agregarOEditarCalendario,
    eliminarCalendario,
    contarEventosCalendario,
    esCalendarioBase: calId => IDS_CALENDARIOS_BASE.has(calId),
    colorSeguro,
    analizarVinculo,
    configurarConexion,
    desconectarHoja,
    obtenerInfoEstado,
    calendariosActivos: () => S.calendarios.filter(c => !c.borrado),
    calendariosVisiblesSet: () => {
      const ocultos = new Set(P.ocultos || []);
      return new Set(S.calendarios.filter(c => !c.borrado && !ocultos.has(c.id)).map(c => c.id));
    },
    /**
     * Filtro para expandir eventos: oculta solo lo que la persona ocultó con la palomita.
     * Un evento de un calendario que este teléfono aún no conoce se sigue mostrando.
     */
    filtroVisibilidad: () => {
      const ocultos = new Set(P.ocultos || []);
      const foco = FOCOS[P.foco] || null;
      return calId => !ocultos.has(calId) && (!foco || foco.indexOf(calId) >= 0);
    },
    /** Filtro rápido por persona: 'todos' | 'arturo' | 'mariana' | 'juntos' | 'finanzas' */
    fijarFoco: foco => {
      P.foco = FOCOS[foco] ? foco : 'todos';
      guardarPrefs();
      notificar('filtros');
    },
    toggleCalendarioVisible: calId => {
      const set = new Set(P.ocultos || []);
      if (set.has(calId)) set.delete(calId);
      else set.add(calId);
      P.ocultos = Array.from(set);
      guardarPrefs();
      notificar('filtros');
    },
    establecerVisibilidadTodos: mostrarTodos => {
      P.ocultos = mostrarTodos ? [] : S.calendarios.filter(c => !c.borrado).map(c => c.id);
      guardarPrefs();
      notificar('filtros');
    }
  };
})(window);
