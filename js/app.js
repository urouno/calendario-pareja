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
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    plane: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 3L10.5 13.5"/><path d="M21 3l-6.5 18-4-7.5L3 9.5z"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 7V6a2 2 0 0 1 2-2h10"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    arrowLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4M10 6l-6 6 6 6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>'
  };

  // Colores de identidad: fijos, porque representan a las personas y no a un calendario.
  // Ultramar = Arturo · Terracota = Mariana · Ciruela = los dos · Verde bosque = finanzas.
  const COLORES_IDENTIDAD = {
    arturo: '#3956B8',
    mariana: '#C45E43',
    novios: '#80528B',
    finanzas: '#39735D'
  };

  // Los colores vivos de antes se traducen a tonos editoriales (mismo matiz, menos saturación)
  const COLORES_SUAVIZADOS = {
    '#FF6B8B': '#B5536B', '#38BDF8': '#3F7FA8', '#A78BFA': '#7A68B0', '#34D399': '#3F8A63',
    '#FBBF24': '#A88A2E', '#2DD4BF': '#3F8A86', '#FB923C': '#B07436', '#F472B6': '#A8577F',
    '#60A5FA': '#4F72B0', '#A3E635': '#6F8F35', '#8E8E93': '#8A8C85'
  };

  const PALETA_CALENDARIOS = [
    '#B5536B', '#3F7FA8', '#7A68B0', '#3F8A63',
    '#A88A2E', '#3F8A86', '#B07436', '#A8577F',
    '#4F72B0', '#6F8F35'
  ];

  function colorEditorial(calId, hex) {
    if (COLORES_IDENTIDAD[calId]) return COLORES_IDENTIDAD[calId];
    const h = String(hex || '').toUpperCase();
    return COLORES_SUAVIZADOS[h] || hex;
  }

  /* =========================================================================
     Estado de Navegación y UI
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
    coincidencias: false,              // Semana: resaltar solo el tiempo libre de los dos
    bandejaTab: 'nuevas',              // 'nuevas' | 'enviadas' | 'respondidas'
    comentarioBorrador: ''
  };

  let timerReloj = null;
  let ultimoHoy = hoyInicial;
  let toastTimer = null;
  const LS_AVISOS = 'agenda_pareja.avisos.v1';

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
    return `--cal:${hex};--cal-bg:${hexARgba(hex, 0.12)};--cal-bd:${hexARgba(hex, 0.38)};`;
  }

  // Calendario que este teléfono todavía no conoce (p. ej. lo creó la pareja y aún no sincroniza)
  const CALENDARIO_DESCONOCIDO = { id: '', nombre: 'Otro calendario', color: '#8A8C85', compartido: '' };

  /** Siempre devuelve un calendario con color hexadecimal válido. */
  function obtenerCalendario(calId) {
    const cal = Store.calendariosActivos().find(c => c.id === calId);
    if (!cal) return Object.assign({}, CALENDARIO_DESCONOCIDO, { id: calId || '' });
    return Object.assign({}, cal, { color: colorEditorial(cal.id, Store.colorSeguro(cal.color)) });
  }

  function colorCal(c) {
    return colorEditorial(c && c.id, Store.colorSeguro(c && c.color));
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

  let toastDeshacer = null;
  function mostrarToast(msg, deshacer) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    toastDeshacer = typeof deshacer === 'function' ? deshacer : null;
    el.innerHTML = `<span>${esc(msg)}</span>${toastDeshacer ? '<button type="button" class="toast-undo" data-action="toast-undo">Deshacer</button>' : ''}`;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.remove('show');
      toastDeshacer = null;
    }, toastDeshacer ? 5000 : 2400);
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

  /**
   * Eventos con hora de los calendarios privados de la pareja: este teléfono no conoce su
   * contenido, pero sus horas siguen en claro, así que cuentan como «ocupado» en la
   * disponibilidad compartida sin revelar nada más.
   */
  function ocupadoAjenoDia(fecha) {
    const ajenos = Store.S.eventos.filter(e => !e.borrado && Store.esPrivadoDeOtro(e.calendario_id));
    if (!ajenos.length) return [];
    const res = [];
    D.expandirEventosEnRango(ajenos, null, fecha, fecha).forEach(it => {
      if (it.todoElDia || it.tipo === 'recordatorio') return;
      const p = Store.duenoPrivado(it.calendarioId);
      if (PERSONAS.indexOf(p) < 0) return;
      res.push({ persona: p, ini: it.iniMinDia, fin: Math.max(it.finMinDia, it.iniMinDia + 15) });
    });
    return res;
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
    ocupadoAjenoDia(fecha).forEach(o => occ[o.persona].push([o.ini, o.fin]));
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

  /** Siguiente plan de los dos (calendario Novios o con ambos de invitados). */
  function proximoJuntos() {
    const hoy = D.hoyYmd();
    const ahora = D.ahoraMinutos();
    const lista = expandirVista(null, hoy, D.sumarDias(hoy, 120));
    return lista.find(it =>
      it.fecha === it.fechaOcurrencia &&
      duenoInstancia(it) === 'ambos' &&
      !esPropuestaPendiente(it) &&
      !it.completado &&
      (it.fecha > hoy || it.todoElDia || it.finMinDia > ahora)
    ) || null;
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

  /**
   * LinePair: la marca de la app. Dos líneas (una por persona) que se encuentran y
   * continúan como una sola línea de «los dos».
   */
  function svgMarca(clase) {
    return `
      <svg class="${clase || 'brand-mark'}" viewBox="0 0 46 18" fill="none" stroke-width="2.2" stroke-linecap="round" aria-hidden="true">
        <path d="M2 3.5h12c7 0 7 5.5 14 5.5" stroke="${colorPersona('Arturo')}"/>
        <path d="M2 14.5h12c7 0 7-5.5 14-5.5" stroke="${colorPersona('Mariana')}"/>
        <path d="M28 9h16" stroke="${colorJuntos()}"/>
      </svg>`;
  }

  /** Dos líneas que llegan desde los lados y convergen en un nodo (detalle de un plan juntos). */
  function svgConvergencia(pendiente) {
    return `
      <div class="detail-lines-wrap ${pendiente ? 'is-proposal' : ''}" style="--cal:${colorJuntos()}">
      <svg class="detail-lines ${pendiente ? 'is-proposal' : ''}" viewBox="0 0 320 40" preserveAspectRatio="none" fill="none" stroke-width="2" stroke-linecap="round" aria-hidden="true">
        <path d="M0 6h90c40 0 40 14 80 14" stroke="${colorPersona('Arturo')}" vector-effect="non-scaling-stroke"/>
        <path d="M0 34h90c40 0 40-14 80-14" stroke="${colorPersona('Mariana')}" vector-effect="non-scaling-stroke"/>
        <path class="detail-lines-joint" d="M170 20h150" stroke="${colorJuntos()}" vector-effect="non-scaling-stroke"/>
      </svg>
      <i class="detail-lines-node" aria-hidden="true"></i>
      </div>`;
  }

  /** Filtros por persona: texto con un punto de color, sin cápsulas. */
  function htmlFiltroPersonas() {
    const foco = Store.P.foco || 'todos';
    const modo = Store.P.modoMes || 'compacta';
    const chip = (id, etiqueta, color) => `
      <button type="button" class="foco-chip ${foco === id ? 'active' : ''}" data-action="set-foco" data-foco="${id}" aria-pressed="${foco === id}">
        <i style="background:${color || 'var(--sage-2)'}"></i>${esc(etiqueta)}
      </button>`;
    return `
      <div class="foco-wrap">
        <div class="foco-row" role="group" aria-label="Filtrar por persona">
          ${chip('todos', 'Todo', '')}
          ${chip('arturo', obtenerCalendario('arturo').nombre, colorPersona('Arturo'))}
          ${chip('mariana', obtenerCalendario('mariana').nombre, colorPersona('Mariana'))}
          ${chip('juntos', 'Juntos', colorJuntos())}
          ${!Store.esPrivadoDeOtro('finanzas') ? chip('finanzas', 'Finanzas', obtenerCalendario('finanzas').color) : ''}
        </div>
      </div>`;
  }

  /** Selector de vista del mes (debajo de la retícula, como pie de gráfica). */
  function htmlSelectorModoMes() {
    const modo = Store.P.modoMes || 'compacta';
    return `
      <div class="grid-foot">
        <span class="grid-foot-key"><i class="heat-sw"></i>Más ocupado, más intenso</span>
        <button type="button" class="foco-mode-btn ${UI.mostrarModosMes ? 'open' : ''}" data-action="toggle-month-modes" aria-expanded="${Boolean(UI.mostrarModosMes)}" aria-controls="month-modes-bar" aria-label="Cambiar vista del mes: ${NOMBRES_MODO_MES[modo] || 'Compacta'}">
          <span>Vista ${(NOMBRES_MODO_MES[modo] || 'Compacta').toLowerCase()}</span>${ICONOS.chevronDown}
        </button>
      </div>`;
  }

  /* =========================================================================
     Renderizado Principal (Barra Superior + Nivel Activo)
     ========================================================================= */
  function renderTodo(scrollDiaHora) {
    renderTopbar();
    const stage = document.getElementById('view-stage');
    if (!stage) return;

    if (UI.nivel === 'anio') {
      stage.innerHTML = htmlVistaAnio();
    } else if (UI.nivel === 'mes') {
      stage.innerHTML = htmlVistaMes();
    } else if (UI.nivel === 'semana') {
      stage.innerHTML = htmlVistaSemana();
    } else {
      stage.innerHTML = htmlVistaDia();
      if (scrollDiaHora) {
        requestAnimationFrame(() => centrarScrollDia());
      }
    }
    stage.dataset.nivel = UI.nivel;

    renderDock();
    revisarAvisosLocales();
  }

  /** Próximo plan juntos (siempre a la vista) + navegación inferior. */
  function renderDock() {
    const centro = document.getElementById('dock-center');
    const badge = document.getElementById('inbox-badge');
    const pendientes = propuestasParaMi().length;
    if (badge) {
      badge.hidden = !pendientes;
      badge.textContent = pendientes ? String(pendientes) : '';
    }
    const btnInbox = document.getElementById('btn-floating-inbox');
    if (btnInbox) btnInbox.setAttribute('aria-label', pendientes ? `Propuestas: ${pendientes} por responder` : 'Propuestas');
    const btnFin = document.getElementById('nav-fin');
    if (btnFin) btnFin.hidden = Store.esPrivadoDeOtro('finanzas');
    if (!centro) return;

    const prox = proximoJuntos();
    if (prox) {
      const hora = prox.todoElDia ? 'Todo el día' : (prox.inicioHora || D.minutosAHm(prox.iniMinDia));
      const rel = textoRelativoDias(prox.fecha);
      centro.innerHTML = `
        <button type="button" class="next-plan-btn" data-action="open-detail" data-event-id="${esc(prox.eventoId)}" data-date="${prox.fecha}" aria-label="Próximo plan: ${esc(prox.titulo)}, ${esc(rel)} ${esc(hora)}">
          ${svgMarca('next-mark')}
          <span class="next-plan-txt">
            <span class="next-plan-cap">Próximo plan${rel === 'hoy' ? '' : ' · ' + esc(rel)}</span>
            <span class="next-plan-title">${esc(prox.titulo)}</span>
          </span>
          <span class="next-plan-time tabular">${esc(hora)}</span>
        </button>`;
      return;
    }
    // Sin plan: sugerencia basada en la disponibilidad real de los dos
    const hoy = D.hoyYmd();
    const libre = diasLibresParaDos(D.sumarDias(hoy, 1), D.sumarDias(hoy, 21))[0];
    centro.innerHTML = libre ? `
      <button type="button" class="next-plan-btn is-suggestion" data-action="propose-on" data-date="${libre}">
        ${svgMarca('next-mark')}
        <span class="next-plan-txt">
          <span class="next-plan-cap">Libres los dos</span>
          <span class="next-plan-title">${esc(D.DIAS_LARGOS[D.indiceLunes(D.parseYmd(libre))])} ${D.parseYmd(libre).getDate()} de ${esc(D.MESES[D.parseYmd(libre).getMonth()].toLowerCase())}</span>
        </span>
        <span class="next-plan-time">Proponer</span>
      </button>` : '';
  }

  /** Alto real de la barra superior: la cabecera fija de la vista Día se pega justo debajo. */
  function medirTopbar() {
    const tb = document.getElementById('topbar');
    if (tb) document.documentElement.style.setProperty('--topbar-h', `${tb.offsetHeight}px`);
    const bc = document.getElementById('bottom-chrome');
    if (bc) document.documentElement.style.setProperty('--bottom-h', `${bc.offsetHeight}px`);
  }

  function renderTopbar() {
    requestAnimationFrame(medirTopbar);
    const brand = document.getElementById('brand-row');
    const row = document.getElementById('topbar-row');
    const modesBar = document.getElementById('month-modes-bar');
    if (!row || !modesBar) return;

    const infoSync = Store.obtenerInfoEstado();
    const cals = Store.calendariosActivos();
    const vis = Store.calendariosVisiblesSet();
    const hayOcultos = vis.size < cals.length;
    const inicialPerfil = (Store.P.perfil || 'Arturo').slice(0, 1).toUpperCase();

    if (brand) {
      brand.innerHTML = `
        <div class="brand">${svgMarca()}<span class="brand-name">Agenda</span></div>
        <div class="topbar-right">
          <button type="button" class="sync-pill-btn" data-sync="${infoSync.codigo}" data-action="open-sync" aria-label="Pareja y sincronización: ${esc(infoSync.titulo)}" title="${esc(infoSync.titulo)}">
            <span class="sync-dot"></span><span>${esc(inicialPerfil)}</span>
          </button>
          <button type="button" class="icon-btn" data-action="open-search" aria-label="Buscar eventos">${ICONOS.search}</button>
          <button type="button" class="icon-btn" data-action="go-today" aria-label="Ir a hoy">
            ${ICONOS.calendars}
            ${hayOcultos ? '<span class="filter-badge" aria-hidden="true"></span>' : ''}
          </button>
        </div>`;
    }

    const levelBar = document.getElementById('level-bar');
    if (levelBar) {
      levelBar.querySelectorAll('[data-level]').forEach(b => {
        const on = b.dataset.level === UI.nivel;
        b.classList.toggle('active', on);
        b.setAttribute('aria-selected', String(on));
      });
    }

    const hoy = D.hoyYmd();
    const navBtns = (accion, etiquetaAnt, etiquetaSig) => `
      <div class="title-nav">
        <button type="button" class="nav-step-btn" data-action="${accion}" data-delta="-1" aria-label="${etiquetaAnt}">${ICONOS.chevLeft}</button>
        <button type="button" class="nav-step-btn" data-action="${accion}" data-delta="1" aria-label="${etiquetaSig}">${ICONOS.chevRight}</button>
      </div>`;

    if (UI.nivel !== 'mes') {
      UI.mostrarModosMes = false;
      modesBar.hidden = true;
    }

    if (UI.nivel === 'anio') {
      row.innerHTML = `
        <div class="title-block">
          <h1 class="title-display tabular">${UI.anio}</h1>
        </div>
        <div class="title-side">${navBtns('step-year', 'Año anterior', 'Año siguiente')}</div>`;
    } else if (UI.nivel === 'mes') {
      modesBar.hidden = !UI.mostrarModosMes;
      const modo = Store.P.modoMes || 'compacta';
      ['compacta', 'apilada', 'detallada', 'lista'].forEach(m => {
        const b = document.getElementById(`mode-btn-${m}`);
        if (b) {
          b.classList.toggle('active', m === modo);
          b.setAttribute('aria-selected', String(m === modo));
        }
      });
      row.innerHTML = `
        <div class="title-block">
          <h1 class="title-display">${D.MESES[UI.mes]}</h1>
          <button type="button" class="title-meta tabular" data-action="zoom-to-year" aria-label="Ver el año ${UI.anio}">${UI.anio}</button>
        </div>
        <div class="title-side">${navBtns('step-month', 'Mes anterior', 'Mes siguiente')}</div>`;
    } else if (UI.nivel === 'semana') {
      const lunes = D.inicioSemanaLunes(UI.fechaSel);
      const texto = textoRangoSemana(lunes);
      row.innerHTML = `
        <div class="title-block">
          <h1 class="title-display tabular ${texto.length > 9 ? 'is-long' : ''}">${esc(texto)}</h1>
        </div>
        <div class="title-side">${navBtns('step-week', 'Semana anterior', 'Semana siguiente')}</div>`;
    } else {
      const d = D.parseYmd(UI.fechaSel);
      const texto = `${D.DIAS_LARGOS[D.indiceLunes(d)]} ${d.getDate()}`;
      row.innerHTML = `
        <div class="title-block">
          <h1 class="title-display tabular ${texto.length > 9 ? 'is-long' : ''}">${esc(texto)}</h1>
          <button type="button" class="title-meta" data-action="zoom-to-month" aria-label="Ver ${D.MESES[d.getMonth()]}">${esc(D.MESES_CORTOS[d.getMonth()].toLowerCase())}</button>
        </div>
        <div class="title-side">${navBtns('step-day', 'Día anterior', 'Día siguiente')}</div>`;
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

    let htmlMeses = '';
    for (let m = 0; m < 12; m++) {
      const esMesActual = UI.anio === anioHoy && m === mesHoy;
      const totalDias = D.diasEnMes(UI.anio, m);
      const offset = D.indiceLunes(new Date(UI.anio, m, 1));

      let celdas = '';
      for (let e = 0; e < offset; e++) {
        celdas += '<i class="mini-day is-empty"></i>';
      }
      for (let d = 1; d <= totalDias; d++) {
        const esHoy = esMesActual && d === diaHoy;
        const fechaStr = `${UI.anio}-${D.pad2(m + 1)}-${D.pad2(d)}`;
        const calor = nivelCalor(cuentaPorFecha.get(fechaStr) || 0);
        const juntos = juntosPorFecha.has(fechaStr);
        celdas += `<i class="mini-day heat-${calor} ${esHoy ? 'is-today' : ''} ${juntos ? 'has-juntos' : ''}"></i>`;
      }

      htmlMeses += `
        <button type="button" class="mini-month ${esMesActual ? 'is-current-month' : ''}" data-action="select-month-from-year" data-month="${m}" aria-label="Abrir ${D.MESES[m]} ${UI.anio}">
          <h2 class="mini-month-name">${D.MESES_CORTOS[m]}</h2>
          <div class="mini-days" aria-hidden="true">${celdas}</div>
        </button>
      `;
    }

    return `
      ${htmlFiltroPersonas()}
      <section class="year-grid" id="year-grid" style="--juntos:${colorJuntos()}">${htmlMeses}</section>
      <div class="heat-legend" aria-hidden="true">
        <span>Libre</span><i class="heat-0"></i><i class="heat-1"></i><i class="heat-2"></i><i class="heat-3"></i><i class="heat-4"></i><span>Lleno</span>
        <span class="heat-legend-sep"></span><i class="heat-juntos" style="background:${colorJuntos()}"></i><span>Juntos</span>
      </div>
    `;
  }

  /** Nivel de ocupación de un día (0 libre … 4 lleno) para el mapa de calor. */
  function nivelCalor(n) {
    return n <= 0 ? 0 : n >= 4 ? 4 : n;
  }

  /* =========================================================================
     Nivel 2b: Vista Semana · Dos ritmos (retícula horaria con un carril por persona)
     ========================================================================= */
  function textoRangoSemana(lunes) {
    const ini = D.parseYmd(lunes);
    const fin = D.parseYmd(D.sumarDias(lunes, 6));
    const mi = D.MESES_CORTOS[ini.getMonth()].toLowerCase();
    const mf = D.MESES_CORTOS[fin.getMonth()].toLowerCase();
    return ini.getMonth() === fin.getMonth()
      ? `${ini.getDate()}–${fin.getDate()} ${mf}`
      : `${ini.getDate()} ${mi}–${fin.getDate()} ${mf}`;
  }

  function htmlVistaSemana() {
    const hoy = D.hoyYmd();
    const ahora = D.ahoraMinutos();
    const lunes = D.inicioSemanaLunes(UI.fechaSel);
    const domingo = D.sumarDias(lunes, 6);
    const instancias = expandirVista(Store.filtroVisibilidad(), lunes, domingo);

    const porDia = new Map();
    const totales = { total: 0, Arturo: 0, Mariana: 0, ambos: 0 };
    let hMin = 8;
    let hMax = 22;
    instancias.forEach(it => {
      if (!porDia.has(it.fecha)) porDia.set(it.fecha, []);
      porDia.get(it.fecha).push(it);
      if (!it.todoElDia) {
        hMin = Math.min(hMin, Math.floor(it.iniMinDia / 60));
        hMax = Math.max(hMax, Math.ceil(Math.max(it.finMinDia, it.iniMinDia + 30) / 60));
      }
      if (it.esFestivoAuto) return;
      totales.total++;
      const d = duenoInstancia(it);
      if (totales[d] != null) totales[d]++;
    });
    hMax = Math.min(24, hMax);
    const H = 26;
    const y = m => Math.round(((m - hMin * 60) / 60) * H * 10) / 10;

    let cabeza = '<span class="wk-corner" aria-hidden="true"></span>';
    let todoDia = '<span class="wk-corner wk-allday-lbl" aria-hidden="true">todo<br>el día</span>';
    let columnas = '';
    let hayTodoDia = false;
    const huecosSemana = [];

    for (let i = 0; i < 7; i++) {
      const f = D.sumarDias(lunes, i);
      const lista = porDia.get(f) || [];
      const esHoy = f === hoy;
      const pagos = lista.filter(it => duenoInstancia(it) === 'finanzas');
      cabeza += `
        <button type="button" class="wk-day ${esHoy ? 'today' : ''} ${f === UI.fechaSel ? 'selected' : ''}" data-action="zoom-to-day" data-date="${f}" aria-label="Ver ${esc(D.formatearFechaLarga(f))}">
          <span class="wk-dow">${D.DIAS_LETRA[i]}</span>
          <span class="wk-num tabular">${D.parseYmd(f).getDate()}</span>
          ${pagos.length ? `<i class="wk-pay" style="background:${obtenerCalendario('finanzas').color}" title="${pagos.length} de finanzas"></i>` : ''}
        </button>`;

      const deTodoDia = lista.filter(it => it.todoElDia);
      if (deTodoDia.length) hayTodoDia = true;
      todoDia += `<div class="wk-allday-cell">${deTodoDia.slice(0, 3).map(it => `
        <button type="button" class="wk-allday-bar ${esPropuestaPendiente(it) ? 'is-proposal' : ''}" style="${varsColorCalendario(it.calendarioId)}" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}" aria-label="${esc(it.titulo)}, todo el día"></button>`).join('')}</div>`;

      // Huecos en que los dos están libres (hoy y días por venir). Sin «Coincidencias» solo se
      // marcan los realistas para verse (tardes entre semana, desde la mañana el fin de semana);
      // con «Coincidencias» aparece todo hueco de 1 h o más.
      let franjas = '';
      if (f >= hoy) {
        const inicioDia = UI.coincidencias ? 8 * 60 : (i >= 5 ? 9 * 60 : 17 * 60);
        const desde = Math.max(hMin * 60, inicioDia, esHoy ? Math.ceil(ahora / 30) * 30 : 0);
        huecosLibres(f, desde, Math.min(hMax * 60, 23 * 60), UI.coincidencias ? 60 : 90).forEach(([a, b]) => {
          huecosSemana.push([f, a, b]);
          franjas += `<button type="button" class="wk-free" style="--cal:${colorJuntos()};top:${y(a)}px;height:${y(b) - y(a)}px" data-action="propose-on" data-date="${f}" data-min="${a}" aria-label="Libres los dos ${D.minutosAHm(a)} a ${D.minutosAHm(b)}: proponer plan"></button>`;
        });
      }

      const bloques = lista.filter(it => !it.todoElDia).map(it => {
        const dueno = duenoInstancia(it);
        const carril = dueno === 'Arturo' ? 'lane-a' : dueno === 'Mariana' ? 'lane-m' : dueno === 'ambos' ? 'lane-both' : 'lane-other';
        const top = y(it.iniMinDia);
        const alto = Math.max(7, y(Math.max(it.finMinDia, it.iniMinDia + 20)) - top);
        return `<button type="button" class="wk-ev ${carril} ${it.completado ? 'done' : ''} ${esPropuestaPendiente(it) ? 'is-proposal' : ''}" style="${varsColorCalendario(it.calendarioId)}top:${top}px;height:${alto}px" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}" aria-label="${esc(it.titulo)}, ${esc(D.textoHorarioInstancia(it))}">${alto >= 30 && (carril === 'lane-both' || carril === 'lane-other') ? `<span>${esc(it.titulo)}</span>` : ''}</button>`;
      }).join('');

      const ajenos = ocupadoAjenoDia(f).map(o => {
        const top = y(o.ini);
        return `<span class="wk-ev lane-${o.persona === 'Arturo' ? 'a' : 'm'} is-busy" style="--cal:${colorPersona(o.persona)};top:${top}px;height:${Math.max(7, y(o.fin) - top)}px" title="Ocupado"></span>`;
      }).join('');

      columnas += `<div class="wk-col ${esHoy ? 'today' : ''} ${i >= 5 ? 'wknd' : ''}">${franjas}${ajenos}${bloques}</div>`;
    }

    let horas = '';
    for (let h = hMin; h <= hMax; h++) {
      horas += `<span class="wk-hour tabular" style="top:${(h - hMin) * H}px">${D.pad2(h)}:00</span>`;
    }

    const lineaAhora = hoy >= lunes && hoy <= domingo && ahora >= hMin * 60 && ahora <= hMax * 60
      ? `<span class="wk-now" style="top:${y(ahora)}px;--col:${D.diferenciaDias(lunes, hoy)}" aria-hidden="true"></span>` : '';

    const proximosHuecos = huecosSemana
      .sort((a, b) => (a[0] === b[0] ? (b[2] - b[1]) - (a[2] - a[1]) : a[0] < b[0] ? -1 : 1))
      .filter((h, idx, arr) => idx === 0 || arr[idx - 1][0] !== h[0])
      .slice(0, 3);

    const resumen = [
      `<span class="tabular">${totales.total} ${totales.total === 1 ? 'evento' : 'eventos'}</span>`,
      `<span><i style="background:${colorPersona('Arturo')}"></i>${esc(obtenerCalendario('arturo').nombre)} <b class="tabular">${totales.Arturo}</b></span>`,
      `<span><i style="background:${colorPersona('Mariana')}"></i>${esc(obtenerCalendario('mariana').nombre)} <b class="tabular">${totales.Mariana}</b></span>`,
      `<span><i style="background:${colorJuntos()}"></i>Juntos <b class="tabular">${totales.ambos}</b></span>`
    ].join('');

    return `
      ${htmlFiltroPersonas()}
      <section class="wk ${UI.coincidencias ? 'is-coinc' : ''}" style="--hour-h:${H}px;--wk-h:${(hMax - hMin) * H}px">
        <div class="wk-head">${cabeza}</div>
        ${hayTodoDia ? `<div class="wk-allday">${todoDia}</div>` : ''}
        <div class="wk-body">
          <div class="wk-hours" aria-hidden="true">${horas}</div>
          <div class="wk-grid">${columnas}${lineaAhora}</div>
        </div>
      </section>
      <div class="wk-legend">
        <button type="button" class="wk-legend-key coinc-btn ${UI.coincidencias ? 'active' : ''}" data-action="toggle-coincidencias" aria-pressed="${Boolean(UI.coincidencias)}"><span class="hatch-swatch" aria-hidden="true"></span>${UI.coincidencias ? 'Coincidencias: todas' : 'Libres los dos'}</button>
        <span class="wk-legend-key"><i style="background:${colorPersona('Arturo')}"></i><i style="background:${colorPersona('Mariana')}"></i>izquierda · derecha</span>
      </div>
      ${proximosHuecos.length ? `
        <div class="slot-list">
          ${proximosHuecos.map(([f, a, b]) => {
            const d = D.parseYmd(f);
            return `
              <button type="button" class="slot-row" data-action="propose-on" data-date="${f}" data-min="${a}">
                <span class="slot-when tabular"><b>${esc(D.DIAS_CORTOS[D.indiceLunes(d)])} ${d.getDate()}</b> · ${D.minutosAHm(a)}–${D.minutosAHm(b)}</span>
                <span class="slot-add" aria-hidden="true">${ICONOS.plus}</span>
                <span class="visually-hidden">Proponer plan</span>
              </button>`;
          }).join('')}
        </div>` : ''}
      <p class="week-summary">${resumen}</p>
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

  /** Color del dueño de un evento: persona, los dos, finanzas o el color de su calendario. */
  function colorDueno(it) {
    const d = duenoInstancia(it);
    if (d === 'Arturo' || d === 'Mariana') return colorPersona(d);
    if (d === 'ambos') return colorJuntos();
    return obtenerCalendario(it.calendarioId).color;
  }

  function htmlVistaMes() {
    const modo = Store.P.modoMes || 'compacta';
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
      const calor = nivelCalor(evs.filter(ev => !ev.esFestivoAuto).length);
      const clases = [
        'm-cell',
        `heat-${c.enMes ? calor : 0}`,
        !c.enMes ? 'outside' : '',
        c.wknd ? 'wknd' : '',
        esHoy ? 'today' : '',
        esSel ? 'selected' : ''
      ].filter(Boolean).join(' ');

      let interior = '';
      if (modo === 'compacta') {
        // Un punto por dueño (Arturo, Mariana, los dos, finanzas…): quién tiene algo ese día
        const colores = [];
        evs.forEach(ev => {
          const col = colorDueno(ev);
          if (colores.indexOf(col) < 0) colores.push(col);
        });
        interior = `<div class="compact-dots">${colores.slice(0, 3).map(col => `<i style="background:${col}"></i>`).join('')}</div>`;
      } else if (modo === 'apilada') {
        const barras = evs.slice(0, 3).map(ev =>
          `<span class="stack-bar ${ev.tipo === 'recordatorio' ? 'reminder' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="--cal:${colorDueno(ev)}"></span>`
        ).join('');
        const extra = evs.length > 3 ? `<span class="stack-more">+${evs.length - 3}</span>` : '';
        interior = `<div class="stack-bars">${barras}${extra}</div>`;
      } else {
        const maxPills = 2;
        const pills = evs.slice(0, maxPills).map(ev => `
          <div class="cell-pill ${ev.completado ? 'done' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="${varsColorCalendario(ev.calendarioId)}--dueno:${colorDueno(ev)}" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${c.fecha}">
            ${esc(ev.titulo)}
          </div>
        `).join('');
        const extra = evs.length > maxPills ? `<span class="cell-more">+${evs.length - maxPills}</span>` : '';
        interior = `<div class="cell-pills">${pills}${extra}</div>`;
      }

      htmlCeldas += `
        <div class="${clases} tabular" role="button" tabindex="0" data-action="tap-month-cell" data-date="${c.fecha}" aria-label="${D.formatearFechaLarga(c.fecha)}, ${evs.length} eventos">
          <span class="m-num">${c.dia}</span>
          ${interior}
        </div>
      `;
    }

    const delDiaSel = porDia.get(UI.fechaSel) || expandirVista(visibles, UI.fechaSel, UI.fechaSel);
    const esSelHoy = UI.fechaSel === hoy;
    const dSel = D.parseYmd(UI.fechaSel);
    const libreSel = !expandirVista(null, UI.fechaSel, UI.fechaSel).some(cuentaComoPlan);
    const libresSel = UI.fechaSel >= hoy
      ? huecosLibres(UI.fechaSel, esSelHoy ? Math.max(8 * 60, Math.ceil(D.ahoraMinutos() / 30) * 30) : 8 * 60, 23 * 60, 60)
      : [];

    const resumenHTML = `
      <section class="day-summary-panel">
        <div class="day-summary-header">
          <h2 class="day-summary-title">${esc(D.DIAS_LARGOS[D.indiceLunes(dSel)])} ${dSel.getDate()}${esSelHoy ? ' · hoy' : ''}</h2>
          <button type="button" class="open-day-link" data-action="zoom-to-day" data-date="${UI.fechaSel}">Ver día</button>
        </div>
        ${delDiaSel.length
          ? `<div class="agenda-card-list">${delDiaSel.map(ev => htmlTarjetaEventoFila(ev, hoy)).join('')}</div>`
          : libreSel && UI.fechaSel >= hoy
            ? `<div class="free-pill free-pill-lg" style="--cal:${colorJuntos()}"><span>Día libre para los dos</span><button type="button" class="free-pill-btn" data-action="propose-on" data-date="${UI.fechaSel}">Proponer plan</button></div>`
            : `<button type="button" class="empty-day-box" data-action="open-create">Sin eventos · toca para agregar</button>`
        }
        ${delDiaSel.length && libresSel.length ? `
          <button type="button" class="slot-row" data-action="propose-on" data-date="${UI.fechaSel}" data-min="${libresSel[0][0]}">
            <span class="slot-when tabular"><span class="hatch-swatch" aria-hidden="true"></span>Libres los dos · ${D.minutosAHm(libresSel[0][0])}–${D.minutosAHm(libresSel[0][1])}</span>
            <span class="slot-add" aria-hidden="true">${ICONOS.plus}</span>
            <span class="visually-hidden">Proponer plan</span>
          </button>` : ''}
      </section>
    `;

    return `
      ${htmlFiltroPersonas()}
      ${cabDias}
      <div class="month-grid mode-${modo}" id="month-grid">${htmlCeldas}</div>
      ${htmlSelectorModoMes()}
      ${resumenHTML}
    `;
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
        ${htmlSelectorModoMes()}
        <div class="month-list-stream">
          <div class="empty-day-box">No hay eventos visibles en ${D.MESES[UI.mes]} ${UI.anio}.</div>
        </div>
      `;
    }

    let html = htmlFiltroPersonas() + htmlSelectorModoMes() + '<div class="month-list-stream">';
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
            : '<div class="empty-day-box">Hoy está libre · Toca + para programar algo</div>'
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

    const hora = ev.todoElDiaEvento || ev.segmento === 'medio' ? 'Todo el día' : (ev.inicioHora || D.minutosAHm(ev.iniMinDia));

    const subPartes = [];
    if (esPropuestaPendiente(ev)) {
      const para = ev.origen.propuesta_para;
      subPartes.push(para === perfilYo() ? `Propuesta de ${ev.creadoPor || perfilPareja()}` : `Esperando a ${para}`);
    }
    if (!ev.todoElDia && ev.tipo !== 'recordatorio') subPartes.push(D.textoHorarioInstancia(ev));
    if (ev.ubicacion) subPartes.push(ev.ubicacion);
    else if (!subPartes.length) subPartes.push(cal.nombre);

    const mostrarCheck = !ev.esFestivoAuto && (ev.tipo === 'recordatorio' || ev.calendarioId === 'finanzas' || ev.calendarioId === 'recordatorios');

    return `
      <div class="agenda-row-card tabular ${ev.completado ? 'done' : ''} ${esAhora ? 'is-now' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="${varsColorCalendario(ev.calendarioId)}--dueno:${colorDueno(ev)}">
        <span class="agenda-time-tag ${hora === 'Todo el día' ? 'is-allday' : ''}">${esAhora ? 'Ahora' : esc(hora)}</span>
        <div class="agenda-row-main" role="button" tabindex="0" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
          <p class="agenda-row-title">${esc(ev.titulo)}</p>
          <p class="agenda-row-sub">${esc(subPartes.join(' · '))}</p>
        </div>
        <div class="agenda-row-right">
          ${mostrarCheck ? `
            <button type="button" class="check-circle ${ev.completado ? 'checked' : ''}" data-action="toggle-complete" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}" data-occ="${ev.fechaOcurrencia}" aria-label="Marcar completado">
              ${ev.completado ? ICONOS.check : ''}
            </button>
          ` : '<i class="owner-dot" aria-hidden="true"></i>'}
        </div>
      </div>
    `;
  }

  /* =========================================================================
     Nivel 3: Vista Día · La intersección
     Dos líneas (una por persona) recorren el día; convergen al centro en lo que
     hacen juntos y se separan después. El tiempo libre de los dos va tramado.
     ========================================================================= */
  const HORA_PX = 56;
  const X_ARTURO = 14;
  const X_JUNTOS = 38;
  const X_MARIANA = 64;

  function htmlVistaDia() {
    const hoy = D.hoyYmd();
    const lunesSemana = D.inicioSemanaLunes(UI.fechaSel);
    const visibles = Store.filtroVisibilidad();

    // Tira de la semana arriba (L M X J V S D)
    let tiraHTML = '';
    for (let i = 0; i < 7; i++) {
      const f = D.sumarDias(lunesSemana, i);
      const esSel = f === UI.fechaSel;
      tiraHTML += `
        <button type="button" class="w-day-btn tabular ${i >= 5 ? 'wknd' : ''} ${f === hoy ? 'today' : ''} ${esSel ? 'selected' : ''}" data-action="select-day-in-strip" data-date="${f}" aria-current="${esSel ? 'date' : 'false'}">
          <span class="w-day-let">${D.DIAS_LETRA[i]}</span>
          <span class="w-day-num">${D.parseYmd(f).getDate()}</span>
        </button>
      `;
    }

    const instanciasDia = expandirVista(visibles, UI.fechaSel, UI.fechaSel);
    const todoDia = instanciasDia.filter(it => it.todoElDia);
    const conHora = instanciasDia.filter(it => !it.todoElDia);

    // Todo el día: los pagos se agrupan en una sola línea de Finanzas
    const pagosDia = todoDia.filter(it => duenoInstancia(it) === 'finanzas');
    const otrosTodoDia = todoDia.filter(it => duenoInstancia(it) !== 'finanzas');
    const pagosPend = pagosDia.filter(it => !it.completado);
    const pillFinanzas = pagosDia.length ? `
      <button type="button" class="allday-pill finance-group" style="${varsColorCalendario('finanzas')}" data-action="open-finanzas">
        <i></i>
        <span><b>Finanzas</b> · ${esc(pagosDia.map(p => p.titulo).slice(0, 2).join(', '))}${pagosDia.length > 2 ? '…' : ''}</span>
        <em class="tabular">${pagosPend.length || '✓'}</em>
      </button>` : '';

    const todoElDiaHTML = (otrosTodoDia.length || pagosDia.length) ? `
      <section class="allday-strip" aria-label="Eventos de todo el día">
        <span class="allday-label">Todo el día</span>
        <div class="allday-pills">
          ${pillFinanzas}
          ${otrosTodoDia.map(ev => `
            <button type="button" class="allday-pill ${ev.completado ? 'done' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="${varsColorCalendario(ev.calendarioId)}--dueno:${colorDueno(ev)}" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
              <i></i>
              <span>${esc(ev.titulo)}</span>
            </button>
          `).join('')}
        </div>
      </section>
    ` : '';

    // Cabecera: el nombre de cada persona sobre su línea
    const columnasHTML = `
      <div class="pair-cols-head" aria-hidden="true">
        <span class="pair-col-name" style="left:${X_ARTURO}%;--cal:${colorPersona('Arturo')}"><i></i>${esc(obtenerCalendario('arturo').nombre)}</span>
        <span class="pair-col-name" style="left:${X_MARIANA}%;--cal:${colorPersona('Mariana')}"><i></i>${esc(obtenerCalendario('mariana').nombre)}</span>
      </div>`;

    // 24 filas de horas (00:00 a 23:00): tocar una hora crea un evento ahí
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

    const ALTO_TOTAL = 24 * HORA_PX;
    const y = m => Math.round((m / 60) * HORA_PX * 10) / 10;
    const finDe = it => Math.max(it.finMinDia, it.iniMinDia + 20);

    const deA = conHora.filter(it => duenoInstancia(it) === 'Arturo');
    const deM = conHora.filter(it => duenoInstancia(it) === 'Mariana');
    const juntos = conHora.filter(it => duenoInstancia(it) === 'ambos');
    const otros = conHora.filter(it => {
      const d = duenoInstancia(it);
      return d !== 'Arturo' && d !== 'Mariana' && d !== 'ambos';
    });

    // Tramos en que las dos líneas se juntan al centro (planes de los dos, unidos si están cerca)
    const T = 34;
    const tramos = juntos
      .map(it => [y(it.iniMinDia), y(finDe(it))])
      .sort((a, b) => a[0] - b[0])
      .reduce((acc, t) => {
        const ult = acc[acc.length - 1];
        if (ult && t[0] - T * 2 <= ult[1]) ult[1] = Math.max(ult[1], t[1]);
        else acc.push([t[0], t[1]]);
        return acc;
      }, []);

    const rutaPersona = x => {
      let d = `M${x} 0`;
      tramos.forEach(([s, e]) => {
        const s0 = Math.max(0, s - T);
        const e1 = Math.min(ALTO_TOTAL, e + T);
        d += ` L${x} ${s0} C${x} ${(s0 + s) / 2} ${X_JUNTOS} ${(s0 + s) / 2} ${X_JUNTOS} ${s}`;
        d += ` L${X_JUNTOS} ${e} C${X_JUNTOS} ${(e + e1) / 2} ${x} ${(e + e1) / 2} ${x} ${e1}`;
      });
      return d + ` L${x} ${ALTO_TOTAL}`;
    };

    const tramo = (x, it, clase, color) =>
      `<path class="${clase} ${esPropuestaPendiente(it) ? 'is-proposal' : ''} ${it.completado ? 'done' : ''}" d="M${x} ${y(it.iniMinDia)} L${x} ${y(finDe(it))}" stroke="${color}" vector-effect="non-scaling-stroke"/>`;

    const ajenos = ocupadoAjenoDia(UI.fechaSel);
    const lineasSVG = `
      <svg class="day-lines" viewBox="0 0 100 ${ALTO_TOTAL}" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path class="day-line" d="${rutaPersona(X_ARTURO)}" stroke="${colorPersona('Arturo')}" vector-effect="non-scaling-stroke"/>
        <path class="day-line" d="${rutaPersona(X_MARIANA)}" stroke="${colorPersona('Mariana')}" vector-effect="non-scaling-stroke"/>
        ${deA.map(it => tramo(X_ARTURO, it, 'day-busy', colorPersona('Arturo'))).join('')}
        ${deM.map(it => tramo(X_MARIANA, it, 'day-busy', colorPersona('Mariana'))).join('')}
        ${ajenos.map(o => `<path class="day-busy is-private" d="M${o.persona === 'Arturo' ? X_ARTURO : X_MARIANA} ${y(o.ini)} L${o.persona === 'Arturo' ? X_ARTURO : X_MARIANA} ${y(o.fin)}" stroke="${colorPersona(o.persona)}" vector-effect="non-scaling-stroke"/>`).join('')}
        ${juntos.map(it => tramo(X_JUNTOS, it, 'day-joint', colorJuntos())).join('')}
      </svg>`;

    // Nodos con su etiqueta; si dos etiquetas chocan en la misma línea, la segunda baja
    const ultimaEtiqueta = { a: -999, m: -999, j: -999 };
    const nodo = (it, x, carril, color, anchoMax) => {
      const top = y(it.iniMinDia);
      const etiquetaTop = Math.max(top - 9, ultimaEtiqueta[carril] + 4);
      ultimaEtiqueta[carril] = etiquetaTop + 36;
      const hora = it.tipo === 'recordatorio' ? it.inicioHora : D.textoHorarioInstancia(it);
      return `
        <button type="button" class="day-node ${carril === 'j' ? 'is-joint' : ''} ${carril === 'o' ? 'is-other' : ''} ${it.completado ? 'done' : ''} ${esPropuestaPendiente(it) ? 'is-proposal' : ''}" style="--cal:${color};left:${x}%;top:${top}px;width:${anchoMax}%" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}" aria-label="${esc(it.titulo)}, ${esc(hora)}">
          <i class="day-node-dot"></i>
          <span class="day-node-label" style="top:${etiquetaTop - top}px">
            <span class="day-node-time tabular">${esc(hora)}</span>
            <span class="day-node-title">${esc(it.titulo)}</span>
            ${it.ubicacion ? `<span class="day-node-loc">${esc(it.ubicacion)}</span>` : ''}
          </span>
        </button>`;
    };
    const nodosHTML = [
      ...deA.map(it => nodo(it, X_ARTURO, 'a', colorPersona('Arturo'), X_MARIANA - X_ARTURO - 2)),
      ...deM.map(it => nodo(it, X_MARIANA, 'm', colorPersona('Mariana'), 100 - X_MARIANA)),
      ...juntos.map(it => nodo(it, X_JUNTOS, 'j', colorJuntos(), 100 - X_JUNTOS)),
      ...otros.map(it => nodo(it, X_JUNTOS, 'o', colorDueno(it), 100 - X_JUNTOS))
    ].join('');

    // Franjas en que los dos están libres (de 8:00 a 23:00, de al menos 1 h)
    const esHoySel = UI.fechaSel === hoy;
    const desdeLibre = esHoySel ? Math.max(8 * 60, Math.ceil(D.ahoraMinutos() / 30) * 30) : 8 * 60;
    const libres = UI.fechaSel < hoy ? [] : huecosLibres(UI.fechaSel, desdeLibre, 23 * 60, 60);
    const franjasHTML = libres.map(([ini, fin]) => {
      const top = y(ini);
      const alto = y(fin) - top;
      return `
        <div class="free-band" style="--cal:${colorJuntos()};top:${top}px;height:${alto}px">
          <span class="free-band-txt tabular">${D.minutosAHm(ini)}–${D.minutosAHm(fin)}<small>Libres los dos</small></span>
          <button type="button" class="free-pill-btn" data-action="propose-on" data-date="${UI.fechaSel}" data-min="${ini}">Proponer</button>
        </div>`;
    }).join('');

    const lineaAhoraHTML = esHoySel
      ? `<div class="now-line" id="now-time-line" style="top:${y(D.ahoraMinutos())}px" aria-label="Hora actual"></div>`
      : '';

    return `
      <div class="day-sticky-top">
        <section class="week-strip-bar" id="week-strip-bar">
          <div class="week-strip-grid">${tiraHTML}</div>
        </section>
        ${todoElDiaHTML}
        ${columnasHTML}
      </div>
      <div class="timeline-scroll" id="timeline-scroll">
        <div class="timeline-canvas" style="--hour-h:${HORA_PX}px">
          ${horasHTML}
          <div class="timeline-events-layer">
            ${franjasHTML}
            ${lineasSVG}
            ${nodosHTML}
          </div>
          ${lineaAhoraHTML}
        </div>
      </div>
    `;
  }

  function centrarScrollDia() {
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
      row.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  /* =========================================================================
     Hojas Modales: Crear/Editar, Detalle, Calendarios, Buscar y Pareja QR
     ========================================================================= */
  function abrirSheet(config) {
    UI.sheet = config;
    document.documentElement.classList.add('modal-open');
    document.getElementById('sheet-backdrop').classList.add('open');
    document.getElementById('sheet-panel').classList.add('open');
    pintarSheet();
  }

  function cerrarSheet() {
    UI.sheet = null;
    UI.comentarioBorrador = '';
    UI.form = null;
    UI.nuevoCalAbierto = false;
    UI.calEdit = null;
    document.documentElement.classList.remove('modal-open');
    document.getElementById('sheet-backdrop').classList.remove('open');
    document.getElementById('sheet-panel').classList.remove('open');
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
    const fechaBase = opts.fecha || UI.fechaSel || D.hoyYmd();
    const horaIni = opts.hora != null ? `${D.pad2(opts.hora)}:00` : '18:00';
    const horaFin = opts.hora != null ? `${D.pad2(Math.min(23, opts.hora + 1))}:${opts.hora >= 23 ? '59' : '00'}` : '19:00';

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
    UI.form = {
      esNuevo: false,
      id: ev.id,
      tipo: ev.tipo || 'evento',
      titulo: ev.titulo || '',
      todo_el_dia: !!ev.todo_el_dia,
      inicio_fecha: ev.inicio_fecha || UI.fechaSel,
      inicio_hora: ev.inicio_hora || '18:00',
      fin_fecha: ev.fin_fecha || ev.inicio_fecha || UI.fechaSel,
      fin_hora: ev.fin_hora || '19:00',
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
  /**
   * Coincidencias de un día: una línea por persona con sus tramos ocupados, el tiempo libre
   * de los dos tramado y el horario elegido marcado. Se usa al crear y al responder propuestas.
   */
  function htmlCarrilesDisponibilidad(fecha, ini, dur, excluirId) {
    const DESDE = 8 * 60;
    const HASTA = 24 * 60;
    const occ = ocupacionDia(fecha, excluirId);
    const pct = m => Math.max(0, Math.min(100, ((m - DESDE) / (HASTA - DESDE)) * 100));
    const libres = huecosLibres(fecha, DESDE, HASTA, 30, excluirId);
    const elegido = libres.find(([a, b]) => a <= ini && b >= ini + dur) || libres.find(([a, b]) => b - a >= 60);
    const carril = p => `
      <div class="avail-lane" style="--cal:${colorPersona(p)}">
        <span class="avail-name">${esc(obtenerCalendario(calIdDePersona(p)).nombre)}</span>
        <span class="avail-track">
          ${occ[p].map(([a, b]) => `<i class="avail-busy" style="left:${pct(a)}%;width:${Math.max(1.2, pct(b) - pct(a))}%"></i>`).join('')}
        </span>
      </div>`;
    const marcas = [];
    for (let h = 9; h <= 24; h += 3) marcas.push(h);
    return {
      elegido,
      html: `
        <div class="avail-grid">
          <div class="avail-scale tabular" aria-hidden="true">
            ${marcas.map(h => `<span style="left:${pct(h * 60)}%">${h === 24 ? '24' : h}</span>`).join('')}
          </div>
          <div class="avail-lanes">
            ${libres.map(([a, b]) => `<span class="avail-free" style="left:${pct(a)}%;width:${pct(b) - pct(a)}%">${pct(b) - pct(a) > 18 ? `<b class="tabular">${D.minutosAHm(a)}–${D.minutosAHm(b)}</b>` : ''}</span>`).join('')}
            <i class="avail-slot" style="left:${pct(ini)}%;width:${Math.max(1.2, pct(ini + dur) - pct(ini))}%"></i>
            ${carril('Arturo')}
            ${carril('Mariana')}
          </div>
        </div>`
    };
  }

  function htmlDisponibilidadFormulario(f) {
    const ini = D.hmAMinutos(f.inicio_hora);
    let fin = f.fin_fecha === f.inicio_fecha ? D.hmAMinutos(f.fin_hora) : 24 * 60;
    if (fin <= ini) fin = Math.min(24 * 60, ini + 60);
    const dur = Math.max(30, fin - ini);
    const occ = ocupacionDia(f.inicio_fecha, f.id);
    const choca = PERSONAS.filter(p => occ[p].some(([a, b]) => a < ini + dur && b > ini));

    const hoy = D.hoyYmd();
    const desdeSug = f.inicio_fecha === hoy ? Math.max(8 * 60, Math.ceil(D.ahoraMinutos() / 60) * 60) : 8 * 60;
    const sugerencias = [];
    huecosLibres(f.inicio_fecha, desdeSug, 23 * 60, dur, f.id).forEach(([a, b]) => {
      for (let m = Math.ceil(a / 60) * 60; m + dur <= b && sugerencias.length < 8; m += 60) sugerencias.push(m);
    });
    // Prioriza la tarde-noche, que es cuando más coinciden
    const orden = sugerencias.filter(m => m >= 18 * 60).concat(sugerencias.filter(m => m < 18 * 60)).slice(0, 8).sort((a, b) => a - b);
    const disp = htmlCarrilesDisponibilidad(f.inicio_fecha, ini, dur, f.id);

    return `
      <section class="avail-card">
        <div class="avail-head">
          <span class="section-caption">Libres los dos · ${esc(fechaCorta(f.inicio_fecha))}</span>
          <span class="${choca.length ? 'avail-warn' : 'avail-ok'}">${choca.length
            ? (choca.length === 2 ? 'Los dos tienen algo' : `${esc(choca[0])} tiene algo`)
            : 'Los dos libres'}</span>
        </div>
        ${disp.html}
        ${orden.length ? `
          <div class="avail-sugs">
            <span class="avail-sugs-lbl">Horas libres juntos</span>
            <div class="avail-sugs-scroll">
              ${orden.map(m => `<button type="button" class="guest-pill tabular ${m === ini ? 'active' : ''}" data-action="form-pick-slot" data-min="${m}">${D.minutosAHm(m)}</button>`).join('')}
            </div>
          </div>` : ''}
      </section>`;
  }

  function pintarSheetFormulario(header, body) {
    const f = UI.form;
    const esRec = f.tipo === 'recordatorio';
    const calSel = obtenerCalendario(f.calendario_id);
    const cals = Store.calendariosActivos();

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel sheet-btn-icon" data-action="close-sheet" aria-label="Cancelar">${ICONOS.close}</button>
      <h2 class="sheet-header-title" id="sheet-title">${f.esNuevo ? (esRec ? 'Nuevo recordatorio' : 'Nuevo evento') : 'Editar'}</h2>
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
      <div class="card-group title-card">
        <input type="text" class="title-input" id="form-titulo-input" placeholder="${esRec ? 'Título del recordatorio' : '¿Qué vamos a hacer?'}" value="${esc(f.titulo)}" maxlength="140" autocomplete="off" aria-label="Título">
      </div>

      ${!esRec ? `
        <div class="para-grid" role="radiogroup" aria-label="Para quién es">
          ${[
            ['yo', perfilYo(), colorPersona(perfilYo())],
            ['pareja', perfilPareja(), colorPersona(perfilPareja())],
            ['juntos', 'Los dos', colorJuntos()]
          ].map(([k, lbl, col]) => `
            <button type="button" class="para-btn ${f.para === k ? 'active' : ''}" style="--cal:${col}" role="radio" aria-checked="${f.para === k}" data-action="form-set-para" data-val="${k}">
              <span>${esc(lbl)}</span>
            </button>`).join('')}
        </div>
      ` : ''}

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
              <p class="row-title">${f.reproponer ? 'Proponer otra fecha' : 'Enviar como propuesta'}</p>
              <p class="row-sub">Le llega a Propuestas de ${esc(perfilPareja())} para aceptar o cambiar</p>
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
            <textarea class="notes-textarea" id="form-notas" placeholder="Notas, monto de pago (por ejemplo $1,200) o detalles…">${esc(f.notas)}</textarea>
          </div>
        </div>
      </details>

      <button type="button" class="btn-block primary-white btn-save-bottom" data-action="save-form">${f.enviarPropuesta && !esRec ? 'Enviar propuesta' : (esRec ? 'Guardar recordatorio' : 'Guardar evento')}</button>
      <div class="form-type-switch" role="tablist" aria-label="Tipo de elemento">
        <button type="button" class="form-seg-btn ${!esRec ? 'active' : ''}" role="tab" aria-selected="${!esRec}" data-action="form-set-type" data-val="evento">Evento</button>
        <span aria-hidden="true">·</span>
        <button type="button" class="form-seg-btn ${esRec ? 'active' : ''}" role="tab" aria-selected="${esRec}" data-action="form-set-type" data-val="recordatorio">Recordatorio</button>
      </div>
    `;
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
      <button type="button" class="sheet-btn-cancel sheet-btn-icon" data-action="close-sheet" aria-label="Cerrar">${ICONOS.arrowLeft}</button>
      <h2 class="sheet-header-title visually-hidden" id="sheet-title">${inst.tipo === 'recordatorio' ? 'Recordatorio' : 'Detalle'}</h2>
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
        <p class="detail-date">${esc(D.formatearFechaLarga(inst.fecha))}</p>
        <h3 class="detail-title">${esc(inst.titulo)}</h3>
        <p class="detail-meta tabular">${ICONOS.clock}<span>${esc(horarioStr)}</span></p>
        ${!esAuto && duenoInstancia(inst) === 'ambos' ? svgConvergencia(esPropuestaPendiente(inst)) : ''}
        <div class="detail-cal-tag">
          <span class="cal-dot-inline" style="background:${colorCal(cal)}"></span>
          <span>${esc(cal.nombre)}</span>
        </div>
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
            <a href="${esc(linkUbicacion)}" target="_blank" rel="noopener noreferrer" class="text-link" style="flex-shrink:0;">
              ${esVideo ? 'Unirse' : 'Mapa'} ›
            </a>
          </div>
        ` : ''}
        ${inst.invitados ? `
          <div class="card-row">
            <span class="card-row-label">${ICONOS.users}<span>Invitados</span></span>
            <span class="row-value">${esc(inst.invitados)}</span>
          </div>
        ` : ''}
        ${!esAuto ? `
          <div class="card-row">
            <span class="card-row-label">${ICONOS.bell}<span>Aviso</span></span>
            <span class="row-value">${esc(D.textoAviso(inst.avisos))}</span>
          </div>
        ` : ''}
        ${inst.notas ? `
          <div class="field-stack">
            <label>Notas</label>
            <div class="notes-text">${esc(inst.notas)}</div>
          </div>
        ` : ''}
        ${inst.creadoPor ? `
          <div class="card-row">
            <span class="row-sub">Registrado por ${esc(inst.creadoPor)}${inst.actualizadoPor && inst.actualizadoPor !== inst.creadoPor ? ' · editado por ' + esc(inst.actualizadoPor) : ''}</span>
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
          <p class="proposal-from"><span>${esc(autor)} propone</span></p>
          ${htmlConflictos(inst)}
          <div class="proposal-actions">
            <button type="button" class="btn-block accept" data-action="proposal-accept" data-event-id="${esc(inst.eventoId)}">Aceptar el plan</button>
            <button type="button" class="text-link" data-action="proposal-reschedule" data-event-id="${esc(inst.eventoId)}">Proponer otra fecha</button>
            <button type="button" class="text-link" data-action="proposal-reject" data-event-id="${esc(inst.eventoId)}">Rechazar</button>
          </div>
        </div>`;
    }
    const texto = prop === 'pendiente'
      ? `Esperando la respuesta de ${para}`
      : prop === 'aceptada' ? `${para} aceptó el plan` : `${para} no puede · la propuesta quedó rechazada`;
    return `<div class="proposal-status ${prop}" style="--cal:${colorJuntos()}"><span>${esc(texto)}</span></div>`;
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
        <p class="arrive-title">Notas compartidas${lista.length ? ` <span class="tabular">${lista.length}</span>` : ''}</p>
        ${lista.length ? `
          <div class="note-thread">
            ${lista.map(c => `
              <div class="note-bubble ${c.autor === yo ? 'mine' : ''}" style="--cal:${PERSONAS.indexOf(c.autor) >= 0 ? colorPersona(c.autor) : '#8A8C85'}">
                <small><b>${esc(c.autor)}</b>${c.en ? ' · ' + esc(new Date(c.en).toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })) : ''}</small>
                <span>${esc(c.texto)}</span>
              </div>`).join('')}
          </div>` : ''}
        <div class="note-compose">
          <label class="visually-hidden" for="note-input">Escribir nota a ${esc(perfilPareja())}</label>
          <input type="text" id="note-input" class="inline-input" maxlength="500" placeholder="Añadir nota" value="${esc(UI.comentarioBorrador)}" autocomplete="off" data-event-id="${esc(inst.eventoId)}">
          <button type="button" class="note-send" style="--cal:${colorJuntos()}" data-action="send-comment" data-event-id="${esc(inst.eventoId)}" aria-label="Enviar nota">${ICONOS.plane}</button>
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
      <h2 class="sheet-header-title" id="sheet-title">Ajustes</h2>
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
            ${COLORES_IDENTIDAD[c.id] ? `
            <p class="row-sub">Su color es fijo: identifica a ${c.id === 'novios' ? 'los dos' : c.id === 'finanzas' ? 'las finanzas' : esc(c.nombre)} en toda la app.</p>` : `
            <div class="color-swatches">
              ${PALETA_CALENDARIOS.map(col => `
                <button type="button" class="color-swatch ${edit.color === col ? 'active' : ''}" style="background:${col}" data-action="pick-edit-cal-color" data-color="${col}" aria-label="Color ${col}"></button>
              `).join('')}
            </div>`}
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
      ${bannerBloqueo}
      <p class="settings-intro">Calendarios y privacidad. La palomita solo oculta en este teléfono; lo privado no lo ve tu pareja, pero sus horas cuentan como «ocupado» al buscar tiempo libre juntos.</p>
      ${grupos.map(g => `
        <section>
          <p class="section-caption cal-group-caption">${g.icono}<span>${esc(g.titulo)}</span></p>
          <div class="card-group">${renderGrupo(g)}</div>
        </section>`).join('')}

      <div class="settings-foot">
        <span class="tabular">
          ${visibles.size} de ${cals.length} calendarios visibles
        </span>
        <button type="button" class="text-link" data-action="toggle-all-calendars" data-show="${todosVisibles ? '0' : '1'}">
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

      <section>
        <p class="section-caption">Pareja</p>
        <div class="card-group">
          <button type="button" class="card-row card-row-link" data-action="open-sync">
            <span class="card-row-label">${ICONOS.users}<span>Pareja y sincronización</span></span>
            ${ICONOS.chevRight}
          </button>
          <button type="button" class="card-row card-row-link" data-action="open-search">
            <span class="card-row-label">${ICONOS.search}<span>Buscar en la agenda</span></span>
            ${ICONOS.chevRight}
          </button>
        </div>
      </section>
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
      <h2 class="sheet-header-title" id="sheet-title">Propuestas</h2>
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
      const nota = String(e.notas || '').split('\n')[0].trim();
      let disp = null;
      if (conAcciones && inst && !inst.todoElDia) {
        disp = htmlCarrilesDisponibilidad(e.inicio_fecha, inst.iniMinDia, Math.max(30, inst.finMinDia - inst.iniMinDia), e.id);
      }
      return `
        <article class="proposal-card ${e.propuesta}" style="--cal:${colorJuntos()}">
          <p class="proposal-from"><span>${e.propuesta_para === yo ? `${esc(autor)} propone` : `Propusiste a ${esc(e.propuesta_para)}`}</span>
            ${estado ? `<em class="proposal-tag ${e.propuesta}">${esc(estado)}</em>` : ''}</p>
          <button type="button" class="proposal-main" data-action="open-detail" data-event-id="${esc(e.id)}" data-date="${e.inicio_fecha}">
            <span class="proposal-title">${esc(e.titulo)}</span>
            <span class="proposal-when tabular">${ICONOS.calendars}<span>${esc(D.formatearFechaLarga(e.inicio_fecha))} · ${esc(e.todo_el_dia ? 'Todo el día' : e.inicio_hora)}</span></span>
            ${e.ubicacion ? `<span class="proposal-when">${ICONOS.pin}<span>${esc(e.ubicacion)}</span></span>` : ''}
            ${nota ? `<span class="proposal-quote">«${esc(nota)}»</span>` : ''}
          </button>
          ${disp ? `<div class="proposal-avail">${disp.html}${disp.elegido ? `<p class="avail-summary tabular">Ambos libres de ${D.minutosAHm(disp.elegido[0])} a ${D.minutosAHm(disp.elegido[1])}</p>` : ''}</div>` : ''}
          ${conAcciones && inst ? htmlConflictos(inst) : ''}
          ${conAcciones ? `
            <div class="proposal-actions">
              <button type="button" class="btn-block accept" data-action="proposal-accept" data-event-id="${esc(e.id)}">Aceptar el plan</button>
              <button type="button" class="text-link" data-action="proposal-reschedule" data-event-id="${esc(e.id)}">Proponer otra fecha</button>
              <button type="button" class="text-link" data-action="proposal-reject" data-event-id="${esc(e.id)}">Rechazar</button>
            </div>` : ''}
        </article>`;
    };

    let contenido = '';
    if (tab === 'nuevas') contenido = nuevas.map(e => tarjeta(e, true)).join('');
    else if (tab === 'enviadas') contenido = enviadas.map(e => tarjeta(e, false)).join('');
    else contenido = respondidas.map(e => tarjeta(e, false)).join('');

    // Estado vacío útil: próximos días en que los dos están libres
    const hoy = D.hoyYmd();
    const libres = diasLibresParaDos(D.sumarDias(hoy, 1), D.sumarDias(hoy, 45)).slice(0, 3);
    const vacio = `
      <div class="inbox-empty">
        <span class="inbox-empty-ico">${svgMarca('empty-mark')}</span>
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
      <div class="inbox-tabs" role="tablist" aria-label="Propuestas">
        ${pestaña('nuevas', 'Para ti', nuevas.length)}
        ${pestaña('enviadas', 'Enviadas', enviadas.length)}
        ${pestaña('respondidas', 'Respondidas', 0)}
      </div>
      ${contenido || vacio}
      <button type="button" class="btn-block" data-action="propose-on" data-date="${UI.fechaSel >= hoy ? UI.fechaSel : hoy}">Proponer un plan</button>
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
      ['Pagados', hechos]
    ].filter(g => g[1].length);
    const siguiente = pendientes.find(it => it.fecha >= hoy) || pendientes[0];
    const color = obtenerCalendario('finanzas').color;
    const pct = items.length ? Math.round((hechos.length / items.length) * 100) : 0;
    const montoPendiente = pendientes.reduce((t, it) => t + (montoDe(it) || 0), 0);
    const hayMontos = items.some(it => montoDe(it) != null);

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">Finanzas</h2>
      ${Store.esPrivadoMio('finanzas') ? `<span class="private-chip">${ICONOS.lock}<span>Solo tú</span></span>` : '<span style="min-width:68px"></span>'}
    `;

    const fila = it => {
      const d = D.parseYmd(it.fecha);
      const atrasado = !it.completado && it.fecha < hoy;
      const cuando = `${d.getDate()} ${D.MESES_CORTOS[d.getMonth()].toLowerCase()}`;
      const rel = textoRelativoDias(it.fecha);
      const sub = it.completado ? `Pagado · ${cuando}` : atrasado ? `Venció el ${cuando}` : `Vence el ${cuando}${rel === 'hoy' || rel === 'mañana' ? ' · ' + rel : ''}`;
      const monto = montoDe(it);
      return `
        <div class="fin-row ${it.completado ? 'done' : ''} ${atrasado ? 'late' : ''}">
          <button type="button" class="check-square ${it.completado ? 'checked' : ''}" style="--cal:${color}" data-action="toggle-complete-fin" data-event-id="${esc(it.eventoId)}" data-occ="${it.fechaOcurrencia}" data-title="${esc(it.titulo)}" aria-label="${it.completado ? 'Marcar como pendiente' : 'Marcar como pagado'}: ${esc(it.titulo)}" aria-pressed="${it.completado}">
            ${it.completado ? ICONOS.check : ''}
          </button>
          <button type="button" class="fin-main" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}">
            <span class="fin-title">${esc(it.titulo)}</span>
            <span class="fin-sub tabular">${esc(sub)}</span>
          </button>
          <span class="fin-amount tabular">${monto != null ? esc(formatoMonto(monto)) : ''}</span>
        </div>`;
    };

    body.innerHTML = `
      <p class="fin-month-nav">${ICONOS.calendars}<span>${D.MESES[mes]} ${anio}</span></p>
      <div class="fin-summary" style="--cal:${color}">
        <p class="fin-total tabular">${hayMontos ? esc(formatoMonto(montoPendiente)) : `${pendientes.length}`}</p>
        <p class="fin-total-lbl">${hayMontos ? 'Por pagar este mes' : (pendientes.length === 1 ? 'Pago pendiente este mes' : 'Pagos pendientes este mes')}</p>
        <div class="fin-bar" role="img" aria-label="${hechos.length} de ${items.length} pagados"><i style="width:${pct}%"></i></div>
        <div class="fin-summary-top tabular"><span>${hechos.length} de ${items.length} pagados</span>${siguiente ? `<span>Siguiente: ${esc(siguiente.titulo)} · ${esc(textoRelativoDias(siguiente.fecha))}</span>` : '<span>Todo al día</span>'}</div>
      </div>
      <div class="fin-step">
        <button type="button" class="text-link" data-action="step-fin-month" data-delta="-1">‹ ${D.MESES[(mes + 11) % 12]}</button>
        <button type="button" class="text-link" data-action="step-fin-month" data-delta="1">${D.MESES[(mes + 1) % 12]} ›</button>
      </div>
      ${grupos.length ? grupos.map(([titulo, lista]) => `
        <section class="fin-group ${titulo === 'Atrasados' ? 'is-late' : titulo === 'Pagados' ? 'is-paid' : ''}">
          <p class="section-caption">${esc(titulo)}</p>
          <div class="fin-table">${lista.map(fila).join('')}</div>
        </section>`).join('') : `<div class="empty-day-box">No hay cortes ni pagos en ${D.MESES[mes].toLowerCase()}. Créalos en el calendario «${esc(obtenerCalendario('finanzas').nombre)}».</div>`}
    `;
  }

  /** Monto escrito en el título o en las notas de un pago (por ejemplo «$4,500»). */
  function montoDe(it) {
    const txt = `${it.titulo || ''} ${it.notas || ''}`;
    const m = txt.match(/\$\s?(\d[\d,]*(?:\.\d{1,2})?)/);
    if (!m) return null;
    const n = parseFloat(m[1].replace(/,/g, ''));
    return isNaN(n) ? null : n;
  }

  function formatoMonto(n) {
    return '$' + n.toLocaleString('es-MX', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  }

  /* --- 5. Sincronización Oculta en Google Sheets + Pareja (Código y QR) --- */
  function pintarSheetSync(header, body) {
    const info = Store.obtenerInfoEstado();
    const conectado = !!(Store.S.conn.url && Store.S.conn.clave);
    const perfilActual = Store.P.perfil || 'Arturo';
    const perfilPareja = perfilActual === 'Arturo' ? 'Mariana' : 'Arturo';

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="open-calendars">Ajustes</button>
      <h2 class="sheet-header-title" id="sheet-title">Pareja y nube</h2>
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
      <div class="card-group install-card">
        <div class="field-stack">
          <label>Instálala como app en tu iPhone</label>
          <p class="row-sub">
            En Safari toca <b>Compartir</b> → <b>Agregar a pantalla de inicio</b>. Si ya vinculaste aquí, toca <b>Copiar código</b> abajo para pegarlo en un toque al abrir el ícono de Agenda.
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
            <span class="cal-dot-inline" style="background:${colorPersona('Arturo')}"></span>Arturo
          </button>
          <button type="button" class="form-seg-btn ${perfilActual === 'Mariana' ? 'active' : ''}" data-action="set-profile" data-profile="Mariana">
            <span class="cal-dot-inline" style="background:${colorPersona('Mariana')}"></span>Mariana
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
      if (el) el.style.top = `${Math.round((D.ahoraMinutos() / 60) * HORA_PX * 10) / 10}px`;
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

  function irAHoy() {
    const hoy = D.hoyYmd();
    const yaEstabaEnHoy = UI.fechaSel === hoy &&
      UI.anio === parseInt(hoy.slice(0, 4), 10) &&
      UI.mes === parseInt(hoy.slice(5, 7), 10) - 1;

    cambiarFechaSeleccionada(hoy);

    if (UI.nivel === 'anio' && yaEstabaEnHoy) {
      UI.nivel = 'mes';
      renderTodo(false);
    } else if (UI.nivel === 'mes' && yaEstabaEnHoy) {
      UI.nivel = 'dia';
      renderTodo(true);
    } else {
      renderTodo(UI.nivel === 'dia');
      if (UI.nivel === 'mes' && Store.P.modoMes === 'lista') {
        const ancla = document.getElementById('list-today-anchor');
        if (ancla) ancla.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  function desplazarseMes(delta) {
    const dt = new Date(UI.anio, UI.mes + delta, 1);
    UI.anio = dt.getFullYear();
    UI.mes = dt.getMonth();
    const hoy = D.hoyYmd();
    if (UI.anio === parseInt(hoy.slice(0, 4), 10) && UI.mes === parseInt(hoy.slice(5, 7), 10) - 1) {
      UI.fechaSel = hoy;
    } else {
      UI.fechaSel = `${UI.anio}-${D.pad2(UI.mes + 1)}-01`;
    }
    renderTodo(false);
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

  async function manejarAccion(accion, el, ev) {
    switch (accion) {
      case 'go-today':
        irAHoy();
        break;

      case 'open-create':
        iniciarFormularioNuevo({ fecha: UI.fechaSel });
        break;

      case 'create-at-hour':
        iniciarFormularioNuevo({ fecha: UI.fechaSel, hora: parseInt(el.dataset.hour, 10) || 9 });
        break;

      case 'zoom-to-year':
        UI.nivel = 'anio';
        renderTodo(false);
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
        renderTodo(false);
        break;
      }

      case 'zoom-to-month':
        UI.nivel = 'mes';
        renderTodo(false);
        break;

      case 'zoom-to-day':
        if (el.dataset.date) cambiarFechaSeleccionada(el.dataset.date);
        UI.nivel = 'dia';
        renderTodo(true);
        break;

      case 'step-year':
        UI.anio += parseInt(el.dataset.delta, 10) || 0;
        renderTodo(false);
        break;

      case 'step-month':
        desplazarseMes(parseInt(el.dataset.delta, 10) || 0);
        break;

      case 'toggle-month-modes':
        UI.mostrarModosMes = !UI.mostrarModosMes;
        renderTodo(false);
        break;

      case 'set-month-mode':
        Store.P.modoMes = el.dataset.mode || 'compacta';
        UI.mostrarModosMes = false;
        Store.guardarPrefs();
        renderTodo(false);
        break;

      case 'tap-month-cell': {
        const fecha = el.dataset.date;
        if (!fecha) return;
        if (UI.fechaSel === fecha) {
          cambiarFechaSeleccionada(fecha);
          UI.nivel = 'dia';
          renderTodo(true);
        } else {
          cambiarFechaSeleccionada(fecha);
          renderTodo(false);
        }
        break;
      }

      case 'select-day-in-strip':
        if (el.dataset.date) {
          cambiarFechaSeleccionada(el.dataset.date);
          renderTodo(false);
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
        Store.eliminarEvento(el.dataset.eventId, el.dataset.mode, el.dataset.occ || el.dataset.date);
        cerrarSheet();
        renderTodo(false);
        mostrarToast('Eliminado de la agenda');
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
        if (['anio', 'mes', 'semana', 'dia'].indexOf(nivel) < 0) return;
        if (nivel === 'anio') UI.anio = D.parseYmd(UI.fechaSel).getFullYear();
        else cambiarFechaSeleccionada(UI.fechaSel);
        UI.nivel = nivel;
        renderTodo(nivel === 'dia');
        break;
      }

      case 'set-foco':
        Store.fijarFoco(el.dataset.foco || 'todos');
        break;

      case 'step-day':
        cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, parseInt(el.dataset.delta, 10) || 0));
        renderTodo(false);
        break;

      case 'toggle-coincidencias':
        UI.coincidencias = !UI.coincidencias;
        renderTodo(false);
        break;

      case 'nav-calendar':
        if (UI.sheet) {
          cerrarSheet();
          break;
        }
        cambiarFechaSeleccionada(D.hoyYmd());
        renderTodo(UI.nivel === 'dia');
        global.scrollTo({ top: 0, behavior: 'smooth' });
        break;

      case 'toast-undo': {
        const deshacer = toastDeshacer;
        toastDeshacer = null;
        const t = document.getElementById('app-toast');
        if (t) t.classList.remove('show');
        if (deshacer) deshacer();
        break;
      }

      case 'step-week':
        cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, 7 * (parseInt(el.dataset.delta, 10) || 0)));
        renderTodo(false);
        break;

      case 'propose-on': {
        ev.stopPropagation();
        const fecha = el.dataset.date || UI.fechaSel;
        const min = parseInt(el.dataset.min, 10);
        const hora = isNaN(min) ? 20 : Math.min(22, Math.ceil(min / 60));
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

      case 'proposal-accept': {
        // La línea discontinua de la propuesta se vuelve continua antes de cerrar
        const tarjeta = el.closest('.proposal-card');
        if (tarjeta) {
          tarjeta.classList.add('is-accepting');
          await new Promise(r => setTimeout(r, 300));
        }
        Store.responderPropuesta(el.dataset.eventId, 'aceptada');
        mostrarToast('Plan aceptado · ya está en los dos calendarios');
        pintarSheet();
        break;
      }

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

      case 'toggle-complete-fin': {
        const idFin = el.dataset.eventId;
        const occFin = el.dataset.occ;
        const marcando = el.getAttribute('aria-pressed') !== 'true';
        Store.alternarCompletadoInstancia(idFin, occFin);
        pintarSheet();
        if (marcando) {
          const titulo = el.dataset.title || 'Pago';
          mostrarToast(`${titulo} · pagado`, () => {
            Store.alternarCompletadoInstancia(idFin, occFin);
            if (UI.sheet && UI.sheet.tipo === 'finanzas') pintarSheet();
          });
        }
        break;
      }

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
        UI.form.inicio_fecha = t.value;
        if (UI.form.fin_fecha < t.value) UI.form.fin_fecha = t.value;
        pintarSheet();
      } else if (t.id === 'form-fin-fecha' && t.value) {
        UI.form.fin_fecha = t.value;
        pintarSheet();
      } else if (t.id === 'form-inicio-hora' && t.value) {
        UI.form.inicio_hora = t.value;
        const mIni = D.hmAMinutos(t.value);
        if (UI.form.inicio_fecha === UI.form.fin_fecha && D.hmAMinutos(UI.form.fin_hora) <= mIni) {
          UI.form.fin_hora = D.minutosAHm(Math.min(1439, mIni + 60));
        }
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
      if (ev.key === 'Escape' && UI.sheet) cerrarSheet();
      if (ev.key === 'Enter' && ev.target && ev.target.id === 'note-input') {
        ev.preventDefault();
        const btn = document.querySelector('[data-action="send-comment"]');
        if (btn) manejarAccion('send-comment', btn, ev);
      }
    });

    // Gestos táctiles horizontales (Swipe para cambiar de año, mes o día)
    let touchX0 = null;
    let touchY0 = 0;
    const stage = document.getElementById('view-stage');
    if (stage) {
      stage.addEventListener('touchstart', e => {
        if (e.touches.length !== 1) return;
        touchX0 = e.touches[0].clientX;
        touchY0 = e.touches[0].clientY;
      }, { passive: true });

      stage.addEventListener('touchend', e => {
        if (touchX0 === null || UI.sheet) return;
        const dx = e.changedTouches[0].clientX - touchX0;
        const dy = e.changedTouches[0].clientY - touchY0;
        touchX0 = null;
        if (Math.abs(dx) < 62 || Math.abs(dx) < Math.abs(dy) * 1.5) return;

        const dir = dx < 0 ? 1 : -1;
        if (UI.nivel === 'anio') {
          UI.anio += dir;
          renderTodo(false);
        } else if (UI.nivel === 'mes') {
          desplazarseMes(dir);
        } else if (UI.nivel === 'semana') {
          cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, 7 * dir));
          renderTodo(false);
        } else if (UI.nivel === 'dia') {
          cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, dir));
          renderTodo(false);
        }
      }, { passive: true });
    }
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

  function iniciar() {
    // Rediseño editorial: la vista del mes pasa una vez a «Compacta» (mapa de calor + puntos).
    // Después se respeta lo que cada quien elija.
    if (!Store.P.disenoEditorial) {
      Store.P.modoMes = 'compacta';
      Store.P.disenoEditorial = 1;
      Store.guardarPrefs();
    }
    registrarEventosDOM();
    global.addEventListener('resize', medirTopbar);

    // Una sincronización de fondo no debe borrar lo que se está escribiendo (nota, nombre, frase)
    const escribiendoEnSheet = () => {
      const ae = document.activeElement;
      return !!(ae && ae.closest && ae.closest('#sheet-body') && /^(INPUT|TEXTAREA)$/.test(ae.tagName) && ae.type !== 'checkbox');
    };
    Store.suscribir(motivo => {
      if (motivo === 'sync-status') {
        renderTopbar();
        if (UI.sheet && UI.sheet.tipo === 'sync') pintarSheet();
      } else {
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
    renderTodo(UI.nivel === 'dia');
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
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})(window);
