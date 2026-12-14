(function (global) {
  'use strict';

  const AG = global.AG;
  const D = AG.dates;
  const Store = AG.store;

  /* =========================================================================
     Iconos SVG minimalistas en línea (cero dependencias externas)
     ========================================================================= */
  const ICONOS = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    chevLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>',
    chevRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
    calendars: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>',
    sliders: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="#000"/><circle cx="15" cy="12" r="2" fill="#000"/><circle cx="10" cy="18" r="2" fill="#000"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 13l4 4L19 7"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-5.6-7-11a7 7 0 1 1 14 0c0 5.4-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    video: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="2.5"/><path d="M16 10l6-3v10l-6-3z"/></svg>',
    lock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    chevronDown: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h7M20 20v0"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18"/></svg>',
    send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M5 12l7-7 7 7"/></svg>',
    wifiOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 8.5a15 15 0 0 1 20 0M5 12a10 10 0 0 1 14 0M8.5 15.5a5 5 0 0 1 7 0"/><path d="M3 3l18 18"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
  };

  const PALETA_CALENDARIOS = [
    '#FF6B8B', '#38BDF8', '#A78BFA', '#34D399',
    '#FBBF24', '#2DD4BF', '#FB923C', '#F472B6',
    '#60A5FA', '#A3E635'
  ];

  /* =========================================================================
     Estado de Navegación y UI
     ========================================================================= */
  const hoyInicial = D.hoyYmd();
  const dHoyObj = D.parseYmd(hoyInicial);

  const UI = {
    nivel: 'mes',                      // 'anio' | 'mes' | 'semana' | 'dia'
    anio: dHoyObj.getFullYear(),
    mes: dHoyObj.getMonth(),           // 0..11
    fechaSel: hoyInicial,              // YYYY-MM-DD
    sheet: null,                       // { tipo, ... }
    form: null,                        // Borrador de evento/recordatorio
    busquedaQ: '',
    nuevoCalAbierto: false,
    nuevoCalNombre: '',
    nuevoCalColor: '#F472B6',
    calEdit: null,                     // { id, nombre, color } calendario en edición
    codigoPegado: '',
    bandejaTab: 'nuevas',              // 'nuevas' | 'enviadas' | 'respondidas'
    comentarioBorrador: ''
  };

  let timerReloj = null;
  let ultimoHoy = hoyInicial;
  let toastTimer = null;
  const LS_AVISOS = 'agenda_pareja.avisos.v1';
  const MS_TOAST_BOTON = 7000;         // tiempo para alcanzar a tocar «Deshacer»
  let avisoSync = false;               // la última sincronización falló (se borra al lograrse)

  /* =========================================================================
     Utilidades Visuales
     ========================================================================= */
  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function hexARgba(hex, alpha) {
    let h = String(hex || '#FF6B8B').replace('#', '').trim();
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    const num = parseInt(h, 16);
    if (isNaN(num)) return `rgba(255, 107, 139, ${alpha})`;
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function varsColorCalendario(calId) {
    const hex = obtenerCalendario(calId).color;
    return `--cal:${hex};--cal-bg:${hexARgba(hex, 0.18)};--cal-bd:${hexARgba(hex, 0.42)};`;
  }

  // Calendario que este teléfono todavía no conoce (p. ej. lo creó la pareja y aún no sincroniza)
  const CALENDARIO_DESCONOCIDO = { id: '', nombre: 'Otro calendario', color: '#8E8E93', compartido: '' };

  /** Siempre devuelve un calendario con color hexadecimal válido. */
  function obtenerCalendario(calId) {
    const cal = Store.calendariosActivos().find(c => c.id === calId);
    if (!cal) return Object.assign({}, CALENDARIO_DESCONOCIDO, { id: calId || '' });
    return Object.assign({}, cal, { color: Store.colorSeguro(cal.color) });
  }

  function colorCal(c) {
    return Store.colorSeguro(c && c.color);
  }

  function subtituloCompartido(cal) {
    if (Store.esPrivadoMio(cal.id)) return Store.estaBloqueado(cal.id) ? 'Privado · bloqueado en este teléfono' : 'Privado · solo tú lo ves';
    if (!cal.compartido) return '';
    const pareja = Store.P.perfil === 'Mariana' ? 'Arturo' : 'Mariana';
    if (cal.id === 'novios') return `Compartido con ${pareja}`;
    return cal.compartido;
  }

  function esLinkVideollamada(ubicacion) {
    const s = String(ubicacion || '').toLowerCase();
    return s.includes('meet.google') || s.includes('zoom.us') || s.includes('teams.microsoft') || s.includes('facetime');
  }

  function urlDeUbicacion(ubicacion) {
    const u = String(ubicacion || '').trim();
    if (!u) return '';
    if (/^https?:\/\//i.test(u)) return u;
    return `https://maps.apple.com/?q=${encodeURIComponent(u)}`;
  }

  /** Mensaje breve. Con `boton` ({ texto, alTocar }) se queda más tiempo y se puede tocar. */
  function mostrarToast(msg, boton) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = '';
    const txt = document.createElement('span');
    txt.className = 'toast-txt';
    txt.textContent = msg;
    el.appendChild(txt);
    el.classList.toggle('con-boton', Boolean(boton));
    if (boton) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'toast-btn';
      b.textContent = boton.texto;
      b.addEventListener('click', () => {
        clearTimeout(toastTimer);
        el.classList.remove('show');
        boton.alTocar();
      }, { once: true });
      el.appendChild(b);
    }
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), boton ? MS_TOAST_BOTON : 2400);
  }

  /** Pregunta antes de algo importante. Resuelve true solo si se toca el botón de acción. */
  function pedirConfirmacion({ titulo, texto, boton }) {
    const dlg = document.getElementById('confirm-dialog');
    if (!dlg || typeof dlg.showModal !== 'function') {
      return Promise.resolve(global.confirm(`${titulo}\n\n${texto}`));
    }
    document.getElementById('confirm-title').textContent = titulo;
    document.getElementById('confirm-text').textContent = texto;
    document.getElementById('confirm-ok').textContent = boton;
    dlg.returnValue = '';
    return new Promise(resolve => {
      dlg.addEventListener('close', () => resolve(dlg.returnValue === 'ok'), { once: true });
      dlg.showModal();
    });
  }

  function esIOS() {
    return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function esStandalonePWA() {
    return !!navigator.standalone || global.matchMedia('(display-mode: standalone)').matches;
  }


  /* =========================================================================
     Pareja: quién es quién, disponibilidad y propuestas
     ========================================================================= */
  const PERSONAS = ['Arturo', 'Mariana'];

  function perfilYo() {
    return Store.P.perfil === 'Mariana' ? 'Mariana' : 'Arturo';
  }

  function perfilPareja() {
    return perfilYo() === 'Arturo' ? 'Mariana' : 'Arturo';
  }

  function calIdDePersona(p) {
    return p === 'Mariana' ? 'mariana' : 'arturo';
  }

  function colorPersona(p) {
    return obtenerCalendario(calIdDePersona(p)).color;
  }

  function colorJuntos() {
    return obtenerCalendario('novios').color;
  }

  function htmlAvatar(p, tam) {
    const t = tam || 22;
    const txt = p === 'ambos' ? '' : String(p || '?').slice(0, 1).toUpperCase();
    const color = p === 'ambos' ? colorJuntos() : colorPersona(p);
    return `<span class="avatar" style="--av:${color};width:${t}px;height:${t}px;font-size:${Math.round(t * 0.46)}px" aria-hidden="true">${p === 'ambos' ? ICONOS.heart : esc(txt)}</span>`;
  }

  /** ¿De quién es esta instancia? 'Arturo' | 'Mariana' | 'ambos' | 'finanzas' | 'festivo' */
  function duenoInstancia(inst) {
    const cal = inst.calendarioId;
    if (inst.esFestivoAuto || cal === 'festivos_mx') return 'festivo';
    if (cal === 'arturo') return 'Arturo';
    if (cal === 'mariana') return 'Mariana';
    if (cal === 'novios') return 'ambos';
    if (cal === 'finanzas') return 'finanzas';
    const inv = String(inst.invitados || '');
    const a = inv.includes('Arturo');
    const m = inv.includes('Mariana');
    if (a && m) return 'ambos';
    if (a) return 'Arturo';
    if (m) return 'Mariana';
    if (inst.creadoPor === 'Arturo' || inst.creadoPor === 'Mariana') return inst.creadoPor;
    return 'ambos';
  }

  function estadoPropuesta(inst) {
    return (inst && inst.origen && inst.origen.propuesta) || '';
  }

  function esPropuestaPendiente(inst) {
    return estadoPropuesta(inst) === 'pendiente';
  }

  /** Expande eventos para pintar: las propuestas rechazadas no se muestran. */
  function expandirVista(filtro, desde, hasta) {
    return D.expandirEventosEnRango(Store.eventosVisibles(), filtro, desde, hasta)
      .filter(it => estadoPropuesta(it) !== 'rechazada');
  }

  /** Cuenta para «día ocupado»: lo que es de Arturo, de Mariana o de los dos. */
  function cuentaComoPlan(inst) {
    const d = duenoInstancia(inst);
    return d === 'Arturo' || d === 'Mariana' || d === 'ambos';
  }

  /** Tramos ocupados (en minutos) de cada persona un día, sin importar los filtros. */
  function ocupacionDia(fecha, excluirId) {
    const occ = { Arturo: [], Mariana: [] };
    expandirVista(null, fecha, fecha).forEach(it => {
      if (excluirId && it.eventoId === excluirId) return;
      if (it.todoElDia || it.tipo === 'recordatorio' || !cuentaComoPlan(it)) return;
      const d = duenoInstancia(it);
      const ini = it.iniMinDia;
      const fin = Math.max(it.finMinDia, ini + 15);
      (d === 'ambos' ? PERSONAS : [d]).forEach(p => occ[p].push([ini, fin]));
    });
    occ.Arturo.sort((a, b) => a[0] - b[0]);
    occ.Mariana.sort((a, b) => a[0] - b[0]);
    return occ;
  }

  /** Huecos en que los dos están libres entre `desde` y `hasta` (minutos) de al menos `minDur`. */
  function huecosLibres(fecha, desde, hasta, minDur, excluirId) {
    const occ = ocupacionDia(fecha, excluirId);
    const todos = occ.Arturo.concat(occ.Mariana).sort((a, b) => a[0] - b[0]);
    const res = [];
    let cursor = desde;
    for (let i = 0; i < todos.length && cursor < hasta; i++) {
      const ini = todos[i][0];
      const fin = todos[i][1];
      if (fin <= cursor) continue;
      if (ini > cursor && Math.min(ini, hasta) - cursor >= minDur) res.push([cursor, Math.min(ini, hasta)]);
      cursor = Math.max(cursor, fin);
    }
    if (hasta - cursor >= minDur) res.push([cursor, hasta]);
    return res;
  }

  /**
   * ¿Ya hay algún plan capturado de Arturo, de Mariana o de los dos?
   * Sin ninguno no se puede afirmar que estén libres: la agenda solo está vacía.
   */
  function hayPlanesCapturados() {
    return Store.eventosVisibles().some(e =>
      !e.borrado && e.propuesta !== 'rechazada' && e.tipo !== 'recordatorio' &&
      cuentaComoPlan({ calendarioId: e.calendario_id, invitados: e.invitados, creadoPor: e.creado_por })
    );
  }

  /** Minuto desde el que tiene sentido ofrecer horas: en días futuros 8:00; hoy, la siguiente media hora. */
  function desdeLibreDia(fecha) {
    return fecha === D.hoyYmd() ? Math.max(8 * 60, Math.ceil(D.ahoraMinutos() / 30) * 30) : 8 * 60;
  }

  /** ¿Se puede ofrecer el día como libre? Nunca si ya pasó, si hoy ya no queda hueco o si no hay datos. */
  function sePuedeOfrecerLibre(fecha) {
    const hoy = D.hoyYmd();
    if (fecha < hoy || !hayPlanesCapturados()) return false;
    if (expandirVista(null, fecha, fecha).some(cuentaComoPlan)) return false;
    return fecha > hoy || huecosLibres(fecha, desdeLibreDia(fecha), 23 * 60, 60).length > 0;
  }

  /** Hora para proponer un plan: las 20:00 si los dos pueden; si no, la primera hora libre (o null). */
  function horaParaProponer(fecha) {
    const huecos = huecosLibres(fecha, desdeLibreDia(fecha), 23 * 60, 60);
    if (huecos.some(([a, b]) => a <= 20 * 60 && b >= 21 * 60)) return 20;
    for (let i = 0; i < huecos.length; i++) {
      const h = Math.ceil(huecos[i][0] / 60);
      if (h * 60 + 60 <= huecos[i][1]) return h;
    }
    return null;
  }

  /**
   * Hora con la que abre un evento nuevo: la siguiente hora completa.
   * Hoy después de las 23:00 pasa a mañana a las 0:00; en otros días se mantiene entre 8:00 y 22:00.
   */
  function horaInicialSugerida(fecha) {
    const sig = Math.floor(D.ahoraMinutos() / 60) + 1;
    if (fecha === D.hoyYmd()) {
      return sig >= 24 ? { fecha: D.sumarDias(fecha, 1), hora: 0 } : { fecha, hora: sig };
    }
    return { fecha, hora: Math.max(8, Math.min(22, sig)) };
  }

  function htmlInvitaPrimerEvento() {
    return `
      <div class="first-event">
        <p><b>Aún no hay eventos</b><span>Agrega el primero de los dos</span></p>
        <button type="button" class="btn-block primary-white" data-action="open-create">Agregar</button>
      </div>`;
  }

  /** Fechas de [desde, hasta] en que ninguno de los dos tiene nada. */
  function diasLibresParaDos(desde, hasta) {
    const ocupados = new Set();
    expandirVista(null, desde, hasta).forEach(it => {
      if (cuentaComoPlan(it)) ocupados.add(it.fecha);
    });
    const libres = [];
    for (let f = desde; f <= hasta; f = D.sumarDias(f, 1)) {
      if (!ocupados.has(f)) libres.push(f);
    }
    return libres;
  }

  let datosVersion = 0;
  let cacheProximoJuntos = null;

  /** Siguiente plan de los dos (calendario Novios o con ambos de invitados). */
  function proximoJuntos() {
    const hoy = D.hoyYmd();
    const ahora = D.ahoraMinutos();
    if (
      cacheProximoJuntos &&
      cacheProximoJuntos.ver === datosVersion &&
      cacheProximoJuntos.hoy === hoy &&
      cacheProximoJuntos.minuto === ahora
    ) {
      return cacheProximoJuntos.val;
    }
    const lista = expandirVista(null, hoy, D.sumarDias(hoy, 120));
    const val = lista.find(it =>
      it.fecha === it.fechaOcurrencia &&
      duenoInstancia(it) === 'ambos' &&
      !esPropuestaPendiente(it) &&
      !it.completado &&
      (it.fecha > hoy || it.todoElDia || it.finMinDia > ahora)
    ) || null;
    cacheProximoJuntos = { ver: datosVersion, hoy, minuto: ahora, val };
    return val;
  }

  function propuestasActivas() {
    return Store.eventosVisibles().filter(e => !e.borrado && e.propuesta && e.propuesta_para);
  }

  function propuestasParaMi() {
    return propuestasActivas()
      .filter(e => e.propuesta === 'pendiente' && e.propuesta_para === perfilYo())
      .sort((a, b) => (a.inicio_fecha < b.inicio_fecha ? -1 : 1));
  }

  function textoRelativoDias(fecha) {
    const n = D.diferenciaDias(D.hoyYmd(), fecha);
    if (n === 0) return 'hoy';
    if (n === 1) return 'mañana';
    if (n > 1) return `en ${n} días`;
    if (n === -1) return 'ayer';
    return `hace ${-n} días`;
  }

  function fechaCorta(fecha) {
    const d = D.parseYmd(fecha);
    return `${D.DIAS_CORTOS[D.indiceLunes(d)].toLowerCase()} ${d.getDate()} ${D.MESES_CORTOS[d.getMonth()].toLowerCase()}`;
  }

  const NOMBRES_MODO_MES = {
    compacta: 'Compacta',
    apilada: 'Apilada',
    detallada: 'Detallada',
    lista: 'Lista'
  };

  /** Fila de filtros rápidos por persona (Año, Mes y Semana). */
  function htmlFiltroPersonas() {
    const foco = Store.P.foco || 'todos';
    const modo = Store.P.modoMes || 'detallada';
    const chip = (id, etiqueta, color) => `
      <button type="button" class="foco-chip ${foco === id ? 'active' : ''}" data-action="set-foco" data-foco="${id}" aria-pressed="${foco === id}">
        ${color ? `<i style="background:${color}"></i>` : ''}${esc(etiqueta)}
      </button>`;
    const btnModo = UI.nivel === 'mes' ? `
      <button type="button" class="foco-chip foco-mode-btn ${UI.mostrarModosMes ? 'open' : ''}" data-action="toggle-month-modes" aria-expanded="${Boolean(UI.mostrarModosMes)}" aria-controls="month-modes-bar" aria-label="Cambiar vista del mes: ${NOMBRES_MODO_MES[modo] || 'Detallada'}">
        <span>${NOMBRES_MODO_MES[modo] || 'Detallada'}</span>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
      </button>` : '';
    return `
      <div class="foco-wrap">
        <div class="foco-row" role="group" aria-label="Filtrar por persona">
          ${btnModo}
          ${chip('todos', 'Todos', '')}
          ${chip('arturo', obtenerCalendario('arturo').nombre, colorPersona('Arturo'))}
          ${chip('mariana', obtenerCalendario('mariana').nombre, colorPersona('Mariana'))}
          ${chip('juntos', 'Juntos', colorJuntos())}
          ${!Store.esPrivadoDeOtro('finanzas') ? `
          ${chip('finanzas', 'Finanzas', obtenerCalendario('finanzas').color)}
          <button type="button" class="foco-chip foco-pagos" data-action="open-finanzas" aria-label="Pagos del mes">${ICONOS.card}<span>Pagos</span></button>` : ''}
        </div>
      </div>`;
  }

  const NIVELES_ORDEN = ['anio', 'mes', 'semana', 'dia'];
  const MODOS_MES_ORDEN = ['compacta', 'apilada', 'detallada', 'lista'];
  const CLASES_ANIM_STAGE = ['anim-zoom-in', 'anim-zoom-out', 'anim-slide-left', 'anim-slide-right', 'anim-fade'];
  let stageAnimTimer = null;
  let ultimoTopbarHTML = '';
  let ultimoDockCentroHTML = null;

  function animarStage(stage, transicion) {
    if (!stage) return;
    clearTimeout(stageAnimTimer);
    stage.classList.remove(...CLASES_ANIM_STAGE);
    if (!transicion || transicion === 'none') return;
    const clase = `anim-${transicion}`;
    if (CLASES_ANIM_STAGE.indexOf(clase) < 0) return;
    void stage.offsetWidth;
    stage.classList.add(clase);
    const limpiar = () => {
      clearTimeout(stageAnimTimer);
      stage.classList.remove(clase);
      stage.removeEventListener('animationend', limpiar);
    };
    stage.addEventListener('animationend', limpiar, { once: true });
    stageAnimTimer = setTimeout(limpiar, 320);
  }

  function actualizarVisibilidadModosMes() {
    const modesBar = document.getElementById('month-modes-bar');
    const abierto = UI.nivel === 'mes' && Boolean(UI.mostrarModosMes);
    if (modesBar) {
      modesBar.classList.toggle('is-open', abierto);
      modesBar.setAttribute('aria-hidden', String(!abierto));
      if ('inert' in modesBar) modesBar.inert = !abierto;
    }
    const btn = document.querySelector('.foco-mode-btn');
    if (btn) {
      btn.classList.toggle('open', abierto);
      btn.setAttribute('aria-expanded', String(abierto));
    }
    requestAnimationFrame(medirTopbar);
  }

  /* =========================================================================
     Renderizado Principal (Barra Superior + Nivel Activo)
     ========================================================================= */
  function renderTodo(scrollDiaHora, transicion) {
    renderTopbar();
    const stage = document.getElementById('view-stage');
    if (!stage) return;

    // Limpiar cualquier transform residual de un gesto swipe antes de pintar
    stage.classList.remove('is-dragging', 'is-snapping');
    stage.style.transform = '';
    stage.style.opacity = '';

    if (UI.nivel === 'anio') {
      stage.innerHTML = htmlVistaAnio();
    } else if (UI.nivel === 'mes') {
      stage.innerHTML = htmlVistaMes();
    } else if (UI.nivel === 'semana') {
      stage.innerHTML = htmlVistaSemana();
    } else {
      stage.innerHTML = htmlVistaDia();
      if (scrollDiaHora) {
        const suave = scrollDiaHora === 'smooth';
        requestAnimationFrame(() => centrarScrollDia(suave));
      }
    }

    if (transicion && transicion !== 'none') {
      if (UI.nivel !== 'dia' && global.scrollY > 0) {
        global.scrollTo({ top: 0, behavior: 'auto' });
      }
      animarStage(stage, transicion);
    }

    renderDock();
    revisarAvisosLocales();
  }

  /** Botones flotantes: Hoy · próximo plan juntos · bandeja · nuevo. */
  function renderDock() {
    const centro = document.getElementById('dock-center');
    const badge = document.getElementById('inbox-badge');
    const pendientes = propuestasParaMi().length;
    if (badge) {
      badge.hidden = !pendientes;
      badge.textContent = pendientes ? String(pendientes) : '';
    }
    const btnInbox = document.getElementById('btn-floating-inbox');
    if (btnInbox) btnInbox.setAttribute('aria-label', pendientes ? `Bandeja: ${pendientes} ${pendientes === 1 ? 'propuesta' : 'propuestas'}` : 'Bandeja de propuestas');
    if (!centro) return;
    const prox = UI.nivel === 'dia' ? null : proximoJuntos();
    const htmlCentro = prox ? `
      <button type="button" class="glass-fab next-together" style="--cal:${colorJuntos()}" data-action="open-detail" data-event-id="${esc(prox.eventoId)}" data-date="${prox.fecha}">
        ${ICONOS.heart}
        <span class="next-together-txt">
          <span class="next-together-cap">Juntos · ${esc(textoRelativoDias(prox.fecha))}</span>
          <span class="next-together-title">${esc(prox.titulo)}</span>
        </span>
      </button>` : '';
    if (htmlCentro !== ultimoDockCentroHTML) {
      centro.innerHTML = htmlCentro;
      ultimoDockCentroHTML = htmlCentro;
    }
  }

  /** Alto real de la barra superior: la cabecera fija de la vista Día se pega justo debajo. */
  function medirTopbar() {
    const tb = document.getElementById('topbar');
    if (tb) document.documentElement.style.setProperty('--topbar-h', `${tb.offsetHeight}px`);
  }

  function renderTopbar() {
    requestAnimationFrame(medirTopbar);
    const row = document.getElementById('topbar-row');
    const modesBar = document.getElementById('month-modes-bar');
    if (!row || !modesBar) return;

    const infoSync = Store.obtenerInfoEstado();
    const cals = Store.calendariosActivos();
    const vis = Store.calendariosVisiblesSet();
    const hayOcultos = vis.size < cals.length;

    // El aviso se queda mientras se reintenta y se quita hasta que la sincronización funcione
    if (infoSync.codigo === 'err') avisoSync = true;
    else if (infoSync.codigo === 'ok' || infoSync.codigo === 'off') avisoSync = false;
    const derechaHTML = `
      <div class="topbar-right">
        <button type="button" class="icon-btn" data-action="open-search" aria-label="Buscar eventos">
          ${ICONOS.search}
        </button>
        <button type="button" class="icon-btn" data-action="open-calendars" aria-label="Calendarios y filtros${avisoSync ? '. No se pudo sincronizar' : hayOcultos ? '. Hay calendarios ocultos' : ''}">
          ${ICONOS.calendars}
          ${avisoSync ? '<span class="sync-alert" aria-hidden="true">!</span>' : hayOcultos ? '<span class="filter-badge" aria-hidden="true"></span>' : ''}
        </button>
      </div>
    `;

    const levelBar = document.getElementById('level-bar');
    if (levelBar) {
      const seg = levelBar.querySelector('.segmented');
      const idxNivel = Math.max(0, NIVELES_ORDEN.indexOf(UI.nivel));
      if (seg) seg.style.setProperty('--seg-idx', String(idxNivel));
      levelBar.querySelectorAll('[data-level]').forEach(b => {
        const on = b.dataset.level === UI.nivel;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    let nuevoRowHTML = '';
    if (UI.nivel === 'anio') {
      UI.mostrarModosMes = false;
      nuevoRowHTML = `
        <div class="year-header-nav">
          <h1 class="year-title-big tabular">${UI.anio}</h1>
          <button type="button" class="nav-step-btn" data-action="step-year" data-delta="-1" aria-label="Año anterior">${ICONOS.chevLeft}</button>
          <button type="button" class="nav-step-btn" data-action="step-year" data-delta="1" aria-label="Año siguiente">${ICONOS.chevRight}</button>
        </div>
        ${derechaHTML}
      `;
    } else if (UI.nivel === 'mes') {
      const modo = Store.P.modoMes || 'detallada';
      const segModos = modesBar.querySelector('.segmented');
      const idxModo = Math.max(0, MODOS_MES_ORDEN.indexOf(modo));
      if (segModos) segModos.style.setProperty('--seg-idx', String(idxModo));
      MODOS_MES_ORDEN.forEach(m => {
        const b = document.getElementById(`mode-btn-${m}`);
        if (b) {
          b.classList.toggle('active', m === modo);
          b.setAttribute('aria-selected', String(m === modo));
        }
      });

      nuevoRowHTML = `
        <div class="topbar-left">
          <button type="button" class="back-btn tabular" data-action="zoom-to-year" aria-label="Volver al año ${UI.anio}">
            ${ICONOS.back}
            <span>${UI.anio}</span>
          </button>
        </div>
        <div class="topbar-center">
          <button type="button" class="nav-step-btn" data-action="step-month" data-delta="-1" aria-label="Mes anterior">${ICONOS.chevLeft}</button>
          <h1 class="topbar-title">${D.MESES[UI.mes]}</h1>
          <button type="button" class="nav-step-btn" data-action="step-month" data-delta="1" aria-label="Mes siguiente">${ICONOS.chevRight}</button>
        </div>
        ${derechaHTML}
      `;
    } else if (UI.nivel === 'semana') {
      UI.mostrarModosMes = false;
      const nombreMes = D.MESES_CORTOS[D.parseYmd(UI.fechaSel).getMonth()];
      nuevoRowHTML = `
        <div class="topbar-left">
          <button type="button" class="back-btn" data-action="zoom-to-month" aria-label="Volver a ${nombreMes}">
            ${ICONOS.back}
            <span>${nombreMes}</span>
          </button>
        </div>
        <div class="topbar-center">
          <button type="button" class="nav-step-btn" data-action="step-week" data-delta="-1" aria-label="Semana anterior">${ICONOS.chevLeft}</button>
          <h1 class="topbar-title topbar-title-sm tabular">${esc(textoRangoSemana(D.inicioSemanaLunes(UI.fechaSel)))}</h1>
          <button type="button" class="nav-step-btn" data-action="step-week" data-delta="1" aria-label="Semana siguiente">${ICONOS.chevRight}</button>
        </div>
        ${derechaHTML}
      `;
    } else {
      UI.mostrarModosMes = false;
      const d = D.parseYmd(UI.fechaSel);
      const nombreMesCorto = D.MESES_CORTOS[d.getMonth()];
      const nombreMesLargo = D.MESES[d.getMonth()];
      nuevoRowHTML = `
        <div class="topbar-left">
          <button type="button" class="back-btn" data-action="zoom-to-month" aria-label="Volver a ${nombreMesLargo}">
            ${ICONOS.back}
            <span>${nombreMesCorto}</span>
          </button>
        </div>
        <div class="topbar-center">
          <h1 class="topbar-title tabular">${D.formatearTituloDia(UI.fechaSel)}</h1>
        </div>
        ${derechaHTML}
      `;
    }

    actualizarVisibilidadModosMes();
    if (nuevoRowHTML !== ultimoTopbarHTML) {
      row.innerHTML = nuevoRowHTML;
      ultimoTopbarHTML = nuevoRowHTML;
    }
  }

  /* =========================================================================
     Nivel 1: Vista Año (12 meses en miniatura)
     ========================================================================= */
  function htmlVistaAnio() {
    const hoy = D.hoyYmd();
    const anioHoy = parseInt(hoy.slice(0, 4), 10);
    const mesHoy = parseInt(hoy.slice(5, 7), 10) - 1;
    const diaHoy = parseInt(hoy.slice(8, 10), 10);

    const visibles = Store.filtroVisibilidad();
    const instanciasAnio = D.expandirEventosEnRango(
      Store.eventosVisibles(),
      visibles,
      `${UI.anio}-01-01`,
      `${UI.anio}-12-31`
    );

    // Mapa de calor: cuántos eventos tiene cada día (sin contar festivos automáticos)
    const cuentaPorFecha = new Map();
    const juntosPorFecha = new Set();
    for (let i = 0; i < instanciasAnio.length; i++) {
      const it = instanciasAnio[i];
      if (it.esFestivoAuto || estadoPropuesta(it) === 'rechazada') continue;
      cuentaPorFecha.set(it.fecha, (cuentaPorFecha.get(it.fecha) || 0) + 1);
      if (duenoInstancia(it) === 'ambos') juntosPorFecha.add(it.fecha);
    }
    const nivelCalor = n => (n <= 0 ? 0 : n === 1 ? 1 : n === 2 ? 2 : 3);

    const cabDias = D.DIAS_LETRA.map((l, idx) =>
      `<span class="${idx >= 5 ? 'wknd' : ''}">${l}</span>`
    ).join('');

    let htmlMeses = '';
    for (let m = 0; m < 12; m++) {
      const esMesActual = UI.anio === anioHoy && m === mesHoy;
      const totalDias = D.diasEnMes(UI.anio, m);
      const offset = D.indiceLunes(new Date(UI.anio, m, 1));

      let celdas = '';
      for (let e = 0; e < offset; e++) {
        celdas += '<div class="mini-day"></div>';
      }
      for (let d = 1; d <= totalDias; d++) {
        const dow = (offset + d - 1) % 7;
        const wknd = dow >= 5;
        const esHoy = esMesActual && d === diaHoy;
        const fechaStr = `${UI.anio}-${D.pad2(m + 1)}-${D.pad2(d)}`;
        const calor = nivelCalor(cuentaPorFecha.get(fechaStr) || 0);
        const juntos = !esHoy && juntosPorFecha.has(fechaStr);

        celdas += `
          <div class="mini-day tabular heat-${calor} ${wknd ? 'wknd' : ''} ${esHoy ? 'is-today' : ''}">
            <span>${d}</span>
            ${juntos ? `<i class="mini-day-dot" style="background:${colorJuntos()}"></i>` : ''}
          </div>
        `;
      }

      htmlMeses += `
        <button type="button" class="mini-month ${esMesActual ? 'is-current-month' : ''}" data-action="select-month-from-year" data-month="${m}" aria-label="Abrir ${D.MESES[m]} ${UI.anio}">
          <h2 class="mini-month-name">${D.MESES[m]}</h2>
          <div class="mini-weekdays" aria-hidden="true">${cabDias}</div>
          <div class="mini-days" aria-hidden="true">${celdas}</div>
        </button>
      `;
    }

    return `
      ${htmlFiltroPersonas()}
      <section class="year-grid" id="year-grid">${htmlMeses}</section>
      <div class="heat-legend" aria-hidden="true">
        <span>Menos</span><i class="heat-1"></i><i class="heat-2"></i><i class="heat-3"></i><span>Más eventos</span>
        <span class="heat-legend-sep"></span><i class="heat-juntos" style="background:${colorJuntos()}"></i><span>Juntos</span>
      </div>
    `;
  }


  /* =========================================================================
     Nivel 2b: Vista Semana en carriles (una fila por día, un carril por persona)
     ========================================================================= */
  function textoRangoSemana(lunes) {
    const ini = D.parseYmd(lunes);
    const fin = D.parseYmd(D.sumarDias(lunes, 6));
    const mi = D.MESES_CORTOS[ini.getMonth()].toLowerCase();
    const mf = D.MESES_CORTOS[fin.getMonth()].toLowerCase();
    return ini.getMonth() === fin.getMonth()
      ? `${ini.getDate()} – ${fin.getDate()} ${mf}`
      : `${ini.getDate()} ${mi} – ${fin.getDate()} ${mf}`;
  }

  function htmlVistaSemana() {
    const hoy = D.hoyYmd();
    const lunes = D.inicioSemanaLunes(UI.fechaSel);
    const domingo = D.sumarDias(lunes, 6);
    const instancias = expandirVista(Store.filtroVisibilidad(), lunes, domingo);

    const porDia = new Map();
    const totales = { total: 0, Arturo: 0, Mariana: 0, ambos: 0, finanzas: 0 };
    instancias.forEach(it => {
      if (!porDia.has(it.fecha)) porDia.set(it.fecha, []);
      porDia.get(it.fecha).push(it);
      if (it.esFestivoAuto) return;
      totales.total++;
      const d = duenoInstancia(it);
      if (totales[d] != null) totales[d]++;
    });

    const tile = (num, etiqueta, color) => `
      <div class="week-tile"><span class="week-tile-num tabular" ${color ? `style="color:${color}"` : ''}>${num}</span><span class="week-tile-lbl">${esc(etiqueta)}</span></div>`;

    const CARRILES = [
      { clave: 'Arturo', avatar: htmlAvatar('Arturo', 20) },
      { clave: 'Mariana', avatar: htmlAvatar('Mariana', 20) },
      { clave: 'ambos', avatar: htmlAvatar('ambos', 20) },
      { clave: 'festivo', avatar: `<span class="avatar avatar-star" style="--av:${obtenerCalendario('festivos_mx').color};width:20px;height:20px" aria-hidden="true">★</span>` }
    ];

    const hayPlanes = hayPlanesCapturados();
    let filas = '';
    for (let i = 0; i < 7; i++) {
      const f = D.sumarDias(lunes, i);
      const lista = porDia.get(f) || [];
      const esHoy = f === hoy;
      const pagos = lista.filter(it => duenoInstancia(it) === 'finanzas');
      const pagosPend = pagos.filter(it => !it.completado).length;

      const carriles = CARRILES.map(c => {
        const items = lista.filter(it => duenoInstancia(it) === c.clave);
        if (!items.length) return '';
        return `
          <div class="lane">
            ${c.avatar}
            <div class="lane-items">
              ${items.map(it => `
                <button type="button" class="lane-chip ${it.completado ? 'done' : ''} ${esPropuestaPendiente(it) ? 'is-proposal' : ''}" style="${varsColorCalendario(it.calendarioId)}" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}">
                  ${it.todoElDia ? '' : `<b class="tabular">${esc(it.inicioHora || D.minutosAHm(it.iniMinDia))}</b>`}<span>${esc(it.titulo)}</span>
                </button>`).join('')}
            </div>
          </div>`;
      }).join('');

      // Se revisa la agenda completa, no solo lo que deja ver el filtro
      const libre = sePuedeOfrecerLibre(f);
      const destacarLibre = esHoy || i >= 5;
      filas += `
        <section class="week-row ${esHoy ? 'today' : ''}">
          <button type="button" class="week-row-date" data-action="zoom-to-day" data-date="${f}" aria-label="Ver ${esc(D.formatearFechaLarga(f))}">
            <span class="week-row-dow">${D.DIAS_CORTOS[i]}</span>
            <span class="week-row-num tabular">${D.parseYmd(f).getDate()}</span>
          </button>
          <div class="week-row-body">
            ${carriles}
            ${libre ? `
              <div class="free-pill ${destacarLibre ? 'is-accent' : 'is-subtle'}" style="--cal:${colorJuntos()}">
                <span>Libres los dos</span>
                <button type="button" class="free-pill-btn" data-action="propose-on" data-date="${f}">Proponer</button>
              </div>` : !carriles ? '<span class="week-empty">Sin eventos</span>' : ''}
          </div>
          ${pagos.length ? `
            <button type="button" class="pay-badge ${pagosPend ? '' : 'all-done'}" style="--cal:${obtenerCalendario('finanzas').color}" data-action="open-finanzas" aria-label="${pagos.length} de finanzas">
              ${ICONOS.card}<span class="tabular">${pagos.length}</span>
            </button>` : ''}
        </section>`;
    }

    return `
      ${htmlFiltroPersonas()}
      <div class="week-tiles">
        ${tile(totales.total, 'Eventos', '')}
        ${tile(totales.Arturo, obtenerCalendario('arturo').nombre, colorPersona('Arturo'))}
        ${tile(totales.Mariana, obtenerCalendario('mariana').nombre, colorPersona('Mariana'))}
        ${tile(totales.ambos, 'Juntos', colorJuntos())}
      </div>
      ${hayPlanes ? '' : htmlInvitaPrimerEvento()}
      <div class="week-rows">${filas}</div>
    `;
  }

  /* =========================================================================
     Nivel 2: Vista Mes (Compacta, Apilada, Detallada, Lista)
     ========================================================================= */
  function construirCeldasMes(anio, mes0a11) {
    const primero = new Date(anio, mes0a11, 1);
    const offset = D.indiceLunes(primero);
    const inicioGrilla = new Date(anio, mes0a11, 1 - offset);
    const celdas = [];
    // 5 o 6 filas según requiera el mes
    const diasMes = D.diasEnMes(anio, mes0a11);
    const totalCeldas = (offset + diasMes) > 35 ? 42 : 35;

    for (let i = 0; i < totalCeldas; i++) {
      const dt = new Date(inicioGrilla.getFullYear(), inicioGrilla.getMonth(), inicioGrilla.getDate() + i);
      const fecha = D.formatYmd(dt);
      celdas.push({
        fecha,
        dia: dt.getDate(),
        enMes: dt.getMonth() === mes0a11,
        wknd: (i % 7) >= 5
      });
    }
    return celdas;
  }

  function htmlVistaMes() {
    const modo = Store.P.modoMes || 'detallada';
    const visibles = Store.filtroVisibilidad();

    if (modo === 'lista') {
      return htmlMesLista(visibles);
    }

    const celdas = construirCeldasMes(UI.anio, UI.mes);
    const desde = celdas[0].fecha;
    const hasta = celdas[celdas.length - 1].fecha;
    const instancias = expandirVista(visibles, desde, hasta);

    const porDia = new Map();
    for (let i = 0; i < instancias.length; i++) {
      const it = instancias[i];
      if (!porDia.has(it.fecha)) porDia.set(it.fecha, []);
      porDia.get(it.fecha).push(it);
    }

    const hoy = D.hoyYmd();
    const cabDias = `
      <div class="weekdays-bar" aria-hidden="true">
        ${D.DIAS_LETRA.map((l, idx) => `<span class="${idx >= 5 ? 'wknd' : ''}">${l}</span>`).join('')}
      </div>
    `;

    let htmlCeldas = '';
    for (let i = 0; i < celdas.length; i++) {
      const c = celdas[i];
      const evs = porDia.get(c.fecha) || [];
      const esHoy = c.fecha === hoy;
      const esSel = c.fecha === UI.fechaSel;
      const clases = [
        'm-cell',
        !c.enMes ? 'outside' : '',
        c.wknd ? 'wknd' : '',
        esHoy ? 'today' : '',
        esSel ? 'selected' : ''
      ].filter(Boolean).join(' ');

      let interior = '';
      if (modo === 'compacta') {
        // Un punto por calendario (no por evento): se lee de un vistazo quién tiene algo
        const vistos = [];
        evs.forEach(ev => { if (vistos.indexOf(ev.calendarioId) < 0) vistos.push(ev.calendarioId); });
        const dots = vistos.slice(0, 5).map(calId =>
          `<i style="background:${obtenerCalendario(calId).color}"></i>`
        ).join('');
        interior = `<div class="compact-dots">${dots}</div>`;
      } else if (modo === 'apilada') {
        const barras = evs.slice(0, 3).map(ev =>
          `<span class="stack-bar ${ev.tipo === 'recordatorio' ? 'reminder' : ''}" style="background:${obtenerCalendario(ev.calendarioId).color}"></span>`
        ).join('');
        const extra = evs.length > 3 ? `<span class="stack-more">+${evs.length - 3}</span>` : '';
        interior = `<div class="stack-bars">${barras}${extra}</div>`;
      } else {
        // Modo Detallada (por defecto)
        const maxPills = 2;
        const pills = evs.slice(0, maxPills).map(ev => `
          <div class="cell-pill ${ev.completado ? 'done' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="${varsColorCalendario(ev.calendarioId)}" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${c.fecha}">
            ${esc(ev.titulo)}
          </div>
        `).join('');
        const extra = evs.length > maxPills ? `<span class="cell-more">+${evs.length - maxPills} más</span>` : '';
        interior = `<div class="cell-pills">${pills}${extra}</div>`;
      }

      htmlCeldas += `
        <div class="${clases} tabular" role="button" tabindex="0" data-action="tap-month-cell" data-date="${c.fecha}" aria-label="${D.formatearFechaLarga(c.fecha)}, ${evs.length} eventos">
          <span class="m-num">${c.dia}</span>
          ${interior}
        </div>
      `;
    }

    // Leyenda compacta de calendarios visibles en modo Apilada
    let leyendaHTML = '';
    if (modo === 'apilada') {
      const calsVisibles = Store.calendariosActivos().filter(c => visibles(c.id));
      leyendaHTML = `
        <div class="calendar-legend-strip">
          ${calsVisibles.map(c => `<span class="legend-chip"><i style="background:${colorCal(c)}"></i>${esc(c.id === 'novios' ? 'Juntos' : c.nombre)}</span>`).join('')}
        </div>
      `;
    }

    const delDiaSel = porDia.get(UI.fechaSel) || expandirVista(visibles, UI.fechaSel, UI.fechaSel);
    const resumenHTML = htmlResumenDiaMes(UI.fechaSel, delDiaSel, hoy);

    return `
      ${htmlFiltroPersonas()}
      ${cabDias}
      <div class="month-grid mode-${modo}" id="month-grid" style="--filas:${celdas.length / 7}">${htmlCeldas}</div>
      ${leyendaHTML}
      ${resumenHTML}
    `;
  }

  function htmlResumenDiaMes(fecha, delDiaSel, hoyStr) {
    const hoy = hoyStr || D.hoyYmd();
    const lista = delDiaSel || expandirVista(Store.filtroVisibilidad(), fecha, fecha);
    const esSelHoy = fecha === hoy;
    const juntosSel = lista.filter(ev => duenoInstancia(ev) === 'ambos').length;
    const libreSel = sePuedeOfrecerLibre(fecha);

    return `
      <section class="day-summary-panel" id="day-summary-panel">
        <div class="day-summary-header">
          <h2 class="day-summary-title">${esc(D.formatearFechaLarga(fecha))}</h2>
          <div class="day-summary-actions">
            ${esSelHoy ? `<span class="day-summary-badge">Hoy${lista.length ? ' · ' + lista.length : ''}</span>` : ''}
            ${juntosSel ? `<span class="day-summary-badge juntos" style="--cal:${colorJuntos()}">${juntosSel} juntos</span>` : ''}
            <button type="button" class="open-day-link" data-action="zoom-to-day" data-date="${fecha}">
              Ver día ›
            </button>
          </div>
        </div>
        ${lista.length
          ? `<div class="agenda-card-list">${lista.map(ev => htmlTarjetaEventoFila(ev, hoy)).join('')}</div>`
          : libreSel
            ? `<div class="free-pill free-pill-lg" style="--cal:${colorJuntos()}"><span>Día libre para los dos</span><button type="button" class="free-pill-btn" data-action="propose-on" data-date="${fecha}">Proponer plan</button></div>`
            : !hayPlanesCapturados() ? htmlInvitaPrimerEvento()
            : `<button type="button" class="empty-day-box" style="width:100%" data-action="open-create">Sin eventos programados · Toca aquí o <b>+</b> para agregar</button>`
        }
      </section>
    `;
  }

  function seleccionarDiaEnMes(fecha) {
    const d = D.parseYmd(fecha);
    const mismoMes = d.getFullYear() === UI.anio && d.getMonth() === UI.mes;
    const grid = document.getElementById('month-grid');
    const panel = document.getElementById('day-summary-panel');

    if (!mismoMes || !grid || !panel) {
      const antes = `${UI.anio}-${D.pad2(UI.mes + 1)}`;
      const despues = `${d.getFullYear()}-${D.pad2(d.getMonth() + 1)}`;
      cambiarFechaSeleccionada(fecha);
      renderTodo(false, despues > antes ? 'slide-left' : 'slide-right');
      return;
    }

    UI.fechaSel = fecha;
    const prev = grid.querySelector('.m-cell.selected');
    if (prev) prev.classList.remove('selected');
    const next = grid.querySelector(`.m-cell[data-date="${fecha}"]`);
    if (next) next.classList.add('selected');

    const tmp = document.createElement('div');
    tmp.innerHTML = htmlResumenDiaMes(fecha);
    const nuevoPanel = tmp.firstElementChild;
    if (nuevoPanel) {
      nuevoPanel.classList.add('anim-swap');
      panel.replaceWith(nuevoPanel);
    }
  }

  function htmlMesLista(visibles) {
    const ultimoDia = D.diasEnMes(UI.anio, UI.mes);
    const desde = `${UI.anio}-${D.pad2(UI.mes + 1)}-01`;
    const hasta = `${UI.anio}-${D.pad2(UI.mes + 1)}-${D.pad2(ultimoDia)}`;
    const instancias = expandirVista(visibles, desde, hasta);
    const hoy = D.hoyYmd();

    const grupos = new Map();
    if (hoy >= desde && hoy <= hasta) grupos.set(hoy, []);
    for (let i = 0; i < instancias.length; i++) {
      const it = instancias[i];
      if (!grupos.has(it.fecha)) grupos.set(it.fecha, []);
      grupos.get(it.fecha).push(it);
    }

    const fechasOrdenadas = Array.from(grupos.keys()).sort();
    if (!fechasOrdenadas.length) {
      return `
        ${htmlFiltroPersonas()}
        <div class="month-list-stream">
          <div class="empty-day-box">No hay eventos visibles en ${D.MESES[UI.mes]} ${UI.anio}.</div>
        </div>
      `;
    }

    let html = htmlFiltroPersonas() + '<div class="month-list-stream">';
    for (let i = 0; i < fechasOrdenadas.length; i++) {
      const fecha = fechasOrdenadas[i];
      const lista = grupos.get(fecha) || [];
      const esHoy = fecha === hoy;
      const wknd = D.esFinDeSemana(fecha);
      const dObj = D.parseYmd(fecha);
      const etiquetaDia = `${D.DIAS_LARGOS[D.indiceLunes(dObj)]}, ${dObj.getDate()} ${D.MESES_CORTOS[dObj.getMonth()].toLowerCase()}${esHoy ? ' · Hoy' : ''}`;

      html += `
        <section class="list-day-group" ${esHoy ? 'id="list-today-anchor"' : ''}>
          <div class="list-day-heading">
            <button type="button" class="list-day-label tabular ${wknd ? 'wknd' : ''} ${esHoy ? 'today' : ''}" data-action="zoom-to-day" data-date="${fecha}">
              ${esHoy ? '<span class="today-bullet"></span>' : ''}
              <span>${esc(etiquetaDia)}</span>
            </button>
          </div>
          ${lista.length
            ? lista.map(ev => htmlTarjetaEventoFila(ev, hoy)).join('')
            : '<div class="empty-day-box">Sin eventos hoy · Toca + para agregar</div>'
          }
        </section>
      `;
    }
    html += '</div>';
    return html;
  }

  function htmlTarjetaEventoFila(ev, hoyStr) {
    const cal = obtenerCalendario(ev.calendarioId);
    const ahoraMin = D.ahoraMinutos();
    const esAhora = ev.fecha === hoyStr && !ev.todoElDia && !ev.completado && ev.tipo !== 'recordatorio' &&
      ahoraMin >= ev.iniMinDia && ahoraMin < ev.finMinDia;

    const textoHorario = D.textoHorarioInstancia(ev);

    const subPartes = [cal.nombre];
    if (esPropuestaPendiente(ev)) {
      const para = ev.origen.propuesta_para;
      subPartes.unshift(para === perfilYo() ? `Propuesta de ${ev.creadoPor || perfilPareja()}` : `Esperando a ${para}`);
    }
    if (ev.ubicacion) subPartes.push(ev.ubicacion);
    else if (ev.invitados) subPartes.push(ev.invitados);

    const mostrarCheck = !ev.esFestivoAuto && (ev.tipo === 'recordatorio' || ev.calendarioId === 'finanzas' || ev.calendarioId === 'recordatorios');

    return `
      <div class="agenda-row-card tabular ${ev.completado ? 'done' : ''} ${esAhora ? 'is-now' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="${varsColorCalendario(ev.calendarioId)}">
        <span class="agenda-color-bar"></span>
        <div class="agenda-row-main" role="button" tabindex="0" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
          <p class="agenda-row-title">${esc(ev.titulo)}</p>
          <p class="agenda-row-sub">${esc(subPartes.join(' · '))}</p>
        </div>
        <div class="agenda-row-right">
          ${esAhora ? '<span class="now-pill">Ahora</span>' : `<span class="agenda-time-tag">${esc(textoHorario)}</span>`}
          ${mostrarCheck ? `
            <button type="button" class="check-circle ${ev.completado ? 'checked' : ''}" data-action="toggle-complete" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}" data-occ="${ev.fechaOcurrencia}" aria-label="Marcar completado">
              ${ev.completado ? ICONOS.check : ''}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  /* =========================================================================
     Nivel 3: Vista Día (Tira semanal + Todo el día + Línea de tiempo por horas)
     ========================================================================= */
  function htmlVistaDia() {
    const hoy = D.hoyYmd();
    const lunesSemana = D.inicioSemanaLunes(UI.fechaSel);
    const visibles = Store.filtroVisibilidad();

    // Tira de la semana arriba (L M X J V S D)
    let tiraHTML = '';
    for (let i = 0; i < 7; i++) {
      const f = D.sumarDias(lunesSemana, i);
      const dNum = D.parseYmd(f).getDate();
      const wknd = i >= 5;
      const esHoy = f === hoy;
      const esSel = f === UI.fechaSel;

      tiraHTML += `
        <button type="button" class="w-day-btn tabular ${wknd ? 'wknd' : ''} ${esHoy ? 'today' : ''} ${esSel ? 'selected' : ''}" data-action="select-day-in-strip" data-date="${f}" aria-current="${esSel ? 'date' : 'false'}">
          <span class="w-day-let">${D.DIAS_LETRA[i]}</span>
          <span class="w-day-num">${dNum}</span>
        </button>
      `;
    }

    const instanciasDia = expandirVista(visibles, UI.fechaSel, UI.fechaSel);
    const ALTO = 64;
    const todoDia = instanciasDia.filter(it => it.todoElDia);
    const conHora = instanciasDia.filter(it => !it.todoElDia);

    // Todo el día: los pagos se agrupan en una sola píldora de Finanzas
    const pagosDia = todoDia.filter(it => duenoInstancia(it) === 'finanzas');
    const otrosTodoDia = todoDia.filter(it => duenoInstancia(it) !== 'finanzas');
    const pagosPend = pagosDia.filter(it => !it.completado);
    const pillFinanzas = pagosDia.length ? `
      <button type="button" class="allday-pill finance-group" style="${varsColorCalendario('finanzas')}" data-action="open-finanzas">
        ${ICONOS.card.replace('<svg ', '<svg width="14" height="14" ')}
        <span><b>Finanzas</b> · ${esc(pagosDia.map(p => p.titulo).slice(0, 2).join(', '))}${pagosDia.length > 2 ? '…' : ''}</span>
        <em class="tabular">${pagosPend.length || '✓'}</em>
      </button>` : '';

    const todoElDiaHTML = (otrosTodoDia.length || pagosDia.length) ? `
      <section class="allday-strip" aria-label="Eventos de todo el día">
        <span class="allday-label">Todo<br>el día</span>
        <div class="allday-pills">
          ${pillFinanzas}
          ${otrosTodoDia.map(ev => `
            <button type="button" class="allday-pill ${ev.completado ? 'done' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="${varsColorCalendario(ev.calendarioId)}" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
              <i></i>
              <span>${esc(ev.titulo)}</span>
            </button>
          `).join('')}
        </div>
      </section>
    ` : '';

    // Cabecera de columnas: una por persona
    const columnasHTML = `
      <div class="pair-cols-head">
        <span class="pair-col-name">${htmlAvatar('Arturo', 22)}${esc(obtenerCalendario('arturo').nombre)}</span>
        <span class="pair-col-name">${htmlAvatar('Mariana', 22)}${esc(obtenerCalendario('mariana').nombre)}</span>
      </div>`;

    // 24 filas de horas (00:00 a 23:00)
    let horasHTML = '';
    for (let h = 0; h < 24; h++) {
      const etiqueta = `${D.pad2(h)}:00`;
      horasHTML += `
        <div class="hour-row" id="hour-row-${h}">
          <span class="hour-label tabular">${etiqueta}</span>
          <div class="hour-slot-line" role="button" tabindex="0" data-action="create-at-hour" data-hour="${h}" aria-label="Crear evento a las ${etiqueta}"></div>
        </div>
      `;
    }

    // Dos columnas: Arturo | Mariana. Lo de los dos se dibuja a lo ancho cuando cabe.
    const deA = conHora.filter(it => duenoInstancia(it) === 'Arturo');
    const deM = conHora.filter(it => duenoInstancia(it) === 'Mariana');
    const compartidos = conHora.filter(it => {
      const d = duenoInstancia(it);
      return d !== 'Arturo' && d !== 'Mariana';
    });
    const clave = b => `${b.eventoId}::${b.fechaOcurrencia}`;
    const layA = D.calcularLayoutHorario(deA.concat(compartidos), ALTO).bloques;
    const layM = D.calcularLayoutHorario(deM.concat(compartidos), ALTO).bloques;
    const clavesCompartidas = new Set(compartidos.map(clave));
    const enM = new Map(layM.map(b => [clave(b), b]));

    const bloqueHTML = (b, izqPct, anchoPct) => {
      const esCompacto = b.heightPx < 44;
      const mostrarLoc = b.heightPx >= 68 && b.ubicacion;
      const iconoLoc = esLinkVideollamada(b.ubicacion) ? ICONOS.video : ICONOS.pin;
      return `
        <button type="button"
          class="time-block tabular ${esCompacto ? 'compact' : ''} ${b.completado ? 'done' : ''} ${esPropuestaPendiente(b) ? 'is-proposal' : ''}"
          style="${varsColorCalendario(b.calendarioId)}top:${b.topPx}px;height:${b.heightPx}px;left:calc(${izqPct}% + 2px);width:calc(${anchoPct}% - 5px);"
          data-action="open-detail"
          data-event-id="${esc(b.eventoId)}"
          data-date="${b.fecha}">
          <span class="time-block-title">${esc(b.titulo)}</span>
          <span class="time-block-time">${esc(D.textoHorarioInstancia(b))}${!mostrarLoc && b.ubicacion && !esCompacto ? ' · ' + esc(b.ubicacion) : ''}</span>
          ${mostrarLoc ? `<span class="time-block-loc">${iconoLoc.replace('<svg ', '<svg width="13" height="13" ')}<span>${esc(b.ubicacion)}</span></span>` : ''}
        </button>
      `;
    };

    let bloquesHTML = '';
    const yaDibujados = new Set();
    layA.forEach(b => {
      const k = clave(b);
      if (clavesCompartidas.has(k)) {
        const bm = enM.get(k);
        if (b.totalCols === 1 && bm && bm.totalCols === 1) {
          bloquesHTML += bloqueHTML(b, 0, 100);
          yaDibujados.add(k);
          return;
        }
      }
      bloquesHTML += bloqueHTML(b, (b.colIndex * 50) / b.totalCols, 50 / b.totalCols);
    });
    layM.forEach(b => {
      if (yaDibujados.has(clave(b))) return;
      bloquesHTML += bloqueHTML(b, 50 + (b.colIndex * 50) / b.totalCols, 50 / b.totalCols);
    });

    // Franjas en que los dos están libres (de 8:00 a 23:00, de al menos 1 h)
    const hayPlanes = hayPlanesCapturados();
    const libres = UI.fechaSel < hoy || !hayPlanes ? [] : huecosLibres(UI.fechaSel, desdeLibreDia(UI.fechaSel), 23 * 60, 60);
    const franjasHTML = libres.map(([ini, fin]) => {
      const top = Math.round((ini / 60) * ALTO * 10) / 10;
      const alto = Math.round(((fin - ini) / 60) * ALTO * 10) / 10;
      return `
        <div class="free-band" style="--cal:${colorJuntos()};top:${top}px;height:${alto}px">
          ${alto >= 56 ? `
            <span class="free-band-txt">Los dos libres · ${D.minutosAHm(ini)}–${D.minutosAHm(fin)}</span>
            <button type="button" class="free-pill-btn" data-action="propose-on" data-date="${UI.fechaSel}" data-min="${ini}">Proponer</button>` : ''}
        </div>`;
    }).join('');

    // Línea roja de la hora actual si estamos viendo el día de hoy
    const esHoyActivo = UI.fechaSel === hoy;
    const topAhoraPx = Math.round((D.ahoraMinutos() / 60) * 64 * 10) / 10;
    const lineaRojaHTML = esHoyActivo
      ? `<div class="now-line" id="now-time-line" style="top:${topAhoraPx}px" aria-label="Hora actual"></div>`
      : '';

    return `
      <div class="day-sticky-top">
        <section class="week-strip-bar" id="week-strip-bar">
          <div class="week-strip-grid">${tiraHTML}</div>
        </section>
        ${todoElDiaHTML}
        ${columnasHTML}
        ${hayPlanes ? '' : '<p class="day-hint">Aún no hay eventos · Toca una hora para agregar el primero</p>'}
      </div>
      <div class="timeline-scroll" id="timeline-scroll">
        <div class="timeline-canvas">
          ${horasHTML}
          ${lineaRojaHTML}
          <div class="timeline-events-layer">
            <span class="pair-col-divider" aria-hidden="true"></span>
            ${franjasHTML}
            ${bloquesHTML}
          </div>
        </div>
      </div>
    `;
  }

  function centrarScrollDia(suave) {
    if (UI.nivel !== 'dia') return;
    const hoy = D.hoyYmd();
    let horaObjetivo = 8;
    if (UI.fechaSel === hoy) {
      horaObjetivo = Math.max(0, Math.floor(D.ahoraMinutos() / 60) - 2);
    } else {
      const evs = D.expandirEventosEnRango(Store.eventosVisibles(), Store.filtroVisibilidad(), UI.fechaSel, UI.fechaSel).filter(e => !e.todoElDia);
      if (evs.length) {
        horaObjetivo = Math.max(0, Math.floor(evs[0].iniMinDia / 60) - 1);
      }
    }
    const row = document.getElementById(`hour-row-${horaObjetivo}`);
    if (row) {
      row.scrollIntoView({ behavior: suave ? 'smooth' : 'auto', block: 'start' });
    }
  }

  /* =========================================================================
     Hojas Modales: Crear/Editar, Detalle, Calendarios, Buscar y Pareja QR
     ========================================================================= */
  let sheetHistoryId = 0;
  let ignorarProximoPop = false;

  function abrirSheet(config) {
    const yaAbierta = Boolean(UI.sheet);
    UI.sheet = config;
    const backdrop = document.getElementById('sheet-backdrop');
    const panel = document.getElementById('sheet-panel');
    const body = document.getElementById('sheet-body');
    document.documentElement.classList.add('modal-open');
    if (backdrop) {
      backdrop.classList.remove('is-dragging');
      backdrop.style.opacity = '';
      backdrop.classList.add('open');
    }
    if (panel) {
      panel.classList.remove('is-dragging');
      panel.style.transform = '';
      panel.classList.add('open');
    }
    if (body) body.scrollTop = 0;
    if (!yaAbierta && !(global.location.hash || '').includes('vincular=')) {
      try {
        global.history.pushState({ agSheet: ++sheetHistoryId }, '');
      } catch (_) {}
    }
    pintarSheet();
  }

  function cerrarSheet(desdePopstate) {
    const estabaAbierta = Boolean(UI.sheet);
    UI.sheet = null;
    UI.comentarioBorrador = '';
    UI.form = null;
    UI.nuevoCalAbierto = false;
    UI.calEdit = null;
    document.documentElement.classList.remove('modal-open');
    const backdrop = document.getElementById('sheet-backdrop');
    const panel = document.getElementById('sheet-panel');
    if (backdrop) {
      backdrop.classList.remove('is-dragging', 'open');
      backdrop.style.opacity = '';
    }
    if (panel) {
      panel.classList.remove('is-dragging', 'open');
      panel.style.transform = '';
    }
    if (estabaAbierta && !desdePopstate && global.history.state && global.history.state.agSheet === sheetHistoryId) {
      try {
        ignorarProximoPop = true;
        global.history.back();
      } catch (_) {
        ignorarProximoPop = false;
      }
    }
  }

  function pintarSheet() {
    const sh = UI.sheet;
    if (!sh) return;
    const header = document.getElementById('sheet-header');
    const body = document.getElementById('sheet-body');
    if (!header || !body) return;

    if (sh.tipo === 'form') {
      pintarSheetFormulario(header, body);
    } else if (sh.tipo === 'detalle') {
      pintarSheetDetalle(header, body);
    } else if (sh.tipo === 'calendarios') {
      pintarSheetCalendarios(header, body);
    } else if (sh.tipo === 'buscar') {
      pintarSheetBuscar(header, body);
    } else if (sh.tipo === 'sync') {
      pintarSheetSync(header, body);
    } else if (sh.tipo === 'bandeja') {
      pintarSheetBandeja(header, body);
    } else if (sh.tipo === 'finanzas') {
      pintarSheetFinanzas(header, body);
    }
  }

  /* --- 1. Formulario Crear / Editar Evento o Recordatorio --- */
  function iniciarFormularioNuevo(opciones) {
    const opts = opciones || {};
    const fechaPedida = opts.fecha || UI.fechaSel || D.hoyYmd();
    const sug = opts.hora != null ? { fecha: fechaPedida, hora: opts.hora } : horaInicialSugerida(fechaPedida);
    const fechaBase = opts.todo_el_dia ? fechaPedida : sug.fecha;
    const horaIni = `${D.pad2(sug.hora)}:00`;
    const horaFin = sug.hora >= 23 ? '23:59' : `${D.pad2(sug.hora + 1)}:00`;

    UI.form = {
      esNuevo: true,
      id: '',
      tipo: opts.tipo || 'evento',
      titulo: '',
      todo_el_dia: !!opts.todo_el_dia,
      inicio_fecha: fechaBase,
      inicio_hora: horaIni,
      fin_fecha: fechaBase,
      fin_hora: horaFin,
      repeticion: 'nunca',
      ubicacion: '',
      invitados: 'Mariana, Arturo',
      calendario_id: opts.tipo === 'recordatorio' ? 'recordatorios' : 'novios',
      avisos: '15',
      notas: '',
      para: opts.tipo === 'recordatorio' ? '' : 'juntos',
      enviarPropuesta: false,
      reproponer: false
    };
    if (opts.para) aplicarParaEnFormulario(opts.para);
    abrirSheet({ tipo: 'form' });
    setTimeout(() => {
      const inp = document.getElementById('form-titulo-input');
      if (inp) inp.focus();
    }, 220);
  }

  function iniciarFormularioEditar(ev) {
    // Solo se usa si era de todo el día y ahora se le pone hora
    const horaSug = Math.min(22, horaInicialSugerida(ev.inicio_fecha || UI.fechaSel).hora);
    UI.form = {
      esNuevo: false,
      id: ev.id,
      tipo: ev.tipo || 'evento',
      titulo: ev.titulo || '',
      todo_el_dia: !!ev.todo_el_dia,
      inicio_fecha: ev.inicio_fecha || UI.fechaSel,
      inicio_hora: ev.inicio_hora || `${D.pad2(horaSug)}:00`,
      fin_fecha: ev.fin_fecha || ev.inicio_fecha || UI.fechaSel,
      fin_hora: ev.fin_hora || (ev.inicio_hora ? ev.inicio_hora : `${D.pad2(horaSug + 1)}:00`),
      repeticion: ev.repeticion || 'nunca',
      ubicacion: ev.ubicacion || '',
      invitados: ev.invitados || '',
      calendario_id: ev.calendario_id || 'novios',
      avisos: String(ev.avisos ?? '15'),
      notas: ev.notas || '',
      para: paraDesdeCalendario(ev.calendario_id),
      enviarPropuesta: false,
      reproponer: false
    };
    abrirSheet({ tipo: 'form' });
  }

  /** 'yo' | 'pareja' | 'juntos' | '' según el calendario elegido. */
  function paraDesdeCalendario(calId) {
    if (calId === 'novios') return 'juntos';
    if (calId === calIdDePersona(perfilYo())) return 'yo';
    if (calId === calIdDePersona(perfilPareja())) return 'pareja';
    return '';
  }

  /** Elegir «para quién» cambia el calendario, los invitados y si se manda como propuesta. */
  function aplicarParaEnFormulario(para) {
    const f = UI.form;
    if (!f) return;
    f.para = para;
    if (para === 'yo') {
      f.calendario_id = calIdDePersona(perfilYo());
      f.invitados = perfilYo();
      f.enviarPropuesta = false;
    } else if (para === 'pareja') {
      f.calendario_id = calIdDePersona(perfilPareja());
      f.invitados = perfilPareja();
      if (f.esNuevo) f.enviarPropuesta = true;
    } else if (para === 'juntos') {
      f.calendario_id = 'novios';
      f.invitados = 'Mariana, Arturo';
      if (f.esNuevo) f.enviarPropuesta = false;
    }
  }

  /** Tarjeta de disponibilidad de los dos para el día elegido en el formulario. */
  function htmlDisponibilidadFormulario(f) {
    // Sin eventos capturados o en un día que ya pasó no hay nada útil que comparar
    if (f.inicio_fecha < D.hoyYmd() || !hayPlanesCapturados()) return '';
    const DESDE = 7 * 60;
    const HASTA = 24 * 60;
    const occ = ocupacionDia(f.inicio_fecha, f.id);
    const ini = D.hmAMinutos(f.inicio_hora);
    let fin = f.fin_fecha === f.inicio_fecha ? D.hmAMinutos(f.fin_hora) : HASTA;
    if (fin <= ini) fin = Math.min(HASTA, ini + 60);
    const dur = Math.max(30, fin - ini);
    const pct = m => Math.max(0, Math.min(100, ((m - DESDE) / (HASTA - DESDE)) * 100));
    const carril = p => `
      <div class="avail-lane">
        ${htmlAvatar(p, 20)}
        <span class="avail-track">
          ${occ[p].map(([a, b]) => `<i class="avail-busy" style="left:${pct(a)}%;width:${Math.max(1.2, pct(b) - pct(a))}%"></i>`).join('')}
          <i class="avail-slot" style="left:${pct(ini)}%;width:${Math.max(1.2, pct(ini + dur) - pct(ini))}%"></i>
        </span>
      </div>`;

    const choca = PERSONAS.filter(p => occ[p].some(([a, b]) => a < ini + dur && b > ini));
    const hoy = D.hoyYmd();
    const yaPaso = f.inicio_fecha === hoy && ini < D.ahoraMinutos();
    const desdeSug = f.inicio_fecha === hoy ? Math.max(8 * 60, Math.ceil(D.ahoraMinutos() / 60) * 60) : 8 * 60;
    const sugerencias = [];
    huecosLibres(f.inicio_fecha, desdeSug, 23 * 60, dur, f.id).forEach(([a, b]) => {
      for (let m = Math.ceil(a / 60) * 60; m + dur <= b && sugerencias.length < 8; m += 60) sugerencias.push(m);
    });
    // Prioriza la tarde-noche, que es cuando más coinciden, hasta 8 sugerencias en tira horizontal
    const orden = sugerencias.filter(m => m >= 18 * 60).concat(sugerencias.filter(m => m < 18 * 60)).slice(0, 8).sort((a, b) => a - b);

    return `
      <div class="card-group avail-card">
        <div class="avail-head">
          <span>Disponibilidad · ${esc(fechaCorta(f.inicio_fecha))}</span>
          <span class="${choca.length || yaPaso ? 'avail-warn' : 'avail-ok'}">${choca.length
            ? (choca.length === 2 ? 'Los dos tienen algo' : `${esc(choca[0])} tiene algo`)
            : yaPaso ? 'Esa hora ya pasó' : 'Los dos libres'}</span>
        </div>
        ${carril('Arturo')}
        ${carril('Mariana')}
        <div class="avail-scale tabular" aria-hidden="true"><span>7:00</span><span>12:00</span><span>18:00</span><span>24:00</span></div>
        ${orden.length ? `
          <div class="avail-sugs">
            <span class="avail-sugs-lbl">Horas libres juntos:</span>
            <div class="avail-sugs-scroll">
              ${orden.map(m => `<button type="button" class="guest-pill tabular ${m === ini ? 'active' : ''}" data-action="form-pick-slot" data-min="${m}">${D.minutosAHm(m)}</button>`).join('')}
            </div>
          </div>` : ''}
      </div>`;
  }

  function pintarSheetFormulario(header, body) {
    const f = UI.form;
    const esRec = f.tipo === 'recordatorio';
    const calSel = obtenerCalendario(f.calendario_id);
    const cals = Store.calendariosActivos();

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cancelar</button>
      <h2 class="sheet-header-title" id="sheet-title">${f.esNuevo ? 'Nuevo' : 'Editar'}</h2>
      <button type="button" class="sheet-btn-primary" id="btn-save-event" data-action="save-form">Guardar</button>
    `;

    const invitadosActuales = String(f.invitados || '');
    const tieneAmbos = invitadosActuales.includes('Mariana') && invitadosActuales.includes('Arturo');
    const soloMariana = invitadosActuales.trim() === 'Mariana';
    const soloArturo = invitadosActuales.trim() === 'Arturo';

    const tieneExtras = Boolean(
      !f.esNuevo ||
      (f.repeticion && f.repeticion !== 'nunca') ||
      String(f.ubicacion || '').trim() ||
      String(f.notas || '').trim()
    );

    const resumenExtras = [
      calSel.id === 'novios' ? 'Juntos' : calSel.nombre,
      f.repeticion && f.repeticion !== 'nunca' ? 'Se repite' : '',
      String(f.ubicacion || '').trim() ? 'Ubicación' : '',
      f.avisos && String(f.avisos) !== 'sin' ? 'Con aviso' : ''
    ].filter(Boolean).join(' · ');

    body.innerHTML = `
      <div class="form-segmented" role="tablist" aria-label="Tipo de elemento">
        <button type="button" class="form-seg-btn ${!esRec ? 'active' : ''}" data-action="form-set-type" data-val="evento">Evento</button>
        <button type="button" class="form-seg-btn ${esRec ? 'active' : ''}" data-action="form-set-type" data-val="recordatorio">Recordatorio</button>
      </div>

      ${!esRec ? `
        <section>
          <p class="section-caption">¿Para quién?</p>
          <div class="para-grid" role="radiogroup" aria-label="Para quién es">
            ${[
              ['yo', 'Para mí', htmlAvatar(perfilYo(), 30), colorPersona(perfilYo())],
              ['pareja', `Para ${perfilPareja()}`, htmlAvatar(perfilPareja(), 30), colorPersona(perfilPareja())],
              ['juntos', 'Juntos', htmlAvatar('ambos', 30), colorJuntos()]
            ].map(([k, lbl, av, col]) => `
              <button type="button" class="para-btn ${f.para === k ? 'active' : ''}" style="--cal:${col}" role="radio" aria-checked="${f.para === k}" data-action="form-set-para" data-val="${k}">
                ${av}<span>${esc(lbl)}</span>
              </button>`).join('')}
          </div>
        </section>
      ` : ''}

      <div class="card-group">
        <input type="text" class="title-input" id="form-titulo-input" placeholder="${esRec ? 'Título del recordatorio' : 'Título del evento'}" value="${esc(f.titulo)}" maxlength="140" autocomplete="off">
      </div>

      <div class="card-group">
        <div class="card-row">
          <span class="card-row-label">Todo el día</span>
          <button type="button" class="ios-switch ${f.todo_el_dia ? 'on' : ''}" role="switch" aria-checked="${f.todo_el_dia}" data-action="form-toggle-allday">
            <span class="ios-switch-knob"></span>
          </button>
        </div>

        <div class="card-row">
          <span class="card-row-label">${esRec ? 'Fecha y hora' : 'Inicio'}</span>
          <div class="dt-chips tabular">
            <label class="dt-chip">
              <span>${esc(D.formatearFechaCortaChip(f.inicio_fecha))}</span>
              <input type="date" id="form-inicio-fecha" value="${esc(f.inicio_fecha)}">
            </label>
            ${!f.todo_el_dia ? `
              <label class="dt-chip accent">
                <span>${esc(f.inicio_hora)}</span>
                <input type="time" id="form-inicio-hora" value="${esc(f.inicio_hora)}" step="300">
              </label>
            ` : ''}
          </div>
        </div>

        ${!esRec ? `
          <div class="card-row">
            <span class="card-row-label">Fin</span>
            <div class="dt-chips tabular">
              <label class="dt-chip">
                <span>${esc(D.formatearFechaCortaChip(f.fin_fecha))}</span>
                <input type="date" id="form-fin-fecha" value="${esc(f.fin_fecha)}" min="${esc(f.inicio_fecha)}">
              </label>
              ${!f.todo_el_dia ? `
                <label class="dt-chip">
                  <span>${esc(f.fin_hora)}</span>
                  <input type="time" id="form-fin-hora" value="${esc(f.fin_hora)}" step="300">
                </label>
              ` : ''}
            </div>
          </div>
        ` : ''}
      </div>

      ${!esRec && !f.todo_el_dia ? htmlDisponibilidadFormulario(f) : ''}

      ${!esRec && (f.para === 'pareja' || f.para === 'juntos') && (f.esNuevo || f.reproponer) ? `
        <div class="card-group">
          <div class="card-row">
            <div>
              <p style="margin:0;font-size:15px">${f.reproponer ? 'Proponer otra fecha' : 'Enviar como propuesta'}</p>
              <p style="margin:2px 0 0;font-size:12px;color:var(--muted)">Le llega a la Bandeja de ${esc(perfilPareja())} para aceptar o cambiar</p>
            </div>
            <button type="button" class="ios-switch ${f.enviarPropuesta ? 'on' : ''}" role="switch" aria-checked="${f.enviarPropuesta}" aria-label="Enviar como propuesta" data-action="form-toggle-proposal">
              <span class="ios-switch-knob"></span>
            </button>
          </div>
        </div>
      ` : ''}

      <details class="form-more" ${tieneExtras ? 'open' : ''}>
        <summary class="form-more-summary">
          <span class="form-more-left">
            <span class="cal-dot-inline" style="background:${colorCal(calSel)}"></span>
            <span>Más opciones</span>
          </span>
          <span class="form-more-meta">
            <span>${esc(resumenExtras)}</span>
            ${ICONOS.chevRight}
          </span>
        </summary>
        <div class="form-more-body">
          <div class="card-group">
            <div class="card-row">
              <span class="card-row-label">Repetir</span>
              <div class="row-select-wrap">
                <select id="form-repeticion" aria-label="Repetir">
                  ${[
                    ['nunca', 'Nunca'],
                    ['diario', 'Todos los días'],
                    ['laboral', 'Entre semana (L–V)'],
                    ['semanal', 'Cada semana'],
                    ['quincenal', 'Cada 2 semanas'],
                    ['quincena_mes', 'Quincenal (15 y fin de mes)'],
                    ['mensual', 'Cada mes'],
                    ['anual', 'Cada año']
                  ].map(([k, lbl]) => `<option value="${k}" ${f.repeticion === k ? 'selected' : ''}>${lbl}</option>`).join('')}
                </select>
                ${ICONOS.chevRight}
              </div>
            </div>
            <div class="card-row">
              <span class="card-row-label">Calendario</span>
              <div class="row-select-wrap">
                <span class="cal-dot-inline" style="background:${colorCal(calSel)}"></span>
                <select id="form-calendario" aria-label="Calendario">
                  ${cals.map(c => `<option value="${esc(c.id)}" ${f.calendario_id === c.id ? 'selected' : ''}>${esc(c.nombre)}${c.compartido ? ' (Compartido)' : ''}</option>`).join('')}
                </select>
                ${ICONOS.chevRight}
              </div>
            </div>
            <div class="card-row">
              <span class="card-row-label">Avisos</span>
              <div class="row-select-wrap">
                <select id="form-avisos" aria-label="Avisos">
                  ${[
                    ['sin', 'Sin aviso'],
                    ['0', 'A la hora'],
                    ['5', '5 min antes'],
                    ['15', '15 min antes'],
                    ['30', '30 min antes'],
                    ['60', '1 hora antes'],
                    ['1440', '1 día antes']
                  ].map(([k, lbl]) => `<option value="${k}" ${String(f.avisos) === k ? 'selected' : ''}>${lbl}</option>`).join('')}
                </select>
                ${ICONOS.chevRight}
              </div>
            </div>
          </div>

          <div class="card-group">
            <div class="card-row">
              <span class="card-row-label" aria-hidden="true">${ICONOS.pin}</span>
              <input type="text" class="inline-input" id="form-ubicacion" placeholder="Ubicación o link de videollamada" value="${esc(f.ubicacion)}" autocomplete="off">
            </div>
            <div class="card-row">
              <span class="card-row-label">${ICONOS.users}<span>Invitados</span></span>
              <input type="text" class="inline-input" id="form-invitados" style="text-align:right" placeholder="Ninguno" value="${esc(f.invitados)}" autocomplete="off">
            </div>
            <div class="guest-chips-row">
              <button type="button" class="guest-pill ${tieneAmbos ? 'active' : ''}" data-action="form-guest-preset" data-val="Mariana, Arturo">Mariana y Arturo</button>
              <button type="button" class="guest-pill ${soloArturo ? 'active' : ''}" data-action="form-guest-preset" data-val="Arturo">Solo Arturo</button>
              <button type="button" class="guest-pill ${soloMariana ? 'active' : ''}" data-action="form-guest-preset" data-val="Mariana">Solo Mariana</button>
              <button type="button" class="guest-pill ${!invitadosActuales.trim() ? 'active' : ''}" data-action="form-guest-preset" data-val="">Sin invitados</button>
            </div>
          </div>

          <div class="card-group">
            <textarea class="notes-textarea" id="form-notas" placeholder="Notas, monto de pago o detalles adicionales…">${esc(f.notas)}</textarea>
          </div>
        </div>
      </details>
    `;
  }

  /** Cambia el inicio y recorre el fin para que el evento conserve su duración. */
  function moverInicioForm(fecha, hora) {
    const f = UI.form;
    const dias = Math.max(0, D.diferenciaDias(f.inicio_fecha, f.fin_fecha));
    if (f.todo_el_dia) {
      f.fin_fecha = D.sumarDias(fecha, dias);
    } else {
      let dur = dias * 1440 + D.hmAMinutos(f.fin_hora) - D.hmAMinutos(f.inicio_hora);
      // 23:59 es «hasta el final del día»: cuenta como la hora completa
      if (f.fin_hora === '23:59') dur += 1;
      if (!(dur > 0)) dur = 60;
      const fin = D.hmAMinutos(hora) + dur;
      f.fin_fecha = D.sumarDias(fecha, Math.floor(fin / 1440));
      f.fin_hora = D.minutosAHm(fin % 1440);
    }
    f.inicio_fecha = fecha;
    f.inicio_hora = hora;
  }

  function sincronizarCamposFormEnMemoria() {
    if (!UI.form) return;
    const t = document.getElementById('form-titulo-input');
    const u = document.getElementById('form-ubicacion');
    const inv = document.getElementById('form-invitados');
    const n = document.getElementById('form-notas');
    const rep = document.getElementById('form-repeticion');
    const cal = document.getElementById('form-calendario');
    const av = document.getElementById('form-avisos');

    if (t) UI.form.titulo = t.value;
    if (u) UI.form.ubicacion = u.value;
    if (inv) UI.form.invitados = inv.value;
    if (n) UI.form.notas = n.value;
    if (rep) UI.form.repeticion = rep.value;
    if (cal) UI.form.calendario_id = cal.value;
    if (av) UI.form.avisos = av.value;
  }

  function guardarFormularioActual() {
    sincronizarCamposFormEnMemoria();
    const f = UI.form;
    if (!f) return;
    const titulo = String(f.titulo || '').trim();
    if (!titulo) {
      mostrarToast('Escribe un título para guardar');
      const inp = document.getElementById('form-titulo-input');
      if (inp) inp.focus();
      return;
    }

    if (f.tipo === 'recordatorio') {
      f.fin_fecha = f.inicio_fecha;
      f.fin_hora = f.inicio_hora;
    } else {
      if (f.fin_fecha < f.inicio_fecha) f.fin_fecha = f.inicio_fecha;
      if (!f.todo_el_dia && f.fin_fecha === f.inicio_fecha &&
          D.hmAMinutos(f.fin_hora) < D.hmAMinutos(f.inicio_hora)) {
        mostrarToast('La hora de fin es anterior al inicio. Cambia la hora o la fecha de fin.');
        return;
      }
    }

    // Si el calendario estaba oculto, mostrarlo para que el usuario vea lo que acaba de crear
    const vis = Store.calendariosVisiblesSet();
    if (!vis.has(f.calendario_id)) {
      Store.toggleCalendarioVisible(f.calendario_id);
    }

    const guardado = Store.guardarEvento({
      id: f.esNuevo ? Store.uid('ev_') : f.id,
      tipo: f.tipo,
      titulo,
      todo_el_dia: f.todo_el_dia,
      inicio_fecha: f.inicio_fecha,
      inicio_hora: f.todo_el_dia ? '' : f.inicio_hora,
      fin_fecha: f.fin_fecha,
      fin_hora: f.todo_el_dia ? '' : f.fin_hora,
      repeticion: f.repeticion,
      ubicacion: f.ubicacion.trim(),
      invitados: f.invitados.trim(),
      calendario_id: f.calendario_id,
      avisos: f.avisos,
      notas: f.notas.trim(),
      ...(f.enviarPropuesta && (f.para === 'pareja' || f.para === 'juntos')
        ? { propuesta: 'pendiente', propuesta_para: perfilPareja() }
        : (f.esNuevo ? { propuesta: '', propuesta_para: '' } : {}))
    }, f.esNuevo);

    UI.fechaSel = guardado.inicio_fecha;
    const dObj = D.parseYmd(UI.fechaSel);
    UI.anio = dObj.getFullYear();
    UI.mes = dObj.getMonth();

    cerrarSheet();
    renderTodo(false);
    mostrarToast(f.enviarPropuesta ? `Propuesta enviada a ${perfilPareja()}` : (f.esNuevo ? 'Guardado en la agenda' : 'Cambios guardados'));
  }

  /* --- 2. Detalle de Evento / Recordatorio --- */
  function pintarSheetDetalle(header, body) {
    const { eventoId, fecha } = UI.sheet;
    const instancias = D.expandirEventosEnRango(Store.eventosVisibles(), null, fecha, fecha);
    const inst = instancias.find(x => x.eventoId === eventoId) || null;

    if (!inst) {
      cerrarSheet();
      return;
    }

    const cal = obtenerCalendario(inst.calendarioId);
    const esAuto = inst.esFestivoAuto;
    const esPrivado = Store.esPrivadoMio(inst.calendarioId);
    const bloqueado = Store.estaBloqueado(inst.calendarioId);

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">${inst.tipo === 'recordatorio' ? 'Recordatorio' : 'Detalle'}</h2>
      ${!esAuto && !bloqueado
        ? `<button type="button" class="sheet-btn-primary" data-action="edit-from-detail" data-event-id="${esc(inst.eventoId)}">Editar</button>`
        : '<span style="min-width:68px"></span>'
      }
    `;

    const horarioStr = D.textoRangoCompleto(inst);

    const linkUbicacion = urlDeUbicacion(inst.ubicacion);
    const esVideo = esLinkVideollamada(inst.ubicacion);

    body.innerHTML = `
      <div class="detail-hero" style="${varsColorCalendario(inst.calendarioId)}">
        <div class="detail-cal-tag">
          <span class="cal-dot-inline" style="background:${colorCal(cal)}"></span>
          <span>${esc(cal.nombre)}</span>
        </div>
        <h3 class="detail-title">${esc(inst.titulo)}</h3>
        <p class="detail-meta tabular">${esc(D.formatearFechaLarga(inst.fecha))} · ${esc(horarioStr)}</p>
        ${inst.esSerie ? `<p class="cal-filter-sub">Se repite: ${esc(D.textoRepeticion(inst.repeticion))}</p>` : ''}
        ${esPrivado ? `<p class="private-note">${ICONOS.lock}<span>${bloqueado ? 'Bloqueado: escribe tu frase en Calendarios para leerlo.' : `Privado: ${esc(perfilPareja())} no lo ve y en la hoja va cifrado.`}</span></p>` : ''}
        ${!esAuto && duenoInstancia(inst) === 'ambos' ? `
          <div class="who-row">
            ${PERSONAS.map(p => `<span class="who-chip">${htmlAvatar(p, 26)}<span><b>${esc(p)}</b><small>${esc(estadoPersonaEnEvento(inst, p))}</small></span></span>`).join('')}
          </div>` : ''}
      </div>

      ${!esAuto ? htmlBloquePropuesta(inst) : ''}
      ${!esAuto && !esPrivado && duenoInstancia(inst) === 'ambos' && inst.tipo !== 'recordatorio' && !inst.todoElDiaEvento ? htmlBloqueLlegada(inst) : ''}
      ${!esAuto && !esPrivado ? htmlBloqueComentarios(inst) : ''}

      <div class="card-group">
        ${inst.ubicacion ? `
          <div class="card-row">
            <span class="card-row-label">${esVideo ? ICONOS.video : ICONOS.pin}<span>${esc(inst.ubicacion)}</span></span>
            <a href="${esc(linkUbicacion)}" target="_blank" rel="noopener noreferrer" style="color:var(--red);font-weight:600;font-size:13.5px;text-decoration:none;flex-shrink:0;">
              ${esVideo ? 'Unirse' : 'Mapa'} ›
            </a>
          </div>
        ` : ''}
        ${inst.invitados ? `
          <div class="card-row">
            <span class="card-row-label">${ICONOS.users}<span>Invitados</span></span>
            <span style="color:var(--muted);font-size:14px">${esc(inst.invitados)}</span>
          </div>
        ` : ''}
        ${!esAuto ? `
          <div class="card-row">
            <span class="card-row-label">${ICONOS.bell}<span>Aviso</span></span>
            <span style="color:var(--muted);font-size:14px">${esc(D.textoAviso(inst.avisos))}</span>
          </div>
        ` : ''}
        ${inst.notas ? `
          <div class="field-stack">
            <label>Notas</label>
            <div style="color:var(--text-soft);font-size:14.5px;white-space:pre-wrap">${esc(inst.notas)}</div>
          </div>
        ` : ''}
        ${inst.creadoPor ? `
          <div class="card-row">
            <span style="font-size:12px;color:var(--muted)">Registrado por ${esc(inst.creadoPor)}${inst.actualizadoPor && inst.actualizadoPor !== inst.creadoPor ? ' · editado por ' + esc(inst.actualizadoPor) : ''}</span>
          </div>
        ` : ''}
      </div>

      ${!esAuto ? `
        <button type="button" class="btn-block ${inst.completado ? '' : 'primary-white'}" data-action="toggle-complete-detail" data-event-id="${esc(inst.eventoId)}" data-date="${inst.fecha}" data-occ="${inst.fechaOcurrencia}">
          ${ICONOS.check}
          <span>${inst.completado ? 'Marcar como pendiente' : (inst.calendarioId === 'finanzas' ? 'Marcar pago realizado' : 'Marcar como completado')}</span>
        </button>

        ${inst.esSerie ? `
          <div class="btn-row-2">
            <button type="button" class="btn-block danger" data-action="delete-event" data-event-id="${esc(inst.eventoId)}" data-mode="solo_este" data-date="${inst.fecha}" data-occ="${inst.fechaOcurrencia}">
              ${inst.finFecha > inst.fechaOcurrencia ? 'Solo esta vez' : 'Solo este día'}
            </button>
            <button type="button" class="btn-block danger" data-action="delete-event" data-event-id="${esc(inst.eventoId)}" data-mode="todos" data-date="${inst.fecha}">
              Toda la serie
            </button>
          </div>
        ` : `
          <button type="button" class="btn-block danger" data-action="delete-event" data-event-id="${esc(inst.eventoId)}" data-mode="todos" data-date="${inst.fecha}">
            ${ICONOS.trash}
            <span>Eliminar</span>
          </button>
        `}
      ` : ''}
    `;
  }


  function estadoPersonaEnEvento(inst, p) {
    const prop = estadoPropuesta(inst);
    const para = inst.origen && inst.origen.propuesta_para;
    if (prop === 'pendiente') return p === para ? 'Por responder' : 'Lo propuso';
    if (prop === 'rechazada') return p === para ? 'No puede' : 'Lo propuso';
    return 'Va';
  }

  function htmlBloquePropuesta(inst) {
    const prop = estadoPropuesta(inst);
    if (!prop) return '';
    const para = inst.origen.propuesta_para;
    const autor = inst.creadoPor || (para === perfilYo() ? perfilPareja() : perfilYo());
    if (prop === 'pendiente' && para === perfilYo()) {
      return `
        <div class="proposal-card" style="--cal:${colorJuntos()}">
          <p class="proposal-from">${htmlAvatar(autor === 'Mariana' || autor === 'Arturo' ? autor : perfilPareja(), 26)}<span><b>${esc(autor)}</b> te propone este plan</span></p>
          ${htmlConflictos(inst)}
          <div class="proposal-actions">
            <button type="button" class="btn-block accept" data-action="proposal-accept" data-event-id="${esc(inst.eventoId)}">Aceptar</button>
            <button type="button" class="btn-block" data-action="proposal-reschedule" data-event-id="${esc(inst.eventoId)}">Otra fecha</button>
            <button type="button" class="btn-block icon-only" data-action="proposal-reject" data-event-id="${esc(inst.eventoId)}" aria-label="Rechazar">${ICONOS.close}</button>
          </div>
        </div>`;
    }
    const texto = prop === 'pendiente'
      ? `Esperando la respuesta de ${para}`
      : prop === 'aceptada' ? `${para} aceptó el plan` : `${para} no puede · la propuesta quedó rechazada`;
    return `<div class="proposal-status ${prop}" style="--cal:${colorJuntos()}">${ICONOS.heart.replace('<svg ', '<svg width="16" height="16" ')}<span>${esc(texto)}</span></div>`;
  }

  /** Qué más tengo yo ese día a la misma hora que la propuesta. */
  function htmlConflictos(inst) {
    if (inst.todoElDia) return '';
    const yo = perfilYo();
    const choques = expandirVista(null, inst.fecha, inst.fecha).filter(it =>
      it.eventoId !== inst.eventoId && !it.todoElDia && cuentaComoPlan(it) &&
      (duenoInstancia(it) === yo || duenoInstancia(it) === 'ambos') &&
      it.iniMinDia < inst.finMinDia && it.finMinDia > inst.iniMinDia
    );
    if (!choques.length) return `<p class="proposal-note ok">Tienes ese horario libre</p>`;
    return `<p class="proposal-note warn">A esa hora tienes: ${esc(choques.map(c => c.titulo).join(', '))}</p>`;
  }

  function htmlBloqueLlegada(inst) {
    const actual = (inst.origen && inst.origen.llegada) || '';
    const opciones = [
      ['recoge_arturo', 'Arturo pasa por Mariana'],
      ['recoge_mariana', 'Mariana pasa por Arturo'],
      ['alla', 'Nos vemos allá']
    ];
    let nota = 'Elijan cómo llegan; el otro lo ve al sincronizar.';
    if (actual === 'alla') nota = 'Cada quien llega por su lado.';
    else if (actual) {
      const quien = actual === 'recoge_arturo' ? 'Arturo' : 'Mariana';
      const salida = inst.iniMinDia != null ? D.minutosAHm(Math.max(0, inst.iniMinDia - 45)) : '';
      nota = `${quien} pasa por ${quien === 'Arturo' ? 'Mariana' : 'Arturo'}${salida ? ` · salir cerca de las ${salida}` : ''}.`;
    }
    return `
      <section class="card-group arrive-card">
        <p class="arrive-title">¿Llegamos juntos?</p>
        <div class="arrive-grid">
          ${opciones.map(([k, lbl]) => `
            <button type="button" class="arrive-btn ${actual === k ? 'active' : ''}" style="--cal:${colorJuntos()}" aria-pressed="${actual === k}" data-action="set-llegada" data-event-id="${esc(inst.eventoId)}" data-val="${k}">${esc(lbl)}</button>`).join('')}
        </div>
        <p class="arrive-note">${esc(nota)}</p>
      </section>`;
  }

  function htmlBloqueComentarios(inst) {
    const lista = Store.leerComentarios(inst.origen);
    const yo = perfilYo();
    return `
      <section class="card-group notes-card">
        <p class="arrive-title">Notas entre los dos${lista.length ? ` <span class="tabular">${lista.length}</span>` : ''}</p>
        ${lista.length ? `
          <div class="note-thread">
            ${lista.map(c => `
              <div class="note-bubble ${c.autor === yo ? 'mine' : ''}" style="--cal:${PERSONAS.indexOf(c.autor) >= 0 ? colorPersona(c.autor) : '#8E8E93'}">
                <span>${esc(c.texto)}</span>
                <small>${esc(c.autor)}${c.en ? ' · ' + esc(new Date(c.en).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) : ''}</small>
              </div>`).join('')}
          </div>` : ''}
        <div class="note-compose">
          <label class="visually-hidden" for="note-input">Escribir nota a ${esc(perfilPareja())}</label>
          <input type="text" id="note-input" class="inline-input" maxlength="500" placeholder="Escribe a ${esc(perfilPareja())}…" value="${esc(UI.comentarioBorrador)}" autocomplete="off" data-event-id="${esc(inst.eventoId)}">
          <button type="button" class="note-send" style="--cal:${colorJuntos()}" data-action="send-comment" data-event-id="${esc(inst.eventoId)}" aria-label="Enviar nota">${ICONOS.send}</button>
        </div>
      </section>`;
  }

  /** Sección «Privado (solo yo)» dentro de la edición de un calendario. */
  function htmlPrivacidadCal(c, edit) {
    if (!Store.puedeSerPrivado(c.id)) return '';
    const pareja = perfilPareja();
    if (Store.esPrivadoMio(c.id)) {
      if (Store.estaBloqueado(c.id)) return '';
      return `
        <div class="priv-box is-on">
          <p class="priv-title">${ICONOS.lock}<span>Privado · solo tú lo ves</span></p>
          <p class="priv-sub">${esc(pareja)} no ve este calendario. En la hoja de Google sus títulos, lugares y notas van cifrados con tu frase.</p>
          <button type="button" class="btn-block" data-action="cal-make-shared" data-cal-id="${esc(c.id)}">Volver a compartir con ${esc(pareja)}</button>
        </div>`;
    }
    if (!Store.cifradoDisponible()) return '';
    if (!edit.privAbierto) {
      return `<button type="button" class="btn-block" data-action="cal-priv-open">${ICONOS.lock}<span>Hacer privado (solo yo)</span></button>`;
    }
    return `
      <div class="priv-box">
        <p class="priv-title">${ICONOS.lock}<span>Hacer privado</span></p>
        <p class="priv-sub">${esc(pareja)} dejará de ver este calendario y sus eventos. Elige una frase: con ella se cifran en tu teléfono antes de subir a la hoja. Si cambias de teléfono te la pediremos.</p>
        <label class="visually-hidden" for="priv-pass">Frase</label>
        <input type="password" id="priv-pass" class="field-input" autocomplete="new-password" placeholder="Frase (mínimo 8 caracteres)">
        <label class="visually-hidden" for="priv-pass2">Repite la frase</label>
        <input type="password" id="priv-pass2" class="field-input" autocomplete="new-password" placeholder="Repite la frase">
        <p class="priv-warn">Guárdala en tu gestor de contraseñas: si la olvidas, nadie puede leer estos eventos desde la hoja.</p>
        <div class="btn-row-2">
          <button type="button" class="btn-block" data-action="cal-priv-close">Cancelar</button>
          <button type="button" class="btn-block primary-white" data-action="cal-make-private" data-cal-id="${esc(c.id)}">Hacer privado</button>
        </div>
      </div>`;
  }

  /** Entrada a «Pareja y sincronización», con el estado a la vista. */
  function htmlFilaSync() {
    const info = Store.obtenerInfoEstado();
    return `
      <button type="button" class="sync-row" id="sync-row" data-sync="${info.codigo}" data-action="open-sync">
        ${htmlAvatar('ambos', 28)}
        <span class="sync-row-txt"><b>Pareja y sincronización</b><small><i class="sync-dot"></i>${esc(info.titulo)}</small></span>
        ${ICONOS.chevRight}
      </button>`;
  }

  /* --- 3. Calendarios y Filtros (con palomitas por color) --- */
  function pintarSheetCalendarios(header, body) {
    const cals = Store.calendariosActivos();
    const visibles = Store.calendariosVisiblesSet();
    const edit = UI.calEdit;
    const todosVisibles = visibles.size === cals.length;
    // Agrupados por persona: Juntos · Arturo · Mariana · Compartidos y otros
    const grupos = [
      { titulo: 'Juntos', icono: htmlAvatar('ambos', 20), cals: cals.filter(c => c.id === 'novios') },
      { titulo: perfilYo() === 'Arturo' ? 'Arturo (tú)' : 'Arturo', icono: htmlAvatar('Arturo', 20), cals: cals.filter(c => c.id === 'arturo') },
      { titulo: perfilYo() === 'Mariana' ? 'Mariana (tú)' : 'Mariana', icono: htmlAvatar('Mariana', 20), cals: cals.filter(c => c.id === 'mariana') },
      { titulo: 'Compartidos y otros', icono: '', cals: cals.filter(c => ['novios', 'arturo', 'mariana'].indexOf(c.id) < 0) }
    ].filter(g => g.cals.length);

    // Eventos de cada calendario en el mes que se está viendo
    const ultimo = D.diasEnMes(UI.anio, UI.mes);
    const conteo = new Map();
    const vistosCont = new Set();
    expandirVista(null, `${UI.anio}-${D.pad2(UI.mes + 1)}-01`, `${UI.anio}-${D.pad2(UI.mes + 1)}-${D.pad2(ultimo)}`).forEach(it => {
      const k = `${it.eventoId}::${it.fechaOcurrencia}`;
      if (vistosCont.has(k)) return;
      vistosCont.add(k);
      conteo.set(it.calendarioId, (conteo.get(it.calendarioId) || 0) + 1);
    });
    const mesCorto = D.MESES_CORTOS[UI.mes].toLowerCase();

    const info = Store.obtenerInfoEstado();
    const sinRed = typeof navigator !== 'undefined' && navigator.onLine === false;
    const bannerRed = (sinRed || info.codigo === 'err') ? `
      <div class="offline-banner">
        ${ICONOS.wifiOff}
        <span><b>${sinRed ? 'Sin conexión' : 'No se pudo sincronizar'}</b><small>${esc(sinRed ? 'Tus cambios se guardan aquí y se suben al volver.' : info.detalle)}</small></span>
        <button type="button" data-action="sync-now">Reintentar</button>
      </div>` : '';

    header.innerHTML = `
      <span style="min-width:68px"></span>
      <h2 class="sheet-header-title" id="sheet-title">Calendarios</h2>
      <button type="button" class="sheet-btn-primary" data-action="close-sheet">Listo</button>
    `;

    const renderFilaCal = c => {
      const activo = visibles.has(c.id);
      const sub = subtituloCompartido(c);
      const color = colorCal(c);
      if (edit && edit.id === c.id) {
        const esBase = Store.esCalendarioBase(c.id);
        return `
          <div class="field-stack cal-edit-box">
            <label for="edit-cal-name">Editar calendario</label>
            <input type="text" id="edit-cal-name" class="field-input" value="${esc(edit.nombre)}" maxlength="40">
            <div class="color-swatches">
              ${PALETA_CALENDARIOS.map(col => `
                <button type="button" class="color-swatch ${edit.color === col ? 'active' : ''}" style="background:${col}" data-action="pick-edit-cal-color" data-color="${col}" aria-label="Color ${col}"></button>
              `).join('')}
            </div>
            <div class="btn-row-2" style="margin-top:6px">
              <button type="button" class="btn-block" data-action="cancel-edit-cal">Cancelar</button>
              <button type="button" class="btn-block primary-white" data-action="save-edit-cal">Guardar</button>
            </div>
            ${htmlPrivacidadCal(c, edit)}
            ${!esBase ? `<button type="button" class="btn-block danger" style="margin-top:6px" data-action="delete-cal" data-cal-id="${esc(c.id)}">${ICONOS.trash}<span>Eliminar calendario</span></button>` : ''}
          </div>
        `;
      }
      return `
        <div class="cal-filter-wrap">
        <button type="button" class="cal-filter-row" style="--cal:${color}" data-action="toggle-calendar" data-cal-id="${esc(c.id)}" role="checkbox" aria-checked="${activo}">
          <div class="cal-filter-left">
            <span class="cal-filter-dot" style="background:${color}"></span>
            <div>
              <p class="cal-filter-name">${esc(c.nombre)}</p>
              ${sub ? `<p class="cal-filter-sub ${Store.esPrivadoMio(c.id) ? 'is-private' : ''}">${(Store.esPrivadoMio(c.id) ? ICONOS.lock : ICONOS.users).replace('<svg ', '<svg width="13" height="13" ')}<span>${esc(sub)}</span></p>` : ''}
            </div>
          </div>
          <span class="cal-count tabular">${conteo.get(c.id) ? `${conteo.get(c.id)} en ${mesCorto}` : ''}</span>
          <span class="check-circle ${activo ? 'checked' : ''}">
            ${activo ? ICONOS.check : ''}
          </span>
        </button>
        ${c.id !== 'festivos_mx' ? `<button type="button" class="icon-btn cal-edit-btn" data-action="edit-cal" data-cal-id="${esc(c.id)}" aria-label="Editar ${esc(c.nombre)}">${ICONOS.pencil}</button>` : '<span class="cal-edit-btn cal-edit-spacer" aria-hidden="true"></span>'}
        </div>
      `;
    };

    // Calendarios sin eventos este mes (fuera de los de la pareja) se pliegan en una fila
    const plegados = Store.P.calsPlegados !== false;
    const esRaro = c => ['novios', 'arturo', 'mariana'].indexOf(c.id) < 0 && !conteo.get(c.id) &&
      !(edit && edit.id === c.id) && !Store.estaBloqueado(c.id);
    const renderGrupo = g => {
      const raros = g.cals.filter(esRaro);
      if (raros.length < 2) return g.cals.map(renderFilaCal).join('');
      const frecuentes = g.cals.filter(c => !esRaro(c));
      const ocultosRaros = raros.filter(c => !visibles.has(c.id)).length;
      return `
        ${frecuentes.map(renderFilaCal).join('')}
        <button type="button" class="cal-fold-row ${plegados ? '' : 'open'}" data-action="toggle-cal-fold" aria-expanded="${!plegados}">
          <span class="cal-fold-dots">${raros.slice(0, 4).map(c => `<i style="background:${colorCal(c)}"></i>`).join('')}</span>
          <span class="cal-fold-text"><b>${raros.length} sin eventos en ${esc(mesCorto)}</b><small>${esc(raros.map(c => c.nombre).join(' · '))}${ocultosRaros ? ` · ${ocultosRaros} ${ocultosRaros === 1 ? 'oculto' : 'ocultos'}` : ''}</small></span>
          <span class="cal-fold-chevron">${ICONOS.chevronDown}</span>
        </button>
        ${plegados ? '' : raros.map(renderFilaCal).join('')}`;
    };

    const bloqueados = cals.filter(c => Store.estaBloqueado(c.id));
    const bannerBloqueo = bloqueados.map(c => `
      <div class="unlock-card" style="--cal:${colorCal(c)}">
        <p class="unlock-title">${ICONOS.lock}<span>«${esc(c.nombre)}» es privado y está bloqueado aquí</span></p>
        <p class="unlock-sub">Escribe la frase que usaste al hacerlo privado para leer sus eventos en este teléfono.</p>
        <div class="unlock-row">
          <label class="visually-hidden" for="unlock-pass-${esc(c.id)}">Frase de ${esc(c.nombre)}</label>
          <input type="password" id="unlock-pass-${esc(c.id)}" class="field-input" autocomplete="current-password" placeholder="Tu frase">
          <button type="button" class="btn-block primary-white" data-action="cal-unlock" data-cal-id="${esc(c.id)}">Abrir</button>
        </div>
      </div>`).join('');

    body.innerHTML = `
      ${bannerRed}
      ${htmlFilaSync()}
      ${bannerBloqueo}
      ${grupos.map(g => `
        <section>
          <p class="section-caption cal-group-caption">${g.icono}<span>${esc(g.titulo)}</span></p>
          <div class="card-group">${renderGrupo(g)}</div>
        </section>`).join('')}

      ${cals.some(c => c.id === 'finanzas') ? `<button type="button" class="btn-block" data-action="open-finanzas">${ICONOS.card}<span>Ver pagos del mes</span></button>` : ''}

      <div style="display:flex;align-items:center;justify-content:space-between;padding:0 4px;">
        <span class="tabular" style="font-size:13px;color:var(--muted)">
          ${visibles.size} de ${cals.length} calendarios visibles
        </span>
        <button type="button" style="font-size:13.5px;font-weight:600;color:var(--red)" data-action="toggle-all-calendars" data-show="${todosVisibles ? '0' : '1'}">
          ${todosVisibles ? 'Ocultar todos' : 'Mostrar todos'}
        </button>
      </div>

      ${UI.nuevoCalAbierto ? `
        <div class="card-group">
          <div class="field-stack">
            <label for="new-cal-name">Nuevo calendario compartido</label>
            <input type="text" id="new-cal-name" class="field-input" placeholder="Ej. Viajes, Boda, Hogar…" value="${esc(UI.nuevoCalNombre)}" maxlength="40">
            <div class="color-swatches">
              ${PALETA_CALENDARIOS.map(col => `
                <button type="button" class="color-swatch ${UI.nuevoCalColor === col ? 'active' : ''}" style="background:${col}" data-action="pick-cal-color" data-color="${col}" aria-label="Color ${col}"></button>
              `).join('')}
            </div>
            <div class="btn-row-2" style="margin-top:6px">
              <button type="button" class="btn-block" data-action="cancel-new-cal">Cancelar</button>
              <button type="button" class="btn-block primary-white" data-action="create-new-cal">Crear</button>
            </div>
          </div>
        </div>
      ` : `
        <button type="button" class="btn-block" data-action="open-new-cal">
          + Agregar calendario
        </button>
      `}
    `;
  }

  /* --- 4. Buscador Global --- */
  function pintarSheetBuscar(header, body) {
    header.innerHTML = `
      <span style="min-width:68px"></span>
      <h2 class="sheet-header-title" id="sheet-title">Buscar</h2>
      <button type="button" class="sheet-btn-primary" data-action="close-sheet">Listo</button>
    `;

    body.innerHTML = `
      <div class="search-box-wrap">
        ${ICONOS.search}
        <input type="search" class="inline-input" id="search-global-input" placeholder="Evento, pago, cumpleaños, lugar…" value="${esc(UI.busquedaQ)}" autocomplete="off">
      </div>
      <div id="search-results-container">${htmlResultadosBusqueda()}</div>
    `;
  }

  function htmlResultadosBusqueda() {
    const q = D.normalizarTextoBusqueda(UI.busquedaQ.trim());
    const hoy = D.hoyYmd();

    if (!q) {
      return '<div class="empty-day-box">Busca por título, calendario, invitado, ubicación o notas en toda la agenda.</div>';
    }

    const desde = `${UI.anio - 1}-01-01`;
    const hasta = `${UI.anio + 1}-12-31`;
    const instancias = D.expandirEventosEnRango(Store.eventosVisibles(), null, desde, hasta);

    const vistos = new Set();
    const coincidencias = instancias.filter(it => {
      // Un evento de varios días aparece una sola vez (en el día en que empieza)
      const clave = `${it.eventoId}::${it.fechaOcurrencia}`;
      if (vistos.has(clave)) return false;
      vistos.add(clave);
      const cal = obtenerCalendario(it.calendarioId);
      const bolsa = D.normalizarTextoBusqueda(
        `${it.titulo} ${it.ubicacion} ${it.invitados} ${it.notas} ${cal.nombre}`
      );
      return bolsa.includes(q);
    });

    if (!coincidencias.length) {
      return `<div class="empty-day-box">Sin coincidencias para «${esc(UI.busquedaQ.trim())}».</div>`;
    }

    const proximos = coincidencias.filter(x => x.fecha >= hoy).slice(0, 35);
    const pasados = coincidencias.filter(x => x.fecha < hoy).reverse().slice(0, 20);

    const renderItem = ev => `
      <div class="agenda-row-card tabular" style="${varsColorCalendario(ev.calendarioId)}">
        <span class="agenda-color-bar"></span>
        <div class="agenda-row-main" role="button" tabindex="0" data-action="jump-search-result" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
          <p class="agenda-row-title">${esc(ev.titulo)}</p>
          <p class="agenda-row-sub">${esc(D.formatearFechaCortaChip(ev.fecha))} · ${esc(ev.todoElDiaEvento ? 'Todo el día' : ev.inicioHora)} · ${esc(obtenerCalendario(ev.calendarioId).nombre)}</p>
        </div>
      </div>
    `;

    return `
      ${proximos.length ? `<p class="section-caption">Próximos (${proximos.length})</p><div class="agenda-card-list" style="margin-bottom:14px">${proximos.map(renderItem).join('')}</div>` : ''}
      ${pasados.length ? `<p class="section-caption">Anteriores (${pasados.length})</p><div class="agenda-card-list">${pasados.map(renderItem).join('')}</div>` : ''}
    `;
  }


  /* --- 6. Bandeja: propuestas entre los dos --- */
  function pintarSheetBandeja(header, body) {
    const yo = perfilYo();
    const pareja = perfilPareja();
    const nuevas = propuestasParaMi();
    const enviadas = propuestasActivas()
      .filter(e => e.propuesta === 'pendiente' && e.propuesta_para === pareja)
      .sort((a, b) => (a.inicio_fecha < b.inicio_fecha ? -1 : 1));
    const respondidas = propuestasActivas()
      .filter(e => e.propuesta !== 'pendiente')
      .sort((a, b) => (a.actualizado_en > b.actualizado_en ? -1 : 1))
      .slice(0, 20);
    const tab = UI.bandejaTab;

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">Bandeja</h2>
      <span style="min-width:68px"></span>
    `;

    const pestaña = (id, lbl, n) => `
      <button type="button" class="seg-btn ${tab === id ? 'active' : ''}" role="tab" aria-selected="${tab === id}" data-action="inbox-tab" data-tab="${id}">
        ${esc(lbl)}${n ? ` <span class="seg-count tabular">${n}</span>` : ''}
      </button>`;

    const horario = e => e.todo_el_dia ? 'Todo el día' : `${e.inicio_hora}${e.fin_hora ? ' – ' + e.fin_hora : ''}`;
    const tarjeta = (e, conAcciones) => {
      const autor = e.creado_por || (e.propuesta_para === yo ? pareja : yo);
      const inst = expandirVista(null, e.inicio_fecha, e.inicio_fecha).find(x => x.eventoId === e.id);
      const estado = e.propuesta === 'aceptada' ? 'Aceptada' : e.propuesta === 'rechazada' ? 'Rechazada' : (e.propuesta_para === yo ? '' : `Esperando a ${e.propuesta_para}`);
      return `
        <article class="proposal-card" style="--cal:${obtenerCalendario(e.calendario_id).color}">
          <p class="proposal-from">${htmlAvatar(PERSONAS.indexOf(autor) >= 0 ? autor : pareja, 26)}<span><b>${esc(autor)}</b> ${e.propuesta_para === yo ? 'te propone' : `le propuso a ${esc(e.propuesta_para)}`}</span>
            ${estado ? `<em class="proposal-tag ${e.propuesta}">${esc(estado)}</em>` : ''}</p>
          <button type="button" class="proposal-main" data-action="open-detail" data-event-id="${esc(e.id)}" data-date="${e.inicio_fecha}">
            <span class="proposal-title">${esc(e.titulo)}</span>
            <span class="proposal-when tabular">${esc(D.formatearFechaLarga(e.inicio_fecha))} · ${esc(horario(e))}</span>
          </button>
          ${conAcciones && inst ? htmlConflictos(inst) : ''}
          ${conAcciones ? `
            <div class="proposal-actions">
              <button type="button" class="btn-block accept" data-action="proposal-accept" data-event-id="${esc(e.id)}">Aceptar</button>
              <button type="button" class="btn-block" data-action="proposal-reschedule" data-event-id="${esc(e.id)}">Otra fecha</button>
              <button type="button" class="btn-block icon-only" data-action="proposal-reject" data-event-id="${esc(e.id)}" aria-label="Rechazar">${ICONOS.close}</button>
            </div>` : ''}
        </article>`;
    };

    let contenido = '';
    if (tab === 'nuevas') contenido = nuevas.map(e => tarjeta(e, true)).join('');
    else if (tab === 'enviadas') contenido = enviadas.map(e => tarjeta(e, false)).join('');
    else contenido = respondidas.map(e => tarjeta(e, false)).join('');

    // Estado vacío útil: próximos días en que los dos están libres
    const hoy = D.hoyYmd();
    const libres = hayPlanesCapturados() ? diasLibresParaDos(D.sumarDias(hoy, 1), D.sumarDias(hoy, 45)).slice(0, 3) : [];
    const vacio = `
      <div class="inbox-empty">
        <span class="inbox-empty-ico" style="color:${colorJuntos()}">${ICONOS.heart}</span>
        <p class="inbox-empty-title">${tab === 'nuevas' ? 'Nada pendiente' : tab === 'enviadas' ? 'No has enviado propuestas' : 'Sin respuestas todavía'}</p>
        <p class="inbox-empty-sub">${libres.length ? 'Sus próximos días libres los dos. Toca uno para proponer un plan.' : 'Toca + para proponer un plan.'}</p>
      </div>
      ${libres.length ? `
        <div class="free-days">
          ${libres.map(f => {
            const d = D.parseYmd(f);
            return `<button type="button" class="free-day" style="--cal:${colorJuntos()}" data-action="propose-on" data-date="${f}">
              <span>${D.DIAS_CORTOS[D.indiceLunes(d)]}</span><b class="tabular">${d.getDate()}</b><small>${D.MESES_CORTOS[d.getMonth()]}</small></button>`;
          }).join('')}
        </div>` : ''}`;

    body.innerHTML = `
      <div class="segmented inbox-tabs" role="tablist" aria-label="Propuestas">
        ${pestaña('nuevas', 'Para ti', nuevas.length)}
        ${pestaña('enviadas', 'Enviadas', enviadas.length)}
        ${pestaña('respondidas', 'Respondidas', 0)}
      </div>
      ${contenido || vacio}
      <button type="button" class="btn-block primary-white" data-action="propose-on" data-date="${UI.fechaSel >= hoy ? UI.fechaSel : hoy}">Proponer un plan</button>
    `;
  }

  /* --- 7. Finanzas del mes: cortes y pagos en una sola lista --- */
  function pintarSheetFinanzas(header, body) {
    const sh = UI.sheet;
    const anio = sh.anio;
    const mes = sh.mes;
    const hoy = D.hoyYmd();
    const desde = `${anio}-${D.pad2(mes + 1)}-01`;
    const hasta = `${anio}-${D.pad2(mes + 1)}-${D.pad2(D.diasEnMes(anio, mes))}`;
    const vistos = new Set();
    const items = expandirVista(null, desde, hasta).filter(it => {
      if (it.calendarioId !== 'finanzas') return false;
      const k = `${it.eventoId}::${it.fechaOcurrencia}`;
      if (vistos.has(k)) return false;
      vistos.add(k);
      return true;
    });
    const hechos = items.filter(it => it.completado);
    const pendientes = items.filter(it => !it.completado);
    const finSemana = D.sumarDias(hoy, 7);
    const grupos = [
      ['Atrasados', pendientes.filter(it => it.fecha < hoy)],
      ['Hoy', pendientes.filter(it => it.fecha === hoy)],
      ['Próximos 7 días', pendientes.filter(it => it.fecha > hoy && it.fecha <= finSemana)],
      ['Más adelante', pendientes.filter(it => it.fecha > finSemana)],
      ['Hechos', hechos]
    ].filter(g => g[1].length);
    const siguiente = pendientes.find(it => it.fecha >= hoy) || pendientes[0];
    const color = obtenerCalendario('finanzas').color;
    const pct = items.length ? Math.round((hechos.length / items.length) * 100) : 0;

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">Finanzas</h2>
      ${Store.esPrivadoMio('finanzas') ? `<span class="private-chip">${ICONOS.lock}<span>Solo tú</span></span>` : '<span style="min-width:68px"></span>'}
    `;

    const fila = it => {
      const d = D.parseYmd(it.fecha);
      const nota = String(it.notas || '').split('\n')[0].trim();
      const atrasado = !it.completado && it.fecha < hoy;
      return `
        <div class="fin-row ${it.completado ? 'done' : ''}">
          <span class="fin-date tabular ${atrasado ? 'late' : ''}"><small>${D.DIAS_CORTOS[D.indiceLunes(d)]}</small><b>${d.getDate()}</b></span>
          <button type="button" class="fin-main" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}">
            <span class="fin-title">${esc(it.titulo)}</span>
            <span class="fin-sub">${esc(nota || (it.completado ? 'Hecho' : textoRelativoDias(it.fecha)))}</span>
          </button>
          <button type="button" class="check-circle ${it.completado ? 'checked' : ''}" style="--cal:${color}" data-action="toggle-complete-fin" data-event-id="${esc(it.eventoId)}" data-occ="${it.fechaOcurrencia}" aria-label="${it.completado ? 'Marcar como pendiente' : 'Marcar como pagado'}" aria-pressed="${it.completado}">
            ${it.completado ? ICONOS.check : ''}
          </button>
        </div>`;
    };

    body.innerHTML = `
      <div class="fin-month-nav">
        <button type="button" class="nav-step-btn" data-action="step-fin-month" data-delta="-1" aria-label="Mes anterior">${ICONOS.chevLeft}</button>
        <h3>${D.MESES[mes]} ${anio}</h3>
        <button type="button" class="nav-step-btn" data-action="step-fin-month" data-delta="1" aria-label="Mes siguiente">${ICONOS.chevRight}</button>
      </div>
      <div class="fin-summary" style="--cal:${color}">
        <div class="fin-summary-top"><b class="tabular">${hechos.length} de ${items.length} listos</b><span>${pendientes.length} pendientes</span></div>
        <div class="fin-bar"><i style="width:${pct}%"></i></div>
        ${siguiente ? `<p>Siguiente: <b>${esc(siguiente.titulo)}</b> · ${esc(fechaCorta(siguiente.fecha))} (${esc(textoRelativoDias(siguiente.fecha))})</p>` : '<p>Todo al día este mes.</p>'}
      </div>
      ${grupos.length ? grupos.map(([titulo, lista]) => `
        <section>
          <p class="section-caption">${esc(titulo)}</p>
          <div class="card-group">${lista.map(fila).join('')}</div>
        </section>`).join('') : `<div class="empty-day-box">No hay cortes ni pagos en ${D.MESES[mes].toLowerCase()}. Créalos en el calendario «${esc(obtenerCalendario('finanzas').nombre)}».</div>`}
    `;
  }

  /* --- 5. Sincronización Oculta en Google Sheets + Pareja (Código y QR) --- */
  function pintarSheetSync(header, body) {
    const info = Store.obtenerInfoEstado();
    const conectado = !!(Store.S.conn.url && Store.S.conn.clave);
    const perfilActual = Store.P.perfil || 'Arturo';
    const perfilPareja = perfilActual === 'Arturo' ? 'Mariana' : 'Arturo';

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="open-calendars">Calendarios</button>
      <h2 class="sheet-header-title" id="sheet-title">Pareja y Nube</h2>
      <button type="button" class="sheet-btn-primary" data-action="close-sheet">Listo</button>
    `;

    let qrHTML = '';
    let codigoCorto = '';
    if (conectado) {
      codigoCorto = AG.qr.codificarCodigoPareja(Store.S.conn.url, Store.S.conn.clave, perfilPareja);
      const enlacePareja = AG.qr.construirEnlacePareja(Store.S.conn.url, Store.S.conn.clave, perfilPareja);
      try {
        qrHTML = AG.qr.generarQRSVG(enlacePareja, 3);
      } catch (_) {
        qrHTML = '';
      }
    }

    const avisoSafariPWA = esIOS() && !esStandalonePWA() ? `
      <div class="card-group" style="border-color:rgba(255,59,48,0.35)">
        <div class="field-stack">
          <label style="color:#ffb4aa">Instálala como App en tu iPhone</label>
          <p style="margin:0;font-size:13px;color:var(--text-soft);line-height:1.45">
            En Safari toca <b>Compartir</b> → <b>Agregar a pantalla de inicio</b>. Si ya vinculaste aquí, toca <b>Copiar código</b> abajo para pegarlo en un toque al abrir el ícono negro.
          </p>
        </div>
      </div>
    ` : '';

    const avisosSoportados = 'Notification' in global;
    const avisosActivos = avisosSoportados && Notification.permission === 'granted' && Store.P.avisosLocales;

    body.innerHTML = `
      ${avisoSafariPWA}

      <section>
        <p class="section-caption">¿Quién usa este teléfono?</p>
        <div class="form-segmented" role="radiogroup" aria-label="Perfil activo">
          <button type="button" class="form-seg-btn ${perfilActual === 'Arturo' ? 'active' : ''}" data-action="set-profile" data-profile="Arturo">
            <span class="cal-dot-inline" style="background:#38BDF8;display:inline-block;margin-right:6px"></span>Arturo
          </button>
          <button type="button" class="form-seg-btn ${perfilActual === 'Mariana' ? 'active' : ''}" data-action="set-profile" data-profile="Mariana">
            <span class="cal-dot-inline" style="background:#A78BFA;display:inline-block;margin-right:6px"></span>Mariana
          </button>
        </div>
      </section>

      <div class="card-group">
        <div class="card-row">
          <div>
            <p style="margin:0;font-weight:600;font-size:15px">${esc(info.titulo)}</p>
            <p style="margin:3px 0 0;font-size:12.5px;color:var(--muted)">${esc(info.detalle)}</p>
          </div>
          ${conectado ? `
            <button type="button" class="open-day-link" data-action="sync-now">
              Actualizar
            </button>
          ` : ''}
        </div>
      </div>

      ${conectado ? `
        <section>
          <p class="section-caption">Compartir con ${esc(perfilPareja)} (QR o Código)</p>
          <div class="qr-box">
            ${qrHTML ? `<div class="qr-svg-frame">${qrHTML}</div>` : ''}
            <p style="margin:0;font-size:13px;color:var(--text-soft);max-width:300px">
              Escanea este QR con la cámara del otro iPhone o comparte el código de vinculación.
              Contiene la clave de la agenda: trátalo como una contraseña y compártelo solo con tu pareja.
            </p>
            <div class="code-mono-box">${esc(codigoCorto)}</div>
            <div class="btn-row-2" style="width:100%">
              <button type="button" class="btn-block primary-white" data-action="copy-pair-code">
                ${ICONOS.copy}<span>Copiar código</span>
              </button>
              <button type="button" class="btn-block" data-action="share-pair-link">
                ${ICONOS.share}<span>Enviar link</span>
              </button>
            </div>
          </div>
        </section>
      ` : ''}

      <section>
        <p class="section-caption">Vincular con código de pareja (AG-...)</p>
        <div class="card-group">
          <div class="field-stack">
            <input type="text" id="pair-code-input" class="field-input" placeholder="Pega aquí el código AG-… o enlace" value="${esc(UI.codigoPegado)}" autocomplete="off" autocapitalize="off" spellcheck="false">
            <div class="btn-row-2" style="margin-top:4px">
              <button type="button" class="btn-block" data-action="paste-clipboard-code">Pegar código</button>
              <button type="button" class="btn-block primary-white" data-action="apply-pair-code">Vincular ahora</button>
            </div>
          </div>
        </div>
      </section>

      <section>
        <p class="section-caption">Conexión directa con Google Sheets (Apps Script)</p>
        <div class="card-group">
          <div class="field-stack">
            <label for="cfg-gas-url">URL de la aplicación web (/exec)</label>
            <input type="url" id="cfg-gas-url" class="field-input" placeholder="https://script.google.com/…/exec" value="${esc(Store.S.conn.url)}" autocomplete="off" autocapitalize="off" spellcheck="false">
          </div>
          <div class="field-stack">
            <label for="cfg-gas-key">Clave secreta (CLAVE_ACCESO en Code.gs)</label>
            <input type="password" id="cfg-gas-key" class="field-input" placeholder="Mínimo 12 caracteres" value="${esc(Store.S.conn.clave)}" autocomplete="off">
            <button type="button" class="btn-block primary-white" style="margin-top:8px" data-action="save-manual-conn">
              Guardar y probar conexión
            </button>
            ${conectado ? `<button type="button" class="btn-block danger" style="margin-top:6px" data-action="disconnect-sheet">Desvincular en este dispositivo</button>` : ''}
          </div>
        </div>
      </section>

      <section>
        <p class="section-caption">Avisos en este iPhone</p>
        <div class="card-group">
          <div class="card-row">
            <div>
              <p style="margin:0;font-size:14.5px">Notificaciones de eventos</p>
              <p style="margin:2px 0 0;font-size:12px;color:var(--muted)">
                ${avisosSoportados
                  ? 'Solo suenan mientras la app está abierta o en segundo plano reciente. Si la cierras, iOS no la deja avisar.'
                  : 'Abre desde Pantalla de Inicio en iOS 16.4+ para activarlas'}
              </p>
            </div>
            <button type="button" class="ios-switch ${avisosActivos ? 'on' : ''}" role="switch" aria-checked="${avisosActivos}" data-action="toggle-local-notifications">
              <span class="ios-switch-knob"></span>
            </button>
          </div>
        </div>
      </section>

      ${Store.cambiosVisibles().length ? `
        <section>
          <p class="section-caption">Últimos cambios registrados en Google Sheets</p>
          <div class="card-group">
            ${Store.cambiosVisibles().slice(0, 8).map(ch => `
              <div class="card-row">
                <div style="min-width:0">
                  <p style="margin:0;font-size:13.5px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(ch.titulo || ch.entidad_id)}</p>
                  <p style="margin:2px 0 0;font-size:11.5px;color:var(--muted)">${esc(ch.autor || 'Pareja')} · ${esc(ch.accion || 'cambio')}</p>
                </div>
                <span class="tabular" style="font-size:11px;color:var(--muted)">${ch.fecha_hora ? new Date(ch.fecha_hora).toLocaleDateString('es-MX', { day: '2-digit', month: 'short' }) : ''}</span>
              </div>
            `).join('')}
          </div>
        </section>
      ` : ''}
    `;
  }

  /* =========================================================================
     Avisos Locales del Dispositivo
     ========================================================================= */
  /**
   * Revisa cada 30 s (y al volver a la app) qué avisos ya tocaban y los muestra una sola vez.
   * Una web en iPhone no puede programar notificaciones con la app cerrada; esto cubre
   * la app abierta, la vuelta tras una suspensión (hasta 15 min de atraso) y el cambio de día.
   */
  function revisarAvisosLocales() {
    if (!Store.P.avisosLocales || !('Notification' in global) || Notification.permission !== 'granted') return;

    let estado = null;
    try { estado = JSON.parse(localStorage.getItem(LS_AVISOS) || 'null'); } catch (_) {}
    estado = estado && typeof estado === 'object' ? estado : {};
    const enviados = estado.enviados && typeof estado.enviados === 'object' ? estado.enviados : {};

    const ahoraMs = Date.now();
    const desdeMs = Math.max(Number(estado.ultimaRevision) || ahoraMs - 60000, ahoraMs - 15 * 60000);
    const hoy = D.hoyYmd();
    // Incluye mañana y pasado para los avisos de «1 día antes»
    const evs = expandirVista(Store.filtroVisibilidad(), D.sumarDias(hoy, -1), D.sumarDias(hoy, 2));

    evs.forEach(ev => {
      if (ev.completado || ev.avisos === 'sin' || ev.esFestivoAuto) return;
      if (ev.fecha !== ev.fechaOcurrencia) return; // solo el día en que empieza
      const minAntes = parseInt(ev.avisos, 10);
      if (isNaN(minAntes)) return;
      const baseDt = D.parseYmd(ev.fecha);
      const hm = ev.todoElDiaEvento ? 9 * 60 : D.hmAMinutos(ev.inicioHora || '09:00');
      const eventoMs = new Date(baseDt.getFullYear(), baseDt.getMonth(), baseDt.getDate(), Math.floor(hm / 60), hm % 60, 0).getTime();
      const disparoMs = eventoMs - minAntes * 60000;
      const clave = `${ev.eventoId}::${ev.fechaOcurrencia}::${minAntes}`;
      if (disparoMs > desdeMs && disparoMs <= ahoraMs && !enviados[clave]) {
        enviados[clave] = ahoraMs;
        dispararNotificacion(ev.titulo, `${ev.todoElDiaEvento ? 'Todo el día' : ev.inicioHora} · ${obtenerCalendario(ev.calendarioId).nombre}`);
      }
    });

    // Limpia registros de hace más de 3 días
    Object.keys(enviados).forEach(k => {
      if (ahoraMs - enviados[k] > 3 * 86400000) delete enviados[k];
    });
    try {
      localStorage.setItem(LS_AVISOS, JSON.stringify({ ultimaRevision: ahoraMs, enviados }));
    } catch (_) {}
  }

  /** Cada 30 s: mueve la línea roja, detecta el cambio de día y revisa avisos. */
  function tickReloj() {
    const hoy = D.hoyYmd();
    if (hoy !== ultimoHoy) {
      ultimoHoy = hoy;
      // Cambió el día (medianoche o la app volvió de una suspensión): redibujar el resaltado de «hoy»
      renderTodo(false);
    } else {
      const el = document.getElementById('now-time-line');
      if (el) el.style.top = `${Math.round((D.ahoraMinutos() / 60) * 64 * 10) / 10}px`;
      revisarAvisosLocales();
    }
  }

  async function dispararNotificacion(titulo, cuerpo) {
    try {
      if ('serviceWorker' in navigator) {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && reg.showNotification) {
          await reg.showNotification(titulo, { body: cuerpo, icon: 'icon-180.png', badge: 'icon-180.png' });
          return;
        }
      }
      new Notification(titulo, { body: cuerpo, icon: 'icon-180.png' });
    } catch (_) {}
  }

  /* =========================================================================
     Delegación de Eventos, Gestos Swipe y Atajos URL
     ========================================================================= */
  function cambiarFechaSeleccionada(nuevaFechaYmd) {
    UI.fechaSel = nuevaFechaYmd;
    const d = D.parseYmd(nuevaFechaYmd);
    UI.anio = d.getFullYear();
    UI.mes = d.getMonth();
  }

  function transicionPorDelta(delta) {
    return delta > 0 ? 'slide-left' : delta < 0 ? 'slide-right' : 'fade';
  }

  function pasoTemporal(dir) {
    if (!dir) return;
    const anim = transicionPorDelta(dir);
    if (UI.nivel === 'anio') {
      UI.anio += dir;
      renderTodo(false, anim);
    } else if (UI.nivel === 'mes') {
      desplazarseMes(dir);
    } else if (UI.nivel === 'semana') {
      cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, 7 * dir));
      renderTodo(false, anim);
    } else if (UI.nivel === 'dia') {
      cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, dir));
      renderTodo(false, anim);
    }
  }

  function irAHoy() {
    const hoy = D.hoyYmd();
    const fechaPrevia = UI.fechaSel;
    const yaEstabaEnHoy = UI.fechaSel === hoy &&
      UI.anio === parseInt(hoy.slice(0, 4), 10) &&
      UI.mes === parseInt(hoy.slice(5, 7), 10) - 1;

    cambiarFechaSeleccionada(hoy);

    if (UI.nivel === 'anio' && yaEstabaEnHoy) {
      UI.nivel = 'mes';
      renderTodo(false, 'zoom-in');
    } else if (UI.nivel === 'mes' && yaEstabaEnHoy) {
      UI.nivel = 'dia';
      renderTodo('instant', 'zoom-in');
    } else if (UI.nivel === 'dia' && yaEstabaEnHoy) {
      centrarScrollDia(true);
    } else {
      const anim = hoy > fechaPrevia ? 'slide-left' : hoy < fechaPrevia ? 'slide-right' : 'fade';
      renderTodo(UI.nivel === 'dia' ? 'smooth' : false, anim);
      if (UI.nivel === 'mes' && Store.P.modoMes === 'lista') {
        const ancla = document.getElementById('list-today-anchor');
        if (ancla) ancla.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function desplazarseMes(delta) {
    if (!delta) return;
    const dt = new Date(UI.anio, UI.mes + delta, 1);
    UI.anio = dt.getFullYear();
    UI.mes = dt.getMonth();
    const hoy = D.hoyYmd();
    if (UI.anio === parseInt(hoy.slice(0, 4), 10) && UI.mes === parseInt(hoy.slice(5, 7), 10) - 1) {
      UI.fechaSel = hoy;
    } else {
      UI.fechaSel = `${UI.anio}-${D.pad2(UI.mes + 1)}-01`;
    }
    renderTodo(false, transicionPorDelta(delta));
  }

  /**
   * Pregunta qué hacer con los datos de este teléfono antes de vincular una hoja.
   * Devuelve las opciones para Store.configurarConexion, o null si la persona cancela.
   */
  function confirmarVinculo(url) {
    const v = Store.analizarVinculo(url);
    if (v.tipo === 'misma') return {};
    if (v.tipo === 'otra') {
      const aviso = v.pendientes
        ? `Esta es otra hoja. Hay ${v.pendientes} ${v.pendientes === 1 ? 'cambio' : 'cambios'} sin subir a la hoja anterior que se descartarán y la agenda se cargará desde la nueva hoja. ¿Continuar?`
        : 'Esta es otra hoja: la agenda de este teléfono se reemplazará con la de la nueva hoja. ¿Continuar?';
      return global.confirm(aviso) ? {} : null;
    }
    if (!v.locales) return { subirLocales: true };
    const subir = global.confirm(`Tienes ${v.locales} ${v.locales === 1 ? 'evento creado' : 'eventos creados'} en este teléfono antes de vincular.\n\nAceptar: subirlos a la agenda compartida.\nCancelar: decidir si descartarlos.`);
    if (subir) return { subirLocales: true };
    if (global.confirm('¿Descartar esos eventos locales y usar solo lo que hay en la hoja?')) return { subirLocales: false };
    return null;
  }

  /** Borra al instante y deja «Deshacer» unos segundos. Una serie completa se confirma antes. */
  async function borrarConDeshacer(eventoId, modo, fecha) {
    const evento = Store.S.eventos.find(x => x.id === eventoId);
    if (!evento) return;
    const serieCompleta = modo !== 'solo_este' && D.esSerieEvento(evento);
    if (serieCompleta) {
      const ok = await pedirConfirmacion({
        titulo: 'Eliminar toda la serie',
        texto: `Se borrarán todas las fechas de «${evento.titulo}», pasadas y futuras, en los dos teléfonos.`,
        boton: 'Eliminar serie'
      });
      if (!ok) return;
    }
    if (!Store.eliminarEvento(eventoId, modo, fecha)) return;
    cerrarSheet();
    renderTodo(false);
    mostrarToast(serieCompleta ? 'Serie eliminada' : modo === 'solo_este' ? 'Fecha eliminada' : 'Evento eliminado', {
      texto: 'Deshacer',
      alTocar: () => {
        const listo = Store.deshacerEliminacion(eventoId, modo, fecha);
        renderTodo(false);
        mostrarToast(listo ? 'Listo, sigue en la agenda' : 'No se pudo deshacer');
      }
    });
  }

  async function manejarAccion(accion, el, ev) {
    switch (accion) {
      case 'go-today':
        irAHoy();
        break;

      case 'open-create':
        iniciarFormularioNuevo({ fecha: UI.fechaSel });
        break;

      case 'create-at-hour':
        iniciarFormularioNuevo({ fecha: UI.fechaSel, hora: Math.max(0, Math.min(23, parseInt(el.dataset.hour, 10) || 0)) });
        break;

      case 'zoom-to-year':
        UI.nivel = 'anio';
        renderTodo(false, 'zoom-out');
        break;

      case 'select-month-from-year': {
        const m = parseInt(el.dataset.month, 10) || 0;
        UI.mes = m;
        const hoy = D.hoyYmd();
        if (UI.anio === parseInt(hoy.slice(0, 4), 10) && m === parseInt(hoy.slice(5, 7), 10) - 1) {
          UI.fechaSel = hoy;
        } else {
          UI.fechaSel = `${UI.anio}-${D.pad2(m + 1)}-01`;
        }
        UI.nivel = 'mes';
        renderTodo(false, 'zoom-in');
        break;
      }

      case 'zoom-to-month': {
        const previo = UI.nivel;
        UI.nivel = 'mes';
        renderTodo(false, previo === 'anio' ? 'zoom-in' : 'zoom-out');
        break;
      }

      case 'zoom-to-day':
        if (el.dataset.date) cambiarFechaSeleccionada(el.dataset.date);
        UI.nivel = 'dia';
        renderTodo('instant', 'zoom-in');
        break;

      case 'step-year': {
        const delta = parseInt(el.dataset.delta, 10) || 0;
        UI.anio += delta;
        renderTodo(false, transicionPorDelta(delta));
        break;
      }

      case 'step-month':
        desplazarseMes(parseInt(el.dataset.delta, 10) || 0);
        break;

      case 'toggle-month-modes':
        UI.mostrarModosMes = !UI.mostrarModosMes;
        actualizarVisibilidadModosMes();
        break;

      case 'set-month-mode': {
        const nuevoModo = el.dataset.mode || 'detallada';
        const cambio = Store.P.modoMes !== nuevoModo;
        Store.P.modoMes = nuevoModo;
        UI.mostrarModosMes = false;
        Store.guardarPrefs();
        if (cambio) renderTodo(false, 'fade');
        else actualizarVisibilidadModosMes();
        break;
      }

      case 'tap-month-cell': {
        const fecha = el.dataset.date;
        if (!fecha) return;
        if (UI.fechaSel === fecha) {
          cambiarFechaSeleccionada(fecha);
          UI.nivel = 'dia';
          renderTodo('instant', 'zoom-in');
        } else {
          seleccionarDiaEnMes(fecha);
        }
        break;
      }

      case 'select-day-in-strip':
        if (el.dataset.date && el.dataset.date !== UI.fechaSel) {
          const dir = el.dataset.date > UI.fechaSel ? 1 : -1;
          cambiarFechaSeleccionada(el.dataset.date);
          renderTodo(false, transicionPorDelta(dir));
        }
        break;

      case 'open-detail':
        ev.stopPropagation();
        abrirSheet({
          tipo: 'detalle',
          eventoId: el.dataset.eventId,
          fecha: el.dataset.date || UI.fechaSel
        });
        break;

      case 'toggle-complete':
        ev.stopPropagation();
        Store.alternarCompletadoInstancia(el.dataset.eventId, el.dataset.occ || el.dataset.date);
        break;

      case 'toggle-complete-detail':
        Store.alternarCompletadoInstancia(el.dataset.eventId, el.dataset.occ || el.dataset.date);
        pintarSheet();
        break;

      case 'edit-from-detail': {
        const encontrado = Store.S.eventos.find(x => x.id === el.dataset.eventId);
        if (encontrado) iniciarFormularioEditar(encontrado);
        break;
      }

      case 'delete-event':
        await borrarConDeshacer(el.dataset.eventId, el.dataset.mode, el.dataset.occ || el.dataset.date);
        break;

      case 'open-calendars':
        abrirSheet({ tipo: 'calendarios' });
        break;

      case 'toggle-calendar':
        Store.toggleCalendarioVisible(el.dataset.calId);
        pintarSheet();
        break;

      case 'toggle-all-calendars':
        Store.establecerVisibilidadTodos(el.dataset.show === '1');
        pintarSheet();
        break;

      case 'open-new-cal':
        UI.nuevoCalAbierto = true;
        UI.calEdit = null;
        pintarSheet();
        break;

      case 'edit-cal': {
        const cal = Store.calendariosActivos().find(c => c.id === el.dataset.calId);
        if (!cal) return;
        UI.calEdit = { id: cal.id, nombre: cal.nombre, color: colorCal(cal) };
        UI.nuevoCalAbierto = false;
        pintarSheet();
        break;
      }

      case 'pick-edit-cal-color': {
        if (!UI.calEdit) return;
        const n = document.getElementById('edit-cal-name');
        if (n) UI.calEdit.nombre = n.value;
        UI.calEdit.color = el.dataset.color || UI.calEdit.color;
        pintarSheet();
        break;
      }

      case 'cancel-edit-cal':
        UI.calEdit = null;
        pintarSheet();
        break;

      case 'toggle-cal-fold':
        Store.fijarPlegados(Store.P.calsPlegados === false);
        pintarSheet();
        break;

      case 'cal-priv-open':
      case 'cal-priv-close': {
        if (!UI.calEdit) return;
        const n = document.getElementById('edit-cal-name');
        if (n) UI.calEdit.nombre = n.value;
        UI.calEdit.privAbierto = accion === 'cal-priv-open';
        pintarSheet();
        break;
      }

      case 'cal-make-private': {
        const calId = el.dataset.calId;
        const f1 = (document.getElementById('priv-pass') || {}).value || '';
        const f2 = (document.getElementById('priv-pass2') || {}).value || '';
        if (f1.length < 8) { mostrarToast('La frase debe tener al menos 8 caracteres'); return; }
        if (f1 !== f2) { mostrarToast('Las frases no coinciden'); return; }
        el.disabled = true;
        Store.hacerPrivado(calId, f1).then(r => {
          if (!r.ok) { el.disabled = false; mostrarToast(r.error); return; }
          UI.calEdit = null;
          pintarSheet();
          mostrarToast(`Listo: solo tú ves «${obtenerCalendario(calId).nombre}»`);
        });
        break;
      }

      case 'cal-make-shared': {
        const calId = el.dataset.calId;
        const nombre = obtenerCalendario(calId).nombre;
        if (!global.confirm(`¿Volver a compartir «${nombre}» con ${perfilPareja()}? Sus eventos se subirán sin cifrar.`)) return;
        const r = Store.quitarPrivado(calId);
        if (!r.ok) { mostrarToast(r.error); return; }
        UI.calEdit = null;
        pintarSheet();
        mostrarToast(`«${nombre}» vuelve a ser compartido`);
        break;
      }

      case 'cal-unlock': {
        const calId = el.dataset.calId;
        const inp = document.getElementById(`unlock-pass-${calId}`);
        const frase = inp ? inp.value : '';
        if (!frase) { mostrarToast('Escribe tu frase'); return; }
        el.disabled = true;
        Store.desbloquearPrivado(calId, frase).then(r => {
          el.disabled = false;
          if (!r.ok) { mostrarToast(r.error); return; }
          pintarSheet();
          mostrarToast('Calendario abierto en este teléfono');
        });
        break;
      }

      case 'save-edit-cal': {
        if (!UI.calEdit) return;
        const n = document.getElementById('edit-cal-name');
        const nombre = n ? n.value.trim() : UI.calEdit.nombre;
        if (!nombre) {
          mostrarToast('Escribe el nombre del calendario');
          return;
        }
        Store.agregarOEditarCalendario({ id: UI.calEdit.id, nombre, color: UI.calEdit.color });
        UI.calEdit = null;
        pintarSheet();
        mostrarToast('Calendario actualizado');
        break;
      }

      case 'delete-cal': {
        const calId = el.dataset.calId;
        const cal = Store.calendariosActivos().find(c => c.id === calId);
        if (!cal) return;
        const n = Store.contarEventosCalendario(calId);
        const msg = n
          ? `¿Eliminar «${cal.nombre}»? Sus ${n} ${n === 1 ? 'evento pasará' : 'eventos pasarán'} al calendario Novios.`
          : `¿Eliminar «${cal.nombre}»?`;
        if (!global.confirm(msg)) return;
        Store.eliminarCalendario(calId);
        UI.calEdit = null;
        pintarSheet();
        mostrarToast('Calendario eliminado');
        break;
      }

      case 'cancel-new-cal':
        UI.nuevoCalAbierto = false;
        pintarSheet();
        break;

      case 'pick-cal-color': {
        const n = document.getElementById('new-cal-name');
        if (n) UI.nuevoCalNombre = n.value;
        UI.nuevoCalColor = el.dataset.color || '#FF6B8B';
        pintarSheet();
        break;
      }

      case 'create-new-cal': {
        const inp = document.getElementById('new-cal-name');
        const nombre = inp ? inp.value.trim() : '';
        if (!nombre) {
          mostrarToast('Escribe el nombre del calendario');
          return;
        }
        Store.agregarOEditarCalendario({
          nombre,
          color: UI.nuevoCalColor,
          grupo: 'compartidos',
          compartido: 'Compartido'
        });
        UI.nuevoCalAbierto = false;
        UI.nuevoCalNombre = '';
        pintarSheet();
        mostrarToast('Calendario agregado');
        break;
      }

      case 'open-search':
        abrirSheet({ tipo: 'buscar' });
        setTimeout(() => {
          const inp = document.getElementById('search-global-input');
          if (inp) inp.focus();
        }, 180);
        break;

      case 'jump-search-result':
        cambiarFechaSeleccionada(el.dataset.date);
        UI.nivel = 'dia';
        abrirSheet({
          tipo: 'detalle',
          eventoId: el.dataset.eventId,
          fecha: el.dataset.date
        });
        renderTodo(true);
        break;

      case 'open-sync':
        abrirSheet({ tipo: 'sync' });
        break;

      case 'set-profile':
        Store.P.perfil = el.dataset.profile || 'Arturo';
        Store.guardarPrefs();
        pintarSheet();
        renderTopbar();
        mostrarToast(`Perfil activo: ${Store.P.perfil}`);
        break;

      case 'sync-now': {
        mostrarToast('Sincronizando con Google Sheets…');
        const r = await Store.sincronizar(true, false);
        pintarSheet();
        mostrarToast(r.ok ? 'Agenda sincronizada' : (r.error || 'No se pudo sincronizar'));
        break;
      }

      case 'save-manual-conn': {
        const uEl = document.getElementById('cfg-gas-url');
        const kEl = document.getElementById('cfg-gas-key');
        const url = uEl ? uEl.value.trim() : '';
        const clave = kEl ? kEl.value.trim() : '';
        if (!url || !clave) {
          mostrarToast('Ingresa la URL /exec y tu clave');
          return;
        }
        const opcionesVinculo = confirmarVinculo(url);
        if (!opcionesVinculo) return;
        mostrarToast('Probando conexión…');
        const res = await Store.configurarConexion(url, clave, null, opcionesVinculo);
        pintarSheet();
        mostrarToast(res.ok ? 'Conectado y sincronizado' : (res.error || 'Error de conexión'));
        break;
      }

      case 'disconnect-sheet':
        Store.desconectarHoja();
        pintarSheet();
        mostrarToast('Hoja desvinculada en este dispositivo');
        break;

      case 'copy-pair-code': {
        const pareja = Store.P.perfil === 'Arturo' ? 'Mariana' : 'Arturo';
        const codigo = AG.qr.codificarCodigoPareja(Store.S.conn.url, Store.S.conn.clave, pareja);
        try {
          await navigator.clipboard.writeText(codigo);
          mostrarToast('Código copiado al portapapeles');
        } catch (_) {
          mostrarToast('Mantén presionado el código para copiarlo');
        }
        break;
      }

      case 'share-pair-link': {
        const pareja = Store.P.perfil === 'Arturo' ? 'Mariana' : 'Arturo';
        const link = AG.qr.construirEnlacePareja(Store.S.conn.url, Store.S.conn.clave, pareja);
        if (navigator.share) {
          try {
            await navigator.share({
              title: 'Agenda · Arturo y Mariana',
              text: 'Abre este enlace en Safari para sincronizar nuestra agenda:',
              url: link
            });
            return;
          } catch (_) {}
        }
        try {
          await navigator.clipboard.writeText(link);
          mostrarToast('Enlace copiado al portapapeles');
        } catch (_) {}
        break;
      }

      case 'paste-clipboard-code': {
        try {
          const txt = await navigator.clipboard.readText();
          if (txt) {
            UI.codigoPegado = txt.trim();
            const inp = document.getElementById('pair-code-input');
            if (inp) inp.value = UI.codigoPegado;
            mostrarToast('Código pegado');
          }
        } catch (_) {
          mostrarToast('Pega manualmente manteniendo presionado el campo');
        }
        break;
      }

      case 'apply-pair-code': {
        const inp = document.getElementById('pair-code-input');
        const raw = inp ? inp.value.trim() : UI.codigoPegado;
        const datos = AG.qr.decodificarCodigoPareja(raw);
        if (!datos) {
          mostrarToast('Código AG-… no válido');
          return;
        }
        const opcionesVinculo = confirmarVinculo(datos.url);
        if (!opcionesVinculo) return;
        mostrarToast('Vinculando agenda compartida…');
        const res = await Store.configurarConexion(datos.url, datos.clave, datos.perfilSugerido || Store.P.perfil, opcionesVinculo);
        UI.codigoPegado = '';
        pintarSheet();
        mostrarToast(res.ok ? '¡Agenda vinculada en pareja!' : (res.error || 'Error al vincular'));
        break;
      }

      case 'toggle-local-notifications': {
        if (!('Notification' in global)) {
          mostrarToast('Instala la app en Pantalla de Inicio (iOS 16.4+)');
          return;
        }
        if (!Store.P.avisosLocales) {
          const perm = await Notification.requestPermission();
          if (perm === 'granted') {
            Store.P.avisosLocales = true;
            Store.guardarPrefs();
            try { localStorage.removeItem(LS_AVISOS); } catch (_) {}
            revisarAvisosLocales();
            mostrarToast('Avisos activados');
          } else {
            mostrarToast('Permiso de notificaciones denegado');
          }
        } else {
          Store.P.avisosLocales = false;
          Store.guardarPrefs();
        }
        pintarSheet();
        break;
      }

      case 'form-set-type':
        sincronizarCamposFormEnMemoria();
        UI.form.tipo = el.dataset.val === 'recordatorio' ? 'recordatorio' : 'evento';
        if (UI.form.esNuevo && UI.form.tipo === 'recordatorio' && UI.form.calendario_id === 'novios') {
          UI.form.calendario_id = 'recordatorios';
        }
        pintarSheet();
        break;

      case 'form-toggle-allday':
        sincronizarCamposFormEnMemoria();
        UI.form.todo_el_dia = !UI.form.todo_el_dia;
        pintarSheet();
        break;

      case 'form-guest-preset':
        sincronizarCamposFormEnMemoria();
        UI.form.invitados = el.dataset.val || '';
        pintarSheet();
        break;

      case 'set-level': {
        const nivel = el.dataset.level;
        const idxNuevo = NIVELES_ORDEN.indexOf(nivel);
        if (idxNuevo < 0 || nivel === UI.nivel) return;
        const idxPrev = NIVELES_ORDEN.indexOf(UI.nivel);
        if (nivel === 'anio') UI.anio = D.parseYmd(UI.fechaSel).getFullYear();
        else cambiarFechaSeleccionada(UI.fechaSel);
        UI.nivel = nivel;
        renderTodo(nivel === 'dia' ? 'instant' : false, idxNuevo > idxPrev ? 'zoom-in' : 'zoom-out');
        break;
      }

      case 'set-foco':
        Store.fijarFoco(el.dataset.foco || 'todos');
        break;

      case 'step-week': {
        const delta = parseInt(el.dataset.delta, 10) || 0;
        cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, 7 * delta));
        renderTodo(false, transicionPorDelta(delta));
        break;
      }

      case 'propose-on': {
        ev.stopPropagation();
        const fecha = el.dataset.date || UI.fechaSel;
        const min = parseInt(el.dataset.min, 10);
        const hora = isNaN(min) ? horaParaProponer(fecha) : Math.min(22, Math.ceil(min / 60));
        iniciarFormularioNuevo({ fecha, hora, para: 'juntos' });
        if (UI.form) {
          UI.form.enviarPropuesta = true;
          pintarSheet();
        }
        break;
      }

      case 'open-inbox':
        abrirSheet({ tipo: 'bandeja' });
        break;

      case 'inbox-tab':
        UI.bandejaTab = el.dataset.tab || 'nuevas';
        pintarSheet();
        break;

      case 'proposal-accept':
        Store.responderPropuesta(el.dataset.eventId, 'aceptada');
        mostrarToast('Plan aceptado · ya está en los dos calendarios');
        pintarSheet();
        break;

      case 'proposal-reject':
        if (!global.confirm('¿Rechazar esta propuesta? Dejará de verse en el calendario.')) return;
        Store.responderPropuesta(el.dataset.eventId, 'rechazada');
        mostrarToast('Propuesta rechazada');
        if (UI.sheet && UI.sheet.tipo === 'detalle') cerrarSheet();
        else pintarSheet();
        break;

      case 'proposal-reschedule': {
        const encontrado = Store.S.eventos.find(x => x.id === el.dataset.eventId);
        if (!encontrado) return;
        iniciarFormularioEditar(encontrado);
        UI.form.reproponer = true;
        UI.form.enviarPropuesta = true;
        if (UI.form.para !== 'pareja' && UI.form.para !== 'juntos') UI.form.para = 'juntos';
        pintarSheet();
        break;
      }

      case 'set-llegada':
        Store.fijarLlegada(el.dataset.eventId, el.dataset.val || '');
        pintarSheet();
        break;

      case 'send-comment': {
        const inp = document.getElementById('note-input');
        const texto = inp ? inp.value.trim() : '';
        if (!texto) {
          if (inp) inp.focus();
          return;
        }
        Store.agregarComentario(el.dataset.eventId, texto);
        UI.comentarioBorrador = '';
        pintarSheet();
        break;
      }

      case 'open-finanzas': {
        ev.stopPropagation();
        const base = UI.nivel === 'anio' ? D.hoyYmd() : UI.fechaSel;
        const d = D.parseYmd(base);
        abrirSheet({ tipo: 'finanzas', anio: d.getFullYear(), mes: d.getMonth() });
        break;
      }

      case 'step-fin-month': {
        if (!UI.sheet) return;
        const dt = new Date(UI.sheet.anio, UI.sheet.mes + (parseInt(el.dataset.delta, 10) || 0), 1);
        UI.sheet.anio = dt.getFullYear();
        UI.sheet.mes = dt.getMonth();
        pintarSheet();
        break;
      }

      case 'toggle-complete-fin':
        Store.alternarCompletadoInstancia(el.dataset.eventId, el.dataset.occ);
        pintarSheet();
        break;

      case 'form-set-para':
        sincronizarCamposFormEnMemoria();
        aplicarParaEnFormulario(el.dataset.val);
        pintarSheet();
        break;

      case 'form-toggle-proposal':
        sincronizarCamposFormEnMemoria();
        UI.form.enviarPropuesta = !UI.form.enviarPropuesta;
        pintarSheet();
        break;

      case 'form-pick-slot': {
        sincronizarCamposFormEnMemoria();
        const f = UI.form;
        const ini = parseInt(el.dataset.min, 10);
        if (isNaN(ini)) return;
        let dur = f.fin_fecha === f.inicio_fecha ? D.hmAMinutos(f.fin_hora) - D.hmAMinutos(f.inicio_hora) : 60;
        if (!(dur > 0)) dur = 60;
        f.inicio_hora = D.minutosAHm(ini);
        f.fin_fecha = f.inicio_fecha;
        f.fin_hora = D.minutosAHm(Math.min(1439, ini + dur));
        pintarSheet();
        break;
      }

      case 'save-form':
        guardarFormularioActual();
        break;

      case 'close-sheet':
        cerrarSheet();
        break;
    }
  }

  /* =========================================================================
     Listeners del Documento y Gestos Táctiles
     ========================================================================= */
  function registrarEventosDOM() {
    document.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-action]');
      if (!btn) return;
      manejarAccion(btn.dataset.action, btn, ev);
    });

    document.addEventListener('change', ev => {
      const t = ev.target;
      if (!UI.form) return;
      sincronizarCamposFormEnMemoria();

      if (t.id === 'form-inicio-fecha' && t.value) {
        moverInicioForm(t.value, UI.form.inicio_hora);
        pintarSheet();
      } else if (t.id === 'form-fin-fecha' && t.value) {
        UI.form.fin_fecha = t.value;
        pintarSheet();
      } else if (t.id === 'form-inicio-hora' && t.value) {
        moverInicioForm(UI.form.inicio_fecha, t.value);
        pintarSheet();
      } else if (t.id === 'form-fin-hora' && t.value) {
        UI.form.fin_hora = t.value;
        pintarSheet();
      } else if (t.id === 'form-calendario') {
        UI.form.calendario_id = t.value;
        UI.form.para = paraDesdeCalendario(t.value);
        if (UI.form.para !== 'pareja' && UI.form.para !== 'juntos') UI.form.enviarPropuesta = false;
        pintarSheet();
      }
    });

    document.addEventListener('input', ev => {
      if (ev.target && ev.target.id === 'note-input') {
        UI.comentarioBorrador = ev.target.value;
        return;
      }
      if (ev.target && ev.target.id === 'search-global-input') {
        UI.busquedaQ = ev.target.value;
        const cont = document.getElementById('search-results-container');
        if (cont) cont.innerHTML = htmlResultadosBusqueda();
      }
    });

    document.addEventListener('keydown', ev => {
      const dlg = document.getElementById('confirm-dialog');
      if (dlg && dlg.open) return; // el cuadro de confirmación maneja sus propias teclas
      if (ev.key === 'Escape') {
        if (UI.sheet) {
          cerrarSheet();
          return;
        }
        const ae = document.activeElement;
        if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
        if (UI.nivel === 'dia' || UI.nivel === 'semana') {
          UI.nivel = 'mes';
          renderTodo(false, 'zoom-out');
        } else if (UI.nivel === 'mes') {
          UI.nivel = 'anio';
          renderTodo(false, 'zoom-out');
        }
        return;
      }
      if (ev.key === 'Enter' && ev.target && ev.target.id === 'note-input') {
        ev.preventDefault();
        const btn = document.querySelector('[data-action="send-comment"]');
        if (btn) manejarAccion('send-comment', btn, ev);
        return;
      }
      if (UI.sheet || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const ae = document.activeElement;
      if (ae && (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable)) return;

      if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        pasoTemporal(-1);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        pasoTemporal(1);
      } else if (ev.key === 't' || ev.key === 'T') {
        ev.preventDefault();
        irAHoy();
      }
    });

    // Gestos táctiles horizontales con seguimiento en tiempo real (Swipe entre año, mes, semana o día)
    let touchX0 = null;
    let touchY0 = 0;
    let touchT0 = 0;
    let swipeLock = null;
    let swipeDx = 0;
    let snapTimer = null;
    const stage = document.getElementById('view-stage');
    if (stage) {
      stage.addEventListener('touchstart', e => {
        if (e.touches.length !== 1 || UI.sheet) return;
        if (e.target && e.target.closest && e.target.closest('.foco-row, .allday-pills')) return;
        clearTimeout(snapTimer);
        touchX0 = e.touches[0].clientX;
        touchY0 = e.touches[0].clientY;
        touchT0 = performance.now();
        swipeLock = null;
        swipeDx = 0;
      }, { passive: true });

      stage.addEventListener('touchmove', e => {
        if (touchX0 === null || UI.sheet || e.touches.length !== 1) return;
        const dx = e.touches[0].clientX - touchX0;
        const dy = e.touches[0].clientY - touchY0;
        if (swipeLock === null) {
          if (Math.abs(dy) > 10 && Math.abs(dy) >= Math.abs(dx)) {
            swipeLock = 'v';
            return;
          }
          if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) {
            swipeLock = 'h';
            stage.classList.remove('is-snapping');
            stage.classList.add('is-dragging');
          } else {
            return;
          }
        }
        if (swipeLock !== 'h') return;
        swipeDx = dx;
        const offset = Math.max(-96, Math.min(96, dx * 0.48));
        const op = Math.max(0.55, 1 - Math.abs(offset) / 240);
        stage.style.transform = `translate3d(${offset}px, 0, 0)`;
        stage.style.opacity = String(op);
      }, { passive: true });

      const finalizarSwipeStage = e => {
        if (touchX0 === null) return;
        const eraHorizontal = swipeLock === 'h';
        const dx = swipeDx || (e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientX - touchX0 : 0);
        const dy = e.changedTouches && e.changedTouches[0] ? e.changedTouches[0].clientY - touchY0 : 0;
        const dt = Math.max(1, performance.now() - touchT0);
        touchX0 = null;
        swipeLock = null;
        swipeDx = 0;

        if (UI.sheet) return;
        const vx = Math.abs(dx) / dt;
        const valido = e.type === 'touchend' && (
          (eraHorizontal && (Math.abs(dx) >= 56 || (vx >= 0.42 && Math.abs(dx) >= 28))) ||
          (!eraHorizontal && Math.abs(dx) >= 62 && Math.abs(dx) >= Math.abs(dy) * 1.5)
        );

        if (valido) {
          pasoTemporal(dx < 0 ? 1 : -1);
        } else if (eraHorizontal) {
          stage.classList.remove('is-dragging');
          stage.classList.add('is-snapping');
          stage.style.transform = 'translate3d(0, 0, 0)';
          stage.style.opacity = '1';
          const limpiarSnap = () => {
            clearTimeout(snapTimer);
            stage.classList.remove('is-snapping');
            stage.style.transform = '';
            stage.style.opacity = '';
          };
          stage.addEventListener('transitionend', limpiarSnap, { once: true });
          snapTimer = setTimeout(limpiarSnap, 260);
        }
      };

      stage.addEventListener('touchend', finalizarSwipeStage, { passive: true });
      stage.addEventListener('touchcancel', finalizarSwipeStage, { passive: true });
    }

    // Deslizar hacia abajo para cerrar hojas modales (estilo iOS)
    const sheetPanel = document.getElementById('sheet-panel');
    const sheetBackdrop = document.getElementById('sheet-backdrop');
    const sheetBody = document.getElementById('sheet-body');
    if (sheetPanel && sheetBackdrop && sheetBody) {
      let shY0 = null;
      let shX0 = 0;
      let shT0 = 0;
      let shDragging = false;
      let shDy = 0;
      let shEnBody = false;

      sheetPanel.addEventListener('touchstart', e => {
        if (!UI.sheet || e.touches.length !== 1) return;
        const enCabecera = Boolean(e.target && e.target.closest && e.target.closest('.sheet-grabber, .sheet-header'));
        const enBodyArriba = Boolean(e.target && e.target.closest && e.target.closest('#sheet-body')) && sheetBody.scrollTop <= 0;
        if (!enCabecera && !enBodyArriba) return;
        shY0 = e.touches[0].clientY;
        shX0 = e.touches[0].clientX;
        shT0 = performance.now();
        shDragging = false;
        shDy = 0;
        shEnBody = !enCabecera;
      }, { passive: true });

      sheetPanel.addEventListener('touchmove', e => {
        if (shY0 === null || !UI.sheet || e.touches.length !== 1) return;
        const dy = e.touches[0].clientY - shY0;
        const dx = e.touches[0].clientX - shX0;
        if (!shDragging) {
          if (dy < 0 || Math.abs(dx) > Math.abs(dy)) {
            shY0 = null;
            return;
          }
          if (dy > 8 && (!shEnBody || sheetBody.scrollTop <= 0)) {
            shDragging = true;
            sheetPanel.classList.add('is-dragging');
            sheetBackdrop.classList.add('is-dragging');
          } else {
            return;
          }
        }
        shDy = Math.max(0, dy);
        sheetPanel.style.transform = `translate3d(0, ${shDy}px, 0)`;
        sheetBackdrop.style.opacity = String(Math.max(0, 1 - shDy / 320));
        if (e.cancelable) e.preventDefault();
      }, { passive: false });

      const finalizarDragSheet = e => {
        if (shY0 === null) return;
        const estabaArrastrando = shDragging;
        const dy = shDy;
        const vy = dy / Math.max(1, performance.now() - shT0);
        shY0 = null;
        shDragging = false;
        shDy = 0;
        if (!estabaArrastrando) return;

        sheetPanel.classList.remove('is-dragging');
        sheetBackdrop.classList.remove('is-dragging');
        sheetPanel.style.transform = '';
        sheetBackdrop.style.opacity = '';

        if (e.type === 'touchend' && (dy > 110 || (vy > 0.5 && dy > 42))) {
          cerrarSheet();
        }
      };

      sheetPanel.addEventListener('touchend', finalizarDragSheet, { passive: true });
      sheetPanel.addEventListener('touchcancel', finalizarDragSheet, { passive: true });
    }

    // Botón Atrás del navegador/móvil cierra la hoja modal si hay una abierta
    global.addEventListener('popstate', () => {
      if (ignorarProximoPop) {
        ignorarProximoPop = false;
        return;
      }
      const dlg = document.getElementById('confirm-dialog');
      if (dlg && dlg.open) dlg.close('');
      if (UI.sheet) {
        cerrarSheet(true);
      }
    });
  }

  /* =========================================================================
     Arranque, Lectura de Enlace QR (#vincular=...) y Service Worker
     ========================================================================= */
  async function procesarParametrosIniciales() {
    // 1. Vinculación directa por QR o enlace #vincular=AG-...
    const hash = global.location.hash || '';
    if (hash.includes('vincular=')) {
      const dec = AG.qr.decodificarCodigoPareja(hash);
      try {
        global.history.replaceState(null, '', global.location.pathname + global.location.search);
      } catch (_) {}

      if (dec) {
        abrirSheet({ tipo: 'sync' });
        const opcionesVinculo = confirmarVinculo(dec.url);
        if (!opcionesVinculo) return;
        mostrarToast('Conectando agenda compartida…');
        const res = await Store.configurarConexion(dec.url, dec.clave, dec.perfilSugerido || Store.P.perfil, opcionesVinculo);
        pintarSheet();
        mostrarToast(res.ok ? '¡Agenda sincronizada!' : (res.error || 'Revisa la conexión'));
        return;
      }
    }

    // 2. Atajos de ícono de inicio (?vista=dia o ?accion=nuevo)
    const params = new URLSearchParams(global.location.search);
    if (params.get('accion') === 'nuevo') {
      try { global.history.replaceState(null, '', global.location.pathname); } catch (_) {}
      setTimeout(() => iniciarFormularioNuevo({ fecha: D.hoyYmd() }), 150);
    }
  }

  /**
   * La app abre siempre con la copia guardada en el teléfono. Si hay una versión nueva, se descarga
   * completa en segundo plano y se avisa; se aplica al tocar «Actualizar» o al volver a abrir la app.
   */
  function registrarActualizaciones() {
    const sw = navigator.serviceWorker;
    let recargar = false;
    sw.addEventListener('controllerchange', () => {
      if (recargar) global.location.reload();
    });
    sw.register('./sw.js').then(reg => {
      const avisar = () => {
        if (!reg.waiting || !sw.controller) return;
        mostrarToast('Hay una versión nueva', {
          texto: 'Actualizar',
          alTocar: () => {
            recargar = true;
            if (reg.waiting) reg.waiting.postMessage('activar');
            else global.location.reload(); // ya se activó sola
          }
        });
      };
      avisar();
      reg.addEventListener('updatefound', () => {
        const nuevo = reg.installing;
        if (nuevo) nuevo.addEventListener('statechange', () => { if (nuevo.state === 'installed') avisar(); });
      });
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      });
    }).catch(() => {});
  }

  function iniciar() {
    registrarEventosDOM();
    global.addEventListener('resize', medirTopbar);
    if ('ResizeObserver' in global) {
      const tb = document.getElementById('topbar');
      if (tb) new ResizeObserver(medirTopbar).observe(tb);
    }

    // Una sincronización de fondo no debe borrar lo que se está escribiendo (nota, nombre, frase)
    const escribiendoEnSheet = () => {
      const ae = document.activeElement;
      return !!(ae && ae.closest && ae.closest('#sheet-body') && /^(INPUT|TEXTAREA)$/.test(ae.tagName) && ae.type !== 'checkbox');
    };
    Store.suscribir(motivo => {
      if (motivo === 'sync-status') {
        renderTopbar();
        if (UI.sheet && UI.sheet.tipo === 'sync') pintarSheet();
        const filaSync = document.getElementById('sync-row');
        if (filaSync) filaSync.outerHTML = htmlFilaSync();
      } else {
        datosVersion++;
        renderTodo(false);
        if (UI.sheet && ['calendarios', 'detalle', 'sync', 'bandeja', 'finanzas'].indexOf(UI.sheet.tipo) >= 0 &&
            !escribiendoEnSheet()) {
          pintarSheet();
        }
      }
    });

    // Atajo de ícono ?vista=dia: se aplica antes del primer dibujo
    const vistaInicial = new URLSearchParams(global.location.search).get('vista');
    if (vistaInicial === 'dia' || vistaInicial === 'semana') {
      UI.nivel = vistaInicial;
    }
    renderTodo(UI.nivel === 'dia' ? 'instant' : false);
    procesarParametrosIniciales();
    // Abrir un enlace #vincular=… con la app ya abierta en la misma pestaña
    global.addEventListener('hashchange', () => {
      if ((global.location.hash || '').includes('vincular=')) procesarParametrosIniciales();
    });

    if (Store.S.conn.url && Store.S.conn.clave) {
      Store.sincronizar(false, false);
    }

    clearInterval(timerReloj);
    timerReloj = setInterval(tickReloj, 30000);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible') tickReloj();
    });

    if ('serviceWorker' in navigator && (global.location.protocol === 'https:' || global.location.hostname === 'localhost')) {
      registrarActualizaciones();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})(window);
