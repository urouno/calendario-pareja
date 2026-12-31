(function (global) {
  'use strict';

  const AG = global.AG;
  const D = AG.dates;
  const Store = AG.store;
  const Rapido = AG.rapido;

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
    vistas: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="4.5" width="17" height="16" rx="3"/><path d="M3.5 9.5h17M9.2 9.5v11M14.8 9.5v11"/></svg>',
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h7M20 20v0"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    inbox: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 13l3-8h12l3 8v6H3z"/><path d="M3 13h5l1 3h6l1-3h5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 6h5c4 0 4 6 8 6h7"/><path d="M2 18h5c4 0 4-6 8-6"/></svg>',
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

  /*
   * Colores de identidad del sistema editorial: fijos para las personas y lo compartido.
   * Los demás calendarios guardan su color de siempre en la hoja; aquí solo se muestra
   * su versión suavizada (la hoja no cambia).
   */
  const COLORES_IDENTIDAD = { arturo: '#3956B8', mariana: '#B04F38', novios: '#80528B', finanzas: '#39735D' };
  const COLORES_SUAVIZADOS = {
    '#FF6B8B': '#B5536B', '#38BDF8': '#3F7FA8', '#A78BFA': '#7A68B0', '#34D399': '#3F8A63',
    '#FBBF24': '#A88A2E', '#2DD4BF': '#3F8A86', '#FB923C': '#B07436', '#F472B6': '#A8577F',
    '#60A5FA': '#4F72B0', '#A3E635': '#6F8F35', '#8E8E93': '#8A8C85', '#FF3B30': '#A8382B'
  };

  /* Los mismos tonos para la apariencia oscura: más claros, para que se lean sobre fondo oscuro */
  const IDENTIDAD_OSCURA = { arturo: '#93A7F2', mariana: '#E5937A', novios: '#CDA2D9', finanzas: '#82BFA4' };
  const SUAVIZADOS_OSCUROS = {
    '#FF6B8B': '#E890A4', '#38BDF8': '#82BEE0', '#A78BFA': '#B5A5E6', '#34D399': '#8CCB9F',
    '#FBBF24': '#D9BD66', '#2DD4BF': '#7FC7C2', '#FB923C': '#E0A871', '#F472B6': '#DE93B8',
    '#60A5FA': '#8FB6E8', '#A3E635': '#AEC976', '#8E8E93': '#A5A79F', '#FF3B30': '#EE9485'
  };

  /** Un color propio que no está en la paleta se aclara hasta que se distinga sobre fondo oscuro. */
  function aclarar(hex) {
    const h = String(hex || '').replace('#', '');
    const largo = h.length === 3 ? h.replace(/./g, '$&$&') : h.slice(0, 6);
    let rgb = [0, 2, 4].map(i => parseInt(largo.slice(i, i + 2), 16));
    if (rgb.some(isNaN)) return hex;
    const luz = c => c.map(v => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4))
      .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0);
    for (let i = 0; i < 12 && luz(rgb) < 0.3; i++) rgb = rgb.map(v => Math.round(v + (255 - v) * 0.12));
    return '#' + rgb.map(v => v.toString(16).padStart(2, '0')).join('');
  }

  function colorEditorial(calId, hex) {
    const oscuro = AG.tema.esOscuro();
    const fijos = oscuro ? IDENTIDAD_OSCURA : COLORES_IDENTIDAD;
    if (fijos[calId]) return fijos[calId];
    const suave = (oscuro ? SUAVIZADOS_OSCUROS : COLORES_SUAVIZADOS)[String(hex || '').toUpperCase()];
    return suave || (oscuro ? aclarar(hex) : hex);
  }

  /** Marca: dos líneas que se encuentran y siguen juntas. */
  function svgMarca(clase) {
    return `<svg class="${clase || 'brand-mark'}" viewBox="0 0 46 18" fill="none" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M2 3.5h12c7 0 7 5.5 14 5.5" stroke="${colorPersona('Arturo')}"/><path d="M2 14.5h12c7 0 7-5.5 14-5.5" stroke="${colorPersona('Mariana')}"/><path d="M28 9h16" stroke="${colorJuntos()}"/></svg>`;
  }

  /* =========================================================================
     Estado de Navegación y UI
     ========================================================================= */
  const hoyInicial = D.hoyYmd();
  const dHoyObj = D.parseYmd(hoyInicial);

  const UI = {
    nivel: 'mes',                      // 'anio' | 'mes' | 'semana' | 'varios' | 'dia'
    anio: dHoyObj.getFullYear(),
    mes: dHoyObj.getMonth(),           // 0..11
    fechaSel: hoyInicial,              // YYYY-MM-DD
    panelDia: false,                   // resumen del día abierto en Mes
    menu: null,                        // 'vista' | 'gente' mientras hay un menú abierto
    sheet: null,                       // { tipo, ... }
    form: null,                        // Borrador de evento/recordatorio
    busquedaQ: '',
    nuevoCalAbierto: false,
    listaLado: true,
    nuevoCalNombre: '',
    nuevoCalDueno: null,               // null hasta elegir; '' es de los dos
    nuevoCalSolo: false,
    nuevoCalColor: '#F472B6',
    calEdit: null,                     // { id, nombre, color, aviso, dueno, solo } calendario en edición
    codigoPegado: '',
    bandejaTab: 'nuevas',              // 'nuevas' | 'propuestas' | 'cambios'
    cambiosDesde: null,                // los cambios posteriores se marcan como nuevos mientras se ven
    eleccion: {},                      // id de propuesta -> horario elegido (0, 1 o 2)
    hueco: { dur: 120, periodo: 'semana', franja: 'todo', elegidos: [] },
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
  const CALENDARIO_DESCONOCIDO = { id: '', nombre: 'Otro calendario', color: '#8A8C85', compartido: '' };

  /** Siempre devuelve un calendario con color hexadecimal válido. */
  function obtenerCalendario(calId) {
    // El personal de la pareja conserva su nombre y su color aunque lo haya dejado solo para sí
    const cal = Store.S.calendarios.find(c => c.id === calId && !c.borrado && (!Store.esPrivadoDeOtro(calId) || COLORES_IDENTIDAD[calId]));
    if (!cal) return Object.assign({}, CALENDARIO_DESCONOCIDO, { id: calId || '' });
    return Object.assign({}, cal, { color: colorEditorial(cal.id, Store.colorSeguro(cal.color)) });
  }

  function colorCal(c) {
    return colorEditorial(c && c.id, Store.colorSeguro(c && c.color));
  }

  /** Quién ve un calendario. La sección ya dice de quién es. */
  function subtituloCompartido(cal) {
    if (Store.esPrivadoMio(cal.id)) return 'Solo tú lo ves';
    return cal.id === 'festivos_mx' ? 'Automático · lo ven los dos' : 'Lo ven los dos';
  }

  function esLinkVideollamada(ubicacion) {
    const s = String(ubicacion || '').toLowerCase();
    return s.includes('meet.google') || s.includes('zoom.us') || s.includes('teams.microsoft') || s.includes('facetime');
  }

  /** Lo que se lee en pantalla: el nombre del servicio o del sitio, nunca el enlace completo. */
  function textoLugar(ubicacion) {
    const u = String(ubicacion || '').trim();
    const m = /^https?:\/\/(?:www\.)?([^/?#\s]+)\S*$/i.exec(u);
    if (!m) return u;
    const sitio = m[1].toLowerCase();
    if (sitio.includes('meet.google')) return 'Google Meet';
    if (sitio.includes('zoom.us')) return 'Zoom';
    if (sitio.includes('teams.microsoft')) return 'Teams';
    if (sitio.includes('facetime')) return 'FaceTime';
    return sitio;
  }

  function urlDeUbicacion(ubicacion) {
    const u = String(ubicacion || '').trim();
    if (!u) return '';
    if (/^https?:\/\//i.test(u)) return u;
    return `https://maps.apple.com/?q=${encodeURIComponent(u)}`;
  }

  /** Mensaje breve. Con `boton` ({ texto, alTocar }) se queda más tiempo y se puede tocar. */
  let toastDeArrastre = '';            // el mensaje a la vista es el de «Mantén presionado…»: 'horas' o 'dias'
  function mostrarToast(msg, boton) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    toastDeArrastre = '';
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
    toastTimer = setTimeout(() => el.classList.remove('show'), boton ? MS_TOAST_BOTON : Math.max(2400, String(msg).length * 60));
  }

  /**
   * Pregunta antes de algo importante. Resuelve 'ok', 'otra', 'otra2' (si las hay) o '' al cancelar.
   */
  function pedirConfirmacion({ titulo, texto, boton, otra, otra2, peligro = true }) {
    const dlg = document.getElementById('confirm-dialog');
    if (!dlg || typeof dlg.showModal !== 'function') {
      return Promise.resolve(global.confirm(`${titulo}\n\n${texto}${otra ? `\n\nAceptar: ${boton}` : ''}`) ? 'ok' : '');
    }
    document.getElementById('confirm-title').textContent = titulo;
    document.getElementById('confirm-text').textContent = texto;
    const ok = document.getElementById('confirm-ok');
    ok.textContent = boton;
    ok.classList.toggle('danger', peligro);
    [['confirm-otra', otra], ['confirm-otra2', otra2]].forEach(([id, txt]) => {
      const alt = document.getElementById(id);
      alt.textContent = txt || '';
      alt.hidden = !txt;
      alt.classList.toggle('danger', peligro);
    });
    dlg.classList.toggle('con-opciones', Boolean(otra));
    dlg.returnValue = '';
    return new Promise(resolve => {
      dlg.addEventListener('close', () => resolve(dlg.returnValue), { once: true });
      dlg.showModal();
    });
  }

  /** Pregunta quién usa este teléfono. Regresa 'Arturo', 'Mariana' o '' si cancela. */
  async function elegirPerfil(texto) {
    const r = await pedirConfirmacion({
      titulo: '¿Quién usa este teléfono?',
      texto: texto || 'Lo que hagas aquí quedará a tu nombre en el historial, y solo aquí verás los calendarios que dejes solo para ti.',
      boton: 'Arturo', otra: 'Mariana', peligro: false
    });
    return r === 'ok' ? 'Arturo' : r === 'otra' ? 'Mariana' : '';
  }

  /** «El otro teléfono» a media frase va en minúscula; un nombre se queda igual. */
  const enFrase = quien => quien.replace(/^El /, 'el ');

  const TEXTO_ALCANCE = { solo: 'Solo esta fecha', siguientes: 'Esta y las siguientes', todos: 'Toda la serie' };

  /** Pregunta a qué fechas de una serie se aplica algo. Regresa 'solo', 'siguientes', 'todos' o ''. */
  async function elegirAlcance(alcances, titulo, texto, peligro) {
    const r = await pedirConfirmacion({
      titulo, texto, peligro,
      boton: TEXTO_ALCANCE[alcances[0]], otra: TEXTO_ALCANCE[alcances[1]], otra2: TEXTO_ALCANCE[alcances[2]]
    });
    return { ok: alcances[0], otra: alcances[1], otra2: alcances[2] }[r] || '';
  }

  /** ¿Es la primera fecha de la serie? Entonces «esta y las siguientes» es lo mismo que toda. */
  function esPrimeraFecha(ev, occ) {
    const primera = D.siguienteOcurrencia(ev, ev.inicio_fecha);
    return !primera || occ <= primera;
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

  /**
   * ¿Se ve la agenda personal de la pareja? Si la dejó solo para sí no se puede saber cuándo está
   * libre, y no se ofrece ningún rato como «libres los dos».
   */
  function seVeAgendaPareja() {
    return !Store.esPrivadoDeOtro(calIdDePersona(perfilPareja()));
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
    return `<span class="avatar" style="--av:${color};width:${t}px;height:${t}px;font-size:${Math.max(12, Math.round(t * 0.46))}px" aria-hidden="true">${p === 'ambos' ? ICONOS.heart : esc(txt)}</span>`;
  }

  /** ¿De quién es esta instancia? 'Arturo' | 'Mariana' | 'ambos' | 'finanzas' | 'festivo' */
  function duenoInstancia(inst) {
    const cal = inst.calendarioId;
    if (inst.esFestivoAuto || cal === 'festivos_mx') return 'festivo';
    if (cal === 'arturo') return 'Arturo';
    if (cal === 'mariana') return 'Mariana';
    if (cal === 'novios') return 'ambos';
    if (cal === 'finanzas') return 'finanzas';
    const suyo = Store.duenoCalendario(cal);
    if (suyo) return suyo;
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
      if (it.tipo === 'recordatorio' || !cuentaComoPlan(it)) return;
      const d = duenoInstancia(it);
      const ini = it.todoElDia ? 0 : it.iniMinDia;
      const fin = it.todoElDia ? 1440 : Math.max(it.finMinDia, ini + 15);
      (d === 'ambos' ? PERSONAS : [d]).forEach(p => occ[p].push([ini, fin]));
    });
    occ.Arturo.sort((a, b) => a[0] - b[0]);
    occ.Mariana.sort((a, b) => a[0] - b[0]);
    return occ;
  }

  /** Huecos en que los dos están libres entre `desde` y `hasta` (minutos) de al menos `minDur`. */
  function huecosLibres(fecha, desde, hasta, minDur, excluirId) {
    return huecosEn(ocupacionDia(fecha, excluirId), desde, hasta, minDur);
  }

  function huecosEn(occ, desde, hasta, minDur) {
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
    if (fecha < hoy || !seVeAgendaPareja() || !hayPlanesCapturados()) return false;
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

  /* --- Buscar hueco: los mejores ratos en que los dos pueden --- */
  const FRANJAS = {
    todo: ['Cualquier hora', 8 * 60, 23 * 60],
    manana: ['Mañana', 8 * 60, 12 * 60],
    tarde: ['Tarde', 12 * 60, 19 * 60],
    noche: ['Noche', 19 * 60, 23 * 60]
  };

  /** [desde, hasta] de cada periodo; nunca empieza antes de hoy. */
  function rangoPeriodo(periodo) {
    const hoy = D.hoyYmd();
    const lunes = D.inicioSemanaLunes(hoy);
    if (periodo === 'proxima') return [D.sumarDias(lunes, 7), D.sumarDias(lunes, 13)];
    if (periodo === 'finde') {
      const sabado = D.sumarDias(lunes, hoy > D.sumarDias(lunes, 5) ? 12 : 5);
      return [sabado, D.sumarDias(sabado, 1)];
    }
    return [hoy, periodo === 'mes' ? D.sumarDias(hoy, 29) : D.sumarDias(lunes, 6)];
  }

  /**
   * Hasta 6 horarios de `dur` minutos en que los dos están libres, del mejor al peor.
   * Pesa más lo cercano, con aire entre un plan y otro, y la tarde-noche o el fin de semana.
   */
  function buscarHuecos(desde, hasta, franja, dur) {
    const hoy = D.hoyYmd();
    const lista = [];
    for (let f = desde; f <= hasta; f = D.sumarDias(f, 1)) {
      const occ = ocupacionDia(f);
      const todos = occ.Arturo.concat(occ.Mariana);
      const ini = f === hoy ? Math.max(franja[1], Math.ceil((D.ahoraMinutos() + 30) / 30) * 30) : franja[1];
      const deTodoElDia = expandirVista(null, f, f).filter(it => it.todoElDia && it.tipo !== 'recordatorio' && cuentaComoPlan(it));
      const finde = D.indiceLunes(f) >= 5;
      const delDia = huecosEn(occ, ini, franja[2], dur).map(([a, b]) => {
        const pegadoAntes = todos.some(x => x[1] === a);
        const pegadoDespues = todos.some(x => x[0] === b);
        let m = Math.ceil(a / 30) * 30;
        if (m + dur > b) m = a;
        if (pegadoAntes && m - a < 30 && m + 30 + dur <= b) m += 30;
        // En un hueco largo entre semana conviene después del trabajo
        if (franja === FRANJAS.todo && m < 19 * 60 && 19 * 60 + dur <= b) m = finde ? Math.max(m, Math.min(12 * 60, b - dur)) : 19 * 60;
        const puntos = 100 - D.diferenciaDias(hoy, f) * 1.5 -
          (pegadoAntes && m - a < 30 ? 12 : 0) - (pegadoDespues && b - m - dur < 30 ? 8 : 0) -
          (deTodoElDia.length ? 30 : 0) + (finde || m >= 18 * 60 ? 10 : 0);
        return { fecha: f, min: m, dur, libreDesde: a, libreHasta: b, puntos, notas: deTodoElDia.map(it => it.titulo) };
      });
      lista.push(...delDia.sort((x, y) => y.puntos - x.puntos).slice(0, 2));
    }
    return lista.sort((x, y) => y.puntos - x.puntos).slice(0, 6);
  }

  function textoMonto(n) {
    const v = Number(n) || 0;
    return `$${v.toLocaleString('es-MX', { minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
  }

  /* --- Cambios que hizo la pareja --- */
  const textoInicio = v => {
    const [fecha, hora] = String(v || '').split(' ');
    return /^\d{4}-\d\d-\d\d$/.test(fecha) ? `${fechaCorta(fecha)}${hora ? `, ${D.textoHora(hora)}` : ''}` : 'sin fecha';
  };
  const TEXTO_LLEGADA = { recoge_arturo: 'Arturo pasa por Mariana', recoge_mariana: 'Mariana pasa por Arturo', alla: 'Nos vemos allá' };

  /** Un renglón por cada dato que cambió: «Hora: 7 pm → 8 pm». */
  function renglonesCambio(lista) {
    const movioInicio = lista.some(x => x.c === 'inicio');
    const flecha = (a, d) => !a ? d : !d ? `se quitó (${a})` : `${a} → ${d}`;
    return lista.map(({ c, a, d }) => {
      if (c === 'titulo') return `Nombre: ${flecha(a, d)}`;
      if (c === 'inicio') {
        const [fa, ha] = a.split(' ');
        const [fd, hd] = d.split(' ');
        return fa === fd && ha && hd ? `Hora: ${flecha(D.textoHora(ha), D.textoHora(hd))}` : `Fecha: ${flecha(textoInicio(a), textoInicio(d))}`;
      }
      if (c === 'fin') return movioInicio ? '' : `Termina: ${flecha(textoInicio(a), textoInicio(d))}`;
      if (c === 'ubicacion') return `Lugar: ${flecha(a, d)}`;
      if (c === 'monto') return `Monto: ${flecha(a && textoMonto(a), d && textoMonto(d))}`;
      if (c === 'calendario_id') return `Calendario: ${flecha(obtenerCalendario(a).nombre, obtenerCalendario(d).nombre)}`;
      if (c === 'repeticion') return `Repetición: ${flecha(D.textoRepeticion(a || 'nunca'), D.textoRepeticion(d || 'nunca'))}`;
      if (c === 'llegada') return `¿Llegamos juntos?: ${TEXTO_LLEGADA[d] || 'sin elegir'}`;
      if (c === 'notas') return 'Cambió las notas';
      if (c === 'avisos') return 'Cambió los avisos';
      return '';
    }).filter(Boolean);
  }

  /** Qué hizo, en palabras. Null si no hay nada que contar. */
  function describirCambio(ch) {
    let det = {};
    try { det = JSON.parse(ch.detalle_json || '{}') || {}; } catch (_) {}
    const detalle = Array.isArray(det.cambios) ? renglonesCambio(det.cambios) : [];
    const delta = Array.isArray(det.deltas) ? det.deltas[det.deltas.length - 1] || {} : {};
    const cuando = det.inicio ? textoInicio(det.inicio) : '';
    if (det.hoja === 'Calendarios') return { accion: ch.accion === 'eliminar' ? 'Eliminó este calendario' : 'Cambió este calendario', detalle: [] };
    switch (ch.accion) {
      case 'crear': return { accion: det.propuesta === 'pendiente' ? 'Te lo propuso' : 'Lo agregó', detalle: [cuando].filter(Boolean) };
      case 'importar': return { accion: 'Subió eventos', detalle: [] };
      case 'eliminar': return { accion: 'Lo eliminó', detalle: [cuando && `Era ${cuando}`].filter(Boolean) };
      case 'restaurar': return { accion: 'Lo recuperó', detalle: [] };
      case 'completar': return { accion: delta.marcar === false ? 'Lo marcó como pendiente' : 'Lo marcó como hecho', detalle: delta.fecha ? [fechaCorta(delta.fecha)] : [] };
      case 'omitir_fecha': return { accion: 'Quitó una fecha', detalle: delta.fecha ? [fechaCorta(delta.fecha)] : [] };
      case 'aceptar': return { accion: 'Aceptó la propuesta', detalle: [cuando].filter(Boolean) };
      case 'rechazar': return { accion: 'Rechazó la propuesta', detalle: [] };
      case 'comentar': return { accion: 'Escribió una nota', detalle: [] };
      default:
        // Se volvió a guardar igual: no hay nada que contar
        if (Array.isArray(det.cambios) && !detalle.length) return null;
        return { accion: det.propuesta === 'pendiente' && detalle.some(x => x.startsWith('Fecha') || x.startsWith('Hora')) ? 'Propuso otro horario' : 'Lo cambió', detalle };
    }
  }

  function cambiosDePareja() {
    const pareja = perfilPareja();
    return Store.cambiosVisibles()
      .filter(ch => ch.autor === pareja)
      .map(ch => ({ ch, texto: describirCambio(ch) }))
      .filter(x => x.texto);
  }

  function cambiosSinVer() {
    const visto = Store.P.cambiosVistos;
    return visto ? cambiosDePareja().filter(x => String(x.ch.fecha_hora) > visto).length : 0;
  }

  /** «hace 5 min», «hoy, 5 pm», «ayer, 5 pm» o «vie 11 dic, 5 pm». */
  function textoHace(iso) {
    const t = new Date(iso);
    if (isNaN(t)) return '';
    const min = Math.floor((Date.now() - t.getTime()) / 60000);
    if (min < 1) return 'ahora';
    if (min < 60) return `hace ${min} min`;
    const fecha = D.formatYmd(t);
    const n = D.diferenciaDias(fecha, D.hoyYmd());
    return `${n === 0 ? 'hoy' : n === 1 ? 'ayer' : fechaCorta(fecha)}, ${D.textoHora(t.getHours() * 60 + t.getMinutes())}`;
  }

  /* --- Propuestas con varios horarios --- */
  /** Los horarios de una propuesta; el primero es el del evento. */
  function opcionesPropuesta(e) {
    const dur = e.todo_el_dia ? 0 : duracionMin(e);
    return [{ fecha: e.inicio_fecha, hora: e.inicio_hora }].concat(e.propuesta === 'pendiente' ? Store.leerHorarios(e.horarios) : [])
      .map(o => {
        const ini = e.todo_el_dia ? 0 : D.hmAMinutos(o.hora || e.inicio_hora);
        return { fecha: o.fecha, todoElDia: !!e.todo_el_dia, ini, fin: ini + dur };
      });
  }

  const textoOpcion = o => o.todoElDia ? 'Todo el día' : `${D.textoHora(o.ini)} – ${D.textoHora(o.fin % 1440)}`;

  /** El horario elegido; sin elegir, el primero que tengo libre. */
  function eleccionDe(e) {
    const ops = opcionesPropuesta(e);
    const i = UI.eleccion[e.id];
    if (i != null && i < ops.length) return i;
    const libre = ops.findIndex(o => o.todoElDia || !empalmesDe(o.fecha, o.ini, o.fin, [perfilYo()], e.id).length);
    return Math.max(0, libre);
  }

  /** Lista para elegir uno de los horarios, o solo para leerlos. */
  function htmlOpcionesPropuesta(e, elegir) {
    const ops = opcionesPropuesta(e);
    if (ops.length < 2) return '';
    const actual = eleccionDe(e);
    const contenido = (o, i) => {
      const choques = elegir && !o.todoElDia ? empalmesDe(o.fecha, o.ini, o.fin, [perfilYo()], e.id) : [];
      return `
        <span class="opcion-txt"><b>${esc(mayuscula(textoFechaForm(o.fecha)))}</b><span class="tabular">${textoOpcion(o)}</span>
          ${elegir && !o.todoElDia ? `<small class="${choques.length ? 'warn' : 'ok'}">${choques.length ? `Tienes ${esc(textoEmpalmes(choques))}` : 'Lo tienes libre'}</small>` : ''}</span>
        ${elegir ? `<span class="check-circle ${i === actual ? 'checked' : ''}">${i === actual ? ICONOS.check : ''}</span>` : ''}`;
    };
    return `
      <div class="opciones" ${elegir ? 'role="radiogroup" aria-label="Elige un horario"' : ''}>
        ${ops.map((o, i) => elegir
          ? `<button type="button" class="opcion" role="radio" aria-checked="${i === actual}" data-action="proposal-pick" data-event-id="${esc(e.id)}" data-i="${i}">${contenido(o, i)}</button>`
          : `<div class="opcion">${contenido(o, i)}</div>`).join('')}
      </div>`;
  }

  const mayuscula = s => s.charAt(0).toUpperCase() + s.slice(1);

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

  /** «a las 8 pm» o «a la 1 pm». */
  function aLas(min) {
    return `${Math.floor(min / 60) % 12 === 1 && !(Store.P.hora24 && min >= 720) ? 'a la' : 'a las'} ${D.textoHora(min)}`;
  }

  /** «hoy, 8 pm», «viernes, 8 pm» o «vie 18 dic»: cuándo es, en pocas letras. */
  function textoCuando(inst) {
    const n = D.diferenciaDias(D.hoyYmd(), inst.fecha);
    const dia = n >= 0 && n <= 1 ? textoRelativoDias(inst.fecha)
      : n > 1 && n < 7 ? D.DIAS_LARGOS[D.indiceLunes(inst.fecha)].toLowerCase()
      : fechaCorta(inst.fecha);
    return inst.todoElDia ? dia : `${dia}, ${D.textoHora(inst.iniMinDia)}`;
  }

  const NOMBRES_NIVEL = { hoy: 'Hoy', anio: 'Año', mes: 'Mes', semana: 'Semana', varios: 'Varios días', dia: 'Día' };
  const NIVELES_ORDEN = ['anio', 'mes', 'semana', 'varios', 'dia'];
  const NOMBRES_MODO_MES = { compacta: 'Compacta', apilada: 'Apilada', detallada: 'Detallada', lista: 'Lista' };
  const MODOS_MES_ORDEN = ['detallada', 'compacta', 'apilada', 'lista'];
  const DIAS_VARIOS = 3;               // columnas de la vista «Varios días»
  const ALTO_HORA = 48;                // px por hora en Día y Varios días (igual que --hora en los estilos)

  /* Computadora: la parte de abajo pasa a ser un panel a la izquierda y, si hay lugar, el resumen
     del día se queda a la derecha del mes. Los mismos anchos están en css/styles.css. */
  const mqPC = global.matchMedia('(min-width: 1024px)');
  const mqAncha = global.matchMedia('(min-width: 1240px)');
  const mqRaton = global.matchMedia('(hover: hover) and (pointer: fine)');
  const resumenAlLado = () => mqAncha.matches && !Store.P.ocultarResumen && esMesContinuo();

  /** Cuánto tapa la barra de abajo. En computadora está a un lado y no tapa nada. */
  function altoDock() {
    const dock = document.querySelector('.floating-dock');
    return dock && !mqPC.matches ? dock.offsetHeight : 0;
  }

  const preferenciasVista = [
    ['texto', 'Tamaño del texto', ['Medio', 'Pequeño', 'Grande']],
    ['densidad', 'Densidad del mes', ['Normal', 'Compacta', 'Amplia']],
    ['intensidad', 'Intensidad del color', ['Media', 'Suave', 'Alta']],
    ['primerDia', 'Iniciar semana en', ['Lunes', 'Domingo']],
    ['vistaInicial', 'Vista inicial', Object.keys(NOMBRES_NIVEL)],
    ['finSemana', 'Fines de semana en Mes y Semana'],
    ['horasMes', 'Horas en el mes'],
    ['mostrarPlan', 'Próximo plan juntos']
  ];

  function htmlPreferencias() {
    return preferenciasVista.map(([id, nombre, opciones]) => {
      const valor = Store.P[id];
      if (!opciones) return `
        <button class="fila-opcion" role="switch" aria-checked="${valor !== false}" data-action="toggle-view-pref" data-key="${id}">
          ${nombre}<span class="ios-switch ${valor !== false ? 'on' : ''}"><span class="ios-switch-knob"></span></span>
        </button>`;
      const actual = valor || (id === 'vistaInicial' ? 'mes' : opciones[0]);
      return `<label class="fila-opcion">${nombre}<select data-view-pref="${id}">
        ${opciones.map(v => `<option value="${v}" ${v === actual ? 'selected' : ''}>${NOMBRES_NIVEL[v] || v}</option>`).join('')}
      </select></label>`;
    }).join('') + '<p class="priv-sub">Solo se aplica en este dispositivo.</p>';
  }

  function aplicarVisualizacion() {
    const raiz = document.documentElement;
    raiz.dataset.texto = Store.P.texto || 'Medio';
    raiz.dataset.intensidad = Store.P.intensidad || 'Media';
    raiz.style.setProperty('--columnas-mes', columnasMes());
    raiz.classList.toggle('sin-lado', !!Store.P.ocultarLado);
    raiz.classList.toggle('sin-resumen', !!Store.P.ocultarResumen);
    raiz.dataset.vista = esMesContinuo() ? 'mes' : UI.nivel === 'mes' ? 'lista' : UI.nivel;
    document.getElementById('btn-floating-today').classList.toggle('activa', UI.nivel !== 'hoy');
    for (const id of ['lado', 'resumen']) {
      const ancho = Store.P[id + 'Ancho'];
      if (ancho) {
        raiz.style.setProperty('--' + id + '-ancho', ancho + 'px');
        document.querySelector('[data-resize="' + id + '"]').setAttribute('aria-valuenow', ancho);
      }
      document.getElementById('plegar-' + id).setAttribute('aria-expanded', !raiz.classList.contains('sin-' + id));
    }
  }

  function guardarVisualizacion() {
    Store.guardarPrefs();
    flujo = null;
    renderTodo(false);
    if (UI.sheet) pintarSheet();
  }

  const columnasMes = () => Store.P.finSemana === false ? 5 : 7;
  const domingoPrimero = () => columnasMes() === 7 && Store.P.primerDia === 'Domingo';
  const posicionDia = fecha => (D.indiceLunes(fecha) + Number(domingoPrimero())) % 7;
  const inicioVista = fecha => D.sumarDias(fecha, -posicionDia(fecha));
  const letrasSemana = () => domingoPrimero() ? [D.DIAS_LETRA[6], ...D.DIAS_LETRA.slice(0, 6)] : D.DIAS_LETRA;

  function modoMes() {
    return MODOS_MES_ORDEN.indexOf(Store.P.modoMes) >= 0 ? Store.P.modoMes : 'detallada';
  }

  /** Mes en modo Compacta, Apilada o Detallada: los meses se deslizan uno tras otro. */
  function esMesContinuo() {
    return UI.nivel === 'mes' && modoMes() !== 'lista';
  }

  /* =========================================================================
     Menús del encabezado: cambiar vista y filtrar por persona
     ========================================================================= */
  function htmlOpcionMenu(o) {
    return `
      <button type="button" class="menu-item" role="${o.rol || 'menuitemradio'}" ${o.rol === 'menuitem' ? '' : `aria-checked="${Boolean(o.activo)}"`} data-action="${o.accion}" ${o.datos || ''}>
        ${o.marca || ''}<span>${esc(o.texto)}${o.nota ? `<small>${esc(o.nota)}</small>` : ''}</span>
      </button>`;
  }

  function cabeceraMenu(titulo) {
    return `
      <span class="sheet-grabber" aria-hidden="true"></span>
      <header class="cab-menu">
        <h2>${titulo}</h2>
        <button type="button" role="menuitem" data-action="close-menu">Listo</button>
      </header>`;
  }

  // La misma muestra en los cuatro formatos, con los colores del tema activo.
  function miniaturaMes(modo) {
    const dias = modo === 'lista' ? [['ultramar'], ['terracota'], ['ciruela'], ['bosque']]
      : [['ultramar'], ['terracota', 'ciruela'], [], ['bosque'], [], ['ciruela'], ['ultramar', 'bosque'], []];
    return `<span class="muestra-mes" aria-hidden="true">${dias.map(colores =>
      `<span>${colores.map(color => `<i style="background:var(--${color})"></i>`).join('')}</span>`
    ).join('')}</span>`;
  }

  function htmlMenuVista() {
    return `
      ${cabeceraMenu('Vista del calendario')}
      <section class="menu-tabs" role="group" aria-label="Vista">
        ${NIVELES_ORDEN.map(n => htmlOpcionMenu({ accion: 'set-level', datos: `data-level="${n}"`, texto: NOMBRES_NIVEL[n], activo: UI.nivel === n })).join('')}
      </section>
      ${UI.nivel === 'mes' ? `
        <p class="menu-caption">Mostrar el mes como</p>
        <section class="menu-modos" role="group" aria-label="Cómo se ve el mes">
          ${MODOS_MES_ORDEN.map(m => htmlOpcionMenu({ accion: 'set-month-mode', datos: `data-mode="${m}"`, marca: miniaturaMes(m), texto: NOMBRES_MODO_MES[m], activo: modoMes() === m })).join('')}
        </section>` : ''}
      <p class="menu-caption">Formato de hora</p>
      <section class="menu-tabs" role="group" aria-label="Formato de hora">
        ${[12, 24].map(h => htmlOpcionMenu({ accion: 'set-hour-format', datos: `data-hours="${h}"`, texto: h === 12 ? '12 horas · 5 pm' : '24 horas · 17:00', activo: Boolean(Store.P.hora24) === (h === 24) })).join('')}
      </section>`;
  }

  function opcionesFoco() {
    return [
      { id: 'todos', nombre: 'Todos', color: '' },
      { id: 'arturo', nombre: obtenerCalendario('arturo').nombre, color: colorPersona('Arturo') },
      { id: 'mariana', nombre: obtenerCalendario('mariana').nombre, color: colorPersona('Mariana') },
      { id: 'juntos', nombre: 'Juntos', color: colorJuntos() },
      { id: 'finanzas', nombre: 'Finanzas', color: obtenerCalendario('finanzas').color }
    ].filter(o => o.id === 'todos' || Store.hayFoco(o.id));
  }

  function focoActual() {
    if (Store.P.foco === 'lista') return { id: 'lista', nombre: 'Selección', color: '' };
    return opcionesFoco().find(o => o.id === Store.P.foco) || opcionesFoco()[0];
  }

  /** Los calendarios por separado: los de los dos, los de Arturo y los de Mariana. */
  function gruposCalendarios(cals) {
    return [
      { dueno: '', titulo: 'Compartidos', icono: htmlAvatar('ambos', 20) },
      ...PERSONAS.map(p => ({ dueno: p, titulo: p === perfilYo() ? `${p} (tú)` : p, icono: htmlAvatar(p, 20) }))
    ].map(g => Object.assign(g, { cals: cals.filter(c => Store.duenoCalendario(c.id) === g.dueno) }))
      .filter(g => g.cals.length);
  }

  /** Un toque para ver solo lo de alguien. `rol` cambia entre el menú y el panel de la computadora. */
  function htmlFocos(rol) {
    const actual = focoActual().id;
    return opcionesFoco().map(o => `<button type="button" class="foco-chip" ${rol === 'menu' ? `role="menuitemradio" aria-checked="${o.id === actual}"` : `aria-pressed="${o.id === actual}"`} data-action="set-foco" data-foco="${o.id}">${o.color ? `<i class="menu-dot" style="background:${o.color}"></i>` : ''}${esc(o.nombre)}</button>`).join('');
  }

  /** Todos los calendarios con su palomita: la misma lista en el menú del teléfono y en el panel. */
  function htmlListaVer(rol) {
    const cals = Store.calendariosActivos();
    const ve = Store.filtroVisibilidad();
    const todos = cals.every(c => ve(c.id));
    return `
      <div class="ver-cab">
        <span class="menu-caption">Calendarios</span>
        <button type="button" class="ver-todos" ${rol === 'menu' ? 'role="menuitem"' : ''} data-action="ver-todos" data-show="${todos ? '0' : '1'}">${todos ? 'Ocultar todos' : 'Mostrar todos'}</button>
      </div>
      ${gruposCalendarios(cals).map(g => `
        <div role="group" aria-label="${esc(g.titulo)}">
          <p class="ver-grupo" aria-hidden="true">${esc(g.titulo)}</p>
          ${g.cals.map(c => `<button type="button" class="ver-cal" role="${rol === 'menu' ? 'menuitemcheckbox' : 'checkbox'}" aria-checked="${ve(c.id)}" style="--cal:${colorCal(c)}" data-action="ver-cal" data-cal-id="${esc(c.id)}">
            <span class="ver-caja">${ICONOS.check}</span><span class="ver-nombre">${esc(c.nombre)}</span>${Store.esPrivadoMio(c.id) ? `<span class="ver-solo" title="Solo tú lo ves">${ICONOS.lock}<span class="visually-hidden">Solo tú lo ves</span></span>` : ''}
          </button>`).join('')}
        </div>`).join('')}`;
  }

  function selectorCalendarios(enMenu) {
    const abiertos = enMenu ? UI.listaMenu : UI.listaLado;
    const total = Store.calendariosActivos().length;
    const visibles = Store.calendariosVisiblesSet().size;
    return `
      <button type="button" class="elegir-cal" ${enMenu ? 'role="menuitem"' : ''} data-action="ver-lista" aria-expanded="${abiertos}">
        Elegir calendarios <span>${visibles} de ${total}</span>${ICONOS.chevRight}
      </button>
      ${abiertos ? htmlListaVer(enMenu ? 'menu' : '') : ''}`;
  }

  function htmlMenuPersonas() {
    return `
      ${cabeceraMenu('Personas y calendarios')}
      <div role="group" aria-label="Ver solo">
        <p class="menu-caption" aria-hidden="true">Ver solo</p>
        <div class="menu-focos">${htmlFocos('menu')}</div>
      </div>
      <div class="ver-lista">${selectorCalendarios(true)}</div>
      <div role="group" aria-label="Más">
        <p class="menu-caption">Para los dos</p>
        ${htmlOpcionMenu({ rol: 'menuitem', accion: 'open-resumen', texto: 'Resumen de la semana' })}
        ${htmlOpcionMenu({ rol: 'menuitem', accion: 'open-hueco', texto: 'Buscar hueco' })}
        ${htmlOpcionMenu({ rol: 'menuitem', accion: 'open-calendars', texto: 'Ajustes', nota: avisoSync ? 'No se pudo sincronizar' : 'Crear o editar calendarios' })}
      </div>`;
  }

  /** Al marcar un calendario el menú sigue abierto, en el mismo lugar y con el mismo botón elegido. */
  function repintarMenuPersonas() {
    if (UI.menu !== 'gente') return;
    const menu = document.getElementById('app-menu');
    const { action, calId } = (menu.contains(document.activeElement) && document.activeElement.dataset) || {};
    const y = menu.scrollTop;
    menu.innerHTML = htmlMenuPersonas();
    menu.scrollTop = y;
    const btn = document.getElementById('btn-menu-gente');
    if (btn) btn.setAttribute('aria-expanded', 'true');
    const mismo = action && Array.from(menu.querySelectorAll('button')).find(b => b.dataset.action === action && b.dataset.calId === calId);
    if (mismo) mismo.focus({ preventScroll: true });
  }

  function hayCalendariosOcultos() {
    return Store.P.foco === 'lista' || Store.calendariosVisiblesSet().size < Store.calendariosActivos().length;
  }

  function abrirMenu(tipo) {
    const menu = document.getElementById('app-menu');
    const fondo = document.getElementById('menu-backdrop');
    if (!menu || !fondo) return;
    if (toastDeArrastre) document.getElementById('app-toast').classList.remove('show');
    UI.menu = tipo;
    UI.listaMenu = false;
    menu.innerHTML = tipo === 'vista' ? htmlMenuVista() : htmlMenuPersonas();
    menu.classList.toggle('de-gente', tipo === 'gente');
    menu.setAttribute('aria-label', tipo === 'vista' ? 'Cambiar vista' : 'Personas y calendarios');
    menu.setAttribute('aria-hidden', 'false');
    menu.inert = false;
    menu.scrollTop = 0;
    menu.classList.add('open');
    fondo.classList.add('open');
    const btn = document.getElementById(`btn-menu-${tipo}`);
    if (btn) btn.setAttribute('aria-expanded', 'true');
    const primero = menu.querySelector('[aria-checked="true"]') || menu.querySelector('[data-foco]') || menu.querySelector('button');
    if (primero) primero.focus({ preventScroll: true });
  }

  function cerrarMenu(devolverFoco) {
    if (!UI.menu) return;
    const btn = document.getElementById(`btn-menu-${UI.menu}`);
    UI.menu = null;
    const menu = document.getElementById('app-menu');
    const fondo = document.getElementById('menu-backdrop');
    if (btn) {
      btn.setAttribute('aria-expanded', 'false');
      if (devolverFoco) btn.focus({ preventScroll: true });
    }
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    menu.inert = true;
    fondo.classList.remove('open');
  }

  /* =========================================================================
     Transiciones entre vistas
     Año, Mes, Semana, Varios días y Día se tratan como un mismo plano visto de más lejos o más
     cerca. Al cambiar de nivel, una copia de la vista anterior y la vista nueva crecen (o se
     encogen) juntas alrededor del mismo punto mientras una se funde con la otra.
     ========================================================================= */
  const CLASES_ANIM_STAGE = ['anim-slide-left', 'anim-slide-right', 'anim-fade'];
  const MS_ZOOM = 380;
  const CURVA_ZOOM = 'cubic-bezier(0.25, 0.75, 0.25, 1)';
  const mqQuieto = global.matchMedia('(prefers-reduced-motion: reduce)');
  let stageAnimTimer = null;
  let animados = [];
  let animacionesZoom = [];
  let fantasmaZoom = null;             // copia de la vista anterior mientras se desvanece
  let nivelPintado = null;             // nivel que está dibujado ahora
  let pinza = null;                    // gesto de dos dedos en curso
  let anclaHora = null;                // { min, y }: hora que debe quedar a esa altura de la pantalla
  let ultimoTopbarHTML = '';
  let ultimoTituloHTML = '';
  let ultimoDockCentroHTML = null;

  function quitarAnimacion() {
    clearTimeout(stageAnimTimer);
    animacionesZoom.forEach(a => a.cancel());
    animacionesZoom = [];
    if (fantasmaZoom) fantasmaZoom.remove();
    fantasmaZoom = null;
    animados.forEach(el => {
      el.classList.remove(...CLASES_ANIM_STAGE, 'volviendo');
      el.style.transformOrigin = '';
      el.style.transform = '';
    });
    animados = [];
  }

  function terminarAnimacion() {
    quitarAnimacion();
    // Los meses no se miden mientras están escalados: se revisan al terminar
    alDesplazar();
  }

  /** Lo que hay que mover. En Mes, solo los meses cercanos: los 37 a la vez serían pesados. */
  function piezasVista(stage) {
    if (!stage.querySelector('#month-flow')) return [stage];
    const margen = global.innerHeight / 2;
    return Array.from(stage.querySelectorAll('#month-flow > .lleno')).filter(s => {
      const r = s.getBoundingClientRect();
      return r.bottom > -margen && r.top < global.innerHeight + margen;
    });
  }

  function fijarOrigen(piezas, x, y) {
    const cajas = piezas.map(el => el.getBoundingClientRect());
    piezas.forEach((el, i) => { el.style.transformOrigin = `${x - cajas[i].left}px ${y - cajas[i].top}px`; });
  }

  /** Parte visible del calendario, entre el encabezado y la barra de abajo. */
  function areaVisible() {
    const r = document.getElementById('view-stage').getBoundingClientRect();
    const arriba = altoEncabezado();
    const abajo = global.innerHeight - altoDock();
    return { x: r.left + r.width / 2, y: (arriba + abajo) / 2, ancho: r.width, alto: abajo - arriba, arriba, abajo };
  }

  /** En la vista más lejana de las dos: el pedazo que ocupa toda la pantalla en la más cercana. */
  function cajaDelDetalle(lejos, cerca) {
    const stage = document.getElementById('view-stage');
    if (lejos === 'anio') {
      const el = stage.querySelector(`.mini-month[data-month="${UI.mes}"]`);
      return el && el.getBoundingClientRect();
    }
    const dia = stage.querySelector(`.m-dia[data-date="${UI.fechaSel}"], .week-row-date[data-date="${UI.fechaSel}"], .w-day-btn[data-date="${UI.fechaSel}"], .list-day-label[data-date="${UI.fechaSel}"]`);
    if (!dia) return null;
    const fila = dia.closest('.week-row') || (cerca === 'semana' && dia.closest('.m-semana')) || dia;
    const r = fila.getBoundingClientRect();
    if (lejos !== 'varios') return r;
    const a = areaVisible(); // una columna completa
    return { left: r.left, width: r.width, top: a.arriba, height: a.alto };
  }

  /** Cuánto se acerca (escala) y alrededor de qué punto, para que ese pedazo llegue al centro. */
  function calcularZoom(lejos, cerca) {
    const a = areaVisible();
    const c = cajaDelDetalle(lejos, cerca);
    if (!c || !c.width || !c.height || c.top > a.abajo || c.top + c.height < a.arriba) return { escala: 1.6, x: a.x, y: a.y };
    const escala = Math.max(1.4, Math.min(2.6, Math.sqrt((a.ancho / c.width) * (a.alto / c.height))));
    const punto = (centro, medio) => (escala * centro - medio) / (escala - 1);
    return { escala, x: punto(c.left + c.width / 2, a.x), y: punto(c.top + c.height / 2, a.y) };
  }

  /** Copia lo que se ve de la vista actual y la deja fija encima, en el mismo lugar. */
  function copiarVista(stage) {
    const capa = document.createElement('div');
    capa.className = 'fantasma-zoom';
    capa.setAttribute('aria-hidden', 'true');
    capa.inert = true;
    const flujoMes = stage.querySelector('#month-flow');
    const piezas = piezasVista(stage).map(el => {
      const r = el.getBoundingClientRect();
      const copia = el.cloneNode(true);
      copia.querySelectorAll('[id]').forEach(x => x.removeAttribute('id'));
      copia.removeAttribute('id');
      const marco = document.createElement('div');
      marco.className = `fantasma-pieza ${flujoMes ? flujoMes.className : ''}`;
      if (flujoMes) marco.style.cssText = flujoMes.style.cssText;
      Object.assign(marco.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      marco.appendChild(copia);
      capa.appendChild(marco);
      return marco;
    });
    return { capa, piezas };
  }

  /** `vivo`: cómo iba la vista anterior bajo los dedos al decidirse el cambio. */
  function animarZoom(stage, copia, acercar, zoom, vivo) {
    const v = vivo || { f: 1, x: zoom.x, y: zoom.y, dx: 0, dy: 0 };
    const fin = acercar ? zoom.escala : 1 / zoom.escala;
    // La copia sigue justo donde la dejaron los dedos y de ahí se va al punto de encuentro
    const dx = (1 - v.f) * (v.x - zoom.x) + v.dx;
    const dy = (1 - v.f) * (v.y - zoom.y) + v.dy;
    const desde = `translate(${dx}px, ${dy}px)`;
    fantasmaZoom = copia.capa;
    document.getElementById('app-shell').appendChild(copia.capa);
    animados = piezasVista(stage);
    fijarOrigen(copia.piezas, zoom.x, zoom.y);
    fijarOrigen(animados, zoom.x, zoom.y);
    const opciones = { duration: MS_ZOOM, easing: CURVA_ZOOM, fill: 'both' };
    copia.piezas.forEach(el => animacionesZoom.push(
      el.animate([{ transform: `${desde} scale(${v.f})` }, { transform: `translate(0px, 0px) scale(${fin})` }], opciones),
      el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: MS_ZOOM * 0.6, easing: 'ease-out', fill: 'both' })
    ));
    animados.forEach(el => animacionesZoom.push(
      el.animate([{ transform: `${desde} scale(${v.f / fin})` }, { transform: 'translate(0px, 0px) scale(1)' }], opciones),
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: MS_ZOOM * 0.5, easing: 'ease-out', fill: 'both' })
    ));
    stageAnimTimer = setTimeout(terminarAnimacion, MS_ZOOM + 20);
  }

  function animarStage(stage, transicion) {
    const clase = `anim-${transicion}`;
    if (CLASES_ANIM_STAGE.indexOf(clase) < 0) return;
    animados = piezasVista(stage);
    fijarOrigen(animados, global.innerWidth / 2, global.innerHeight / 2);
    animados.forEach(el => el.classList.add(clase));
    stageAnimTimer = setTimeout(terminarAnimacion, 340);
  }

  /* ---------- Dos dedos: acercar y alejar entre vistas ---------- */
  const PINZA_CAMBIA = 1.5;            // con los dedos así de separados cambia sin tener que soltar
  const PINZA_AL_SOLTAR = 1.18;        // al soltar basta con esto

  /** Si la página ya estaba ampliada (por ejemplo, desde una ventana), se deja poder regresarla. */
  const paginaAmpliada = () => Boolean(global.visualViewport && global.visualViewport.scale > 1.02);

  function masCercano(selector, x, y) {
    let mejor = null;
    let menor = Infinity;
    document.querySelectorAll(`#view-stage ${selector}`).forEach(el => {
      const r = el.getBoundingClientRect();
      const d = Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
      if (d < menor) { menor = d; mejor = el; }
    });
    return mejor;
  }

  function empezarPinza(x, y) {
    const stage = document.getElementById('view-stage');
    if (pinza || UI.sheet || UI.menu || paginaAmpliada() || (arrastre && arrastre.activo)) return false;
    terminarArrastre();
    gestoTomado = true;                // esos dedos ya no deslizan de lado
    quitarAnimacion();
    stage.classList.remove('is-dragging', 'is-snapping');
    stage.style.transform = '';
    stage.style.opacity = '';

    // Qué hay entre los dedos: ahí se entra al acercarse
    const foco = {};
    if (UI.nivel === 'anio') {
      const m = masCercano('.mini-month', x, y);
      if (m) foco.mes = Number(m.dataset.month);
    } else if (UI.nivel !== 'dia') {
      const d = UI.nivel === 'varios' ? masCercano('.varios-head .w-day-btn', x, 0)
        : UI.nivel === 'semana' ? masCercano('.week-row', x, y)
        : masCercano(esMesContinuo() ? '.lleno .m-dia' : '.list-day-label', x, y);
      const conFecha = d && (d.dataset.date ? d : d.querySelector('[data-date]'));
      if (conFecha) foco.fecha = conFecha.dataset.date;
    }
    const linea = document.getElementById('timeline-scroll');
    if (linea) foco.hora = { min: ((y - linea.getBoundingClientRect().top) / ALTO_HORA) * 60, y };

    animados = piezasVista(stage);
    fijarOrigen(animados, x, y);
    pinza = { x, y, foco, f: 1, dx: 0, dy: 0, r: 1 };
    return true;
  }

  function nivelVecino(acercar) {
    if (UI.nivel === 'hoy') return null;
    return NIVELES_ORDEN[NIVELES_ORDEN.indexOf(UI.nivel) + (acercar ? 1 : -1)];
  }

  /** `r`: separación de los dedos respecto al inicio. Devuelve true si ya cambió de vista. */
  function moverPinza(r, x, y) {
    if (!pinza) return false;
    pinza.r = r;
    const hay = nivelVecino(r > 1);
    // En la primera y la última vista solo cede un poco, para que se sienta el tope
    pinza.f = hay ? Math.max(0.6, Math.min(1.7, r)) : 1 + Math.max(-0.5, Math.min(1, r - 1)) * 0.12;
    pinza.dx = hay ? x - pinza.x : 0;
    pinza.dy = hay ? y - pinza.y : 0;
    if (hay && (r >= PINZA_CAMBIA || r <= 1 / PINZA_CAMBIA)) {
      cambiarPorPinza();
      return true;
    }
    if (!mqQuieto.matches) {
      animados.forEach(el => { el.style.transform = `translate(${pinza.dx}px, ${pinza.dy}px) scale(${pinza.f})`; });
    }
    return false;
  }

  function cambiarPorPinza() {
    const p = pinza;
    const acercar = p.r > 1;
    pinza = null;
    const previo = UI.nivel;
    const nuevo = nivelVecino(acercar);
    if (acercar && p.foco.mes !== undefined) {
      UI.mes = p.foco.mes;
      UI.fechaSel = fechaParaMes(UI.anio, UI.mes);
    } else if (acercar && p.foco.fecha) {
      cambiarFechaSeleccionada(p.foco.fecha);
    } else if (nuevo !== 'anio') {
      cambiarFechaSeleccionada(UI.fechaSel);
    }
    UI.nivel = nuevo;
    // Entre Día y Varios días se conserva la hora que se estaba viendo
    if ((previo === 'dia' || previo === 'varios') && (nuevo === 'dia' || nuevo === 'varios')) anclaHora = p.foco.hora;
    renderTodo('instant', acercar ? 'zoom-in' : 'zoom-out', p);
  }

  function soltarPinza(cancelar) {
    const p = pinza;
    if (!p) return;
    if (!cancelar && nivelVecino(p.r > 1) && (p.r >= PINZA_AL_SOLTAR || p.r <= 1 / PINZA_AL_SOLTAR)) {
      cambiarPorPinza();
      return;
    }
    pinza = null;
    if (p.repintar) {
      renderTodo(false);
      return;
    }
    animados.forEach(el => {
      el.classList.add('volviendo');
      el.style.transform = 'translate(0px, 0px) scale(1)';
    });
    stageAnimTimer = setTimeout(terminarAnimacion, 260);
  }

  function registrarPinza() {
    const shell = document.getElementById('app-shell');
    const enCalendario = t => Boolean(t && t.closest && t.closest('#view-stage'));
    const medir = ts => ({
      d: Math.max(1, Math.hypot(ts[0].clientX - ts[1].clientX, ts[0].clientY - ts[1].clientY)),
      x: (ts[0].clientX + ts[1].clientX) / 2,
      y: (ts[0].clientY + ts[1].clientY) / 2
    });

    // Va en `document` para que corra después de los demás gestos del calendario
    document.addEventListener('touchstart', e => {
      if (pinza) { soltarPinza(true); return; } // un tercer dedo cancela
      if (e.touches.length !== 2 || !enCalendario(e.touches[0].target) || !enCalendario(e.touches[1].target)) return;
      const ini = medir(e.touches);
      if (!empezarPinza(ini.x, ini.y)) return;
      const propia = pinza;
      // Al cambiar de vista se borra lo que estaba bajo los dedos: se escucha ahí mismo, no en la página
      const blancos = Array.from(new Set([e.touches[0].target, e.touches[1].target]));
      const mover = ev => {
        if (ev.cancelable) ev.preventDefault();
        if (pinza !== propia || ev.touches.length !== 2) return;
        const m = medir(ev.touches);
        moverPinza(m.d / ini.d, m.x, m.y);
      };
      const soltar = ev => {
        if (ev.cancelable) ev.preventDefault(); // levantar los dedos no cuenta como un toque
        if (pinza === propia) soltarPinza(ev.type === 'touchcancel');
        if (ev.touches.length) return;
        blancos.forEach(b => {
          b.removeEventListener('touchmove', mover);
          b.removeEventListener('touchend', soltar);
          b.removeEventListener('touchcancel', soltar);
        });
      };
      blancos.forEach(b => {
        b.addEventListener('touchmove', mover, { passive: false });
        b.addEventListener('touchend', soltar, { passive: false });
        b.addEventListener('touchcancel', soltar);
      });
    }, { passive: true });

    // Computadora: pellizcar el panel táctil llega como rueda con Ctrl
    let rueda = null;
    let timerRueda = null;
    shell.addEventListener('wheel', e => {
      if (!e.ctrlKey || paginaAmpliada()) return;
      e.preventDefault();
      if (!enCalendario(e.target) && !rueda) return;
      clearTimeout(timerRueda);
      timerRueda = setTimeout(() => {
        if (rueda && rueda.pinza === pinza) soltarPinza();
        rueda = null;
      }, 180);
      if (!rueda) {
        if (!empezarPinza(e.clientX, e.clientY)) return;
        rueda = { r: 1, pinza };
      }
      if (rueda.pinza !== pinza) return; // ya cambió: un nivel por gesto
      rueda.r *= Math.exp(-Math.max(-25, Math.min(25, e.deltaY)) * 0.01);
      moverPinza(rueda.r, pinza.x, pinza.y);
    }, { passive: false });

    // Safari no respeta siempre `touch-action`: aquí se apaga su zoom. En la Mac, además, es el gesto
    const tactil = 'ontouchstart' in global;
    let gesto = null;
    shell.addEventListener('gesturestart', e => {
      if (paginaAmpliada()) return;
      e.preventDefault();
      gesto = !tactil && enCalendario(e.target) && empezarPinza(e.clientX, e.clientY) ? pinza : null;
    }, { passive: false });
    shell.addEventListener('gesturechange', e => {
      if (paginaAmpliada()) return;
      e.preventDefault();
      if (gesto && gesto === pinza) moverPinza(e.scale, pinza.x, pinza.y);
    }, { passive: false });
    shell.addEventListener('gestureend', () => {
      if (gesto && gesto === pinza) soltarPinza();
      gesto = null;
    });

    if (global.visualViewport) {
      const revisar = () => document.documentElement.classList.toggle('pagina-ampliada', paginaAmpliada());
      global.visualViewport.addEventListener('resize', revisar);
      revisar();
    }
  }

  /* =========================================================================
     Renderizado Principal (Encabezado + Vista Activa)
     ========================================================================= */
  function renderTodo(scrollDiaHora, transicion, vivo) {
    const stage = document.getElementById('view-stage');
    if (!stage) return;
    // Mientras se arrastra un evento no se redibuja: se perdería el dedo
    if (arrastre && arrastre.activo) {
      arrastre.repintar = true;
      return;
    }
    if (pinza) {
      pinza.repintar = true;
      return;
    }
    const conTransicion = Boolean(transicion && transicion !== 'none');
    const porHoras = UI.nivel === 'dia' || UI.nivel === 'varios';
    if (UI.nivel === 'hoy') cambiarFechaSeleccionada(D.hoyYmd());
    aplicarVisualizacion();
    // La ayuda para mover eventos no se queda tapando otra vista
    if (toastDeArrastre && porHoras !== (toastDeArrastre === 'horas')) {
      toastDeArrastre = '';
      document.getElementById('app-toast').classList.remove('show');
    }

    // Limpiar lo que haya dejado un gesto o una animación a medias antes de pintar
    quitarAnimacion();
    stage.classList.remove('is-dragging', 'is-snapping');
    stage.style.transform = '';
    stage.style.opacity = '';
    if (UI.nivel !== 'mes') UI.panelDia = false;

    // Al cambiar de nivel, la vista anterior se copia antes de borrarla para fundirla con la nueva
    const acercar = transicion === 'zoom-in';
    const conZoom = (acercar || transicion === 'zoom-out') && nivelPintado && nivelPintado !== UI.nivel &&
      Boolean(stage.animate) && !mqQuieto.matches;
    const copia = conZoom ? copiarVista(stage) : null;
    let zoom = conZoom && acercar ? calcularZoom(nivelPintado, UI.nivel) : null;

    renderTopbar();
    medirTopbar();

    if (esMesContinuo()) {
      renderMesContinuo(stage, conTransicion);
    } else {
      stage.innerHTML = UI.nivel === 'hoy' ? htmlHoy()
        : UI.nivel === 'anio' ? htmlVistaAnio()
        : UI.nivel === 'mes' ? htmlMesLista(Store.filtroVisibilidad())
        : UI.nivel === 'semana' ? htmlVistaSemana()
        : UI.nivel === 'varios' ? htmlVistaVarios()
        : htmlVistaDia();
      if (conTransicion && !porHoras) {
        global.scrollTo(0, 0);
        // En Lista, el mes actual abre en el día de hoy
        const hoyLista = document.getElementById('list-today-anchor');
        if (hoyLista) hoyLista.scrollIntoView({ block: 'start' });
      }
      if (porHoras) prepararArrastre();
      if (porHoras) despejarHoraActual();
      if (porHoras && anclaHora) {
        const linea = document.getElementById('timeline-scroll');
        global.scrollBy(0, linea.getBoundingClientRect().top + (anclaHora.min / 60) * ALTO_HORA - anclaHora.y);
      } else if (porHoras && scrollDiaHora) {
        centrarScrollDia(scrollDiaHora === 'smooth');
      }
    }
    anclaHora = null;
    if (conZoom) {
      if (!zoom) zoom = calcularZoom(UI.nivel, nivelPintado);
      animarZoom(stage, copia, acercar, zoom, vivo);
    } else if (conTransicion) {
      animarStage(stage, transicion);
    }
    if (conTransicion) AG.mov.libres(piezasVista(stage));
    nivelPintado = UI.nivel;
    if (UI.nivel !== 'anio' && (conTransicion || scrollDiaHora === 'instant')) avisarArrastre(porHoras);

    pintarPanelDia();
    renderDock();
    medirTopbar();
    renderLado();
    revisarAvisosLocales();
  }

  /** Barra inferior: próximo plan juntos · calendario · propuestas · nuevo · ajustes. */
  function renderDock() {
    const centro = document.getElementById('dock-center');
    const badge = document.getElementById('inbox-badge');
    const pendientes = propuestasParaMi().length;
    const sinVer = pendientes ? 0 : cambiosSinVer();
    if (badge) {
      // Número: propuestas por responder. Punto: solo hay cambios nuevos que ver
      badge.hidden = !pendientes && !sinVer;
      badge.classList.toggle('solo-punto', !pendientes);
      badge.textContent = pendientes ? String(pendientes) : '';
    }
    const btnInbox = document.getElementById('btn-floating-inbox');
    if (btnInbox) btnInbox.setAttribute('aria-label', pendientes ? `Propuestas: ${pendientes} por contestar` : sinVer ? 'Propuestas: hay cambios nuevos' : 'Propuestas');
    if (!centro) return;
    const prox = proximoJuntos();
    const hoy = D.hoyYmd();
    let htmlCentro = prox ? `
      <button type="button" class="next-plan" style="--cal:${colorJuntos()}" data-action="open-detail" data-event-id="${esc(prox.eventoId)}" data-date="${prox.fecha}" aria-label="Próximo plan juntos: ${esc(prox.titulo)}, ${esc(textoCuando(prox))}">
        <span class="next-plan-label">Próximo plan juntos</span>
        <span class="next-plan-title">${esc(prox.titulo)}</span>
        <span class="next-plan-when tabular">${esc(textoCuando(prox))}</span>
        ${svgMarca('next-plan-mark')}
      </button>` : `
      <button type="button" class="next-plan is-empty" data-action="propose-on" data-date="${hoy}" aria-label="Sin plan juntos a la vista. Proponer uno">
        <span class="next-plan-label">Próximo plan juntos</span>
        <span class="next-plan-title">Sin plan a la vista</span>
        <span class="next-plan-when">Proponer uno →</span>
        ${svgMarca('next-plan-mark')}
      </button>`;
    centro.hidden = Store.P.mostrarPlan === false;
    centro.classList.toggle('plan-corto', !Store.P.planAmplio);
    htmlCentro += `<button class="plegar-plan" data-action="toggle-plan" aria-expanded="${!!Store.P.planAmplio}" aria-label="Cambiar tamaño del próximo plan">${ICONOS.chevRight}</button>`;
    if (htmlCentro !== ultimoDockCentroHTML) {
      centro.innerHTML = htmlCentro;
      ultimoDockCentroHTML = htmlCentro;
      AG.mov.marca(centro.querySelector('svg'));
    }
  }

  /* ---------- Panel izquierdo (solo en computadora) ---------- */
  let ladoMes = null;                  // mes del mini calendario; sigue al que se está viendo
  let ladoVisto = null;
  let ultimoLadoHTML = '';

  function renderLado() {
    const lado = document.getElementById('lado');
    if (!lado || !mqPC.matches) return;
    const visto = `${UI.anio}-${UI.mes}-${UI.fechaSel}`;
    if (visto !== ladoVisto) {
      ladoVisto = visto;
      ladoMes = indiceMes(UI.anio, UI.mes);
    }
    const anio = Math.floor(ladoMes / 12);
    const mes = ladoMes % 12;
    const hoy = D.hoyYmd();
    const primero = D.formatYmd(new Date(anio, mes, 1));
    const ultimo = D.formatYmd(new Date(anio, mes, D.diasEnMes(anio, mes)));
    const conPlan = new Set(expandirVista(Store.filtroVisibilidad(), primero, ultimo).filter(cuentaComoPlan).map(it => it.fecha));
    const lunes = inicioVista(UI.fechaSel);
    const enVista = f => (UI.nivel === 'semana' ? f >= lunes && f <= D.sumarDias(lunes, 6)
      : UI.nivel === 'varios' ? f >= UI.fechaSel && f < D.sumarDias(UI.fechaSel, DIAS_VARIOS)
      : (UI.nivel === 'dia' || resumenAlLado() || UI.panelDia) && f === UI.fechaSel);
    let dias = '';
    for (let f = primero; f <= ultimo; f = D.sumarDias(f, 1)) {
      dias += `<button type="button" class="lado-dia ${f === hoy ? 'hoy' : ''} ${enVista(f) ? 'en-vista' : ''} ${conPlan.has(f) ? 'con-plan' : ''}" ${f === primero ? `style="grid-column:${posicionDia(f) + 1}"` : ''} data-action="lado-dia" data-date="${f}" aria-label="${esc(D.formatearFechaLarga(f))}${f === hoy ? ', hoy' : ''}">${D.parseYmd(f).getDate()}</button>`;
    }
    const html = `
      <button type="button" class="brand lado-marca" data-action="go-today" aria-label="Agenda: ir a hoy">${svgMarca()}<span class="brand-word">Agenda</span></button>
      <section class="lado-cal" aria-label="Mini calendario">
        <div class="lado-cal-cab">
          <b>${D.MESES[mes]} <span class="tabular">${anio}</span></b>
          <button type="button" class="nav-step-btn" data-action="lado-mes" data-delta="-1" aria-label="Mes anterior en el mini calendario">${ICONOS.chevLeft}</button>
          <button type="button" class="nav-step-btn" data-action="lado-mes" data-delta="1" aria-label="Mes siguiente en el mini calendario">${ICONOS.chevRight}</button>
        </div>
        <div class="lado-dias tabular">${letrasSemana().map(l => `<span aria-hidden="true">${l}</span>`).join('')}${dias}</div>
      </section>
      <div class="lado-foco" role="group" aria-label="Ver solo">${htmlFocos()}</div>
      <section class="ver-lista lado-ver" aria-label="Calendarios">${selectorCalendarios(false)}</section>
      <button type="button" class="nav-item lado-extra" data-action="open-resumen" aria-label="Resumen de la semana">${ICONOS.vistas}<span>Resumen</span></button>
      <button type="button" class="nav-item lado-extra" data-action="open-hueco" aria-label="Buscar hueco">${ICONOS.search}<span>Huecos</span></button>`;
    if (html === ultimoLadoHTML) return;
    const ae = document.activeElement;
    const enFoco = ae && lado.contains(ae) ? ae.dataset : null;
    const lista = lado.querySelector('.lado-ver');
    const y = lista ? lista.scrollTop : 0;
    lado.innerHTML = html;
    lado.querySelector('.lado-ver').scrollTop = y;
    ultimoLadoHTML = html;
    if (!enFoco) return;
    const igual = Array.from(lado.querySelectorAll('button'))
      .find(b => ['action', 'date', 'delta', 'foco', 'calId'].every(k => b.dataset[k] === enFoco[k]));
    if (igual) igual.focus({ preventScroll: true });
  }

  /** Alto real del encabezado: lo que se queda fijo en Día y Varios días se pega justo debajo. */
  function medirTopbar() {
    const tb = document.getElementById('topbar');
    if (tb) document.documentElement.style.setProperty('--topbar-h', `${tb.offsetHeight}px`);
    // Alto de la parte inferior fija (próximo plan + navegación), sin la zona segura
    document.documentElement.style.setProperty('--dock-h', `${altoDock()}px`);
  }

  /** Qué dice el encabezado en cada vista. */
  function datosEncabezado() {
    const d = D.parseYmd(UI.fechaSel);
    const anioHoy = new Date().getFullYear();
    const mesDe = (anio, mes) => `${D.MESES[mes]}${anio === anioHoy ? '' : ' ' + anio}`;
    if (UI.nivel === 'anio') return { titulo: String(UI.anio), pasos: ['Año anterior', 'Año siguiente'] };
    if (UI.nivel === 'mes') {
      return {
        atras: String(UI.anio), accion: 'zoom-to-year', voz: `Ver el año ${UI.anio}`,
        titulo: D.MESES[UI.mes], meta: String(UI.anio),
        pasos: modoMes() === 'lista' || mqPC.matches ? ['Mes anterior', 'Mes siguiente'] : null
      };
    }
    const mes = mesDe(d.getFullYear(), d.getMonth());
    const base = { atras: mes, accion: 'zoom-to-month', voz: `Volver a ${mes}` };
    if (UI.nivel === 'semana') {
      return Object.assign(base, { titulo: textoRangoDias(inicioVista(UI.fechaSel), 7), pasos: ['Semana anterior', 'Semana siguiente'] });
    }
    if (UI.nivel === 'varios') {
      return Object.assign(base, { titulo: textoRangoDias(UI.fechaSel, DIAS_VARIOS), pasos: ['Días anteriores', 'Días siguientes'] });
    }
    return Object.assign(base, { titulo: `${D.DIAS_LARGOS[D.indiceLunes(d)]} ${d.getDate()}`, meta: mqPC.matches ? mes : '', pasos: mqPC.matches ? ['Día anterior', 'Día siguiente'] : null });
  }

  function renderTopbar() {
    const row = document.getElementById('topbar-row');
    const filaTitulo = document.getElementById('title-row');
    const letras = document.getElementById('weekdays-bar');
    if (!row || !filaTitulo || !letras) return;

    // El aviso se queda mientras se reintenta y se quita hasta que la sincronización funcione
    const infoSync = Store.obtenerInfoEstado();
    if (infoSync.codigo === 'err') avisoSync = true;
    else if (infoSync.codigo === 'ok' || infoSync.codigo === 'off') avisoSync = false;

    const e = datosEncabezado();
    filaTitulo.hidden = UI.nivel === 'hoy';
    const foco = focoActual();
    const filtrado = foco.id !== 'todos';
    const ocultos = hayCalendariosOcultos();
    const vozGente = ['Personas y calendarios', filtrado ? `Mostrando solo ${foco.nombre}` : '', avisoSync ? 'No se pudo sincronizar' : ocultos ? 'Hay calendarios ocultos' : ''].filter(Boolean).join('. ');
    const htmlFila = `
      <button type="button" class="brand" data-action="go-today" aria-label="Agenda: ir a hoy">${svgMarca()}<span class="brand-word">Agenda</span></button>
      <div class="topbar-caps">
        <button type="button" class="icon-btn" id="btn-menu-vista" data-action="menu-vista" aria-haspopup="menu" aria-expanded="false" aria-label="Cambiar vista. Ahora: ${NOMBRES_NIVEL[UI.nivel]}">${ICONOS.vistas}</button>
        <button type="button" class="icon-btn" id="btn-menu-gente" data-action="menu-gente" aria-haspopup="menu" aria-expanded="false" aria-label="${esc(vozGente)}">
          ${foco.color ? `<span class="avatar foco-avatar" style="--av:${foco.color}" aria-hidden="true">${foco.id === 'juntos' ? ICONOS.heart : esc(foco.nombre.slice(0, 1).toUpperCase())}</span>` : ICONOS.users}
          ${avisoSync ? '<span class="sync-alert" aria-hidden="true">!</span>' : ocultos ? '<span class="filter-badge" aria-hidden="true"></span>' : ''}
        </button>
        <button type="button" class="icon-btn" data-action="open-search" aria-label="Buscar eventos">${ICONOS.search}</button>
      </div>`;
    const htmlTitulo = `
      <h1 class="big-title tabular" aria-live="polite">${esc(e.titulo)}</h1>
      ${e.meta ? `<span class="title-meta tabular">${esc(e.meta)}</span>` : ''}
      ${e.pasos ? `
        <div class="title-steps">
          <button type="button" class="nav-step-btn" data-action="step" data-delta="-1" aria-label="${e.pasos[0]}">${ICONOS.chevLeft}</button>
          <button type="button" class="nav-step-btn" data-action="step" data-delta="1" aria-label="${e.pasos[1]}">${ICONOS.chevRight}</button>
          ${mqPC.matches ? '<button type="button" class="pill-btn hoy-btn" data-action="go-today" title="Ir a hoy (H)">Hoy</button>' : ''}
        </div>` : filtrado ? `
        <button type="button" class="foco-tag" data-action="set-foco" data-foco="todos" aria-label="Quitar filtro: ${esc(foco.nombre)}">${esc(foco.nombre)}${ICONOS.close}</button>` : ''}`;

    if (htmlFila !== ultimoTopbarHTML) {
      row.innerHTML = htmlFila;
      ultimoTopbarHTML = htmlFila;
    }
    const tabs = document.getElementById('level-tabs');
    // «Varios días» se elige en el menú; su pestaña sale al final solo mientras se usa, para no mover las otras
    const htmlTabs = (mqAncha.matches ? NIVELES_ORDEN : ['anio', 'mes', 'semana', 'dia'].concat(UI.nivel === 'varios' ? 'varios' : [])).concat('hoy').map(n => `
      <button type="button" class="level-tab ${UI.nivel === n ? 'active' : ''}" data-action="set-level" data-level="${n}" ${UI.nivel === n ? 'aria-current="page"' : ''}>${NOMBRES_NIVEL[n]}</button>`).join('');
    if (tabs && tabs.dataset.html !== htmlTabs) {
      const conFoco = mqRaton.matches && tabs.contains(document.activeElement) && document.activeElement.dataset.level;
      tabs.innerHTML = htmlTabs;
      tabs.dataset.html = htmlTabs;
      // Con teclado, seguir en la misma pestaña en lugar de volver al inicio de la página
      const misma = conFoco && tabs.querySelector(`[data-level="${conFoco}"]`);
      if (misma) misma.focus({ preventScroll: true });
    }
    if (htmlTitulo !== ultimoTituloHTML) {
      // Solo cambia el texto mientras se deslizan los meses: así la voz lee el mes nuevo
      const h1 = filaTitulo.querySelector('h1');
      const resto = htmlTitulo.replace(/<h1[\s\S]*<\/h1>/, '');
      if (h1 && filaTitulo.dataset.resto === resto) h1.textContent = e.titulo;
      else filaTitulo.innerHTML = htmlTitulo;
      filaTitulo.dataset.resto = resto;
      ultimoTituloHTML = htmlTitulo;
    }
    letras.innerHTML = letrasSemana().slice(0, columnasMes()).map((l, i) => `<span class="${D.DIAS_LETRA.indexOf(l) >= 5 ? 'wknd' : ''}">${l}</span>`).join('');
    letras.hidden = !esMesContinuo();
  }

  /* =========================================================================
     Nivel 1: Vista Año (12 meses en miniatura)
     ========================================================================= */
  // Mismo orden que las columnas de Día: Arturo a la izquierda, Mariana a la derecha
  const DUENOS_COLOR = ['Arturo', 'ambos', 'Mariana'];
  // % de color según haya 1, 2 o 3 planes o más. De noche sube menos para que el número se lea
  const TONOS_CALOR = { claro: [0, 34, 50, 66], oscuro: [0, 28, 40, 52] };
  const colorDueno = d => (d === 'ambos' ? colorJuntos() : colorPersona(d));
  const nombreDueno = d => (d === 'ambos' ? 'Juntos' : obtenerCalendario(calIdDePersona(d)).nombre);
  const tonoDueno = (d, n) => `color-mix(in srgb, ${colorDueno(d)} ${TONOS_CALOR[AG.tema.esOscuro() ? 'oscuro' : 'claro'][Math.min(3, n)]}%, var(--paper))`;

  /** Color de un día en Año: se reparte en partes iguales entre quienes tienen algo. */
  function franjasDia(cuenta) {
    const con = cuenta ? DUENOS_COLOR.filter(d => cuenta[d]) : [];
    if (!con.length) return '';
    const parte = 100 / con.length;
    return `linear-gradient(to right, ${con.map((d, i) => `${tonoDueno(d, cuenta[d])} ${(i * parte).toFixed(1)}% ${((i + 1) * parte).toFixed(1)}%`).join(', ')})`;
  }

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

    // Mapa de calor por persona: cuántos planes tiene cada quien cada día (sin festivos)
    const porFecha = new Map();
    instanciasAnio.forEach(it => {
      if (it.esFestivoAuto || estadoPropuesta(it) === 'rechazada') return;
      const d = porFecha.get(it.fecha) || { Arturo: 0, ambos: 0, Mariana: 0, finanzas: 0 };
      d[duenoInstancia(it)]++;
      porFecha.set(it.fecha, d);
    });

    const cabDias = letrasSemana().map((l, idx) =>
      `<span class="${D.DIAS_LETRA.indexOf(l) >= 5 ? 'wknd' : ''}">${l[0]}</span>`
    ).join('');

    let htmlMeses = '';
    for (let m = 0; m < 12; m++) {
      const esMesActual = UI.anio === anioHoy && m === mesHoy;
      const totalDias = D.diasEnMes(UI.anio, m);
      const offset = posicionDia(new Date(UI.anio, m, 1));

      let celdas = '';
      for (let e = 0; e < offset; e++) {
        celdas += '<div class="mini-day"></div>';
      }
      for (let d = 1; d <= totalDias; d++) {
        const dow = (offset + d - 1) % 7;
        const wknd = (dow + (domingoPrimero() ? 6 : 0)) % 7 >= 5;
        const esHoy = esMesActual && d === diaHoy;
        const fechaStr = `${UI.anio}-${D.pad2(m + 1)}-${D.pad2(d)}`;
        const cuenta = porFecha.get(fechaStr);
        const franjas = franjasDia(cuenta);

        celdas += `
          <div class="mini-day tabular ${franjas ? 'con-planes' : ''} ${wknd ? 'wknd' : ''} ${esHoy ? 'is-today' : ''}" ${franjas ? `style="--franjas:${franjas}"` : ''}>
            <span>${d}</span>
            ${cuenta && cuenta.finanzas && !esHoy ? '<i class="mini-day-dot"></i>' : ''}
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
      <section class="year-grid" id="year-grid">${htmlMeses}</section>
      <div class="heat-legend" aria-hidden="true">
        ${DUENOS_COLOR.map(d => `<i style="background:${tonoDueno(d, 2)}"></i><span>${esc(nombreDueno(d))}</span>`).join('')}
        <i class="heat-pago"></i><span>Pagos</span>
        <span class="heat-legend-sep"></span><i class="heat-1"></i><i class="heat-2"></i><i class="heat-3"></i><span>Más</span>
      </div>
    `;
  }


  /* =========================================================================
     Nivel 2b: Vista Semana (una fila por día, un renglón por evento)
     ========================================================================= */
  /** «14 – 20 dic» o «28 dic – 3 ene». */
  function textoRangoDias(desde, cuantos) {
    const ini = D.parseYmd(desde);
    const fin = D.parseYmd(D.sumarDias(desde, cuantos - 1));
    const mi = D.MESES_CORTOS[ini.getMonth()].toLowerCase();
    const mf = D.MESES_CORTOS[fin.getMonth()].toLowerCase();
    return ini.getMonth() === fin.getMonth()
      ? `${ini.getDate()} – ${fin.getDate()} ${mf}`
      : `${ini.getDate()} ${mi} – ${fin.getDate()} ${mf}`;
  }

  function htmlVistaSemana() {
    const hoy = D.hoyYmd();
    const lunes = inicioVista(UI.fechaSel);
    const instancias = expandirVista(Store.filtroVisibilidad(), lunes, D.sumarDias(lunes, 6));
    const hayPlanes = hayPlanesCapturados();

    let filas = '';
    for (let i = 0; i < 7; i++) {
      const f = D.sumarDias(lunes, i);
      if (i >= columnasMes()) continue;
      const lista = instancias.filter(it => it.fecha === f);
      // Se revisa la agenda completa, no solo lo que deja ver el filtro
      const libre = sePuedeOfrecerLibre(f);

      filas += `
        <section class="week-row ${f === hoy ? 'today' : ''} ${D.indiceLunes(f) >= 5 ? 'wknd' : ''}" data-date="${f}">
          <button type="button" class="week-row-date" data-action="zoom-to-day" data-date="${f}" aria-label="Ver ${esc(D.formatearFechaLarga(f))}${f === hoy ? ', hoy' : ''}">
            <span class="week-row-dow">${D.DIAS_CORTOS[D.indiceLunes(f)]}</span>
            <span class="week-row-num tabular">${D.parseYmd(f).getDate()}</span>
          </button>
          <div class="week-row-body">
            ${lista.map(htmlEventoSemana).join('')}
            ${libre ? htmlLibres(f, 'Libres los dos', 'Proponer') : lista.length ? '' : '<span class="week-empty">Sin eventos</span>'}
          </div>
        </section>`;
    }
    const r = datosResumen(lunes);
    return `${hayPlanes ? '' : htmlInvitaPrimerEvento()}
      <button type="button" class="semana-resumen" data-action="open-resumen" data-date="${lunes}">
        <span><b>Resumen de la semana</b><small>${contar(r.planes.length, 'plan juntos', 'planes juntos')}</small></span>${ICONOS.chevRight}
      </button>
      <div class="week-rows">${filas}</div>`;
  }

  function htmlEventoSemana(it) {
    const d = duenoInstancia(it);
    const marca = d === 'Arturo' || d === 'Mariana' || d === 'ambos'
      ? htmlAvatar(d, 22)
      : `<span class="avatar" style="--av:${obtenerCalendario(it.calendarioId).color}" aria-hidden="true">${d === 'finanzas' ? ICONOS.card : '★'}</span>`;
    const quien = d === 'ambos' ? 'Juntos' : d === 'Arturo' || d === 'Mariana' ? d : obtenerCalendario(it.calendarioId).nombre;
    const cuando = it.todoElDia ? 'Todo el día' : it.fecha > it.fechaOcurrencia ? `hasta ${D.textoHora(it.finMinDia)}` : D.textoHora(it.iniMinDia);
    return `
      <button type="button" class="week-ev ${clasesEvento(it)}" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}" aria-label="${esc(`${it.titulo}, ${quien}, ${cuando}${esPropuestaPendiente(it) ? ', propuesta pendiente' : ''}`)}">
        ${marca}
        <span class="week-ev-title">${esc(it.titulo)}</span>
        <span class="week-ev-time tabular">${esc(cuando)}</span>
      </button>`;
  }

  /* =========================================================================
     Nivel 2: Mes continuo (Compacta, Apilada, Detallada)
     Los meses se apilan y se deslizan. Cada uno reserva su altura exacta desde el
     principio y se llena de eventos solo cuando está por entrar a la pantalla.
     ========================================================================= */
  const MESES_ALREDEDOR = 18;          // meses disponibles antes y después del centro
  let flujo = null;                    // { centro, modo } de lo que está dibujado
  let scrollPendiente = false;
  let timerRecentrar = null;

  const indiceMes = (anio, mes) => anio * 12 + mes;
  const semanasDelMes = (anio, mes) => Math.ceil((posicionDia(new Date(anio, mes, 1)) + D.diasEnMes(anio, mes)) / 7);

  /** Día que queda elegido al llegar a un mes: hoy si es el actual; si no, el 1. */
  function fechaParaMes(anio, mes) {
    const hoy = D.hoyYmd();
    const prefijo = `${anio}-${D.pad2(mes + 1)}`;
    return hoy.slice(0, 7) === prefijo ? hoy : `${prefijo}-01`;
  }

  /**
   * Alto de cada semana en Mes para que un mes completo (nombre + 6 semanas) quepa entre el
   * encabezado y la barra inferior. En Detallada también decide cuántos renglones de eventos caben.
   * «Próximo plan juntos» no cuenta: se pinta después y las semanas cambiaban de alto al volver a Mes.
   */
  const ALTO_NOMBRE_MES = 36;          // igual que --alto-nombre
  const SOBRE_RENGLONES = 33;          // igual que --sobre: donde empieza el primer renglón
  const ALTO_RENGLON = 20;             // igual que --renglon
  function medidasMes(modo) {
    const plan = document.getElementById('dock-center');
    const pc = mqPC.matches;
    const pantalla = document.documentElement.clientHeight || global.innerHeight;
    const libre = pantalla - altoEncabezado() - (pc ? 0 : altoDock() - (plan ? plan.offsetHeight : 0)) - ALTO_NOMBRE_MES - 4;
    const ajuste = Math.floor(libre / 6) + ({ Compacta: -16, Amplia: 24 }[Store.P.densidad] || 0);
    const entre = (min, max) => Math.max(min, Math.min(max, ajuste));
    if (modo === 'compacta') return { fila: entre(46, pc ? 120 : 58), renglones: 0 };
    if (modo === 'apilada') return { fila: entre(54, pc ? 120 : 70), renglones: 0 };
    const minimo = Store.P.densidad === 'Compacta' ? 2 : 3;
    const fila = entre(SOBRE_RENGLONES + minimo * ALTO_RENGLON, pc ? 190 : 130);
    const renglones = Math.max(2, Math.min(pc ? 7 : 4, Math.floor((fila - SOBRE_RENGLONES + 1) / ALTO_RENGLON)));
    return { fila, renglones };
  }

  function construirFlujo(stage, centro) {
    const modo = modoMes();
    const medidas = medidasMes(modo);
    let html = '';
    for (let i = centro - MESES_ALREDEDOR; i <= centro + MESES_ALREDEDOR; i++) {
      html += `<section class="mes" data-idx="${i}" style="--semanas:${semanasDelMes(Math.floor(i / 12), i % 12)}"></section>`;
    }
    stage.innerHTML = `<div class="month-flow modo-${modo}" id="month-flow" style="--fila:${medidas.fila}px">${html}</div>`;
    flujo = { centro, modo, fila: medidas.fila, renglones: medidas.renglones };
  }

  function seccionMes(idx) {
    return document.querySelector(`#month-flow > [data-idx="${idx}"]`);
  }

  function altoEncabezado() {
    const tb = document.getElementById('topbar');
    return tb ? tb.offsetHeight : 0;
  }

  /** Alto de lo que tapa la parte de abajo: la barra y, si está abierto, el resumen del día. */
  function altoInferior() {
    const panel = document.getElementById('day-panel');
    return altoDock() + (panel && panel.dataset.altura !== 'lateral' && !resumenAlLado() && panel.classList.contains('open') ? panel.offsetHeight + 8 : 0);
  }

  function llenarMesesCercanos() {
    const alto = global.innerHeight;
    document.querySelectorAll('#month-flow > .mes:not(.lleno)').forEach(s => {
      const r = s.getBoundingClientRect();
      if (r.bottom < -alto || r.top > alto * 2) return;
      s.innerHTML = htmlMes(+s.dataset.idx, flujo.modo);
      s.classList.add('lleno');
    });
  }

  /** Posición de scroll para ver un mes desde arriba y, si hace falta, un poco más abajo para ver `fecha`. */
  function destinoMes(idx, fecha) {
    const s = seccionMes(idx);
    if (!s) return null;
    const arriba = altoEncabezado();
    let y = s.getBoundingClientRect().top + global.scrollY - arriba;
    const anio = Math.floor(idx / 12);
    const mes = idx % 12;
    if (fecha && fecha.slice(0, 7) === `${anio}-${D.pad2(mes + 1)}`) {
      const semanas = semanasDelMes(anio, mes);
      const fila = Math.floor((posicionDia(new Date(anio, mes, 1)) + D.parseYmd(fecha).getDate() - 1) / 7);
      const nombre = parseFloat(getComputedStyle(s).getPropertyValue('--alto-nombre')) || 36;
      const finFila = nombre + ((s.offsetHeight - nombre) / semanas) * (fila + 1);
      y += Math.max(0, finFila - (global.innerHeight - arriba - altoInferior()));
    }
    return Math.max(0, Math.round(y));
  }

  function renderMesContinuo(stage, irAlMes) {
    const idx = indiceMes(UI.anio, UI.mes);
    const nuevo = !document.getElementById('month-flow') || !flujo || flujo.modo !== modoMes() ||
      Math.abs(idx - flujo.centro) > MESES_ALREDEDOR - 3;
    if (nuevo) {
      construirFlujo(stage, idx);
    } else {
      // Mismos meses con datos nuevos: se vacían sin que cambie la altura ni la posición
      document.querySelectorAll('#month-flow > .lleno').forEach(s => s.classList.remove('lleno'));
    }
    if (nuevo || irAlMes) global.scrollTo(0, destinoMes(idx, UI.fechaSel));
    llenarMesesCercanos();
  }

  /** Mientras se deslizan los meses: llena los que llegan y cambia el título. */
  function alDesplazar() {
    scrollPendiente = false;
    // Con los meses escalados las medidas no sirven: se revisa al terminar
    if (pinza || fantasmaZoom) return;
    if (!esMesContinuo() || UI.sheet || !flujo) return;
    llenarMesesCercanos();
    const limite = altoEncabezado() + 150;
    let idx = null;
    const secciones = document.querySelectorAll('#month-flow > .mes');
    for (let i = 0; i < secciones.length; i++) {
      if (secciones[i].getBoundingClientRect().top > limite) break;
      idx = +secciones[i].dataset.idx;
    }
    if (idx !== null && idx !== indiceMes(UI.anio, UI.mes)) {
      UI.anio = Math.floor(idx / 12);
      UI.mes = idx % 12;
      // Con el resumen cerrado, «+» y las otras vistas usan el mes que se está viendo
      if (!UI.panelDia) UI.fechaSel = fechaParaMes(UI.anio, UI.mes);
      renderTopbar();
      // Con un evento en el dedo no se redibuja de dónde salió ni a dónde va: se pone al día al soltarlo
      if (arrastre && arrastre.activo) {
        arrastre.repintar = true;
        return;
      }
      renderLado();
      if (resumenAlLado() && !UI.panelDia) pintarPanelDia();
    }
    clearTimeout(timerRecentrar);
    timerRecentrar = setTimeout(recentrarFlujo, 240);
  }

  /** Al acercarse a una orilla, agrega más meses sin mover lo que se está viendo. */
  function recentrarFlujo() {
    if (!esMesContinuo() || !flujo || UI.sheet || pinza || fantasmaZoom || (arrastre && arrastre.activo)) return;
    const idx = indiceMes(UI.anio, UI.mes);
    const s = seccionMes(idx);
    if (!s || Math.abs(idx - flujo.centro) <= MESES_ALREDEDOR - 4) return;
    const desfase = s.getBoundingClientRect().top;
    construirFlujo(document.getElementById('view-stage'), idx);
    global.scrollTo(0, seccionMes(idx).getBoundingClientRect().top + global.scrollY - desfase);
    llenarMesesCercanos();
  }

  function htmlMes(idx, modo) {
    const anio = Math.floor(idx / 12);
    const mes = idx % 12;
    const prefijo = `${anio}-${D.pad2(mes + 1)}`;
    const ultimo = D.diasEnMes(anio, mes);
    const hueco = posicionDia(new Date(anio, mes, 1));
    const hoy = D.hoyYmd();
    const fechaDe = dia => `${prefijo}-${D.pad2(dia)}`;

    const porDia = new Map();
    expandirVista(Store.filtroVisibilidad(), fechaDe(1), fechaDe(ultimo)).forEach(it => {
      if (!porDia.has(it.fecha)) porDia.set(it.fecha, []);
      porDia.get(it.fecha).push(it);
    });

    const comprobar = hayPlanesCapturados() && seVeAgendaPareja();
    const ocupados = new Set(comprobar ? expandirVista(null, fechaDe(1), fechaDe(ultimo)).filter(cuentaComoPlan).map(it => it.fecha) : []);
    let semanas = '';
    for (let s = 0; s < semanasDelMes(anio, mes); s++) {
      const dias = [];
      for (let c = 0; c < columnasMes(); c++) {
        const dia = s * 7 + c - hueco + 1;
        if (dia >= 1 && dia <= ultimo) dias.push({ col: c, dia, fecha: fechaDe(dia), evs: porDia.get(fechaDe(dia)) || [] });
      }
      const celdas = dias.map(d => {
        const esHoy = d.fecha === hoy;
        const sel = (UI.panelDia || resumenAlLado()) && d.fecha === UI.fechaSel;
        const libre = comprobar && !ocupados.has(d.fecha) && (d.fecha > hoy || (esHoy && sePuedeOfrecerLibre(hoy)));
        const voz = [D.formatearFechaLarga(d.fecha) + (esHoy ? ', hoy' : ''), d.evs.length
          ? `${d.evs.length} ${d.evs.length === 1 ? 'evento' : 'eventos'}: ${d.evs.slice(0, 3).map(e => e.titulo).join(', ')}`
          : 'sin eventos'].join(', ');
        return `
          <button type="button" class="m-dia ${libre ? 'dia-libre' : ''} ${D.indiceLunes(d.fecha) >= 5 ? 'wknd' : ''} ${esHoy ? 'today' : ''} ${sel ? 'selected' : ''} ${modo === 'detallada' ? '' : 'heat-' + Math.min(3, d.evs.filter(cuentaComoPlan).length)}" style="grid-column:${d.col + 1}" data-action="tap-month-cell" data-date="${d.fecha}" ${esHoy ? 'aria-current="date"' : ''} aria-label="${esc(voz)}${libre ? ', libres los dos' : ''}">
            <span class="m-num tabular">${d.dia}</span>
            ${modo === 'compacta' ? htmlPuntosDia(d.evs) : modo === 'apilada' ? htmlRayasDia(d.evs) : ''}
          </button>`;
      }).join('');
      semanas += `<div class="m-semana">${celdas}${modo === 'detallada' ? `<div class="m-capa" aria-hidden="true">${htmlEventosSemana(dias)}</div>` : ''}</div>`;
    }

    return `
      <h2 class="m-nombre"><span style="grid-column:${Math.min(hueco + 1, 5)} / -1">${D.MESES_CORTOS[mes]}${mes === 0 ? ` <small>${anio}</small>` : ''}</span></h2>
      ${semanas}`;
  }

  /** Compacta: un punto por calendario (no por evento), para ver de un vistazo quién tiene algo. */
  function htmlPuntosDia(evs) {
    const colores = Array.from(new Set(evs.map(colorEnMes))).slice(0, 5);
    return `<span class="m-puntos">${colores.map(c => `<i style="background:${c}"></i>`).join('')}</span>`;
  }

  /** Apilada: una raya por evento, con el color de quien es. */
  function htmlRayasDia(evs) {
    return `<span class="m-rayas">${evs.slice(0, 3).map(e => `<i class="${e.tipo === 'recordatorio' ? 'reminder' : ''}" style="background:${colorEnMes(e)}"></i>`).join('')}${evs.length > 3 ? `<b>+${evs.length - 3}</b>` : ''}</span>`;
  }

  /** En Mes el color dice de quién es. Pagos y festivos conservan el de su calendario. */
  function colorEnMes(it) {
    return cuentaComoPlan(it) ? colorDueno(duenoInstancia(it)) : obtenerCalendario(it.calendarioId).color;
  }

  /** ¿Se dibuja como barra? Lo que dura días completos; una salida que termina de madrugada no. */
  function esDeVariosDias(it) {
    if (!it.finFecha || it.finFecha <= it.fechaOcurrencia) return false;
    if (it.todoElDiaEvento) return true;
    return D.diferenciaDias(it.fechaOcurrencia, it.finFecha) * 1440 + D.hmAMinutos(it.finHora) - D.hmAMinutos(it.inicioHora) >= 1440;
  }

  const claveInstancia = it => `${it.eventoId}::${it.fechaOcurrencia}`;

  /**
   * Reparte los eventos de varios días en renglones para que ninguno se encime.
   * Devuelve [{ it, a, b, renglon }], con `a` y `b` como posiciones dentro de `dias`.
   */
  function repartirBarras(dias) {
    const porClave = new Map();
    dias.forEach((d, i) => d.evs.filter(esDeVariosDias).forEach(it => {
      const previa = porClave.get(claveInstancia(it));
      if (previa) previa.b = i;
      else porClave.set(claveInstancia(it), { it, a: i, b: i });
    }));
    const ocupados = [];
    return Array.from(porClave.values())
      .sort((x, y) => x.a - y.a || y.b - x.b)
      .map(barra => {
        let r = 0;
        while (ocupados[r] && ocupados[r].some(o => o.a <= barra.b && o.b >= barra.a)) r++;
        (ocupados[r] = ocupados[r] || []).push(barra);
        return Object.assign(barra, { renglon: r });
      });
  }

  /** Terminó antes de hoy. Un pago o recordatorio sin marcar no cuenta: sigue pendiente. */
  function yaPaso(it) {
    if ((it.finFecha || it.fecha) >= D.hoyYmd()) return false;
    return it.completado || !(it.tipo === 'recordatorio' || duenoInstancia(it) === 'finanzas');
  }

  function marcasEvento(it, vecinos) {
    let marcas = '';
    if (Store.esPrivadoMio(it.calendarioId)) marcas += '<span class="marca-ev" aria-label="Privado">' + ICONOS.lock + '</span>';
    if (it.completado) return marcas + '<span class="marca-ev" aria-label="Realizado">✓</span>';
    if (vecinos && cuentaComoPlan(it) && !it.todoElDia && it.tipo !== 'recordatorio') {
      const persona = duenoInstancia(it);
      const choque = vecinos.some(otro => otro.eventoId !== it.eventoId && !otro.todoElDia &&
        otro.tipo !== 'recordatorio' && !otro.completado && cuentaComoPlan(otro) &&
        (persona === 'ambos' || duenoInstancia(otro) === 'ambos' || duenoInstancia(otro) === persona) &&
        otro.iniMinDia < it.finMinDia && otro.finMinDia > it.iniMinDia);
      if (choque) marcas += '<span class="marca-ev" title="Coincide con otro plan" aria-label="Coincide con otro plan">⚠</span>';
    }
    return marcas;
  }

  function clasesEvento(it) {
    return `${it.completado ? 'done' : ''} ${esPropuestaPendiente(it) ? 'is-proposal' : ''} ${yaPaso(it) ? 'past' : ''}`;
  }

  /**
   * Detallada: cada día tiene dos o tres renglones bajo el número, según el alto de pantalla
   * (ver medidasMes). Las barras de varios días usan todos menos el último, que queda siempre
   * para un evento del día o para «+N más».
   */
  function htmlEventosSemana(dias) {
    const clases = it => `${clasesEvento(it)} ${cuentaComoPlan(it) ? 'de-persona' : ''}`;
    // La orilla conserva el color del calendario cuando no es el de la persona (p. ej. «Trabajo»)
    const colores = it => `--cal:${colorEnMes(it)};--orilla:${obtenerCalendario(it.calendarioId).color};`;
    const RENGLONES = (flujo && flujo.renglones) || 3;
    const datos = it => `data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}"`;
    const pos = (col, cuantos, renglon) => `left:calc(${col} * 100% / var(--columnas-mes));width:calc(${cuantos} * 100% / var(--columnas-mes));--r:${renglon};`;
    const barras = repartirBarras(dias);
    let html = barras.filter(b => b.renglon < RENGLONES - 1).map(b => {
      const viene = dias[b.a].fecha > b.it.fechaOcurrencia;
      const sigue = dias[b.b].fecha < b.it.finFecha;
      return `<span class="m-ev barra ${viene ? 'viene' : ''} ${sigue ? 'sigue' : ''} ${clases(b.it)}" ${datos(b.it)} style="${colores(b.it)}${pos(dias[b.a].col, b.b - b.a + 1, b.renglon)}"><b>${marcasEvento(b.it, dias[b.a].evs)}${esc(b.it.titulo)}</b></span>`;
    }).join('');

    dias.forEach((d, i) => {
      const deEsteDia = barras.filter(b => b.a <= i && b.b >= i);
      const usados = new Set(deEsteDia.filter(b => b.renglon < RENGLONES - 1).map(b => b.renglon));
      const libres = Array.from({ length: RENGLONES }, (_, r) => r).filter(r => !usados.has(r));
      // Lo que termina de madrugada se dibuja solo el día en que empieza
      const sueltos = d.evs.filter(it => !esDeVariosDias(it) && it.fecha === it.fechaOcurrencia);
      const tapadas = deEsteDia.length - usados.size;
      // Si no caben todos, los planes se ven antes que los pagos
      if (tapadas || sueltos.length > libres.length) {
        const esPago = it => Number(duenoInstancia(it) === 'finanzas');
        sueltos.sort((x, y) => esPago(x) - esPago(y));
      }
      const caben = tapadas || sueltos.length > libres.length ? libres.length - 1 : sueltos.length;
      let sobra = libres.length - sueltos.length;
      let n = 0;
      sueltos.slice(0, caben).forEach(it => {
        const r = libres[n++];
        const doble = Store.P.horasMes !== false && sobra > 0 && !it.todoElDia && libres[n] === r + 1;
        if (doble) { n++; sobra--; }
        html += `<span class="m-ev ${doble ? 'doble' : ''} ${clases(it)}" ${datos(it)} style="${colores(it)}${pos(d.col, 1, r)}"><b>${marcasEvento(it, d.evs)}${esc(it.titulo)}</b>${doble ? `<small>${D.textoHora(it.iniMinDia)}</small>` : ''}</span>`;
      });
      const faltan = sueltos.length - caben + tapadas;
      if (faltan > 0) html += `<span class="m-mas" style="${pos(d.col, 1, libres[libres.length - 1])}">+${faltan} más</span>`;
    });
    return html;
  }

  /* ---------- Resumen del día tocado en Mes ---------- */
  function pintarPanelDia() {
    const panel = document.getElementById('day-panel');
    if (!panel) return;
    const enMes = esMesContinuo();
    const invitar = enMes && !hayPlanesCapturados();
    const alLado = resumenAlLado();
    const abierto = enMes && (UI.panelDia || invitar || alLado);
    document.documentElement.classList.toggle('con-resumen', alLado);
    panel.dataset.altura = alLado ? 'lateral' : UI.alturaPanel || 1;
    if (abierto) panel.innerHTML = UI.panelDia || alLado ? htmlPanelDia(UI.fechaSel) : htmlInvitaPrimerEvento();
    panel.classList.toggle('open', abierto);
    panel.setAttribute('aria-hidden', String(!abierto));
    panel.inert = !abierto;
    // Deja lugar para ver la última semana aunque el resumen esté abierto
    document.documentElement.style.setProperty('--alto-panel', abierto && !alLado ? `${panel.offsetHeight + 8}px` : '0px');
  }

  function agendaFecha(fecha, eventos) {
    const hoy = D.hoyYmd();
    const filas = eventos.map(ev => ({ minuto: ev.todoElDia ? -1 : ev.iniMinDia, html: htmlTarjetaEventoFila(ev, hoy, eventos) }));
    if (fecha >= hoy && hayPlanesCapturados() && seVeAgendaPareja()) {
      const huecos = huecosLibres(fecha, desdeLibreDia(fecha), 23 * 60, 60);
      const hueco = huecos.find(([a, b]) => a <= 18 * 60 && b >= 19 * 60) || huecos[0];
      if (hueco) {
        const [a, b] = hueco;
        const inicio = Math.max(a, Math.min(18 * 60, b - 60));
        const fin = Math.min(inicio + 120, b);
        filas.push({ minuto: inicio, html: `
          <button class="hueco-agenda" data-action="propose-on" data-date="${fecha}" data-min="${inicio}" data-duration="${fin - inicio}">
            <strong>Libres los dos</strong> ${D.textoHora(inicio)} – ${D.textoHora(fin)}
            <span>Proponer algo →</span>
          </button>` });
      }
    }
    if (!filas.length) return '<p class="empty-day-box">Sin eventos visibles para este día.</p>';
    return `<div class="agenda-card-list">${filas.sort((a, b) => a.minuto - b.minuto).map(f => f.html).join('')}</div>`;
  }

  function htmlHoy() {
    const hoy = D.hoyYmd();
    const manana = D.sumarDias(hoy, 1);
    const ahora = D.ahoraMinutos();
    const lista = expandirVista(Store.filtroVisibilidad(), hoy, manana);
    const dia = lista.filter(e => e.fecha === hoy);
    const despues = lista.filter(e => e.fecha === manana);
    const saludo = ahora < 720 ? 'Buenos días' : ahora < 1140 ? 'Buenas tardes' : 'Buenas noches';
    const siguen = dia.filter(e => !e.completado && (e.todoElDia || e.finMinDia > ahora));
    const proximo = siguen.find(e => !e.todoElDia && e.iniMinDia >= ahora);
    return `<section class="agenda-hoy">
      <p class="section-caption">${esc(D.formatearFechaLarga(hoy))}</p>
      <h1>${saludo}, <i>${esc(perfilYo())}</i></h1>
      <p class="section-caption">${proximo ? 'Próxima cita en ' + textoDuracion(proximo.iniMinDia - ahora) : 'Para hoy'}</p>
      ${agendaFecha(hoy, siguen)}
      <button class="fila-opcion" data-action="zoom-to-day" data-date="${hoy}">Ver todo el día <span>${dia.length} ${dia.length === 1 ? 'evento' : 'eventos'} ›</span></button>
      <button class="fila-opcion" data-action="zoom-to-day" data-date="${manana}">Mañana <span>${despues.length} ${despues.length === 1 ? 'evento' : 'eventos'} ›</span></button>
      ${despues.slice(0, 2).map(e => htmlTarjetaEventoFila(e, hoy)).join('')}
    </section>`;
  }

  function cambiarPanel(paso) {
    if (!UI.panelDia || resumenAlLado()) return;
    UI.alturaPanel = Math.min(3, (UI.alturaPanel || 1) + paso);
    if (UI.alturaPanel < 1) cerrarPanelDia();
    else pintarPanelDia();
  }

  function htmlPanelDia(fecha) {
    const lista = expandirVista(Store.filtroVisibilidad(), fecha, fecha);
    const lateral = resumenAlLado();
    const altura = lateral ? 2 : UI.alturaPanel || 1;
    const juntos = lista.filter(ev => duenoInstancia(ev) === 'ambos').length;
    const siguiente = D.sumarDias(fecha, 1);
    const primero = (lateral || altura === 3) && expandirVista(Store.filtroVisibilidad(), siguiente, siguiente)[0];
    return `
      ${lateral ? '' : `<button class="asa-panel" data-action="panel-size" data-step="${altura === 3 ? -1 : 1}" aria-label="${altura === 3 ? 'Reducir' : 'Ampliar'} resumen"></button>`}
      <div class="day-panel-head">
        <h2 aria-live="polite">${esc(D.formatearFechaLarga(fecha))}</h2>
        <button class="pill-btn round" data-action="panel-add" aria-label="Agregar evento">＋</button>
        <button class="pill-btn round" data-action="close-day-panel" aria-label="Cerrar resumen">${ICONOS.close}</button>
      </div>
      <button class="fila-opcion conteo" data-action="${lateral ? 'zoom-to-day' : 'panel-size'}" data-date="${fecha}" data-step="${altura === 3 ? -1 : 1}">
        ${lista.length} ${lista.length === 1 ? 'plan' : 'planes'} · ${juntos} en pareja
        <span>${lateral ? 'Ver día' : altura === 3 ? 'Reducir' : 'Ampliar'} ›</span>
      </button>
      ${altura === 3 ? htmlTiraSemana() : ''}
      ${altura > 1 ? agendaFecha(fecha, lista) : ''}
      ${altura === 2 && !lateral ? '<button class="btn-block primary-white" data-action="panel-size" data-step="1">Ver día completo</button>' : ''}
      ${altura === 3 ? `<button class="btn-block" data-action="zoom-to-day" data-date="${fecha}">Ver por horas</button>` : ''}
      ${lateral || altura === 3 ? `<button class="fila-opcion" data-action="zoom-to-day" data-date="${siguiente}">Día siguiente <span class="siguiente-plan">${primero ? esc(primero.titulo) : 'Sin eventos'} ›</span></button>` : ''}`;
  }

  function htmlLibres(fecha, texto, boton) {
    return `<div class="free-pill"><span>${esc(texto)}</span><button type="button" class="pill-btn" data-action="propose-on" data-date="${fecha}" aria-label="${esc(`${boton} el ${D.formatearFechaLarga(fecha).toLowerCase()}`)}">${esc(boton)}</button></div>`;
  }

  function seleccionarDiaEnMes(fecha) {
    UI.alturaPanel = 1;
    UI.fechaSel = fecha;
    UI.panelDia = true;
    document.querySelectorAll('#month-flow .m-dia.selected').forEach(b => b.classList.remove('selected'));
    const celda = document.querySelector(`#month-flow .m-dia[data-date="${fecha}"]`);
    if (celda) celda.classList.add('selected');
    pintarPanelDia();
    if (!celda) return;
    // Que el resumen no tape la semana que se acaba de tocar
    const r = celda.getBoundingClientRect();
    const tapa = r.bottom - (global.innerHeight - altoInferior());
    const cubre = altoEncabezado() - r.top;
    if (tapa > 0) global.scrollBy({ top: tapa + 6, behavior: 'smooth' });
    else if (cubre > 0) global.scrollBy({ top: -cubre - 6, behavior: 'smooth' });
  }

  function cerrarPanelDia() {
    UI.panelDia = false;
    UI.alturaPanel = 1;
    document.querySelectorAll('#month-flow .m-dia.selected').forEach(b => b.classList.remove('selected'));
    UI.fechaSel = fechaParaMes(UI.anio, UI.mes);
    pintarPanelDia();
  }

  /* ---------- Mes como lista ---------- */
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
        <div class="month-list-stream">
          <div class="empty-day-box">No hay eventos visibles en ${D.MESES[UI.mes]} ${UI.anio}.</div>
        </div>
      `;
    }

    let html = '<div class="month-list-stream">';
    for (let i = 0; i < fechasOrdenadas.length; i++) {
      const fecha = fechasOrdenadas[i];
      const lista = grupos.get(fecha) || [];
      const esHoy = fecha === hoy;
      const wknd = D.esFinDeSemana(fecha);
      const dObj = D.parseYmd(fecha);
      const etiquetaDia = `${D.DIAS_LARGOS[D.indiceLunes(dObj)]}, ${dObj.getDate()} ${D.MESES_CORTOS[dObj.getMonth()].toLowerCase()}${esHoy ? ' · Hoy' : ''}`;

      html += `
        <section class="list-day-group" data-date="${fecha}" ${esHoy ? 'id="list-today-anchor"' : ''}>
          <div class="list-day-heading">
            <button type="button" class="list-day-label tabular ${wknd ? 'wknd' : ''} ${esHoy ? 'today' : ''}" data-action="zoom-to-day" data-date="${fecha}">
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

  function htmlTarjetaEventoFila(ev, hoyStr, vecinos) {
    const cal = obtenerCalendario(ev.calendarioId);
    const ahoraMin = D.ahoraMinutos();
    const esAhora = ev.fecha === hoyStr && !ev.todoElDia && !ev.completado && ev.tipo !== 'recordatorio' &&
      ahoraMin >= ev.iniMinDia && ahoraMin < ev.finMinDia;

    const textoHorario = D.textoHorarioInstancia(ev);

    const subPartes = [cal.nombre];
    if (esPropuestaPendiente(ev)) {
      const para = ev.origen.propuesta_para;
      subPartes.unshift(para === perfilYo() ? `Propuesta de ${perfilPareja()}` : `Esperando a ${para}`);
    }
    if (ev.ubicacion) subPartes.push(textoLugar(ev.ubicacion));
    else if (ev.invitados) subPartes.push(ev.invitados);

    const mostrarCheck = !ev.esFestivoAuto && (ev.tipo === 'recordatorio' || ev.calendarioId === 'finanzas' || ev.calendarioId === 'recordatorios');

    return `
      <div class="agenda-row-card tabular ${ev.completado ? 'done' : ''} ${esAhora ? 'is-now' : ''} ${esPropuestaPendiente(ev) ? 'is-proposal' : ''}" style="${varsColorCalendario(ev.calendarioId)}">
        <span class="agenda-color-bar"></span>
        <button type="button" class="agenda-row-main" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
          <span class="agenda-row-title">${marcasEvento(ev, vecinos)}${esc(ev.titulo)}</span>
          <span class="agenda-row-sub">${esc(subPartes.join(' · '))}</span>
        </button>
        ${ev.esFestivoAuto ? '' : `<button class="acciones-fila" data-action="quick-actions" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}" aria-label="Acciones de ${esc(ev.titulo)}">•••</button>`}
        <div class="agenda-row-right">
          ${esAhora ? '<span class="now-pill">Ahora</span>' : `<span class="agenda-time-tag">${esc(textoHorario)}</span>`}
          ${mostrarCheck ? `
            <button type="button" class="check-circle ${ev.completado ? 'checked' : ''}" data-action="toggle-complete" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}" data-occ="${ev.fechaOcurrencia}" aria-label="${ev.completado ? 'Quitar de completados' : 'Marcar como completado'}: ${esc(ev.titulo)}">
              ${ev.completado ? ICONOS.check : ''}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  /* =========================================================================
     Nivel 3: Día (dos columnas) y Varios días
     ========================================================================= */
  function htmlTiraSemana() {
    const hoy = D.hoyYmd();
    const lunes = inicioVista(UI.fechaSel);
    let html = '';
    for (let i = 0; i < 7; i++) {
      const f = D.sumarDias(lunes, i);
      const sel = f === UI.fechaSel;
      html += `
        <button type="button" class="w-day-btn tabular ${D.indiceLunes(f) >= 5 ? 'wknd' : ''} ${f === hoy ? 'today' : ''} ${sel ? 'selected' : ''}" data-action="select-day-in-strip" data-date="${f}" aria-current="${sel ? 'date' : 'false'}" aria-label="${esc(D.formatearFechaLarga(f))}${f === hoy ? ', hoy' : ''}">
          <span class="w-day-let">${D.DIAS_LETRA[D.indiceLunes(f)]}</span>
          <span class="w-day-num">${D.parseYmd(f).getDate()}</span>
        </button>`;
    }
    return `<div class="week-strip-grid" id="week-strip-bar">${html}</div>`;
  }

  /** Las 24 horas de fondo. Tocar un espacio vacío crea un evento a esa hora. */
  function htmlHoras(fechas) {
    let html = '';
    for (let h = 0; h < 24; h++) {
      const hora = D.textoHora(h * 60);
      const aLas = `${h % 12 === 1 ? 'a la' : 'a las'} ${hora}`;
      html += `
        <div class="hour-row" id="hour-row-${h}">
          <span class="hour-label tabular" aria-hidden="true">${h ? hora : ''}</span>
          ${fechas.map(f => `<div class="hour-slot-line" role="button" tabindex="0" data-action="create-at-hour" data-hour="${h}" data-date="${f}" aria-label="Crear evento ${fechas.length > 1 ? `el ${esc(D.formatearFechaLarga(f).toLowerCase())} ` : ''}${aLas}"></div>`).join('')}
        </div>`;
    }
    return html;
  }

  function htmlLineaAhora() {
    const min = D.ahoraMinutos();
    return `<div class="now-line" id="now-time-line" style="top:${(min / 60) * ALTO_HORA}px" aria-hidden="true"><span class="tabular">${textoAhora(min)}</span></div>`;
  }

  /** La etiqueta de la hora que queda debajo de la hora actual se esconde para que no se encimen. */
  function despejarHoraActual() {
    const hayLinea = Boolean(document.getElementById('now-time-line'));
    const min = D.ahoraMinutos();
    document.querySelectorAll('.hour-label').forEach((el, h) => {
      el.classList.toggle('tapada', hayLinea && Math.abs(min - h * 60) * ALTO_HORA / 60 < 19);
    });
  }

  /** La hora de la línea roja va sin «am» o «pm»: las horas de al lado ya lo dicen. */
  function textoAhora(min) {
    return D.textoHora(min).replace(/\s[ap]m$/, '');
  }

  function htmlBloqueHora(b, izqPct, anchoPct, angosto) {
    const bajo = b.heightPx < 44;
    const conLugar = !angosto && b.heightPx >= 68 && b.ubicacion;
    const icono = esLinkVideollamada(b.ubicacion) ? ICONOS.video : ICONOS.pin;
    const horario = angosto ? D.textoHora(b.iniMinDia) : D.textoHorarioInstancia(b);
    // Muy angosto: varios a la misma hora en «Varios días». La hora ya se lee a la izquierda.
    const mini = angosto && anchoPct < 20;
    const lineas = Math.max(1, Math.floor((b.heightPx - 8) / (mini ? 14.5 : 17.1)) - (mini ? 0 : 1));
    return `
      <button type="button"
        class="time-block tabular ${bajo ? 'compact' : ''} ${angosto ? 'angosto' : ''} ${mini ? 'mini' : ''} ${clasesEvento(b)}"
        style="${varsColorCalendario(b.calendarioId)}top:${b.topPx + 1}px;height:${b.heightPx - 2}px;left:calc(${izqPct}% + 2px);width:calc(${anchoPct}% - 4px);--lineas:${lineas}"
        aria-label="${esc(`${b.titulo}, ${D.textoHorarioInstancia(b)}${esPropuestaPendiente(b) ? ', propuesta pendiente' : ''}`)}"
        data-action="open-detail" data-event-id="${esc(b.eventoId)}" data-date="${b.fecha}">
        <span class="time-block-title">${esc(b.titulo)}</span>
        <span class="time-block-time">${esc(horario)}</span>
        ${conLugar ? `<span class="time-block-loc">${icono}<span>${esc(textoLugar(b.ubicacion))}</span></span>` : ''}
      </button>`;
  }

  function htmlVistaDia() {
    const hoy = D.hoyYmd();
    const fecha = UI.fechaSel;
    const delDia = expandirVista(Store.filtroVisibilidad(), fecha, fecha);
    const todoDia = delDia.filter(it => it.todoElDia);
    const conHora = delDia.filter(it => !it.todoElDia);

    const todoElDiaHTML = todoDia.length ? `
      <section class="allday-strip" aria-label="Todo el día">
        <span class="allday-label" aria-hidden="true">Todo<br>el día</span>
        <div class="allday-pills">${todoDia.map(htmlTodoElDia).join('')}</div>
      </section>` : '';

    // Dos columnas: Arturo | Mariana. Lo de los dos se dibuja a lo ancho cuando cabe.
    const deA = conHora.filter(it => duenoInstancia(it) === 'Arturo');
    const deM = conHora.filter(it => duenoInstancia(it) === 'Mariana');
    const compartidos = conHora.filter(it => deA.indexOf(it) < 0 && deM.indexOf(it) < 0);
    const layA = D.calcularLayoutHorario(deA.concat(compartidos), ALTO_HORA).bloques;
    const layM = D.calcularLayoutHorario(deM.concat(compartidos), ALTO_HORA).bloques;
    const clavesCompartidas = new Set(compartidos.map(claveInstancia));
    const enM = new Map(layM.map(b => [claveInstancia(b), b]));
    const yaDibujados = new Set();
    let bloquesHTML = '';
    layA.forEach(b => {
      const k = claveInstancia(b);
      const bm = clavesCompartidas.has(k) ? enM.get(k) : null;
      if (b.totalCols === 1 && bm && bm.totalCols === 1) {
        bloquesHTML += htmlBloqueHora(b, 0, 100);
        yaDibujados.add(k);
      } else {
        bloquesHTML += htmlBloqueHora(b, (b.colIndex * 50) / b.totalCols, 50 / b.totalCols, b.totalCols > 1);
      }
    });
    layM.forEach(b => {
      if (yaDibujados.has(claveInstancia(b))) return;
      bloquesHTML += htmlBloqueHora(b, 50 + (b.colIndex * 50) / b.totalCols, 50 / b.totalCols, b.totalCols > 1);
    });

    // Franjas en que los dos están libres (de 8:00 a 23:00, de al menos 1 h)
    const hayPlanes = hayPlanesCapturados();
    const libres = fecha < hoy || !hayPlanes || !seVeAgendaPareja() ? [] : huecosLibres(fecha, desdeLibreDia(fecha), 23 * 60, 60);
    const franjasHTML = libres.map(([ini, fin]) => `
      <div class="free-band" style="top:${(ini / 60) * ALTO_HORA + 2}px;height:${((fin - ini) / 60) * ALTO_HORA - 4}px">
        <span>Libres los dos, ${D.textoHora(ini)} – ${D.textoHora(fin)}</span>
        <button type="button" class="pill-btn" data-action="propose-on" data-date="${fecha}" data-min="${ini}" aria-label="Proponer un plan a las ${D.textoHora(ini)}">Proponer</button>
      </div>`).join('');

    return `
      <div class="day-sticky-top">
        ${htmlTiraSemana()}
        ${todoElDiaHTML}
        <div class="pair-cols-head">
          ${PERSONAS.map(p => `<span>${htmlAvatar(p, 22)}${esc(obtenerCalendario(calIdDePersona(p)).nombre)}${p !== perfilYo() && !seVeAgendaPareja() ? `<i class="col-solo" title="Dejó su calendario solo para sí">${ICONOS.lock}</i>` : ''}</span>`).join('')}
        </div>
        ${hayPlanes ? '' : '<p class="day-hint">Aún no hay eventos · Toca una hora para agregar el primero</p>'}
      </div>
      <div class="timeline" id="timeline-scroll">
        <div class="timeline-events-layer">
          <i class="person-line" style="left:0;--p:${colorPersona('Arturo')}"></i>
          <i class="person-line" style="left:50%;--p:${colorPersona('Mariana')}"></i>
          ${franjasHTML}
          ${bloquesHTML}
        </div>
        ${htmlHoras([fecha])}
        ${fecha === hoy ? htmlLineaAhora() : ''}
      </div>`;
  }

  function htmlTodoElDia(ev) {
    return `<button type="button" class="allday-pill ${clasesEvento(ev)}" style="${varsColorCalendario(ev.calendarioId)}" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}"><span>${esc(ev.titulo)}</span></button>`;
  }

  function htmlVistaVarios() {
    const hoy = D.hoyYmd();
    const fechas = Array.from({ length: DIAS_VARIOS }, (_, i) => D.sumarDias(UI.fechaSel, i));
    const todos = expandirVista(Store.filtroVisibilidad(), fechas[0], fechas[DIAS_VARIOS - 1]);
    const dias = fechas.map((fecha, col) => ({ col, fecha, evs: todos.filter(it => it.fecha === fecha) }));

    const cabeza = fechas.map(f => `
      <button type="button" class="w-day-btn tabular ${D.esFinDeSemana(f) ? 'wknd' : ''} ${f === hoy ? 'today selected' : ''}" data-action="zoom-to-day" data-date="${f}" aria-label="Ver ${esc(D.formatearFechaLarga(f))}${f === hoy ? ', hoy' : ''}">
        <span class="w-day-let">${D.DIAS_CORTOS[D.indiceLunes(f)]}</span>
        <span class="w-day-num">${D.parseYmd(f).getDate()}</span>
      </button>`).join('');

    // Todo el día: las barras de varios días ocupan sus columnas; lo demás va debajo
    const deTodoElDia = dias.map(d => Object.assign({}, d, { evs: d.evs.filter(it => it.todoElDia) }));
    const barras = repartirBarras(deTodoElDia);
    const alturas = fechas.map((_, i) => Math.max(0, ...barras.filter(b => b.a <= i && b.b >= i).map(b => b.renglon + 1)));
    let pildoras = barras.map(b => htmlPildoraVarios(b.it, b.a, b.b, b.renglon)).join('');
    deTodoElDia.forEach((d, i) => d.evs.filter(it => !esDeVariosDias(it)).forEach(it => {
      pildoras += htmlPildoraVarios(it, i, i, alturas[i]++);
    }));

    const ancho = 100 / DIAS_VARIOS;
    const bloques = dias.map((d, i) => D.calcularLayoutHorario(d.evs.filter(it => !it.todoElDia), ALTO_HORA).bloques
      .map(b => htmlBloqueHora(b, ancho * (i + b.colIndex / b.totalCols), ancho / b.totalCols, true)).join('')).join('');

    return `
      <div class="day-sticky-top">
        <div class="varios-head">${cabeza}</div>
        ${pildoras ? `<section class="varios-allday" aria-label="Todo el día"><span class="allday-label" aria-hidden="true">Todo<br>el día</span>${pildoras}</section>` : ''}
      </div>
      <div class="timeline" id="timeline-scroll">
        <div class="timeline-events-layer">
          ${fechas.slice(1).map((_, i) => `<i class="col-line" style="left:${ancho * (i + 1)}%"></i>`).join('')}
          ${bloques}
        </div>
        ${htmlHoras(fechas)}
        ${fechas.indexOf(hoy) >= 0 ? htmlLineaAhora() : ''}
      </div>`;
  }

  function htmlPildoraVarios(it, a, b, renglon) {
    return `<button type="button" class="allday-pill ${clasesEvento(it)}" style="${varsColorCalendario(it.calendarioId)}grid-column:${a + 2} / ${b + 3};grid-row:${renglon + 1}" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}"><span>${esc(it.titulo)}</span></button>`;
  }

  /* ---------- Mantener presionado: mover un evento o crear uno a esa hora ---------- */
  const MS_PRESION = 380;              // tiempo quieto para tomar un evento
  const PASO_MIN = 15;                 // las horas avanzan de 15 en 15 minutos
  let arrastre = null;                 // gesto en curso en Día o Varios días
  let gestoTomado = false;             // ese dedo ya movió algo: no es deslizar para cambiar de día

  function prepararArrastre() {
    const linea = document.getElementById('timeline-scroll');
    if (!linea) return;
    linea.addEventListener('touchstart', empezarPresion, { passive: true });
    linea.addEventListener('touchmove', moverArrastre, { passive: false });
    linea.addEventListener('touchend', soltarArrastre, { passive: false });
    linea.addEventListener('touchcancel', () => terminarArrastre());
    linea.addEventListener('contextmenu', e => e.preventDefault());
    linea.addEventListener('mousedown', empezarConRaton);
  }

  /** Con el ratón no hace falta esperar: el evento se toma al empezar a moverlo. */
  function empezarConRaton(e) {
    const bloque = e.target.closest('.time-block');
    if (e.button || !bloque || arrastre || UI.sheet || UI.menu || !mqRaton.matches) return;
    seguirRaton({ linea: e.currentTarget, bloque, hueco: null, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, activo: false }, tomarEvento, ubicarFantasma);
  }

  function seguirRaton(propio, tomar, alMover) {
    arrastre = propio;
    const mover = ev => {
      if (arrastre !== propio) return;
      propio.x = ev.clientX;
      propio.y = ev.clientY;
      if (!propio.activo) {
        if (Math.hypot(propio.x - propio.x0, propio.y - propio.y0) < 5) return;
        propio.x = propio.x0;          // se toma de donde se agarró, no de donde ya va el ratón
        propio.y = propio.y0;
        tomar();
        if (arrastre !== propio) return;
        propio.x = ev.clientX;
        propio.y = ev.clientY;
        document.documentElement.classList.add('arrastrando');
      }
      alMover();
    };
    const soltar = ev => {
      global.removeEventListener('mousemove', mover);
      global.removeEventListener('mouseup', soltar);
      document.documentElement.classList.remove('arrastrando');
      if (propio.activo) {
        // Soltar no cuenta como clic sobre lo que haya debajo
        const callar = c => { c.stopPropagation(); c.preventDefault(); };
        global.addEventListener('click', callar, { capture: true, once: true });
        setTimeout(() => global.removeEventListener('click', callar, true), 0);
      }
      if (arrastre === propio) soltarArrastre(ev);
    };
    global.addEventListener('mousemove', mover);
    global.addEventListener('mouseup', soltar);
  }

  function empezarPresion(e) {
    if (arrastre) { terminarArrastre(); return; }
    if (e.touches.length !== 1 || UI.sheet || UI.menu) return;
    const linea = e.currentTarget;
    const bloque = e.target.closest('.time-block');
    const hueco = e.target.closest('.hour-slot-line');
    if (!bloque && !hueco) return;
    const t = e.touches[0];
    arrastre = { linea, bloque, hueco, dedo: true, x0: t.clientX, y0: t.clientY, x: t.clientX, y: t.clientY, activo: false };
    arrastre.timer = setTimeout(tomarEvento, MS_PRESION);
  }

  /** El dedo se quedó quieto: se levanta el evento (o aparece uno nuevo) y empieza a seguir al dedo. */
  function tomarEvento() {
    const a = arrastre;
    if (!a || !a.linea.isConnected) { arrastre = null; return; }
    const caja = a.linea.getBoundingClientRect();
    const yMin = ((a.y - caja.top) / ALTO_HORA) * 60;
    a.columnas = UI.nivel === 'varios' ? DIAS_VARIOS : 1;
    a.capa = a.linea.querySelector('.timeline-events-layer');

    if (a.bloque) {
      a.inst = expandirVista(null, a.bloque.dataset.date, a.bloque.dataset.date)
        .find(x => x.eventoId === a.bloque.dataset.eventId && !x.todoElDia);
      if (!a.inst || a.inst.esFestivoAuto || Store.estaBloqueado(a.inst.calendarioId)) { arrastre = null; return; }
      a.fecha = a.inst.fecha;
      a.min = a.inst.iniMinDia;
      a.agarre = yMin - a.min;
      a.fantasma = a.bloque.cloneNode(true);
      a.bloque.classList.add('tomado');
    } else {
      a.fecha = a.hueco.dataset.date;
      a.min = Math.max(0, Math.min(1380, Math.floor(yMin / 30) * 30));
      a.agarre = yMin - a.min;
      const caja2 = document.createElement('div');
      caja2.innerHTML = `<div class="time-block tabular" style="${varsColorCalendario('novios')}height:${ALTO_HORA - 2}px"><span class="time-block-title">Nuevo evento</span><span class="time-block-time"></span></div>`;
      a.fantasma = caja2.firstElementChild;
    }
    a.minInicial = a.min;
    a.fechaInicial = a.fecha;
    a.fantasma.removeAttribute('data-action');
    a.fantasma.classList.add('flotando');
    a.fantasma.setAttribute('aria-hidden', 'true');
    a.etiqueta = document.createElement('span');
    a.etiqueta.className = 'hora-flotante tabular';
    a.linea.appendChild(a.etiqueta);
    a.capa.appendChild(a.fantasma);
    a.activo = true;
    gestoTomado = true;
    ubicarFantasma();
    a.cuadro = requestAnimationFrame(desplazarEnOrillas);
  }

  function ubicarFantasma() {
    const a = arrastre;
    const caja = a.linea.getBoundingClientRect();
    // Sobre un día de la tira o del mini calendario, el evento se va a ese día con su misma hora
    if (a.inst) {
      const fijo = document.querySelector('.day-sticky-top');
      const fuera = a.x < caja.left - 60 || (fijo && a.y < fijo.getBoundingClientRect().bottom);
      marcarDestino(a, fuera ? diaBajo(a.x, a.y) : null);
      a.fantasma.classList.toggle('a-otro-dia', Boolean(a.destino));
      a.etiqueta.hidden = Boolean(a.destino);
      if (a.destino) return;
    }
    const crudo = ((a.y - caja.top) / ALTO_HORA) * 60 - a.agarre;
    // Hasta que el dedo no se mueva, el evento conserva su hora exacta
    const quieto = Math.abs(a.y - a.y0) < 6 && a.min === a.minInicial;
    if (!quieto) a.min = Math.max(0, Math.min(1440 - PASO_MIN, Math.round(crudo / PASO_MIN) * PASO_MIN));
    if (a.columnas > 1) {
      const col = Math.max(0, Math.min(a.columnas - 1, Math.floor(((a.x - caja.left) / caja.width) * a.columnas)));
      a.fecha = D.sumarDias(UI.fechaSel, col);
      a.fantasma.style.left = `calc(${(col * 100) / a.columnas}% + 2px)`;
      a.fantasma.style.width = `calc(${100 / a.columnas}% - 4px)`;
    } else if (a.hueco) {
      a.fantasma.style.left = '2px';
      a.fantasma.style.width = 'calc(100% - 4px)';
    }
    a.fantasma.style.top = `${(a.min / 60) * ALTO_HORA + 1}px`;
    a.etiqueta.style.top = `${(a.min / 60) * ALTO_HORA}px`;
    const hm = textoAhora(a.min);
    a.etiqueta.textContent = hm.includes(':') ? hm : `${hm}:00`;
    const hora = a.fantasma.querySelector('.time-block-time');
    if (hora) {
      const fin = a.min + (a.inst ? duracionMin(a.inst.origen) : 60);
      hora.textContent = a.fantasma.classList.contains('angosto') || a.columnas > 1 || (a.inst && a.inst.tipo === 'recordatorio') ? D.textoHora(a.min) : `${D.textoHora(a.min)} – ${D.textoHora(fin)}`;
    }
  }

  /** Con el dedo cerca de arriba o de abajo, las horas avanzan solas. */
  function desplazarEnOrillas() {
    const a = arrastre;
    if (!a || !a.activo) return;
    const fijo = document.querySelector('.day-sticky-top');
    const arriba = fijo ? fijo.getBoundingClientRect().bottom + 44 : 120;
    const abajo = global.innerHeight - altoDock() - 44;
    const paso = a.y < arriba ? Math.max(-10, (a.y - arriba) / 5) : a.y > abajo ? Math.min(10, (a.y - abajo) / 5) : 0;
    // Solo después de mover el dedo: tomar un evento pegado a la orilla no debe recorrer nada
    if (paso && !a.destino && Math.abs(a.y - a.y0) > 12) {
      global.scrollBy(0, paso);
      ubicarFantasma();
    }
    a.cuadro = requestAnimationFrame(desplazarEnOrillas);
  }

  function moverArrastre(e) {
    const a = arrastre;
    if (!a) return;
    const t = e.touches[0];
    a.x = t.clientX;
    a.y = t.clientY;
    if (!a.activo) {
      // Se movió antes de tiempo: está deslizando la pantalla
      if (Math.abs(a.x - a.x0) > 9 || Math.abs(a.y - a.y0) > 9) terminarArrastre();
      return;
    }
    if (e.cancelable) e.preventDefault();
    ubicarFantasma();
  }

  function soltarArrastre(e) {
    const a = arrastre;
    if (!a) return;
    const activo = a.activo;
    if (activo && e.cancelable) e.preventDefault(); // que soltar no cuente como un toque
    if (activo && a.entreDias) marcarDestino(a, diaBajo(a.x, a.y));
    const destino = a.destino && a.destino.dataset.date;
    terminarArrastre();
    if (!activo) return;
    if (a.dedo && a.inst && !a.movido && Math.hypot(a.x - a.x0, a.y - a.y0) <= 10) {
      abrirSheet({ tipo: 'detalle', eventoId: a.inst.eventoId, fecha: a.inst.fecha, rapido: true });
      return;
    }
    if (a.entreDias || destino) {
      const dias = destino ? D.diferenciaDias(a.fechaAgarre || a.fechaInicial, destino) : 0;
      if (dias) moverConDeshacer(a.inst, D.sumarDias(a.inst.fecha, dias), a.inst.iniMinDia);

    } else if (a.hueco) iniciarFormularioNuevo({ fecha: a.fecha, min: a.min });
    else if (a.min !== a.minInicial || a.fecha !== a.fechaInicial) moverConDeshacer(a.inst, a.fecha, a.min);
  }

  function terminarArrastre() {
    const a = arrastre;
    if (!a) return;
    clearTimeout(a.timer);
    cancelAnimationFrame(a.cuadro);
    arrastre = null;
    if (!a.activo) return;
    if (a.fantasma) a.fantasma.remove();
    if (a.etiqueta) a.etiqueta.remove();
    if (a.bloque) a.bloque.classList.remove('tomado');
    if (a.destino) a.destino.classList.remove('recibe');
    if (a.ficha) a.ficha.remove();
    document.documentElement.classList.remove('moviendo-dia');
    // Lo que haya llegado mientras tanto se dibuja ahora
    if (a.repintar) renderTodo(false);
  }

  /** Guarda el cambio de día u hora. En una serie pregunta si es solo esa fecha o todas. */
  async function moverConDeshacer(inst, fecha, min) {
    const ev = Store.S.eventos.find(x => x.id === inst.eventoId);
    if (!ev) return;
    const delta = D.diferenciaDias(inst.fecha, fecha) * 1440 + min - inst.iniMinDia;
    const deEstaFecha = Object.assign({}, ev, {
      inicio_fecha: inst.fechaOcurrencia,
      fin_fecha: D.sumarDias(inst.fechaOcurrencia, Math.max(0, D.diferenciaDias(ev.inicio_fecha, ev.fin_fecha || ev.inicio_fecha)))
    });
    // De un día a otro solo cambian las fechas: las horas quedan escritas como estaban
    const correr = e => (delta % 1440 ? horarioDesplazado(e, delta) : {
      inicio_fecha: D.sumarDias(e.inicio_fecha, delta / 1440),
      fin_fecha: D.sumarDias(e.fin_fecha || e.inicio_fecha, delta / 1440)
    });
    const destino = correr(deEstaFecha);
    let idMovido = ev.id;
    let deshacer;

    if (D.esSerieEvento(ev)) {
      const mismoDia = destino.inicio_fecha === inst.fechaOcurrencia;
      let alcance = '';
      if (mismoDia) {
        alcance = await elegirAlcance(
          esPrimeraFecha(ev, inst.fechaOcurrencia) ? ['solo', 'todos'] : ['solo', 'siguientes', 'todos'],
          'Cambiar la hora',
          `«${ev.titulo}» se repite. Pasa ${aLas(D.hmAMinutos(destino.inicio_hora))}.`, false);
      } else if (await pedirConfirmacion({
        titulo: 'Mover una fecha',
        texto: `Se mueve solo el del ${fechaCorta(inst.fechaOcurrencia)}. Los demás días se quedan igual.`,
        boton: 'Mover',
        peligro: false
      })) alcance = 'solo';
      if (!alcance) return;
      const r = Store.guardarEnSerie(ev.id, alcance, inst.fechaOcurrencia, destino);
      deshacer = r.deshacer;
      idMovido = r.evento.id;
    }
    if (!deshacer) {
      const previo = {};
      ['inicio_fecha', 'inicio_hora', 'fin_fecha', 'fin_hora'].forEach(k => { previo[k] = ev[k]; });
      Store.guardarEvento(Object.assign({ id: ev.id }, correr(ev)), false);
      deshacer = () => Store.guardarEvento(Object.assign({ id: ev.id }, previo), false);
    }
    renderTodo(false);
    if (fecha !== inst.fecha) AG.mov.guardado(idMovido, fecha);

    const d = duenoInstancia(inst);
    // Lo de todo el día, o la parte de un evento que viene del día anterior, no tiene hora que decir
    const sinHora = inst.todoElDia || inst.fecha > inst.fechaOcurrencia;
    const choques = sinHora || inst.tipo === 'recordatorio' || !cuentaComoPlan(inst) ? []
      : empalmesDe(fecha, min, min + duracionMin(ev), d === 'ambos' ? PERSONAS : [d], ev.id)
        .filter(it => !(it.titulo === inst.titulo && it.iniMinDia === min));
    const cuando = fecha !== inst.fecha ? `al ${fechaCorta(fecha)}${sinHora ? '' : `, ${D.textoHora(min)}`}` : aLas(min);
    mostrarToast(`Movido ${cuando}${choques.length ? `. Se empalma con «${choques[0].titulo}»` : ''}`, {
      texto: 'Deshacer',
      alTocar: () => {
        deshacer();
        renderTodo(false);
        mostrarToast('Listo, quedó como estaba');
      }
    });
  }

  /* ---------- Arrastrar a otro día ----------
     En Mes, Semana, Lista, «Todo el día» y el resumen del día: con el dedo se mantiene presionado y
     se lleva; con el ratón se arrastra. Usa el mismo `arrastre` que las horas, así que mientras dura
     no se redibuja nada debajo. */
  const PIEZAS_DIA = '.week-ev[data-event-id], .allday-pill[data-event-id], .agenda-row-card';
  const DESTINOS_DIA = '.m-dia[data-date], .week-row, .list-day-group, .w-day-btn[data-date], .lado-dia';

  /** El evento que está en ese punto. En Mes los renglones van encima de los días y no se tocan. */
  function piezaBajo(blanco, x, y) {
    const pieza = blanco.closest(PIEZAS_DIA);
    if (pieza) return pieza;
    const semana = blanco.closest('.m-dia') && blanco.closest('.m-semana');
    return (semana && Array.from(semana.querySelectorAll('.m-ev')).find(el => {
      const c = el.getBoundingClientRect();
      return x >= c.left && x <= c.right && y >= c.top - 1 && y <= c.bottom + 1;
    })) || null;
  }

  /** El día que está en ese punto, como elemento con `data-date`. */
  function diaBajo(x, y) {
    const el = document.elementFromPoint(x, y);
    if (!el) return null;
    const dia = el.closest(DESTINOS_DIA);
    if (dia || UI.nivel !== 'varios' || !el.closest('#view-stage')) return dia;
    // Varios días: toda la columna cuenta como su día
    const linea = document.getElementById('timeline-scroll').getBoundingClientRect();
    const col = Math.floor(((x - linea.left) / linea.width) * DIAS_VARIOS);
    return document.querySelectorAll('.varios-head .w-day-btn')[col] || null;
  }

  /** Resalta el día que va a recibir el evento y escribe la fecha en la ficha que sigue al dedo. */
  function marcarDestino(a, dia) {
    if (dia !== a.destino) {
      if (a.destino) a.destino.classList.remove('recibe');
      a.destino = dia;
      if (dia) dia.classList.add('recibe');
    }
    if (!a.activo || !(dia || a.entreDias)) {
      if (a.ficha) a.ficha.remove();
      a.ficha = null;
      return;
    }
    if (!a.ficha) {
      a.ficha = document.createElement('div');
      a.ficha.className = 'ficha-mover';
      a.ficha.setAttribute('aria-hidden', 'true');
      a.ficha.style.setProperty('--cal', colorEnMes(a.inst));
      a.ficha.innerHTML = `<b>${esc(a.inst.titulo)}</b><span class="tabular"></span>`;
      document.body.appendChild(a.ficha);
      a.anchoFicha = a.ficha.offsetWidth;
    }
    const origen = a.fechaAgarre || a.fechaInicial;
    const texto = !dia ? 'Llévalo a otro día' : dia.dataset.date === origen ? 'Mismo día' : fechaCorta(dia.dataset.date);
    if (a.ficha.lastChild.textContent !== texto) {
      a.ficha.lastChild.textContent = texto;
      a.anchoFicha = a.ficha.offsetWidth;
    }
    // Arriba del dedo para que no la tape; junto al ratón
    const x = a.dedo ? a.x - a.anchoFicha / 2 : a.x + 14;
    const y = a.dedo ? a.y - 78 : a.y + 14;
    a.ficha.style.transform = `translate3d(${Math.round(Math.max(8, Math.min(document.documentElement.clientWidth - a.anchoFicha - 8, x)))}px, ${Math.round(Math.max(8, Math.min(global.innerHeight - 60, y)))}px, 0)`;
  }

  function registrarArrastreDias() {
    const nuevo = (pieza, x, y, blanco) => {
      const celda = blanco.closest('.m-dia');
      return { entreDias: true, bloque: pieza, celda: celda && celda.dataset.date, x0: x, y0: y, x, y, activo: false };
    };
    const impedido = () => UI.sheet || UI.menu || pinza || UI.nivel === 'anio';

    [document.getElementById('view-stage'), document.getElementById('day-panel')].forEach(zona => {
      zona.addEventListener('touchstart', e => {
        if (e.touches.length !== 1) {
          if (arrastre && arrastre.entreDias) terminarArrastre();
          return;
        }
        if (arrastre || impedido()) return;
        const t = e.touches[0];
        const pieza = piezaBajo(e.target, t.clientX, t.clientY);
        if (!pieza || e.target.closest('.check-circle')) return;
        arrastre = Object.assign(nuevo(pieza, t.clientX, t.clientY, e.target), { dedo: true });
        arrastre.timer = setTimeout(tomarPieza, MS_PRESION);
      }, { passive: true });
      // No pasivo desde el principio: el iPhone no respeta uno que se agrega con el dedo ya puesto
      zona.addEventListener('touchmove', e => {
        const a = arrastre;
        if (!a || !a.entreDias) return;
        a.x = e.touches[0].clientX;
        a.y = e.touches[0].clientY;
        if (a.activo) {
          if (e.cancelable) e.preventDefault();
        } else if (Math.abs(a.x - a.x0) > 9 || Math.abs(a.y - a.y0) > 9) {
          terminarArrastre();          // está deslizando la pantalla
        }
      }, { passive: false });
      zona.addEventListener('touchend', e => { if (arrastre && arrastre.entreDias) soltarArrastre(e); }, { passive: false });
      zona.addEventListener('touchcancel', () => { if (arrastre && arrastre.entreDias) terminarArrastre(); }, { passive: true });
      zona.addEventListener('contextmenu', e => {
        const pieza = e.target.closest('.time-block') || piezaBajo(e.target, e.clientX, e.clientY);
        if (!pieza) return;
        e.preventDefault();
        if (arrastre || impedido()) return;
        const boton = pieza.dataset.eventId ? pieza : pieza.querySelector('[data-event-id]');
        if (boton) abrirSheet({ tipo: 'detalle', eventoId: boton.dataset.eventId, fecha: boton.dataset.date, rapido: true });
      });
      zona.addEventListener('mousedown', e => {
        if (e.button || arrastre || impedido() || !mqRaton.matches) return;
        const pieza = piezaBajo(e.target, e.clientX, e.clientY);
        // El cuadro que sigue al ratón ya se mueve en seguirPieza
        if (pieza && !e.target.closest('.check-circle')) seguirRaton(nuevo(pieza, e.clientX, e.clientY, e.target), tomarPieza, () => {});
      });
    });
  }

  /** El evento se levanta y empieza a seguir al dedo o al ratón. */
  function tomarPieza() {
    const a = arrastre;
    if (!a || !a.bloque.isConnected) { arrastre = null; return; }
    const { eventId, date } = (a.bloque.dataset.eventId ? a.bloque : a.bloque.querySelector('[data-event-id]')).dataset;
    a.inst = expandirVista(null, date, date).find(x => x.eventoId === eventId);
    if (!a.inst || a.inst.esFestivoAuto || Store.estaBloqueado(a.inst.calendarioId)) { arrastre = null; return; }
    // De una barra de varios días se toma el día que se tocó: se recorre lo mismo que el dedo
    const dia = diaBajo(a.x0, a.y0);
    a.fechaAgarre = dia ? dia.dataset.date : a.inst.fecha;
    a.activo = true;
    gestoTomado = true;
    if (toastDeArrastre) document.getElementById('app-toast').classList.remove('show');
    a.bloque.classList.add('tomado');
    document.documentElement.classList.add('moviendo-dia');
    seguirPieza();
  }

  /** Una vez por cuadro: recorre la pantalla en las orillas y revisa sobre qué día va. */
  function seguirPieza() {
    const a = arrastre;
    if (!a || !a.activo) return;
    if (Math.hypot(a.x - a.x0, a.y - a.y0) > 10) a.movido = true;
    let paso = 0;
    const sobreCalendario = (UI.nivel === 'mes' || UI.nivel === 'semana') && !(a.destino && a.destino.matches('.lado-dia'));
    // Solo después de moverlo: tomar algo pegado a la orilla no debe recorrer nada
    if (sobreCalendario && Math.abs(a.y - a.y0) > 12) {
      const arriba = altoEncabezado() + 36;
      const abajo = global.innerHeight - altoDock() - 36;
      paso = a.y < arriba ? Math.max(-14, (a.y - arriba) / 4) : a.y > abajo ? Math.min(14, (a.y - abajo) / 4) : 0;
      if (paso) global.scrollBy(0, paso);
    }
    if (paso || a.x !== a.xVista || a.y !== a.yVista) {
      a.xVista = a.x;
      a.yVista = a.y;
      marcarDestino(a, diaBajo(a.x, a.y));
    }
    a.cuadro = requestAnimationFrame(seguirPieza);
  }

  /** La primera vez que se ve una vista con eventos, explica que se pueden mover. */
  function avisarArrastre(porHoras) {
    const sabe = porHoras ? 'sabeArrastrar' : 'sabeMoverDia';
    const pieza = porHoras ? '.time-block' : '.m-ev, .week-ev[data-event-id], .agenda-row-card';
    if (Store.P[sabe] || UI.sheet || UI.menu || !navigator.maxTouchPoints || !document.querySelector(`#view-stage :is(${pieza})`)) return;
    Store.P[sabe] = true;
    Store.guardarPrefs();
    mostrarToast(porHoras ? 'Mantén presionado un evento para moverlo' : 'Mantén presionado un evento y arrástralo a otro día', { texto: 'Entendido', alTocar: () => {} });
    toastDeArrastre = porHoras ? 'horas' : 'dias';
  }

  /** Lleva las horas a lo que importa: ahora, el primer evento o las 8 de la mañana. */
  function centrarScrollDia(suave) {
    const linea = document.getElementById('timeline-scroll');
    if (!linea) return;
    const hoy = D.hoyYmd();
    const hasta = UI.nivel === 'varios' ? D.sumarDias(UI.fechaSel, DIAS_VARIOS - 1) : UI.fechaSel;
    let min = 8 * 60;
    if (hoy >= UI.fechaSel && hoy <= hasta) {
      min = D.ahoraMinutos() - 110;
    } else {
      const inicios = expandirVista(Store.filtroVisibilidad(), UI.fechaSel, hasta).filter(e => !e.todoElDia).map(e => e.iniMinDia);
      if (inicios.length) min = Math.min(...inicios) - 45;
    }
    const fijo = document.querySelector('.day-sticky-top');
    const tapado = altoEncabezado() + (fijo ? fijo.offsetHeight : 0);
    const y = linea.getBoundingClientRect().top + global.scrollY + (Math.max(0, min) / 60) * ALTO_HORA - tapado;
    global.scrollTo({ top: Math.max(0, min <= 0 ? 0 : y), behavior: suave ? 'smooth' : 'auto' });
  }

  /* =========================================================================
     Hojas Modales: Crear/Editar, Detalle, Calendarios, Buscar y Pareja QR
     ========================================================================= */
  let sheetHistoryId = 0;
  let ignorarProximoPop = false;
  let focoPrevio = null;               // a dónde regresa el teclado al cerrar una ventana

  function abrirSheet(config) {
    if (toastDeArrastre) document.getElementById('app-toast').classList.remove('show');
    if (config.tipo !== 'form') guardarPendiente(); // otra ventana encima del formulario tampoco borra lo escrito
    const yaAbierta = Boolean(UI.sheet);
    if (!yaAbierta) focoPrevio = document.activeElement;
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
      panel.inert = false;
      document.getElementById('app-shell').inert = true;
    }
    if (body) {
      body.scrollTop = 0;
      if (yaAbierta && !mqQuieto.matches && body.animate) {
        const inicio = config.tipo === 'calendarios' && !config.pagina ? -16 : 16;
        body.animate([{ transform: `translateX(${inicio}px)`, opacity: 0.5 }, { transform: 'none', opacity: 1 }],
          { duration: 200, easing: 'ease-out' });
      }
    }
    if (!yaAbierta && !(global.location.hash || '').includes('vincular=')) {
      try {
        global.history.pushState({ agSheet: ++sheetHistoryId }, '');
      } catch (_) {}
    }
    pintarSheet();
    if (panel && mqRaton.matches && !panel.contains(document.activeElement)) panel.focus({ preventScroll: true });
  }

  /* Lo que se escribió y se cerró sin guardar vuelve al abrir el mismo formulario. «Cancelar» sí lo descarta.
     Cada formulario tiene su lugar: el del «+», y el de cada evento que se edita o al que se le propone otra fecha. */
  const pendientes = new Map();
  const claveForm = f => (f.esNuevo ? 'nuevo' : [f.id, f.occ || '', f.reproponer].join(' '));
  function guardarPendiente() {
    const f = UI.form;
    if (!f || f.cerrado || !UI.sheet || UI.sheet.tipo !== 'form') return;
    sincronizarCamposFormEnMemoria();
    const cambio = f.alAbrir
      ? f.alAbrir !== JSON.stringify(datosDeFormulario(f))
      : [f.titulo, f.notas, f.ubicacion, f.monto].some(x => String(x || '').trim());
    if (cambio) pendientes.set(claveForm(f), f);
  }

  function cerrarSheet(desdePopstate) {
    const estabaAbierta = Boolean(UI.sheet);
    guardarPendiente();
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
      panel.inert = true;
      document.getElementById('app-shell').inert = false;
      if (estabaAbierta && mqRaton.matches && focoPrevio && focoPrevio.isConnected) focoPrevio.focus({ preventScroll: true });
      focoPrevio = null;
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

    header.parentElement.dataset.tipo = sh.tipo;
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
    } else if (sh.tipo === 'importar') {
      pintarSheetImportar(header, body);
    } else if (sh.tipo === 'exportar') {
      pintarSheetExportar(header, body);
    } else if (sh.tipo === 'resumen') {
      pintarSheetResumen(header, body);
    } else if (sh.tipo === 'hueco') {
      pintarSheetHueco(header, body);
    } else if (sh.tipo === 'widget') {
      pintarSheetWidget(header, body);
    }
  }

  /* --- 1. Formulario Crear / Editar Evento o Recordatorio --- */
  function iniciarFormularioNuevo(opciones) {
    const opts = opciones || {};
    const fechaPedida = opts.fecha || UI.fechaSel || D.hoyYmd();
    const sug = opts.hora != null ? { fecha: fechaPedida, hora: opts.hora } : horaInicialSugerida(fechaPedida);
    const fechaBase = opts.todo_el_dia || opts.min != null ? fechaPedida : sug.fecha;
    const iniMin = opts.min != null ? opts.min : sug.hora * 60;
    const horaIni = D.minutosAHm(iniMin);
    const horaFin = D.minutosAHm(Math.min(1439, iniMin + (opts.duracion || 60)));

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
      monto: '',
      horarios: [],                    // otros horarios de la propuesta: { fecha, hora }
      enviarPropuesta: false,
      reproponer: false,
      horaElegida: opts.hora != null || opts.min != null, // se tocó una hora: escribir solo la fecha no la quita
      entendido: null,                 // lo que se leyó del texto (ver interpretarFormulario)
      antes: null,                     // valores anteriores a lo que se leyó
      talCual: false,                  // la persona pidió no leer el texto
      // Lo que ya se contestó: al tocar un día o una hora del calendario, eso no se vuelve a preguntar
      vistos: { dia: Boolean(opts.dia || opts.hora != null || opts.min != null), hora: opts.hora != null || opts.min != null, para: Boolean(opts.para) },
      abierto: '',                     // la parte que se está cambiando a mano (ver pasosForm)
      diaPedido: fechaPedida,          // el día que se veía al tocar «+» y la fecha que se propuso
      diaPropuesto: fechaBase
    };
    if (opts.para) aplicarParaEnFormulario(opts.para);
    const p = pendientes.get('nuevo');
    if (p && opts.hora == null && opts.min == null && !opts.todo_el_dia && !opts.para) {
      UI.form = Object.assign(p, { recuperado: true });
      pendientes.delete('nuevo');
      // Se eligió otro día antes de volver a tocar «+»: lo escrito pasa a ese día, salvo que ya tuviera una fecha elegida
      if (p.diaPedido !== fechaPedida) {
        const leido = Boolean(p.entendido);
        if (leido) Object.assign(p, p.antes, { antes: null, entendido: null }); // el texto se vuelve a leer con el día nuevo
        if (p.inicio_fecha === p.diaPropuesto) {
          moverInicioForm(fechaBase, p.inicio_hora);
          p.diaPropuesto = fechaBase;
        }
        p.diaPedido = fechaPedida;
        if (leido) interpretarFormulario();
      }
    }
    abrirSheet({ tipo: 'form' });
    // En el mismo toque: así el iPhone abre el teclado de una vez
    const inp = document.getElementById('form-titulo-input');
    if (inp) inp.focus({ preventScroll: true });
  }

  /** Copia de un evento, lista para cambiarle la fecha. Lo hablado sobre el original no se copia. */
  function iniciarFormularioDuplicar(ev, fecha) {
    iniciarFormularioEditar(ev, '', { copia: true });
    const f = UI.form;
    if (fecha) {
      if (f.todo_el_dia) moverInicioForm(fecha, f.inicio_hora);
      else Object.assign(f, horarioDesplazado(ev, D.diferenciaDias(ev.inicio_fecha, fecha) * 1440));
    }
    Object.assign(f, {
      esNuevo: true, id: '', duplicado: true, fechaOriginal: f.inicio_fecha,
      repeticion: 'nunca', horaElegida: true, talCual: true, original: '', vistos: { hora: true, para: true }
    });
    f.alAbrir = JSON.stringify(datosDeFormulario(f)); // una copia sin cambios no deja borrador
    pintarSheet();
  }

  /** El formulario de un evento tal como está guardado. `occ`: en una serie, la fecha que se tocó y no la primera. */
  function formDeEvento(ev, occ, horaSug) {
    const f = {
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
      monto: ev.monto || '',
      horarios: [],
      enviarPropuesta: false,
      reproponer: false,
      avisoElegido: true,
      horaSug // solo se usa si era de todo el día y ahora se le pone hora
    };
    if (occ && D.esSerieEvento(ev)) {
      f.occ = occ;
      f.fin_fecha = D.sumarDias(f.fin_fecha, D.diferenciaDias(ev.inicio_fecha, occ));
      f.inicio_fecha = occ;
    }
    return f;
  }

  /** `otraFecha`: responde a una propuesta con otro horario. `copia`: solo sirve de base, no recupera un borrador. */
  function iniciarFormularioEditar(ev, occ, { otraFecha = false, copia = false } = {}) {
    const f = UI.form = formDeEvento(ev, occ, Math.min(22, horaInicialSugerida(ev.inicio_fecha || UI.fechaSel).hora));
    f.original = JSON.stringify(datosDeFormulario(f));
    f.vistos = otraFecha ? { para: true } : { dia: true, hora: true, para: true };
    f.abierto = '';
    // Con qué se abrió: al guardar se compara con lo que haya cambiado la pareja
    f.base = datosDeEvento(ev, f);
    f.faltaba = faltaFecha(ev, f.occ);
    f.cursor = Store.S.cursor;
    if (otraFecha) {
      f.reproponer = true;
      f.enviarPropuesta = true;
      if (f.para !== 'pareja' && f.para !== 'juntos') f.para = 'juntos';
    }
    f.alAbrir = JSON.stringify(datosDeFormulario(f));
    const p = copia ? null : pendientes.get(claveForm(f));
    if (p) {
      pendientes.delete(claveForm(f));
      // Si el evento cambió mientras tanto, manda lo que hay ahora
      if (p.original === f.original) UI.form = Object.assign(p, { recuperado: true });
    }
    abrirSheet({ tipo: 'form' });
  }

  /** Los datos del evento como van a guardarse. */
  function datosDeFormulario(f) {
    return {
      tipo: f.tipo,
      titulo: String(f.entendido ? f.entendido.titulo : f.titulo || '').trim(),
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
      monto: Store.normalizarMonto(f.monto),
      ...(f.enviarPropuesta && f.tipo !== 'recordatorio' && (f.para === 'pareja' || f.para === 'juntos')
        ? { propuesta: 'pendiente', propuesta_para: perfilPareja(), horarios: textoHorarios(f) }
        : (f.esNuevo ? { propuesta: '', propuesta_para: '', horarios: '' } : {}))
    };
  }

  /* Lo que se decide junto en el formulario: si los dos cambiaron algo del mismo grupo, hay que elegir.
     `textos`: cómo se dice cada versión, de lo más corto a lo más largo, hasta que se distingan. */
  const inicioDe = d => textoCuando({ fecha: d.inicio_fecha, todoElDia: d.todo_el_dia, iniMinDia: D.hmAMinutos(d.inicio_hora) });
  const finDe = d => (d.fin_fecha > d.inicio_fecha ? textoCuando({ fecha: d.fin_fecha, todoElDia: d.todo_el_dia, iniMinDia: D.hmAMinutos(d.fin_hora) })
    : d.todo_el_dia ? '' : D.textoHora(d.fin_hora));
  const GRUPOS_FORM = [
    { nombre: 'Nombre', que: 'el nombre', campos: ['titulo'], textos: [d => d.titulo] },
    {
      nombre: 'Cuándo', que: 'la fecha, la hora o la repetición',
      campos: ['tipo', 'todo_el_dia', 'inicio_fecha', 'inicio_hora', 'fin_fecha', 'fin_hora', 'repeticion', 'propuesta', 'propuesta_para', 'horarios'],
      textos: [inicioDe, d => [inicioDe(d), finDe(d)].filter(Boolean).join(' a ')]
    },
    {
      nombre: 'Calendario', que: 'el calendario o los invitados', campos: ['calendario_id', 'invitados'],
      textos: [d => obtenerCalendario(d.calendario_id).nombre, d => d.invitados]
    },
    { nombre: 'Lugar', que: 'el lugar', campos: ['ubicacion'], textos: [d => d.ubicacion] },
    { nombre: 'Avisos', que: 'los avisos', campos: ['avisos'], textos: [] },
    { nombre: 'Notas', que: 'las notas', campos: ['notas'], textos: [d => d.notas] },
    { nombre: 'Monto', que: 'el monto', campos: ['monto'], textos: [d => (d.monto ? textoMonto(d.monto) : '')] }
  ];

  /** Los datos de un evento guardado como los ve el formulario `f`, con su propuesta. */
  function datosDeEvento(ev, f) {
    return Object.assign(datosDeFormulario(formDeEvento(ev, f.occ, f.horaSug)), {
      propuesta: ev.propuesta || '', propuesta_para: ev.propuesta_para || '', horarios: ev.horarios || ''
    });
  }

  /** ¿La serie ya no tiene esta fecha? */
  function faltaFecha(ev, occ) {
    return Boolean(occ) && D.esSerieEvento(ev) && (!D.esOcurrencia(ev, occ) || D.aConjuntoFechas(ev.excepciones_fechas).has(occ));
  }

  /** «Lugar: Mariana puso «Casa» y tú pusiste «La Finca».» */
  function textoChoque(g, quien, suyo, mio, base) {
    const corto = t => (t.length > 60 ? `${t.slice(0, 58).trim()}…` : t);
    const par = g.textos.map(t => [corto(t(suyo)), corto(t(mio))]).find(([a, b]) => a !== b);
    if (!par) return `Los dos cambiaron ${g.que}.`;
    const respuesta = g.nombre === 'Cuándo' && suyo.propuesta !== base.propuesta ? { aceptada: 'ya aceptó', rechazada: 'no puede' }[suyo.propuesta] : '';
    return `${g.nombre}: ${quien} ${par[0] ? `${respuesta || 'puso'} «${par[0]}»` : 'lo dejó vacío'} y tú ${par[1] ? `pusiste «${par[1]}»` : 'lo dejaste vacío'}.`;
  }

  /**
   * Antes de guardar un evento que ya existía: ¿la pareja lo cambió mientras se editaba?
   * Lo que aquí no se tocó queda como está ahora (`datos` se completa con eso) y, si los dos cambiaron lo mismo
   * o ya no existe, se pregunta. Regresa null para seguir editando o { campos, otro, soloFecha }:
   * `campos` es lo que se cambió aquí y `otro`, quién más lo cambió.
   */
  async function juntarConPareja(f, datos, ev) {
    const pareja = perfilPareja();
    // La hoja anota solo al último que guardó: si fui yo, el historial dice si la pareja también lo cambió
    const esPareja = ev.actualizado_por === pareja || Store.S.cambiosRecientes.some(c =>
      String(c.entidad_id) === ev.id && c.autor === pareja && String(c.fecha_hora) > String(f.cursor || ''));
    const quien = esPareja ? pareja : 'El otro teléfono';
    if (Store.esPrivadoDeOtro(ev.calendario_id)) {
      mostrarToast(`${quien} ya no lo comparte: tus cambios no se pueden guardar`, { texto: 'Entendido', alTocar: () => {} });
      return null;
    }
    const alAbrir = JSON.parse(f.original);
    const suyo = datosDeEvento(ev, f);
    // En un recordatorio la hora de fin no se elige: siempre es la de inicio
    const cambio = (a, b, campos) => campos.some(k => a[k] !== b[k] && !(k.startsWith('fin_') && a.tipo === 'recordatorio' && b.tipo === 'recordatorio'));
    let campos = [];
    let otro = '';

    const soloFecha = !ev.borrado && !f.faltaba && faltaFecha(ev, f.occ);
    if (ev.borrado || soloFecha) {
      const r = await pedirConfirmacion({
        titulo: ev.borrado ? `${quien} borró este evento` : `${quien} quitó esta fecha`,
        texto: ev.borrado ? 'Si lo recuperas, vuelve a los dos teléfonos con tus cambios.'
          : `Si la recuperas, el ${fechaCorta(f.occ)} vuelve con tus cambios. Las demás fechas se quedan como están.`,
        boton: 'Recuperar y guardar', otra: ev.borrado ? 'Dejarlo borrado' : 'Dejarla así', peligro: false
      });
      if (r !== 'ok') return r ? { campos, otro: quien } : null;
      if (ev.borrado) {
        datos.borrado = false;
        campos.push('borrado');
      }
    }

    const choques = GRUPOS_FORM.filter(g => {
      const mios = g.campos.filter(k => k in datos);
      const aqui = cambio(alAbrir, datos, mios);
      const alla = cambio(f.base, suyo, g.campos);
      if (aqui) campos = campos.concat(mios);
      else if (alla) {
        g.campos.forEach(k => { datos[k] = suyo[k]; });
        otro = quien;
      }
      return aqui && alla && cambio(suyo, datos, mios);
    });
    if (choques.length) {
      const r = await pedirConfirmacion({
        titulo: `${quien} también lo cambió`,
        texto: choques.map(g => textoChoque(g, quien, suyo, datos, f.base)).join('\n'),
        boton: 'Guardar lo mío', otra: esPareja ? `Dejar lo de ${pareja}` : 'Dejar lo del otro teléfono', peligro: false
      });
      if (!r) return null;
      if (r === 'otra') {
        otro = quien;
        choques.forEach(g => {
          g.campos.forEach(k => { datos[k] = suyo[k]; });
          campos = campos.filter(k => !g.campos.includes(k));
        });
      }
    }
    return { campos, otro, soloFecha };
  }

  /** Se guardó un evento y, al subirlo, la pareja ya lo había borrado o había cambiado lo mismo después. */
  function avisarDeLaPareja({ id, borrado, sigueBorrado }) {
    const ev = Store.S.eventos.find(e => e.id === id);
    if (!ev) return;
    const suyo = Store.S.cambiosRecientes.find(c => String(c.entidad_id) === id && (borrado ? c.accion === 'eliminar' : c.autor === perfilPareja()));
    const quien = suyo && suyo.autor === perfilYo() ? 'El otro teléfono' : perfilPareja();
    if (sigueBorrado) {
      mostrarToast(`${quien} cambió «${ev.titulo}», pero lo habías borrado. Quedó borrado.`, {
        texto: 'Recuperar',
        alTocar: () => {
          Store.deshacerEliminacion(id, 'todos');
          renderTodo(false);
          mostrarToast('Listo, sigue en la agenda');
        }
      });
      return;
    }
    if (!borrado) {
      mostrarToast(`${quien} cambió lo mismo en «${ev.titulo}» después que tú. Quedó lo de ${quien}.`, { texto: 'Entendido', alTocar: () => {} });
      return;
    }
    mostrarToast(`${quien} borró «${ev.titulo}» mientras lo cambiabas`, {
      texto: 'Recuperar',
      alTocar: () => {
        Store.deshacerEliminacion(id, 'todos');
        renderTodo(false);
        mostrarToast('Listo, sigue en la agenda');
      }
    });
  }

  /** Los otros horarios como se guardan, sin repetir el principal. */
  function textoHorarios(f) {
    if (!admiteHorarios(f)) return '';
    const clave = o => (f.todo_el_dia ? o.fecha : `${o.fecha} ${o.hora}`);
    const principal = clave({ fecha: f.inicio_fecha, hora: f.inicio_hora });
    return Array.from(new Set(f.horarios.map(clave))).filter(x => x !== principal).join('|');
  }

  /** Varios horarios solo en planes que no se repiten y con una hoja que ya los guarda. */
  const admiteHorarios = f => f.repeticion === 'nunca' && !(Store.S.conn.url && Store.S.servidorV6 === false);

  /** 'yo' | 'pareja' | 'juntos' | '' según el calendario elegido. */
  function paraDesdeCalendario(calId) {
    if (calId === 'novios') return 'juntos';
    const dueno = Store.duenoCalendario(calId);
    return dueno ? (dueno === perfilYo() ? 'yo' : 'pareja') : '';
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

  /* --- Escribir en una línea: «Cena viernes 8 pm» --- */
  const CAMPOS_LEIDOS = ['inicio_fecha', 'inicio_hora', 'fin_fecha', 'fin_hora', 'todo_el_dia', 'repeticion', 'ubicacion',
    'para', 'calendario_id', 'invitados', 'enviarPropuesta'];

  /** Aplica al borrador lo que dice el título. Se repite en cada letra, siempre desde los valores anteriores. */
  function interpretarFormulario() {
    const f = UI.form;
    if (!f || !f.esNuevo) return;
    if (f.antes) Object.assign(f, f.antes);
    f.antes = null;
    f.entendido = null;
    if (!f.titulo.trim()) f.talCual = false;
    if (f.talCual) return;
    const r = Rapido.interpretar(f.titulo, { hoy: D.hoyYmd(), ahora: D.ahoraMinutos(), fechaBase: f.inicio_fecha });
    if (!r) return;

    f.antes = {};
    CAMPOS_LEIDOS.forEach(k => { f.antes[k] = f[k]; });
    f.entendido = r;

    let fecha = r.fecha || f.inicio_fecha;
    // Solo se escribió la hora y hoy ya pasó: es mañana
    if (!r.fecha && r.ini != null && fecha === D.hoyYmd() && r.ini <= D.ahoraMinutos()) fecha = D.sumarDias(fecha, 1);
    const dur = r.dur || duracionMin(f);
    if (r.ini != null && !r.todoElDia) {
      f.todo_el_dia = false;
      fijarHorario(f, fecha, r.ini, r.fin != null ? r.fin : r.ini + dur);
      if (r.finFecha) f.fin_fecha = r.finFecha;
    } else if (r.todoElDia || r.finFecha || (r.fecha && !f.horaElegida)) {
      f.todo_el_dia = true;
      f.inicio_fecha = fecha;
      f.fin_fecha = r.finFecha || fecha;
    } else if (r.fecha || r.dur) {
      const ini = D.hmAMinutos(f.inicio_hora);
      fijarHorario(f, fecha, ini, ini + dur);
    }
    if (r.repeticion) f.repeticion = r.repeticion;
    if (r.ubicacion) f.ubicacion = r.ubicacion;
    if (r.para) aplicarParaEnFormulario(r.para);
  }

  /** Fecha y horas del borrador, con minutos contados desde las 0:00 de `fecha`. */
  function fijarHorario(f, fecha, ini, fin) {
    f.inicio_fecha = D.sumarDias(fecha, Math.floor(ini / 1440));
    f.inicio_hora = D.minutosAHm(ini % 1440);
    f.fin_fecha = D.sumarDias(fecha, Math.floor(fin / 1440));
    f.fin_hora = D.minutosAHm(fin % 1440);
  }

  /** ¿Lo que se escribió ya contesta esa parte? */
  function loDijoElTitulo(f, id) {
    const r = f.entendido;
    if (!r) return false;
    if (id === 'para') return Boolean(r.para);
    return r.ini != null || r.todoElDia || Boolean(r.finFecha) || (id === 'dia' && Boolean(r.fecha));
  }

  /** Antes de cambiar algo a mano: lo leído ya quedó en sus campos y el título se queda limpio. */
  function fijarLoEntendido() {
    const f = UI.form;
    if (!f || !f.entendido) return;
    if (f.entendido.ini != null) f.horaElegida = true;
    ['dia', 'hora', 'para'].forEach(id => { if (loDijoElTitulo(f, id)) f.vistos[id] = true; });
    f.titulo = f.entendido.titulo;
    f.entendido = null;
    f.antes = null;
    const inp = document.getElementById('form-titulo-input');
    if (inp) inp.value = f.titulo;
  }

  function textoFechaForm(fecha) {
    const n = D.diferenciaDias(D.hoyYmd(), fecha);
    const anio = fecha.slice(0, 4) !== D.hoyYmd().slice(0, 4) ? ` ${fecha.slice(0, 4)}` : '';
    return `${n === 0 ? 'Hoy, ' : n === 1 ? 'Mañana, ' : ''}${fechaCorta(fecha)}${anio}`;
  }

  /** Debajo del título: lo que se entendió y eventos parecidos que ya usaron. */
  function htmlEntendido(f) {
    const r = f.entendido;
    let html = '';
    if (r) {
      const dia = textoFechaForm(f.inicio_fecha) + (f.fin_fecha > f.inicio_fecha && f.todo_el_dia ? ` al ${fechaCorta(f.fin_fecha)}` : '');
      const rep = f.repeticion !== 'nunca' ? D.textoRepeticion(f.repeticion) : '';
      const conDia = loDijoElTitulo(f, 'dia');
      const arriba = conDia ? dia[0].toUpperCase() + dia.slice(1) : rep || (r.para ? textoPara(f) : `Dura ${textoDuracion(duracionMin(f))}`);
      const abajo = conDia ? [textoHoraForm(f), rep].filter(Boolean).join(' · ') : '';
      html += `
        <div class="leido">
          <button type="button" class="leido-txt" data-action="form-abrir" data-paso="${conDia ? 'dia' : r.para ? 'para' : rep ? 'repetir' : 'hora'}"><b>${esc(arriba)}</b><span>${esc(abajo)}</span></button>
          <button type="button" class="pill-btn round" data-action="form-tal-cual" aria-label="No usar como fecha, dejar el texto como título">${ICONOS.close}</button>
        </div>`;
    }
    const sugs = sugerenciasTitulo(f);
    if (sugs.length) {
      html += `
        <div class="sug-fila" role="group" aria-label="Eventos que ya usaron">
          ${sugs.map(ev => `
            <button type="button" class="sug" data-action="form-sugerencia" data-event-id="${esc(ev.id)}">
              <span class="cal-dot-inline" style="background:${colorCal(obtenerCalendario(ev.calendario_id))}"></span>
              <span><b>${esc(ev.titulo)}</b><small>${esc([ev.todo_el_dia ? 'Todo el día' : D.textoHora(ev.inicio_hora), ev.ubicacion && !esLinkVideollamada(ev.ubicacion) ? ev.ubicacion : ''].filter(Boolean).join(' · '))}</small></span>
            </button>`).join('')}
        </div>`;
    }
    return html;
  }

  /** Hasta 3 eventos anteriores cuyo título empieza como lo que se está escribiendo. */
  function sugerenciasTitulo(f) {
    if (!f.esNuevo || f.duplicado || f.escribiendo === false) return []; // ya va en lo demás
    const q = D.normalizarTextoBusqueda(f.entendido ? f.entendido.titulo : f.titulo).trim();
    if (q.length < 2 || q === f.sugerenciaUsada) return [];
    const activos = new Set(Store.calendariosActivos().map(c => c.id));
    const porTitulo = new Map();
    Store.eventosVisibles().forEach(ev => {
      if (ev.borrado || ev.propuesta === 'rechazada' || (ev.tipo || 'evento') !== f.tipo) return;
      if (!activos.has(ev.calendario_id) || Store.estaBloqueado(ev.calendario_id)) return;
      const k = D.normalizarTextoBusqueda(ev.titulo).trim();
      if (!k.startsWith(q) && !k.includes(` ${q}`)) return;
      const previo = porTitulo.get(k);
      if (!previo) porTitulo.set(k, { ev, veces: 1, inicia: k.startsWith(q) });
      else {
        previo.veces++;
        if (ev.inicio_fecha > previo.ev.inicio_fecha) previo.ev = ev;
      }
    });
    return Array.from(porTitulo.values())
      .sort((a, b) => b.inicia - a.inicia || b.veces - a.veces || (a.ev.inicio_fecha < b.ev.inicio_fecha ? 1 : -1))
      .slice(0, 3).map(x => x.ev);
  }

  /** Usa un evento anterior como molde. La fecha, y la hora si ya se eligió, no cambian. */
  function aplicarSugerencia(ev) {
    const conHora = Boolean(UI.form.horaElegida || (UI.form.entendido && UI.form.entendido.ini != null));
    fijarLoEntendido();
    const f = UI.form;
    f.titulo = ev.titulo;
    f.sugerenciaUsada = D.normalizarTextoBusqueda(ev.titulo).trim();
    aplicarParaEnFormulario(paraDesdeCalendario(ev.calendario_id));
    f.calendario_id = ev.calendario_id;
    f.invitados = ev.invitados || '';
    f.ubicacion = ev.ubicacion || '';
    f.avisos = String(ev.avisos ?? '15');
    f.avisoElegido = true;
    f.vistos.hora = f.vistos.para = true;
    if (!conHora) {
      f.todo_el_dia = Boolean(ev.todo_el_dia);
      if (f.todo_el_dia) f.fin_fecha = f.inicio_fecha;
    }
    if (!ev.todo_el_dia && !f.todo_el_dia) {
      const ini = D.hmAMinutos(conHora ? f.inicio_hora : ev.inicio_hora);
      let fecha = f.inicio_fecha;
      if (!conHora && fecha === D.hoyYmd() && ini <= D.ahoraMinutos()) fecha = D.sumarDias(fecha, 1);
      fijarHorario(f, fecha, ini, ini + duracionMin(ev));
    }
  }

  /**
   * Deja `viejo` igual que `nuevo` cambiando solo lo distinto. Un campo que sigue ahí no se vuelve a crear:
   * así no se cierra el teclado, ni se corta una fecha a medio escribir, ni se pierde el botón elegido.
   */
  function igualar(viejo, nuevo) {
    const a = Array.from(viejo.childNodes);
    const b = Array.from(nuevo.childNodes);
    if (a.length !== b.length || a.some((x, i) => x.nodeName !== b[i].nodeName || x.id !== b[i].id)) {
      viejo.replaceChildren(...b);
      return;
    }
    a.forEach((x, i) => {
      const y = b[i];
      if (x.nodeType !== 1) {
        if (x.nodeValue !== y.nodeValue) x.nodeValue = y.nodeValue;
        return;
      }
      if (x.isEqualNode(y) && !/^(INPUT|SELECT)$/.test(x.nodeName) && !x.querySelector('input, select')) return;
      Array.from(y.attributes).forEach(({ name, value }) => {
        if (name !== 'value' && x.getAttribute(name) !== value) x.setAttribute(name, value);
      });
      Array.from(x.attributes).forEach(({ name }) => { if (!y.hasAttribute(name)) x.removeAttribute(name); });
      const valor = y.value;
      igualar(x, y);
      if (/^(INPUT|SELECT)$/.test(x.nodeName) && x.value !== valor) x.value = valor;
    });
  }

  /** Pone al día el formulario abierto. El título, el lugar, los invitados y las notas nunca se recrean. */
  function repintarPartesForm() {
    const f = UI.form;
    ponerAvisoDeCalendario(f);
    const poner = (id, html) => {
      const el = document.getElementById(id);
      if (!el || el.agHtml === html) return;
      el.agHtml = html;
      const nuevo = document.createElement('div');
      nuevo.innerHTML = html;
      igualar(el, nuevo);
    };
    const esRec = f.tipo === 'recordatorio';
    const e = pasosForm(f);
    poner('form-seguir', f.recuperado ? '<div class="form-seguir"><span>Sigues donde te quedaste.</span><button type="button" data-action="form-de-cero">Empezar de cero</button></div>' : '');
    poner('form-tipo', [['evento', 'Evento'], ['recordatorio', 'Recordatorio']].map(([v, txt]) =>
      `<button type="button" class="form-seg-btn ${esRec === (v === 'recordatorio') ? 'active' : ''}" role="radio" aria-checked="${esRec === (v === 'recordatorio')}" data-action="form-set-type" data-val="${v}">${txt}</button>`).join(''));
    poner('sheet-title', f.duplicado ? 'Duplicar' : f.esNuevo ? 'Nuevo' : f.reproponer ? 'Otra fecha' : 'Editar');
    poner('form-titulo-lbl', !f.esNuevo || f.duplicado ? 'Título' : esRec ? '¿Qué hay que recordar?' : '¿Qué plan es?');
    poner('form-leido', htmlEntendido(f));
    poner('form-dia', htmlDia(f));
    poner('form-hora', htmlHora(f));
    poner('form-disponibilidad', htmlDisponibilidadFormulario(f));
    poner('form-para', htmlParaQuien(f));
    poner('form-propuesta', e.visto('para') ? htmlEnviarPropuesta(f) : '');
    poner('form-monto', htmlMonto(f));
    poner('form-repetir', htmlRepetir(f));
    poner('form-avisos', htmlAvisos(f));
    poner('form-calendario', htmlOpcionesCalendario());
    poner('form-preset', htmlPresetInvitados(f));

    const extras = extrasForm(f);
    e.pasos.concat(extras).forEach(({ id, nombre, pregunta, valor, siempre }) => {
      const caja = document.getElementById(`paso-${id}`);
      const abierto = e.abierto === id;
      const extra = !pregunta;
      // Una parte se ve si ya se contestó, si toca contestarla o si se abrió a mano
      caja.hidden = !abierto && (extra ? !e.listo || !(siempre || valor) : !e.visto(id) || loDijoElTitulo(f, id));
      caja.classList.toggle('abierto', abierto);
      poner(`paso-cab-${id}`, abierto
        ? `<span class="paso-pregunta">${esc(pregunta || nombre)}</span>`
        : `<span class="paso-nombre">${esc(nombre)}</span><span class="paso-valor">${id === 'calendario' ? `<i class="cal-dot-inline" style="background:${colorCal(obtenerCalendario(f.calendario_id))}"></i>` : ''}<span>${esc(valor)}</span></span>${ICONOS.chevRight}`);
      document.getElementById(`paso-cab-${id}`).setAttribute('aria-expanded', String(abierto));
      document.getElementById(`paso-cuerpo-${id}`).hidden = !abierto;
    });
    if (sinPara(f)) document.getElementById('paso-para').hidden = true;

    const abierta = document.querySelector('.paso.abierto .paso-cuerpo');
    const seguir = document.getElementById('form-seguir-btn');
    // Un solo botón: dentro de la parte abierta dice cómo seguir y, al terminar, guarda
    const terminar = !abierta && e.listo && (f.esNuevo || f.reproponer) && Boolean(f.titulo.trim());
    const lugarSeguir = abierta || document.querySelector('.form-pasos');
    if (seguir.parentElement !== lugarSeguir) lugarSeguir.appendChild(seguir);
    const falta = e.pasos.filter(x => x.id !== e.abierto && !e.visto(x.id));
    seguir.hidden = !abierta && !terminar;
    seguir.dataset.action = terminar ? 'save-form' : 'form-siguiente';
    seguir.textContent = terminar ? (datosDeFormulario(f).propuesta ? 'Enviar propuesta' : 'Guardar') : falta.length ? 'Siguiente' : 'Listo';
    poner('form-faltan', f.titulo.trim() && falta.length
      ? `Si guardas ahora: <b>${esc(falta.map(x => x.valor).join(' · '))}</b>` : '');
    const sueltos = e.listo ? extras.filter(x => !x.siempre && !x.valor && x.id !== e.abierto) : [];
    poner('form-agregar', sueltos.map(x =>
      `<button type="button" class="guest-pill" data-action="form-abrir" data-paso="${x.id}">+ ${x.nombre}</button>`).join(''));

    [['form-titulo-input', 'titulo'], ['form-calendario', 'calendario_id'], ['form-ubicacion', 'ubicacion'], ['form-invitados', 'invitados'], ['form-notas', 'notas']]
      .forEach(([id, campo]) => {
        const el = document.getElementById(id);
        if (el.value !== f[campo]) el.value = f[campo];
      });
    const titulo = document.getElementById('form-titulo-input');
    titulo.placeholder = !f.esNuevo ? '' : esRec ? 'Ej. Pagar luz el 20' : 'Ej. Cena viernes 8 pm';
    titulo.enterKeyHint = e.abierto && !f.entendido ? 'next' : 'done';
  }

  /* --- El formulario pregunta una cosa a la vez: qué, qué día, a qué hora y para quién --- */

  /** Un recordatorio y un pago no son «para» alguien. */
  const sinPara = f => f.tipo === 'recordatorio' || f.calendario_id === 'finanzas';

  /** En qué va: `abierto` es la parte que se está contestando y `listo`, si ya no falta ninguna. */
  function pasosForm(f) {
    const pasos = [
      { id: 'dia', nombre: 'Día', pregunta: '¿Qué día?', valor: textoDiaForm(f) },
      { id: 'hora', nombre: 'Hora', pregunta: '¿A qué hora?', valor: textoHoraForm(f) },
      { id: 'para', nombre: 'Para quién', pregunta: '¿Para quién?', valor: textoPara(f) }
    ].filter(x => x.id !== 'para' || !sinPara(f));
    const visto = id => Boolean(f.vistos[id]) || loDijoElTitulo(f, id);
    const pendiente = pasos.find(x => !visto(x.id));
    // Sin título todavía no se pregunta nada más
    const abierto = f.abierto || (pendiente && f.titulo.trim() ? pendiente.id : '');
    return { pasos, visto, abierto, listo: !pendiente };
  }

  /** Lo que no hace falta contestar. Con `siempre` se ve su valor; lo demás es un botón «+» hasta que tenga algo. */
  function extrasForm(f) {
    const cal = obtenerCalendario(f.calendario_id);
    const inv = f.invitados.trim();
    // Los invitados que se pusieron solos al elegir para quién no son un dato nuevo
    const deSiempre = { yo: perfilYo(), pareja: perfilPareja(), juntos: 'Mariana, Arturo' }[f.para] || 'Mariana, Arturo';
    const lugar = f.ubicacion.trim();
    return [
      { id: 'lugar', nombre: 'Lugar', valor: esLinkVideollamada(lugar) ? 'Videollamada' : lugar },
      { id: 'repetir', nombre: 'Repetir', valor: f.repeticion !== 'nunca' ? resumenRepeticion(f) : '' },
      { id: 'invitados', nombre: 'Invitados', valor: inv === deSiempre ? '' : inv },
      { id: 'notas', nombre: 'Notas', valor: f.notas.trim().split('\n')[0] },
      { id: 'calendario', nombre: 'Calendario', valor: cal.nombre, siempre: true },
      { id: 'aviso', nombre: 'Aviso', valor: D.textoAviso(f.avisos), siempre: true }
    ];
  }

  /** Dura más de un día (no cuenta la cena que termina a la 1 am). */
  function esDeVariosDiasForm(f) {
    const dias = D.diferenciaDias(f.inicio_fecha, f.fin_fecha);
    return f.tipo !== 'recordatorio' && Boolean(f.variosDias || dias > 1 || (dias === 1 && (f.todo_el_dia || f.fin_hora > f.inicio_hora)));
  }

  /** En un evento de un solo día, el fin sigue al inicio: antes que la hora de inicio es ya de madrugada. */
  function cuadrarFin(f) {
    f.fin_fecha = !f.todo_el_dia && f.fin_hora < f.inicio_hora ? D.sumarDias(f.inicio_fecha, 1) : f.inicio_fecha;
  }

  function textoDiaForm(f) {
    const t = textoFechaForm(f.inicio_fecha) + (esDeVariosDiasForm(f) && f.fin_fecha > f.inicio_fecha ? ` al ${fechaCorta(f.fin_fecha)}` : '');
    return t[0].toUpperCase() + t.slice(1);
  }

  function textoHoraForm(f) {
    if (f.todo_el_dia) return 'Todo el día';
    return D.textoHora(f.inicio_hora) + (f.tipo === 'recordatorio' ? '' : ` – ${D.textoHora(f.fin_hora)}`);
  }

  /** En un calendario compartido sin dueño (p. ej. «Viajes») lo dicen los invitados. */
  function textoPara(f) {
    const inv = f.invitados;
    const solo = PERSONAS.filter(p => inv.includes(p));
    const quien = f.para || (solo.length === 1 ? (solo[0] === perfilYo() ? 'yo' : 'pareja') : 'juntos');
    return { yo: 'Para mí', pareja: `Para ${perfilPareja()}`, juntos: 'Juntos' }[quien];
  }

  function textoDuracion(min) {
    const h = Math.floor(min / 60);
    return [h ? `${h} h` : '', min % 60 ? `${min % 60} min` : ''].filter(Boolean).join(' ');
  }

  /** Ya se contestó: se dobla en un renglón y se abre lo que sigue. */
  function pasoContestado(id) {
    const f = UI.form;
    if (id in { dia: 1, hora: 1, para: 1 }) f.vistos[id] = true;
    f.abierto = '';
    f.escribiendo = false;
    mostrarPaso();
  }

  /** Pinta y lleva la vista (y en computadora, el teclado) a la parte abierta. */
  function mostrarPaso() {
    const antes = document.activeElement;
    repintarPartesForm();
    const caja = document.querySelector('.paso.abierto');
    if (caja) caja.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    const campo = caja && caja.querySelector('.inline-input, .notes-textarea');
    if (campo) campo.focus({ preventScroll: true });
    else if (mqRaton.matches) {
      const sigue = caja ? caja.querySelector('[aria-checked="true"]:not([role="switch"]), #form-inicio-hora, select, button:not(.paso-cab)') : (document.querySelector('#form-seguir-btn:not([hidden])') || document.getElementById('btn-save-event'));
      if (sigue) sigue.focus({ preventScroll: true });
    } else if (antes && /^(INPUT|TEXTAREA)$/.test(antes.tagName)) antes.blur(); // el teclado deja libre la pantalla
  }

  /** Tarjeta de disponibilidad de los dos para el día elegido en el formulario. */
  function htmlDisponibilidadFormulario(f) {
    // Sin eventos capturados o en un día que ya pasó no hay nada útil que comparar
    if (f.tipo === 'recordatorio' || f.todo_el_dia || f.inicio_fecha < D.hoyYmd() || !hayPlanesCapturados()) return '';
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

    const quienes = seVeAgendaPareja() ? PERSONAS : [perfilYo()];
    const choca = quienes.filter(p => occ[p].some(([a, b]) => a < ini + dur && b > ini));
    // Empalme: solo con lo de quienes van a este evento
    const van = f.para === 'yo' ? [perfilYo()] : f.para === 'pareja' ? [perfilPareja()] : PERSONAS;
    const empalmes = empalmesDe(f.inicio_fecha, ini, ini + dur, van, f.id);
    const hoy = D.hoyYmd();
    const yaPaso = f.inicio_fecha < hoy || (f.inicio_fecha === hoy && ini < D.ahoraMinutos());
    const desdeSug = f.inicio_fecha === hoy ? Math.max(8 * 60, Math.ceil(D.ahoraMinutos() / 60) * 60) : 8 * 60;
    const sugerencias = [];
    const ocupados = {
      Arturo: van.includes('Arturo') ? occ.Arturo : [],
      Mariana: van.includes('Mariana') ? occ.Mariana : []
    };
    const disponibles = f.inicio_fecha >= hoy && van.every(p => quienes.includes(p)) && f.fin_fecha === f.inicio_fecha;
    if (disponibles) {
      huecosEn(ocupados, desdeSug, 23 * 60, dur).forEach(([a, b]) => {
        for (let m = Math.ceil(a / 30) * 30; m + dur <= b; m += 60) sugerencias.push(m);
      });
    }
    const franjas = [['Mañana', 0, 12], ['Tarde', 12, 18], ['Noche', 18, 24]];

    return `
      <div class="card-group avail-card">
        <div class="avail-head">
          <span>Disponibilidad · ${esc(fechaCorta(f.inicio_fecha))}</span>
          <span class="${empalmes.length || yaPaso ? 'avail-warn' : choca.length ? '' : 'avail-ok'}">${choca.length
            ? (choca.length === 2 ? 'Los dos tienen algo' : `${esc(choca[0])} tiene algo`)
            : yaPaso ? 'Esa hora ya pasó' : quienes.length > 1 ? 'Los dos libres' : 'Tienes libre'}</span>
        </div>
        ${empalmes.length ? `<p class="avail-empalme">Se empalma con ${esc(textoEmpalmes(empalmes))}</p>` : ''}
        ${quienes.map(carril).join('')}
        <div class="avail-scale tabular" aria-hidden="true">${[7, 12, 18, 24].map(h => `<span style="left:${pct(h * 60)}%">${D.textoHora(h * 60)}</span>`).join('')}</div>
        ${franjas.map(([nombre, desde, hasta]) => {
          const horas = sugerencias.filter(m => m >= desde * 60 && m < hasta * 60);
          if (!horas.length) return '';
          return `<div class="horas-sugeridas"><p class="section-caption">${nombre}</p>
            <div class="avail-sugs-scroll">${horas.map(m => `<button class="guest-pill tabular ${m === ini ? 'active' : ''}" data-action="form-pick-slot" data-min="${m}">${D.textoHora(m)}</button>`).join('')}</div>
          </div>`;
        }).join('')}
      </div>`;
  }

  /** Eventos con hora de esas personas que se cruzan con un horario (minutos de `fecha`). */
  function empalmesDe(fecha, ini, fin, personas, excluirId) {
    return expandirVista(null, fecha, fecha).filter(it => {
      if (it.eventoId === excluirId || it.todoElDia || it.tipo === 'recordatorio' || !cuentaComoPlan(it)) return false;
      const d = duenoInstancia(it);
      return (d === 'ambos' || personas.indexOf(d) >= 0) && it.iniMinDia < fin && Math.max(it.finMinDia, it.iniMinDia + 15) > ini;
    });
  }

  function textoEmpalmes(lista) {
    const uno = it => `«${it.titulo}» (${D.textoHora(it.iniMinDia)})`;
    return lista.length > 2 ? `${uno(lista[0])} y ${lista.length - 1} más` : lista.map(uno).join(' y ');
  }

  function htmlParaQuien(f) {
    return `
          <div class="para-grid" role="radiogroup" aria-label="Para quién es">
            ${[
              ['yo', 'Para mí', htmlAvatar(perfilYo(), 24), colorPersona(perfilYo())],
              ['pareja', `Para ${perfilPareja()}`, htmlAvatar(perfilPareja(), 24), colorPersona(perfilPareja())],
              ['juntos', 'Juntos', htmlAvatar('ambos', 24), colorJuntos()]
            ].filter(([k]) => k !== 'pareja' || seVeAgendaPareja()).map(([k, lbl, av, col]) => `
              <button type="button" class="para-btn ${f.para === k ? 'active' : ''}" style="--cal:${col}" role="radio" aria-checked="${f.para === k}" data-action="form-set-para" data-val="${k}">
                ${av}<span>${esc(lbl)}</span>
              </button>`).join('')}
          </div>`;
  }

  /** Los próximos 7 días a un toque; cualquier otra fecha, en el renglón de abajo. */
  function htmlDia(f) {
    const hoy = D.hoyYmd();
    const varios = esDeVariosDiasForm(f);
    const botones = Array.from({ length: 7 }, (_, i) => D.sumarDias(hoy, i)).map(dia => {
      const d = D.parseYmd(dia);
      const on = dia === f.inicio_fecha;
      return `<button type="button" class="dia-btn ${on ? 'on' : ''}" role="radio" aria-checked="${on}" aria-label="${esc(textoFechaForm(dia))}" data-action="form-dia" data-date="${dia}"><small>${dia === hoy ? 'Hoy' : D.DIAS_CORTOS[D.indiceLunes(d)]}</small><b class="tabular">${d.getDate()}</b></button>`;
    });
    const fecha = (id, valor, min, voz) => `
            <label class="dt-chip tabular">
              <span>${esc(D.formatearFechaCortaChip(valor))}</span>
              <input type="date" id="${id}" value="${esc(valor)}" ${min ? `min="${esc(min)}"` : ''} aria-label="${voz}">
            </label>`;
    return `
      ${f.duplicado ? `
        <div class="dup-fechas" role="group" aria-label="Mover la copia">
          ${[['Mañana', 1, 'd'], ['+1 semana', 7, 'd'], ['+1 mes', 1, 'm']].map(([txt, n, u]) =>
            `<button type="button" class="guest-pill" data-action="form-dup-fecha" data-n="${n}" data-u="${u}">${txt}</button>`).join('')}
        </div>` : ''}
      <div class="atajos-fecha">
        ${[['Hoy', 0], ['Mañana', 1], ['Fin de semana', Math.max(0, 5 - D.indiceLunes(hoy))], ['Próxima semana', 7 - D.indiceLunes(hoy)]].map(([texto, dias]) =>
          `<button class="guest-pill" data-action="form-dia" data-date="${D.sumarDias(hoy, dias)}">${texto}</button>`).join('')}
      </div>
      <div class="dias-fila" role="radiogroup" aria-label="Próximos días">${botones.join('')}</div>
      <div class="card-row">
        <span class="card-row-label">${varios ? 'Empieza' : 'Otra fecha'}</span>
        <div class="dt-chips">${fecha('form-inicio-fecha', f.inicio_fecha, '', varios ? 'Primer día' : 'Fecha')}</div>
      </div>
      ${f.tipo === 'recordatorio' ? '' : varios ? `
        <div class="card-row">
          <span class="card-row-label">Termina</span>
          <div class="dt-chips">${fecha('form-fin-fecha', f.fin_fecha, f.inicio_fecha, 'Último día')}
            <button type="button" class="pill-btn round" data-action="form-varios-dias" aria-label="Que sea de un solo día">${ICONOS.close}</button>
          </div>
        </div>` : '<button type="button" class="otro-agregar" data-action="form-varios-dias">+ Dura varios días</button>'}`;
  }

  function htmlHora(f) {
    const esRec = f.tipo === 'recordatorio';
    const varios = esDeVariosDiasForm(f);
    const dur = duracionMin(f);
    const hora = (id, valor, voz) => `
          <label class="dt-chip tabular">
            <span>${D.textoHora(valor)}</span>
            <input type="time" id="${id}" value="${esc(valor)}" step="300" aria-label="${voz}">
          </label>`;
    return `
      <div class="card-row">
        <span class="card-row-label">Todo el día</span>
        <button type="button" class="ios-switch ${f.todo_el_dia ? 'on' : ''}" role="switch" aria-label="Todo el día" aria-checked="${f.todo_el_dia}" data-action="form-toggle-allday">
          <span class="ios-switch-knob"></span>
        </button>
      </div>
      ${f.todo_el_dia ? '' : `
        <div class="card-row">
          <span class="card-row-label">${esRec ? 'Hora' : 'De'}</span>
          <div class="dt-chips">${hora('form-inicio-hora', f.inicio_hora, esRec ? 'Hora' : 'Hora de inicio')}
            ${esRec ? '' : `<span class="paso-a">a</span>${hora('form-fin-hora', f.fin_hora, 'Hora de fin')}`}
          </div>
        </div>
        ${esRec || varios ? '' : `
          <div class="card-row paso-dura" role="radiogroup" aria-label="Cuánto dura">
            ${[30, 60, 90, 120, 180].map(m => `<button type="button" class="guest-pill tabular ${m === dur ? 'active' : ''}" role="radio" aria-checked="${m === dur}" data-action="form-dura" data-min="${m}">${m === 90 ? '1½ h' : textoDuracion(m)}</button>`).join('')}
          </div>`}`}`;
  }

  /** Las opciones del selector, separadas por persona. */
  const htmlOpcionesCalendario = () => gruposCalendarios(Store.calendariosActivos()).map(g =>
    `<optgroup label="${esc(g.titulo)}">${g.cals.map(c => `<option value="${esc(c.id)}">${esc(c.nombre)}${Store.esPrivadoMio(c.id) ? ' (solo tú)' : ''}</option>`).join('')}</optgroup>`).join('');

  function htmlPresetInvitados(f) {
    const inv = f.invitados.trim();
    const ambos = inv.includes('Mariana') && inv.includes('Arturo');
    return [['Mariana, Arturo', 'Mariana y Arturo', ambos], ['Arturo', 'Solo Arturo', inv === 'Arturo'], ['Mariana', 'Solo Mariana', inv === 'Mariana'], ['', 'Sin invitados', !inv]].map(([v, txt, on]) =>
      `<button type="button" class="guest-pill ${on ? 'active' : ''}" aria-pressed="${on}" data-action="form-guest-preset" data-val="${v}">${txt}</button>`).join('');
  }

  const opciones = (lista, elegida) => lista.map(([k, lbl]) =>
    `<option value="${esc(k)}" ${String(elegida) === String(k) ? 'selected' : ''}>${esc(lbl)}</option>`).join('');

  const htmlSelect = (id, etiqueta, lista, elegida) => `
    <div class="row-select-wrap">
      <select id="${id}" aria-label="${esc(etiqueta)}">${opciones(lista, elegida)}</select>
      ${ICONOS.chevRight}
    </div>`;

  /** «El día 14», «El segundo lunes»… según la fecha de inicio. Cada opción es [valor, texto]. */
  function opcionesDelMes(f, r) {
    const d = D.parseYmd(f.inicio_fecha);
    const dia = D.indiceLunes(d);
    const n = Math.ceil(d.getDate() / 7);
    const mes = r.freq === 'A' ? ` de ${D.MESES[d.getMonth()].toLowerCase()}` : '';
    const mayus = s => s[0].toUpperCase() + s.slice(1);
    const lista = [['dia', `El ${r.freq === 'A' ? '' : 'día '}${d.getDate()}${mes}`]];
    if (n <= 4) lista.push([`pos:${n}`, mayus(D.textoPosicion(n, dia)) + mes]);
    if (d.getDate() > D.diasEnMes(d.getFullYear(), d.getMonth()) - 7) lista.push(['pos:-1', mayus(D.textoPosicion(-1, dia)) + mes]);
    if (r.freq === 'M') lista.push(['ultimo', 'El último día']);
    const elegida = r.pos ? `pos:${r.pos}` : r.diasMes ? (r.diasMes.length === 1 && r.diasMes[0] === -1 ? 'ultimo' : 'varios') : 'dia';
    if (elegida === 'varios') lista.push(['varios', `Los días ${r.diasMes.map(x => (x < 0 ? 'último' : x)).join(' y ')}`]);
    return { lista, elegida };
  }

  function htmlRepetir(f) {
    const r = D.leerRegla(f.repeticion);
    const corto = D.nombreRegla(r);
    const medida = Boolean(r) && (f.repMedida || !corto);
    const dias = r && r.freq === 'W' ? (r.dias || [D.indiceLunes(D.parseYmd(f.inicio_fecha))]) : [];
    const mes = medida && (r.freq === 'M' || r.freq === 'A') ? opcionesDelMes(f, r) : null;
    return `
      <div class="card-row">
        <span class="card-row-label">Cada cuánto</span>
        ${htmlSelect('form-repeticion', 'Repetir', ['nunca', 'diario', 'laboral', 'semanal', 'quincenal', 'quincena_mes', 'mensual', 'anual']
          .map(k => [k, D.textoRepeticion(k)]).concat([['medida', 'A la medida']]), medida ? 'medida' : corto)}
      </div>
      ${medida ? `
        <div class="card-row">
          <label class="card-row-label" for="form-rep-cada">Cada</label>
          <div class="rep-cada">
            <input type="number" id="form-rep-cada" class="rep-num tabular" inputmode="numeric" min="1" max="99" value="${r.cada}">
            ${htmlSelect('form-rep-unidad', 'Unidad', [['D', 'días'], ['W', 'semanas'], ['M', 'meses'], ['A', 'años']], r.freq)}
          </div>
        </div>` : ''}
      ${medida && r.freq === 'W' ? `
        <div class="card-row rep-dias" role="group" aria-label="Días de la semana">
          ${D.DIAS_LARGOS.map((n, i) => `<button type="button" class="rep-dia ${dias.indexOf(i) >= 0 ? 'on' : ''}" aria-pressed="${dias.indexOf(i) >= 0}" aria-label="${n}" data-action="form-rep-dia" data-d="${i}">${n === 'Miércoles' ? 'Mi' : n[0]}</button>`).join('')}
        </div>` : ''}
      ${mes ? `
        <div class="card-row">
          <span class="card-row-label">Cuándo</span>
          ${htmlSelect('form-rep-mes', 'Qué día', mes.lista, mes.elegida)}
        </div>` : ''}
      ${r ? `
        <div class="card-row">
          <span class="card-row-label">Termina</span>
          <div class="rep-fin">
            ${htmlSelect('form-rep-fin', 'Cuándo termina', [['nunca', 'Nunca'], ['fecha', 'En una fecha'], ['veces', 'Tras varias veces']], r.hasta ? 'fecha' : r.veces ? 'veces' : 'nunca')}
            ${r.hasta ? `
              <label class="dt-chip tabular">
                <span>${esc(D.formatearFechaCortaChip(r.hasta).split(', ')[1])}</span>
                <input type="date" id="form-rep-hasta" aria-label="Última fecha" value="${esc(r.hasta)}" min="${esc(f.inicio_fecha)}">
              </label>` : ''}
            ${!r.hasta && r.veces ? `<input type="number" id="form-rep-veces" class="rep-num tabular" aria-label="Número de veces" inputmode="numeric" min="1" max="999" value="${r.veces}">` : ''}
          </div>
        </div>` : ''}
      <p class="rep-resumen" id="form-rep-resumen" aria-live="polite" ${medida || (r && (r.hasta || r.veces)) ? '' : 'hidden'}>${esc(resumenRepeticion(f))}</p>`;
  }

  function resumenRepeticion(f) {
    const primera = D.siguienteOcurrencia(f, f.inicio_fecha);
    if (!primera) return 'Termina antes de empezar: no queda ninguna fecha.';
    return D.textoRepeticion(f.repeticion) + (primera !== f.inicio_fecha ? `. Empieza el ${fechaCorta(primera)}` : '');
  }

  /** Cambia partes de la regla del borrador. Un valor undefined quita esa parte. */
  function cambiarRegla(cambios) {
    const f = UI.form;
    f.repeticion = D.escribirRegla(Object.assign({ freq: 'W', cada: 1 }, D.leerRegla(f.repeticion), cambios));
  }

  /** Al cambiar la fecha de inicio, «el segundo lunes» o los días elegidos siguen a la fecha nueva. */
  function ajustarReglaAFecha(f, antes) {
    const r = D.leerRegla(f.repeticion);
    if (!r || antes === f.inicio_fecha) return;
    const d = D.parseYmd(f.inicio_fecha);
    const dia = D.indiceLunes(d);
    if (r.pos) {
      const n = Math.ceil(d.getDate() / 7);
      const esUltimo = d.getDate() > D.diasEnMes(d.getFullYear(), d.getMonth()) - 7;
      cambiarRegla({ dias: [dia], pos: n > 4 || (r.pos < 0 && esUltimo) ? -1 : n });
    } else if (r.freq === 'W' && r.dias && D.nombreRegla(r) !== 'laboral') {
      const viejo = D.indiceLunes(D.parseYmd(antes));
      if ((f.occ || r.dias.length === 1) && r.dias.indexOf(viejo) >= 0 && r.dias.indexOf(dia) < 0) {
        cambiarRegla({ dias: r.dias.filter(x => x !== viejo).concat(dia).sort((a, b) => a - b) });
      }
    }
  }

  const avisoDeCalendario = calId => (Store.P.avisosCal || {})[calId] || '15';

  /** Un evento nuevo toma el aviso de su calendario, salvo que ya se haya elegido otro. */
  function ponerAvisoDeCalendario(f) {
    if (f.esNuevo && !f.avisoElegido) f.avisos = avisoDeCalendario(f.calendario_id);
  }

  function htmlAvisos(f) {
    const lista = D.listaAvisos(f.avisos);
    // Un aviso que vino de un archivo puede no estar entre las opciones
    const con = (min, quitar) => {
      const ops = D.OPCIONES_AVISO.filter(o => Number(o[0]) !== quitar);
      return min == null || ops.some(o => Number(o[0]) === min) ? ops : ops.concat([[String(min), D.textoMinutosAviso(min)]]);
    };
    return `
      <div class="card-row">
        <span class="card-row-label">Aviso</span>
        ${htmlSelect('form-aviso-1', 'Aviso', [['sin', 'Sin aviso']].concat(con(lista[0])), lista.length ? lista[0] : 'sin')}
      </div>
      ${lista.length ? `
        <div class="card-row">
          <span class="card-row-label">Segundo aviso</span>
          ${htmlSelect('form-aviso-2', 'Segundo aviso', [['sin', 'Ninguno']].concat(con(lista[1], lista[0])), lista.length > 1 ? lista[1] : 'sin')}
        </div>` : ''}`;
  }

  function htmlEnviarPropuesta(f) {
    if (f.tipo === 'recordatorio' || !((f.para === 'pareja' || f.para === 'juntos') && (f.esNuevo || f.reproponer))) return '';
    return `
        <div class="card-group">
          <div class="card-row">
            <div>
              <p style="margin:0;font-size:15px">${f.reproponer ? 'Proponer otra fecha' : 'Enviar como propuesta'}</p>
              <p style="margin:2px 0 0;font-size:12px;color:var(--muted)">Le llega a ${esc(perfilPareja())} en Propuestas para aceptar o cambiar</p>
            </div>
            <button type="button" class="ios-switch ${f.enviarPropuesta ? 'on' : ''}" role="switch" aria-checked="${f.enviarPropuesta}" aria-label="Enviar como propuesta" data-action="form-toggle-proposal">
              <span class="ios-switch-knob"></span>
            </button>
          </div>
          ${f.enviarPropuesta ? htmlOtrosHorarios(f) : ''}
        </div>`;
  }

  /** Hasta 2 horarios más para que la otra persona elija. */
  function htmlOtrosHorarios(f) {
    if (f.repeticion !== 'nunca') return '';
    if (!admiteHorarios(f)) {
      return '<p class="otros-nota">Para mandar hasta 3 horarios, primero actualiza el Apps Script de la hoja.</p>';
    }
    const dur = f.todo_el_dia ? 0 : duracionMin(f);
    return `
      ${f.horarios.map((o, i) => {
        const ini = D.hmAMinutos(o.hora);
        const choques = f.todo_el_dia ? [] : empalmesDe(o.fecha, ini, ini + dur, PERSONAS, f.id);
        return `
          <div class="card-row otro-horario">
            <span class="card-row-label">Opción ${i + 2}</span>
            <div class="dt-chips tabular">
              <label class="dt-chip"><span>${esc(D.formatearFechaCortaChip(o.fecha))}</span><input type="date" id="form-alt-fecha-${i}" value="${esc(o.fecha)}" min="${D.hoyYmd()}" aria-label="Fecha de la opción ${i + 2}"></label>
              ${f.todo_el_dia ? '' : `<label class="dt-chip accent"><span>${D.textoHora(o.hora)}</span><input type="time" id="form-alt-hora-${i}" value="${esc(o.hora)}" step="300" aria-label="Hora de la opción ${i + 2}"></label>`}
              <button type="button" class="pill-btn round" data-action="form-quitar-horario" data-i="${i}" aria-label="Quitar la opción ${i + 2}">${ICONOS.close}</button>
            </div>
            ${choques.length ? `<p class="otros-nota warn">Se empalma con ${esc(textoEmpalmes(choques))}</p>` : ''}
          </div>`;
      }).join('')}
      ${f.horarios.length < 2 ? `<button type="button" class="otro-agregar" data-action="form-otro-horario">+ Agregar otro horario</button>` : ''}`;
  }

  /** El siguiente día en que los dos pueden a la misma hora. */
  function sugerirOtroHorario(f) {
    const usadas = [f.inicio_fecha].concat(f.horarios.map(o => o.fecha));
    const hoy = D.hoyYmd();
    const ultima = usadas.slice().sort().pop();
    const desde = ultima < hoy ? hoy : ultima;
    const ini = D.hmAMinutos(f.inicio_hora);
    for (let i = 1; i <= 21; i++) {
      const fecha = D.sumarDias(desde, i);
      const ocupado = f.todo_el_dia
        ? expandirVista(null, fecha, fecha).some(cuentaComoPlan)
        : empalmesDe(fecha, ini, ini + duracionMin(f), PERSONAS, f.id).length;
      if (!ocupado) return { fecha, hora: f.inicio_hora };
    }
    return { fecha: D.sumarDias(desde, 1), hora: f.inicio_hora };
  }

  function htmlMonto(f) {
    if (f.calendario_id !== 'finanzas' && !f.monto) return '';
    const espera = Store.S.conn.url && Store.S.servidorV6 === false && !Store.esPrivadoMio(f.calendario_id);
    return `
      <div class="card-group">
        <label class="card-row">
          <span class="card-row-label">Monto</span>
          <span class="monto-campo tabular"><span aria-hidden="true">$</span><input type="text" inputmode="decimal" class="inline-input" id="form-monto-input" placeholder="Opcional" value="${esc(f.monto)}" maxlength="14" autocomplete="off"></span>
        </label>
        ${espera ? '<p class="otros-nota">Se guarda en este iPhone. Subirá a la hoja cuando actualices Apps Script.</p>' : ''}
      </div>`;
  }

  let formPintado = null;              // el formulario que está dibujado en la hoja
  function pintarSheetFormulario(header, body) {
    const f = UI.form;
    if (formPintado === f && body.querySelector('.form-pasos')) {
      repintarPartesForm();
      return;
    }
    formPintado = f;
    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cancelar</button>
      <h2 class="sheet-header-title" id="sheet-title"></h2>
      <button type="button" class="sheet-btn-primary" id="btn-save-event" data-action="save-form">Guardar</button>
    `;

    const paso = (id, cuerpo) => `
        <section class="paso" id="paso-${id}" hidden>
          <button type="button" class="paso-cab" id="paso-cab-${id}" data-action="form-abrir" data-paso="${id}" aria-controls="paso-cuerpo-${id}"></button>
          <div class="paso-cuerpo" id="paso-cuerpo-${id}">${cuerpo}</div>
        </section>`;
    body.innerHTML = `
      <div id="form-seguir"></div>
      <div class="form-segmented" id="form-tipo" role="radiogroup" aria-label="Tipo"></div>
      <div>
        <label class="section-caption" id="form-titulo-lbl" for="form-titulo-input" style="display:block"></label>
        <div class="card-group">
          <input type="text" class="title-input" id="form-titulo-input" maxlength="140" autocomplete="off">
        </div>
        <div id="form-leido" aria-live="polite"></div>
      </div>
      <div class="form-pasos">
        ${paso('dia', '<div id="form-dia"></div>')}
        ${paso('hora', '<div id="form-hora"></div><div id="form-disponibilidad"></div>')}
        ${paso('para', '<div id="form-para"></div>')}
        <p class="form-faltan" id="form-faltan"></p>
        <div id="form-propuesta"></div>
        <div id="form-monto"></div>
        ${paso('lugar', '<input type="text" class="inline-input" id="form-ubicacion" aria-label="Lugar" placeholder="Dirección o link de videollamada" autocomplete="off" enterkeyhint="done">')}
        ${paso('repetir', '<div id="form-repetir"></div>')}
        ${paso('invitados', '<input type="text" class="inline-input" id="form-invitados" aria-label="Invitados" placeholder="Nombres" autocomplete="off" enterkeyhint="done"><div class="guest-chips-row" id="form-preset"></div>')}
        ${paso('notas', '<textarea class="notes-textarea" id="form-notas" aria-label="Notas" placeholder="Detalles…"></textarea>')}
        ${paso('calendario', `<div class="row-select-wrap paso-select"><select id="form-calendario" aria-label="Calendario"></select>${ICONOS.chevRight}</div>`)}
        ${paso('aviso', '<div id="form-avisos"></div>')}
        <div class="form-agregar" id="form-agregar" role="group" aria-label="Agregar"></div>
      </div>
      <button type="button" class="btn-block primary-white paso-seguir" id="form-seguir-btn" data-action="form-siguiente"></button>
    `;
    repintarPartesForm();
  }

  /** Cambia el inicio y recorre el fin para que el evento conserve su duración. */
  function moverInicioForm(fecha, hora) {
    const f = UI.form;
    if (f.todo_el_dia) {
      f.fin_fecha = D.sumarDias(fecha, Math.max(0, D.diferenciaDias(f.inicio_fecha, f.fin_fecha)));
      f.inicio_fecha = fecha;
      f.inicio_hora = hora;
    } else {
      Object.assign(f, horarioDesplazado(Object.assign({}, f, { tipo: 'evento' }),
        D.diferenciaDias(f.inicio_fecha, fecha) * 1440 + D.hmAMinutos(hora) - D.hmAMinutos(f.inicio_hora)));
    }
  }

  /** Duración en minutos de un evento con hora; 1 hora si no tiene un final válido. */
  function duracionMin(e) {
    const dias = Math.max(0, D.diferenciaDias(e.inicio_fecha, e.fin_fecha || e.inicio_fecha));
    let dur = dias * 1440 + D.hmAMinutos(e.fin_hora) - D.hmAMinutos(e.inicio_hora);
    // 23:59 es «hasta el final del día»: cuenta como la hora completa
    if (e.fin_hora === '23:59') dur += 1;
    return dur > 0 ? dur : 60;
  }

  /** Fechas y horas de un evento recorrido `delta` minutos, con la misma duración. */
  function horarioDesplazado(e, delta) {
    const desde = D.hmAMinutos(e.inicio_hora) + delta;
    const hasta = desde + (e.tipo === 'recordatorio' ? 0 : duracionMin(e));
    const resto = m => ((m % 1440) + 1440) % 1440;
    return {
      inicio_fecha: D.sumarDias(e.inicio_fecha, Math.floor(desde / 1440)),
      inicio_hora: D.minutosAHm(resto(desde)),
      fin_fecha: D.sumarDias(e.inicio_fecha, Math.floor(hasta / 1440)),
      fin_hora: D.minutosAHm(resto(hasta))
    };
  }

  function sincronizarCamposFormEnMemoria() {
    if (!UI.form) return;
    const t = document.getElementById('form-titulo-input');
    const u = document.getElementById('form-ubicacion');
    const inv = document.getElementById('form-invitados');
    const n = document.getElementById('form-notas');
    const cal = document.getElementById('form-calendario');

    if (t) UI.form.titulo = t.value;
    if (u) UI.form.ubicacion = u.value;
    if (inv) UI.form.invitados = inv.value;
    if (n) UI.form.notas = n.value;
    const m = document.getElementById('form-monto-input');
    if (m) UI.form.monto = m.value;
    if (cal && cal.value) UI.form.calendario_id = cal.value;
  }

  async function guardarFormularioActual() {
    sincronizarCamposFormEnMemoria();
    const f = UI.form;
    if (!f) return;
    const titulo = String(f.entendido ? f.entendido.titulo : f.titulo || '').trim();
    if (!titulo) {
      mostrarToast(f.entendido ? 'Falta el nombre del evento' : 'Escribe un título para guardar');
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

    if (String(f.monto || '').trim() && !Store.normalizarMonto(f.monto)) {
      mostrarToast('Escribe el monto con números, por ejemplo 850.50');
      const m = document.getElementById('form-monto-input');
      if (m) m.focus();
      return;
    }

    // Si el calendario estaba oculto, mostrarlo para que el usuario vea lo que acaba de crear
    const vis = Store.calendariosVisiblesSet();
    if (!vis.has(f.calendario_id)) {
      Store.toggleCalendarioVisible(f.calendario_id);
    }

    const datos = datosDeFormulario(f);
    if (!f.esNuevo && f.original === JSON.stringify(datos)) {
      cerrarSheet();
      return;
    }
    const original = f.esNuevo ? null : Store.S.eventos.find(x => x.id === f.id);
    const junta = original ? await juntarConPareja(f, datos, original) : null;
    if (original && !junta) return;
    if (junta && !junta.campos.length) {
      f.cerrado = true;
      cerrarSheet();
      if (junta.otro) mostrarToast(`Quedó como lo dejó ${enFrase(junta.otro)}`);
      return;
    }
    // De un evento que ya existía se guarda solo lo que se cambió aquí
    const mios = () => (junta ? Object.fromEntries(junta.campos.map(k => [k, datos[k]])) : datos);
    // En una serie con final puede no quedar ninguna fecha
    if (!D.siguienteOcurrencia(datos, datos.inicio_fecha)) {
      mostrarToast('La repetición termina antes de empezar. Cambia cuándo termina.');
      return;
    }

    let guardado;
    let deshacer;
    if (f.occ && original && D.esSerieEvento(original)) {
      const primera = esPrimeraFecha(original, f.occ);
      const alcances = ['solo', 'siguientes', 'todos'].filter(x =>
        x === 'solo' ? datos.repeticion === original.repeticion
          : x === 'siguientes' ? !primera
            : primera || datos.inicio_fecha === f.occ);
      const alcance = junta.soloFecha ? 'solo' : alcances.length < 2 ? alcances[0] : await elegirAlcance(alcances, 'Guardar cambios',
        `«${original.titulo}» se repite. Elige qué fechas cambian.`, false);
      if (!alcance) return;
      const r = Store.guardarEnSerie(f.id, alcance, f.occ, mios());
      guardado = alcance === 'todos' ? Object.assign({}, r.evento, { inicio_fecha: datos.inicio_fecha }) : r.evento;
      deshacer = r.deshacer;
    } else {
      const antes = original && Object.assign({}, original);
      Store.empezarEnPrimeraFecha(datos);
      guardado = Store.guardarEvento(Object.assign({ id: f.esNuevo ? Store.uid('ev_') : f.id }, mios()), f.esNuevo);
      const despues = Object.assign({}, guardado);
      deshacer = () => (antes ? Store.deshacerGuardado(antes, despues) : Store.eliminarEvento(guardado.id, 'todos'));
    }

    UI.fechaSel = guardado.inicio_fecha;
    const dObj = D.parseYmd(UI.fechaSel);
    UI.anio = dObj.getFullYear();
    UI.mes = dObj.getMonth();

    f.cerrado = true;
    cerrarSheet();
    renderTodo(false);
    AG.mov.guardado(guardado.id, guardado.inicio_fecha);
    const cuando = textoCuando({ fecha: guardado.inicio_fecha, todoElDia: guardado.todo_el_dia, iniMinDia: D.hmAMinutos(guardado.inicio_hora) });
    const texto = f.esNuevo
      ? (f.enviarPropuesta ? `Propuesta enviada: ${cuando}` : `Guardado: ${cuando}`)
      : f.enviarPropuesta ? `Propuesta enviada a ${perfilPareja()}`
      : junta && junta.otro ? `Guardado, junto con lo que cambió ${enFrase(junta.otro)}` : 'Cambios guardados';
    mostrarToast(texto, {
      texto: 'Deshacer',
      alTocar: () => {
        deshacer();
        renderTodo(false);
        mostrarToast(f.esNuevo ? 'Evento eliminado' : 'Listo, quedó como estaba');
      }
    });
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

    if (UI.sheet.rapido && !esAuto && !bloqueado) {
      header.innerHTML = `<h2 class="sheet-header-title" id="sheet-title">${esc(inst.titulo)}</h2>
        <button class="sheet-btn-primary" data-action="close-sheet">Cerrar</button>`;
      const opciones = [
        ['edit-from-detail', 'Editar'], ['duplicate-event', 'Duplicar'],
        ['move-date', 'Mover a otra fecha'], ['quick-complete', inst.completado ? 'Marcar como pendiente' : 'Marcar como realizado'],
        ['share-event', 'Compartir'], ['delete-event', 'Eliminar']
      ];
      body.innerHTML = `<div><p class="priv-sub">${esc(textoCuando(inst))} · ${esc(cal.nombre)}</p>
        ${opciones.map(([accion, titulo]) => `<button class="fila-opcion" data-action="${accion}" data-event-id="${esc(eventoId)}" data-occ="${inst.fechaOcurrencia}">${titulo}</button>`).join('')}</div>`;
      return;
    }

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">${inst.tipo === 'recordatorio' ? 'Recordatorio' : 'Detalle'}</h2>
      ${!esAuto && !bloqueado
        ? `<button type="button" class="sheet-btn-primary" data-action="edit-from-detail" data-event-id="${esc(inst.eventoId)}" data-occ="${inst.fechaOcurrencia}">Editar</button>`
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
        ${esPrivado ? `<p class="private-note">${ICONOS.lock}<span>${bloqueado ? 'Todavía usa frase: escríbela en Ajustes para leerlo.' : `Solo tú lo ves: a ${esc(perfilPareja())} no le aparece.`}</span></p>` : ''}
        ${!esAuto && duenoInstancia(inst) === 'ambos' ? `
          <div class="who-row">
            ${PERSONAS.map(p => `<span class="who-chip">${htmlAvatar(p, 26)}<span><b>${esc(p)}</b><small>${esc(estadoPersonaEnEvento(inst, p))}</small></span></span>`).join('')}
          </div>` : ''}
      </div>

      ${!esAuto ? htmlBloquePropuesta(inst) : ''}
      ${!esAuto && !esPrivado && duenoInstancia(inst) === 'ambos' && inst.tipo !== 'recordatorio' && !inst.todoElDiaEvento ? htmlBloqueLlegada(inst) : ''}
      ${!esAuto && !esPrivado ? htmlBloqueComentarios(inst) : ''}

      <div class="card-group">
        ${Number(inst.origen && inst.origen.monto) ? `
          <div class="card-row">
            <span class="card-row-label">${ICONOS.card}<span>Monto</span></span>
            <b class="tabular">${textoMonto(inst.origen.monto)}</b>
          </div>
        ` : ''}
        ${inst.ubicacion ? `
          <div class="card-row">
            <span class="card-row-label">${esVideo ? ICONOS.video : ICONOS.pin}<span>${esc(textoLugar(inst.ubicacion))}</span></span>
            <a href="${esc(linkUbicacion)}" target="_blank" rel="noopener noreferrer" class="text-btn" style="display:flex;align-items:center;text-decoration:none;flex-shrink:0;">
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
        <button type="button" class="btn-block ${!inst.completado && (inst.tipo === 'recordatorio' || inst.calendarioId === 'finanzas') ? 'primary-white' : ''}" data-action="toggle-complete-detail" data-event-id="${esc(inst.eventoId)}" data-date="${inst.fecha}" data-occ="${inst.fechaOcurrencia}">
          ${ICONOS.check}
          <span>${inst.completado ? 'Marcar como pendiente' : inst.calendarioId === 'finanzas' ? 'Marcar pago realizado' : 'Marcar como completado'}</span>
        </button>

        <div class="${bloqueado ? '' : 'btn-row-2'}">
        ${!bloqueado ? `<button type="button" class="btn-block" data-action="duplicate-event" data-event-id="${esc(inst.eventoId)}" data-occ="${inst.fechaOcurrencia}">${ICONOS.copy}<span>Duplicar</span></button>` : ''}
        <button type="button" class="btn-block danger" data-action="delete-event" data-event-id="${esc(inst.eventoId)}" data-occ="${inst.fechaOcurrencia}">
          ${ICONOS.trash}
          <span>Eliminar</span>
        </button>
        </div>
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
    // Quien propone es siempre el otro: el evento pudo crearlo quien ahora recibe la contrapropuesta
    const autor = para === perfilYo() ? perfilPareja() : perfilYo();
    if (prop === 'pendiente' && para === perfilYo()) {
      return `
        <div class="proposal-card" style="--cal:${colorJuntos()}">
          <p class="proposal-from">${htmlAvatar(autor === 'Mariana' || autor === 'Arturo' ? autor : perfilPareja(), 26)}<span><b>${esc(autor)}</b> te propone este plan</span></p>
          ${htmlOpcionesPropuesta(inst.origen, true) || htmlConflictos(inst)}
          <div class="proposal-actions">
            <button type="button" class="btn-block accept" data-action="proposal-accept" data-event-id="${esc(inst.eventoId)}">Aceptar plan</button>
            <button type="button" class="btn-block" data-action="proposal-reschedule" data-event-id="${esc(inst.eventoId)}">Otra fecha</button>
            <button type="button" class="btn-block icon-only" data-action="proposal-reject" data-event-id="${esc(inst.eventoId)}" aria-label="Rechazar">${ICONOS.close}</button>
          </div>
        </div>`;
    }
    const texto = prop === 'pendiente'
      ? `Esperando la respuesta de ${para}`
      : prop === 'aceptada' ? `${para} aceptó el plan` : `${para} no puede · la propuesta quedó rechazada`;
    return `<div class="proposal-status ${prop}" style="--cal:${colorJuntos()}">${ICONOS.heart.replace('<svg ', '<svg width="16" height="16" ')}<span>${esc(texto)}</span></div>${prop === 'pendiente' ? htmlOpcionesPropuesta(inst.origen, false) : ''}`;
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
      const salida = inst.iniMinDia != null ? D.textoHora(Math.max(0, inst.iniMinDia - 45)) : '';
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

  function textoFechaNota(iso) {
    const d = new Date(iso);
    if (isNaN(d)) return '';
    return `${d.getDate()} ${D.MESES_CORTOS[d.getMonth()].toLowerCase()}, ${D.textoHora(d.getHours() * 60 + d.getMinutes())}`;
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
                <small>${esc(c.autor)}${c.en ? ' · ' + esc(textoFechaNota(c.en)) : ''}</small>
              </div>`).join('')}
          </div>` : ''}
        <div class="note-compose">
          <label class="visually-hidden" for="note-input">Escribir nota a ${esc(perfilPareja())}</label>
          <input type="text" id="note-input" class="inline-input" maxlength="500" placeholder="Escribe a ${esc(perfilPareja())}…" value="${esc(UI.comentarioBorrador)}" autocomplete="off" data-event-id="${esc(inst.eventoId)}">
          <button type="button" class="note-send" style="--cal:${colorJuntos()}" data-action="send-comment" data-event-id="${esc(inst.eventoId)}" aria-label="Enviar nota">${ICONOS.send}</button>
        </div>
      </section>`;
  }

  /** De quién es un calendario y quién lo ve. `id` vacío: uno nuevo. */
  function htmlDuenoCal({ id, dueno, solo }) {
    if (id === 'festivos_mx' || id === 'novios') return `<p class="priv-sub">Es de los dos: siempre lo ven Arturo y Mariana.</p>`;
    // Con frase todavía: primero se quita desde la tarjeta de arriba
    if (id && Store.esCifradoMio(id)) return '';
    const personal = id === 'arturo' || id === 'mariana';
    const pareja = perfilPareja();
    const nota = dueno === pareja ? `Lo ven los dos. Solo ${pareja}, en su teléfono, puede dejarlo para sí.`
      : dueno && solo ? (personal ? `A ${pareja} no le aparecerá tu calendario, ni sabrá cuándo están libres los dos.` : `A ${pareja} no le aparecen el calendario ni sus eventos.`)
      : dueno ? 'Es tuyo, pero lo ven los dos.' : 'Es de los dos y lo ven los dos.';
    return `
      ${personal ? '' : `
        <p class="cal-dueno-lbl" id="cal-dueno-lbl">¿De quién es?</p>
        <div class="form-segmented tres" role="radiogroup" aria-labelledby="cal-dueno-lbl">
          ${[['', 'Compartido']].concat(PERSONAS.map(p => [p, p])).map(([v, txt]) => `
            <button type="button" class="form-seg-btn ${dueno === v ? 'active' : ''}" role="radio" aria-checked="${dueno === v}" data-action="cal-dueno" data-val="${v}">${txt}</button>`).join('')}
        </div>`}
      ${dueno === perfilYo() ? `
        <div class="cal-aviso-row">
          <span><b>Solo yo lo veo</b></span>
          <button type="button" class="ios-switch ${solo ? 'on' : ''}" role="switch" aria-checked="${solo}" aria-label="Solo yo lo veo" data-action="cal-solo"><span class="ios-switch-knob"></span></button>
        </div>` : ''}
      ${dueno === null ? '' : `<p class="priv-sub">${esc(nota)}</p>`}`;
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

  /** Claro, Oscuro o Automático. Es de este teléfono: no cambia el de la pareja. */
  function htmlApariencia() {
    const actual = AG.tema.valido(Store.P.tema);
    return `
      <section>
        <p class="section-caption" id="tema-titulo">Apariencia</p>
        <div class="form-segmented tres" role="radiogroup" aria-labelledby="tema-titulo" aria-describedby="tema-nota">
          ${[['claro', 'Claro'], ['oscuro', 'Oscuro'], ['auto', 'Automático']].map(([v, txt]) => `
            <button type="button" class="form-seg-btn ${actual === v ? 'active' : ''}" role="radio" aria-checked="${actual === v}" data-action="set-tema" data-val="${v}"><span aria-hidden="true" class="muestra-tema">Aa</span>${txt}</button>`).join('')}
        </div>
        <p class="priv-sub" id="tema-nota" style="margin-top:8px">${actual === 'auto' ? 'Sigue la apariencia del dispositivo.' : 'Solo en este dispositivo.'}</p>
      </section>`;
  }

  /** Los colores de los calendarios van escritos en cada pieza: al cambiar de apariencia se redibuja. */
  function redibujarColores() {
    datosVersion++;
    renderTodo(false);
    if (UI.sheet && UI.sheet.tipo !== 'form') pintarSheet();
  }

  /* --- 3. Ajustes: calendarios y filtros (con palomitas por color) --- */
  function pintarSheetCalendarios(header, body) {
    const cals = Store.calendariosActivos();
    const visibles = new Set(cals.map(c => c.id).filter(Store.filtroVisibilidad()));
    const edit = UI.calEdit;
    const todosVisibles = visibles.size === cals.length;
    const info = Store.obtenerInfoEstado();
    const sinRed = typeof navigator !== 'undefined' && navigator.onLine === false;
    const bannerRed = (sinRed || info.codigo === 'err') ? `
      <div class="offline-banner">
        ${ICONOS.wifiOff}
        <span><b>${sinRed ? 'Sin conexión' : 'No se pudo sincronizar'}</b><small>${esc(sinRed ? 'Tus cambios se guardan aquí y se suben al volver.' : info.detalle)}</small></span>
        <button type="button" data-action="sync-now">Reintentar</button>
      </div>` : '';

    const pagina = UI.sheet.pagina;
    const titulo = { lista: 'Calendarios', datos: 'Archivos', vista: 'Visualización' }[pagina] || 'Ajustes';
    header.innerHTML = `
      ${pagina ? '<button type="button" class="sheet-btn-cancel" data-action="open-calendars">‹ Ajustes</button>' : ''}
      <h2 class="sheet-header-title" id="sheet-title">${titulo}</h2>
      <button type="button" class="sheet-btn-primary" data-action="close-sheet">Listo</button>`;

    if (!pagina) {
      body.innerHTML = `
        ${bannerRed}
        <section class="grupo-ajustes">
          <p class="section-caption">Tu agenda</p>
          ${htmlFilaSync()}
          <button type="button" class="sync-row" data-action="settings-list">
            <span class="sync-row-txt"><b>Calendarios</b><small>Nombres, colores y privacidad</small></span>
            <span class="tabular">${visibles.size} de ${cals.length}</span>${ICONOS.chevRight}
          </button>
        </section>
        <section class="grupo-ajustes">
          <p class="section-caption">En este dispositivo</p>
          ${htmlFilaWidget()}
        </section>
        <section class="grupo-ajustes">
          ${htmlApariencia()}
          <button class="sync-row" data-action="settings-view"><span class="sync-row-txt"><b>Visualización</b><small>Texto, colores y vista inicial</small></span>${ICONOS.chevRight}</button>
        </section>
        <section class="grupo-ajustes">
          <p class="section-caption">Datos</p>
          <button type="button" class="sync-row" data-action="settings-files">
            <span class="sync-row-txt"><b>Importar y exportar</b></span>${ICONOS.chevRight}
          </button>
        </section>`;
      return;
    }
    if (pagina === 'vista') {
      body.innerHTML = `<section>${htmlPreferencias()}</section>`;
      return;
    }
    if (pagina === 'datos') {
      body.innerHTML = `
        <section>
          <p class="section-caption">Archivos de calendario (.ics)</p>
          <div class="btn-row-2">
            <label class="btn-block file-btn">
              <span>Importar</span>
              <input type="file" id="ics-archivo" accept=".ics,text/calendar" aria-label="Importar un archivo .ics">
            </label>
            <button type="button" class="btn-block" data-action="open-export">Exportar</button>
          </div>
        </section>
      `;
      return;
    }

    if (UI.nuevoCalAbierto) {
      body.innerHTML = `
        <div class="card-group">
          <div class="field-stack">
            <label for="new-cal-name">¿Cómo se llama?</label>
            <input type="text" id="new-cal-name" class="field-input" placeholder="Ej. Viajes, Boda, Hogar…" value="${esc(UI.nuevoCalNombre)}" maxlength="40">
            <div class="cal-resto">
              ${htmlDuenoCal({ dueno: UI.nuevoCalDueno, solo: UI.nuevoCalSolo })}
              ${UI.nuevoCalDueno !== null ? `
                <p class="cal-dueno-lbl">¿Qué color tendrá?</p>
                <div class="color-swatches">
                  ${PALETA_CALENDARIOS.map(col => `
                    <button type="button" class="color-swatch ${UI.nuevoCalColor === col ? 'active' : ''}" style="background:${colorEditorial('', col)}" data-action="pick-cal-color" data-color="${col}" aria-pressed="${UI.nuevoCalColor === col}" aria-label="Color ${col}"></button>
                  `).join('')}
                </div>` : ''}
            </div>
            <div class="btn-row-2" style="margin-top:6px">
              <button type="button" class="btn-block" data-action="cancel-new-cal">Cancelar</button>
              <button type="button" class="btn-block primary-white" data-action="create-new-cal" ${UI.nuevoCalDueno === null || !UI.nuevoCalNombre.trim() ? 'disabled' : ''}>Crear</button>
            </div>
          </div>
        </div>
      `;
      return;
    }

    const grupos = gruposCalendarios(cals);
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

    const renderFilaCal = c => {
      const activo = visibles.has(c.id);
      const sub = subtituloCompartido(c);
      const color = colorCal(c);
      if (edit && edit.id === c.id) {
        return `
          <div class="field-stack cal-edit-box">
            <label for="edit-cal-name">Editar calendario</label>
            <input type="text" id="edit-cal-name" class="field-input" value="${esc(edit.nombre)}" maxlength="40">
            ${COLORES_IDENTIDAD[c.id] ? '<p class="priv-sub">Su color es fijo: identifica a esta persona o lo compartido en todas las vistas.</p>' : `<div class="color-swatches">
              ${PALETA_CALENDARIOS.map(col => `
                <button type="button" class="color-swatch ${edit.color === col ? 'active' : ''}" style="background:${colorEditorial('', col)}" data-action="pick-edit-cal-color" data-color="${col}" aria-label="Color ${col}"></button>
              `).join('')}
            </div>`}
            ${htmlDuenoCal(edit)}
            <div class="cal-aviso-row">
              <span><b>Aviso de los eventos nuevos</b><small>Solo en este teléfono</small></span>
              ${htmlSelect('edit-cal-aviso', 'Aviso de los eventos nuevos', [['sin', 'Sin aviso']].concat(D.OPCIONES_AVISO), edit.aviso)}
            </div>
            <div class="btn-row-2" style="margin-top:6px">
              <button type="button" class="btn-block" data-action="cancel-edit-cal">Cancelar</button>
              <button type="button" class="btn-block primary-white" data-action="save-edit-cal">Guardar</button>
            </div>
            ${!Store.esCalendarioBase(c.id) ? `<button type="button" class="btn-block danger" style="margin-top:6px" data-action="delete-cal" data-cal-id="${esc(c.id)}">${ICONOS.trash}<span>Eliminar calendario</span></button>` : ''}
          </div>
        `;
      }
      return `
        <div class="cal-filter-wrap">
        <button type="button" class="cal-filter-row" style="--cal:${color}" data-action="ver-cal" data-cal-id="${esc(c.id)}" role="checkbox" aria-checked="${activo}">
          <div class="cal-filter-left">
            <span class="cal-filter-dot" style="background:${color}"></span>
            <div>
              <p class="cal-filter-name">${esc(c.nombre)}</p>
              ${sub ? `<p class="cal-filter-sub ${Store.esPrivadoMio(c.id) ? 'is-private' : ''}">${(Store.esPrivadoMio(c.id) ? ICONOS.lock : ICONOS.users).replace('<svg ', '<svg width="13" height="13" ')}<span>${esc(sub)}</span>${conteo.get(c.id) ? `<span class="cal-count tabular">${conteo.get(c.id)} en ${mesCorto}</span>` : ''}</p>` : ''}
            </div>
          </div>
          <span class="check-circle ${activo ? 'checked' : ''}">
            ${activo ? ICONOS.check : ''}
          </span>
        </button>
        ${c.id !== 'festivos_mx' ? `<button type="button" class="icon-btn cal-edit-btn" data-action="edit-cal" data-cal-id="${esc(c.id)}" aria-label="Editar ${esc(c.nombre)}">${ICONOS.pencil}</button>` : '<span class="cal-edit-btn cal-edit-spacer" aria-hidden="true"></span>'}
        </div>
      `;
    };

    // Los que quedaron de cuando se usaba frase: su dueño la quita con un toque
    const conFrase = cals.filter(c => Store.esCifradoMio(c.id));
    const bannerFrase = conFrase.map(c => `
      <div class="unlock-card" style="--cal:${colorCal(c)}">
        <p class="unlock-title">${ICONOS.lock}<span>«${esc(c.nombre)}» todavía usa frase</span></p>
        <p class="unlock-sub">Ya no hace falta. Al quitarla, a ${esc(perfilPareja())} sigue sin aparecerle en la app, pero sus eventos se podrán leer en la hoja de Google.</p>
        <div class="unlock-row">
          ${Store.estaBloqueado(c.id) ? `<label class="visually-hidden" for="unlock-pass-${esc(c.id)}">Frase de ${esc(c.nombre)}</label>
          <input type="password" id="unlock-pass-${esc(c.id)}" class="field-input" autocomplete="current-password" placeholder="Tu frase">` : ''}
          <button type="button" class="btn-block primary-white" data-action="cal-quitar-frase" data-cal-id="${esc(c.id)}">Quitar la frase</button>
        </div>
      </div>`).join('');

    body.innerHTML = `
      ${bannerRed}
      ${bannerFrase}
      ${grupos.map(g => `
        <section>
          <p class="section-caption cal-group-caption">${g.icono}<span>${esc(g.titulo)}</span></p>
          <div class="card-group">${g.cals.map(renderFilaCal).join('')}</div>
        </section>`).join('')}

      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span class="tabular" style="font-size:13px;color:var(--muted)">
          ${visibles.size} de ${cals.length} calendarios visibles
        </span>
        <button type="button" class="text-btn" data-action="ver-todos" data-show="${todosVisibles ? '0' : '1'}">
          ${todosVisibles ? 'Ocultar todos' : 'Mostrar todos'}
        </button>
      </div>

      <button type="button" class="btn-block" data-action="open-new-cal">
        + Agregar calendario
      </button>
    `;
  }

  /* --- 3a. Widget y avisos (Scriptable) --- */
  /** Quién avisa en este teléfono: 'no', 'app' o 'scriptable'. Uno solo, para no avisar dos veces. */
  function quienAvisa() {
    if (Store.P.avisosScriptable) return 'scriptable';
    return Store.P.avisosLocales && 'Notification' in global && Notification.permission === 'granted' ? 'app' : 'no';
  }

  function htmlFilaWidget() {
    const txt = { no: 'Sin avisos en este dispositivo', app: 'Avisos con Agenda abierta', scriptable: 'Avisos con Scriptable' }[quienAvisa()];
    return `
      <button type="button" class="sync-row" data-action="open-widget">
        <span class="fila-icono">${ICONOS.bell}</span>
        <span class="sync-row-txt"><b>Widget y avisos</b><small>${txt}</small></span>
        ${ICONOS.chevRight}
      </button>`;
  }

  // El texto del script se trae al abrir la pantalla: el iPhone solo deja copiar en el mismo toque
  let scriptWidget = '';
  async function traerScriptWidget() {
    if (scriptWidget) return;
    try {
      const r = await fetch('widgets/Agenda.js', { cache: 'no-cache' });
      if (!r.ok) throw new Error(String(r.status));
      scriptWidget = await r.text();
    } catch (_) { /* sin internet: el botón lo explica */ }
    if (UI.sheet && UI.sheet.tipo === 'widget') pintarSheet();
  }

  function pintarSheetWidget(header, body) {
    const quien = quienAvisa();
    const conectado = Boolean(Store.S.conn.url && Store.S.conn.clave);
    const opcion = (val, titulo, sub) => `
      <button type="button" class="opcion-aviso" role="radio" aria-checked="${quien === val}" data-action="set-avisos" data-val="${val}">
        <span><b>${titulo}</b><small>${sub}</small></span>
        <span class="check-circle ${quien === val ? 'checked' : ''}">${quien === val ? ICONOS.check : ''}</span>
      </button>`;
    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="open-calendars">Ajustes</button>
      <h2 class="sheet-header-title" id="sheet-title">Widget y avisos</h2>
      <button type="button" class="sheet-btn-primary" data-action="close-sheet">Listo</button>
    `;
    body.innerHTML = `
      <section>
        <p class="section-caption">Avisos en este iPhone</p>
        <div class="card-group" role="radiogroup" aria-label="Quién avisa">
          ${opcion('no', 'Sin avisos', 'Este iPhone no avisa de los eventos.')}
          ${opcion('app', 'Con Agenda abierta', 'Solo suenan con la app abierta o recién usada.')}
          ${opcion('scriptable', 'Con Scriptable', 'Llegan aunque Agenda esté cerrada. Sigue los pasos de abajo.')}
        </div>
      </section>

      <section>
        <p class="section-caption">Poner el widget</p>
        <ol class="pasos">
          <li>
            <div><b>Instala Scriptable</b><p>Es gratis y está en la App Store.</p>
            <a class="btn-block" href="https://apps.apple.com/app/scriptable/id1405459188" target="_blank" rel="noopener noreferrer">Abrir App Store</a></div>
          </li>
          <li>
            <div><b>Copia el script</b><p>En Scriptable toca +, pégalo y ponle de nombre Agenda.</p>
            <button type="button" class="btn-block" data-action="copy-widget" ${scriptWidget ? '' : 'disabled'}>${ICONOS.copy}<span>${scriptWidget ? 'Copiar script' : navigator.onLine === false ? 'Necesitas internet' : 'Preparando…'}</span></button></div>
          </li>
          <li>
            <div><b>Conéctalo</b><p>Copia el código, abre el script y pégalo. Funciona como una contraseña: no lo compartas.</p>
            <button type="button" class="btn-block" data-action="copy-widget-code" ${conectado ? '' : 'disabled'}>${ICONOS.copy}<span>${conectado ? 'Copiar código' : 'Primero vincula tu hoja'}</span></button></div>
          </li>
          <li>
            <div><b>Agrega el widget</b><p>Mantén presionada la pantalla de inicio, toca Editar › Agregar widget › Scriptable. Luego tócalo y en Script elige Agenda.</p></div>
          </li>
        </ol>
      </section>
      <p class="ics-sub">iOS decide cuándo se actualiza el widget: casi siempre cada 15 a 60 minutos. Un cambio de último momento puede no llegar a tiempo.</p>
    `;
  }

  async function elegirQuienAvisa(val) {
    if (val === 'app') {
      if (!('Notification' in global)) {
        mostrarToast('Abre Agenda desde la pantalla de inicio');
        return;
      }
      if (await Notification.requestPermission() !== 'granted') {
        mostrarToast('Permite avisos en Ajustes › Notificaciones');
        return;
      }
      try { localStorage.removeItem(LS_AVISOS); } catch (_) {}
    }
    const habiaScriptable = Store.P.avisosScriptable;
    Store.P.avisosLocales = val === 'app';
    Store.P.avisosScriptable = val === 'scriptable';
    Store.guardarPrefs();
    revisarAvisosLocales();
    pintarSheet();
    mostrarToast({
      no: habiaScriptable ? 'Apágalos también en Scriptable' : 'Este iPhone ya no avisa',
      app: habiaScriptable ? 'Apaga los avisos en Scriptable' : 'Avisos con Agenda abierta',
      scriptable: 'Termina los pasos de abajo'
    }[val]);
  }

  /* --- 3b. Importar y exportar archivos .ics --- */
  const MAX_IMPORTAR = 1500;
  const MAX_TEXTO_IMPORTAR = 1200000;
  const contar = (n, uno, varios) => `${n.toLocaleString('es-MX')} ${n === 1 ? uno : varios}`;

  async function abrirImportacion(archivo) {
    let leido;
    try {
      if (archivo.size > 8 * 1024 * 1024) throw new Error('El archivo es muy grande (más de 8 MB)');
      leido = AG.ics.leer(await archivo.text());
    } catch (err) {
      mostrarToast(err.message || 'No se pudo leer el archivo');
      return;
    }
    if (!leido.eventos.length) {
      mostrarToast('El archivo no trae eventos');
      return;
    }
    const hoy = D.hoyYmd();
    const yaEstan = new Set(Store.S.eventos.filter(e => !e.borrado).map(e => e.id));
    const nuevos = leido.eventos.filter(e => !yaEstan.has(e.id)).sort((a, b) => (a.inicio_fecha < b.inicio_fecha ? -1 : 1));
    const esFuturo = e => (D.esSerieEvento(e) ? Boolean(D.siguienteOcurrencia(e, hoy < e.inicio_fecha ? e.inicio_fecha : hoy)) : (e.fin_fecha || e.inicio_fecha) >= hoy);
    const futuros = nuevos.filter(esFuturo);
    abrirSheet({
      tipo: 'importar', nombre: archivo.name, nuevos, futuros,
      repetidos: leido.eventos.length - nuevos.length,
      parciales: leido.parciales, ilegibles: leido.ilegibles,
      calId: calIdDePersona(perfilYo()),
      pasados: !futuros.length
    });
  }

  function pintarSheetImportar(header, body) {
    const sh = UI.sheet;
    const lista = sh.pasados ? sh.nuevos : sh.futuros;
    const nPasados = sh.nuevos.length - sh.futuros.length;
    const cals = Store.calendariosActivos().filter(c => c.id !== 'festivos_mx' && !Store.estaBloqueado(c.id) && !Store.esPrivadoDeOtro(c.id));
    const cal = obtenerCalendario(sh.calId);
    const privado = Store.esPrivadoMio(sh.calId);
    const avisos = [
      sh.repetidos ? `${contar(sh.repetidos, 'evento ya estaba', 'eventos ya estaban')} y no se duplica${sh.repetidos === 1 ? '' : 'n'}.` : '',
      sh.parciales ? `${contar(sh.parciales, 'evento tiene', 'eventos tienen')} una repetición que Agenda no maneja: entra solo la primera fecha.` : '',
      sh.ilegibles ? `${contar(sh.ilegibles, 'evento no se pudo', 'eventos no se pudieron')} leer.` : ''
    ].filter(Boolean);

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cancelar</button>
      <h2 class="sheet-header-title" id="sheet-title">Importar</h2>
      <button type="button" class="sheet-btn-primary" data-action="do-import" ${lista.length ? '' : 'disabled'}>Agregar</button>
    `;
    body.innerHTML = `
      <div>
        <p class="ics-total tabular">${contar(lista.length, 'evento nuevo', 'eventos nuevos')}</p>
        <p class="ics-sub">${esc(sh.nombre)}</p>
        ${avisos.map(a => `<p class="ics-sub">${esc(a)}</p>`).join('')}
      </div>
      ${sh.nuevos.length ? `
      <div class="card-group">
        <div class="card-row">
          <span class="card-row-label">Calendario</span>
          <div class="row-select-wrap">
            <span class="cal-dot-inline" style="background:${colorCal(cal)}"></span>
            <select id="import-cal" aria-label="Calendario">${opciones(cals.map(c => [c.id, c.nombre]), sh.calId)}</select>
            ${ICONOS.chevRight}
          </div>
        </div>
        ${nPasados && sh.futuros.length ? `
          <div class="card-row">
            <span class="card-row-label">Incluir pasados (${nPasados.toLocaleString('es-MX')})</span>
            <button type="button" class="ios-switch ${sh.pasados ? 'on' : ''}" role="switch" aria-checked="${sh.pasados}" aria-label="Incluir eventos pasados" data-action="import-past"><span class="ios-switch-knob"></span></button>
          </div>` : ''}
      </div>
      <section>
        <p class="section-caption">${lista.length > 5 ? 'Primeros 5' : 'Eventos'}</p>
        <div class="card-group">
          ${lista.slice(0, 5).map(e => `
            <div class="card-row"><span class="ics-ev">
              <b>${esc(e.titulo)}</b>
              <small class="tabular">${esc([D.formatearFechaCortaChip(e.inicio_fecha), e.todo_el_dia ? 'Todo el día' : D.textoHora(e.inicio_hora), D.esSerieEvento(e) ? D.textoRepeticion(e.repeticion) : ''].filter(Boolean).join(' · '))}</small>
            </span></div>`).join('')}
        </div>
      </section>
      <p class="ics-sub">${privado ? `Solo tú los verás: «${esc(cal.nombre)}» no le aparece a ${esc(perfilPareja())}.` : 'Se agregan en los dos teléfonos. Es una copia: si luego cambias el original, aquí no cambia.'}</p>` : ''}
    `;
  }

  function importarElegidos() {
    const sh = UI.sheet;
    const lista = (sh.pasados ? sh.nuevos : sh.futuros).map(e => Object.assign({}, e, { calendario_id: sh.calId }));
    if (!lista.length) return;
    if (lista.length > MAX_IMPORTAR || JSON.stringify(lista).length > MAX_TEXTO_IMPORTAR) {
      mostrarToast(`Son demasiados de una vez (máximo ${MAX_IMPORTAR.toLocaleString('es-MX')}). ${sh.pasados && sh.futuros.length ? 'Quita los pasados.' : 'Divide el archivo.'}`);
      return;
    }
    if (!Store.calendariosVisiblesSet().has(sh.calId)) Store.toggleCalendarioVisible(sh.calId);
    const ids = Store.importarEventos(lista);
    cerrarSheet();
    renderTodo(false);
    mostrarToast(contar(ids.length, 'evento agregado', 'eventos agregados'), {
      texto: 'Deshacer',
      alTocar: () => {
        Store.deshacerImportacion(ids);
        renderTodo(false);
        mostrarToast('Listo, quedó como estaba');
      }
    });
  }

  const eventosParaExportar = calId => Store.S.eventos.filter(e => !e.borrado && e.calendario_id === calId && e.propuesta !== 'rechazada');

  function calendariosExportables() {
    return Store.calendariosActivos().filter(c => !Store.estaBloqueado(c.id) && !Store.esPrivadoDeOtro(c.id) && eventosParaExportar(c.id).length);
  }

  function pintarSheetExportar(header, body) {
    const sh = UI.sheet;
    const cals = calendariosExportables();
    const elegidos = cals.filter(c => sh.cals.has(c.id));
    const total = elegidos.reduce((n, c) => n + eventosParaExportar(c.id).length, 0);
    const privados = elegidos.filter(c => Store.esPrivadoMio(c.id));
    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cancelar</button>
      <h2 class="sheet-header-title" id="sheet-title">Exportar</h2>
      <button type="button" class="sheet-btn-primary" data-action="do-export" ${total ? '' : 'disabled'}>Exportar</button>
    `;
    body.innerHTML = cals.length ? `
      <div>
        <p class="ics-total tabular">${contar(total, 'evento', 'eventos')}</p>
        <p class="ics-sub">Una copia para abrir en Calendario de iPhone, Google u Outlook. No se actualiza sola.</p>
      </div>
      <div class="card-group">
        ${cals.map(c => {
          const on = sh.cals.has(c.id);
          return `
          <button type="button" class="cal-filter-row" style="--cal:${colorCal(c)}" data-action="export-cal" data-cal-id="${esc(c.id)}" role="checkbox" aria-checked="${on}">
            <span class="cal-filter-left"><span class="cal-filter-dot" style="background:${colorCal(c)}"></span><span class="cal-filter-name">${esc(c.nombre)}</span></span>
            <span class="cal-count tabular">${eventosParaExportar(c.id).length}</span>
            <span class="check-circle ${on ? 'checked' : ''}">${on ? ICONOS.check : ''}</span>
          </button>`;
        }).join('')}
      </div>
      ${privados.length ? `<p class="avail-empalme">${esc(privados.map(c => `«${c.nombre}»`).join(' y '))} ${privados.length === 1 ? 'es' : 'son'} solo para ti. Quien tenga el archivo podrá leerlo.</p>` : ''}
    ` : '<div class="empty-day-box">Todavía no hay eventos que exportar.</div>';
  }

  async function exportarElegidos() {
    const elegidos = calendariosExportables().filter(c => UI.sheet.cals.has(c.id));
    const eventos = [].concat(...elegidos.map(c => eventosParaExportar(c.id)));
    if (!eventos.length) return;
    const texto = AG.ics.escribir(eventos, elegidos.length === 1 ? elegidos[0].nombre : 'Agenda');
    const archivo = new File([texto], `agenda-${D.hoyYmd()}.ics`, { type: 'text/calendar' });
    if (navigator.canShare && navigator.canShare({ files: [archivo] })) {
      try {
        await navigator.share({ files: [archivo] });
        cerrarSheet();
      } catch (err) {
        if (!err || err.name !== 'AbortError') mostrarToast('No se pudo compartir el archivo');
      }
      return;
    }
    const url = URL.createObjectURL(archivo);
    const a = document.createElement('a');
    a.href = url;
    a.download = archivo.name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    cerrarSheet();
    mostrarToast(`Archivo guardado: ${archivo.name}`);
  }

  /* --- 4. Buscador Global --- */
  const explorar = {
    juntos: ['Próximos planes juntos', it => duenoInstancia(it) === 'ambos' && !it.esFestivoAuto && !it.completado && !esPropuestaPendiente(it) && (it.fecha > D.hoyYmd() || it.fecha === D.hoyYmd() && (it.todoElDia || it.finMinDia > D.ahoraMinutos()))],
    cumple: ['Cumpleaños', it => it.calendarioId === 'cumpleanos'],
    pagos: ['Pagos pendientes', it => it.calendarioId === 'finanzas' && !it.completado],
    mios: ['Eventos personales', it => duenoInstancia(it) === perfilYo()],
    pendientes: ['Por completar', it => !it.completado && (it.tipo === 'recordatorio' || ['finanzas', 'recordatorios'].includes(it.calendarioId))]
  };

  function inicioBusqueda() {
    const recientes = Store.P.recientes || [];
    return `
      ${recientes.length ? '<p class="section-caption">Recientes</p>' : ''}
      ${recientes.map((q, i) => `<div class="reciente">
        <button data-action="buscar-previa" data-i="${i}">${esc(q)}</button>
        <button data-action="olvidar-busqueda" data-i="${i}" aria-label="Quitar búsqueda">${ICONOS.close}</button>
      </div>`).join('')}
      <p class="section-caption">Explorar</p>
      ${Object.entries(explorar).map(([id, [titulo]]) => `<button class="fila-opcion" data-action="explorar" data-id="${id}">${titulo} ${ICONOS.chevRight}</button>`).join('')}`;
  }

  function pintarSheetBuscar(header, body) {
    header.innerHTML = `
      <span style="min-width:68px"></span>
      <h2 class="sheet-header-title" id="sheet-title">Buscar</h2>
      <button type="button" class="sheet-btn-primary" data-action="close-sheet">Listo</button>
    `;

    body.innerHTML = `
      <div class="search-box-wrap">
        ${ICONOS.search}
        <input type="search" class="inline-input" id="search-global-input" aria-label="Buscar en la agenda" placeholder="Evento, pago, cumpleaños, lugar…" value="${esc(UI.busquedaQ)}" autocomplete="off">
      </div>
      <div id="search-results-container">${htmlResultadosBusqueda()}</div>
    `;
  }

  function htmlResultadosBusqueda() {
    const q = D.normalizarTextoBusqueda(UI.busquedaQ.trim());
    const hoy = D.hoyYmd();

    const categoria = explorar[UI.categoria];
    if (!q && !categoria) return inicioBusqueda();
    const volver = categoria ? `<button class="fila-opcion" data-action="explorar">‹ ${categoria[0]}</button>` : '';
    const anio = categoria ? Number(hoy.slice(0, 4)) : UI.anio;
    const desde = `${anio - 1}-01-01`;
    const hasta = `${anio + 1}-12-31`;
    const instancias = expandirVista(null, desde, hasta);

    const vistos = new Set();
    const coincidencias = instancias.filter(it => {
      // Un evento de varios días aparece una sola vez (en el día en que empieza)
      const clave = `${it.eventoId}::${it.fechaOcurrencia}`;
      if (vistos.has(clave)) return false;
      vistos.add(clave);
      if (categoria && !categoria[1](it)) return false;
      const cal = obtenerCalendario(it.calendarioId);
      const bolsa = D.normalizarTextoBusqueda(
        `${it.titulo} ${it.ubicacion} ${it.invitados} ${it.notas} ${cal.nombre}`
      );
      return bolsa.includes(q);
    });

    if (!coincidencias.length) {
      return `${volver}<div class="empty-day-box">${q ? 'Sin coincidencias para «' + esc(UI.busquedaQ.trim()) + '».' : 'Sin resultados en esta categoría.'}</div>`;
    }

    const proximos = coincidencias.filter(x => x.fecha >= hoy).slice(0, 35);
    const pasados = coincidencias.filter(x => x.fecha < hoy).reverse().slice(0, 20);

    const renderItem = ev => `
      <div class="agenda-row-card tabular" style="${varsColorCalendario(ev.calendarioId)}">
        <span class="agenda-color-bar"></span>
        <div class="agenda-row-main" role="button" tabindex="0" data-action="jump-search-result" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
          <p class="agenda-row-title">${esc(ev.titulo)}</p>
          <p class="agenda-row-sub">${esc(ev.todoElDiaEvento ? 'Todo el día' : D.textoHora(ev.inicioHora))} · ${esc(obtenerCalendario(ev.calendarioId).nombre)}</p>
        </div>
      </div>
    `;

    const porFecha = lista => lista.map((ev, i) =>
      (i && lista[i - 1].fecha === ev.fecha ? '' : `<h3 class="fecha-resultado">${esc(D.formatearFechaLarga(ev.fecha))}</h3>`) + renderItem(ev)
    ).join('');
    return `${volver}
      ${proximos.length ? `<p class="section-caption">Próximos (${proximos.length})</p><div class="agenda-card-list" style="margin-bottom:14px">${porFecha(proximos)}</div>` : ''}
      ${pasados.length ? `<p class="section-caption">Anteriores (${pasados.length})</p><div class="agenda-card-list">${porFecha(pasados)}</div>` : ''}
    `;
  }


  /* --- 6. Propuestas entre los dos --- */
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

    const horario = e => e.todo_el_dia ? 'Todo el día' : `${D.textoHora(e.inicio_hora)}${e.fin_hora ? ' – ' + D.textoHora(e.fin_hora) : ''}`;
    const tarjeta = (e, conAcciones) => {
      const autor = e.propuesta_para === yo ? pareja : yo;
      const inst = expandirVista(null, e.inicio_fecha, e.inicio_fecha).find(x => x.eventoId === e.id);
      const estado = e.propuesta === 'aceptada' ? 'Aceptada' : e.propuesta === 'rechazada' ? 'Rechazada' : '';
      return `
        <article class="proposal-card" style="--cal:${obtenerCalendario(e.calendario_id).color}">
          <p class="proposal-from">${htmlAvatar(PERSONAS.indexOf(autor) >= 0 ? autor : pareja, 26)}<span><b>${esc(autor)}</b> ${e.propuesta_para === yo ? 'te propone' : `le propuso a ${esc(e.propuesta_para)}`}</span>
            ${estado ? `<em class="proposal-tag ${e.propuesta}">${esc(estado)}</em>` : ''}</p>
          <button type="button" class="proposal-main" data-action="open-detail" data-event-id="${esc(e.id)}" data-date="${e.inicio_fecha}">
            <span class="proposal-title">${esc(e.titulo)}</span>
            <span class="proposal-when tabular">${opcionesPropuesta(e).length > 1
              ? `${opcionesPropuesta(e).length} horarios${conAcciones ? ': elige uno' : ''}`
              : `${esc(D.formatearFechaLarga(e.inicio_fecha))} · ${esc(horario(e))}`}</span>
          </button>
          ${htmlOpcionesPropuesta(e, conAcciones) || (conAcciones && inst ? htmlConflictos(inst) : '')}
          ${conAcciones ? `
            <div class="proposal-actions">
              <button type="button" class="btn-block accept" data-action="proposal-accept" data-event-id="${esc(e.id)}">Aceptar plan</button>
              <button type="button" class="btn-block" data-action="proposal-reschedule" data-event-id="${esc(e.id)}">Otra fecha</button>
              <button type="button" class="btn-block icon-only" data-action="proposal-reject" data-event-id="${esc(e.id)}" aria-label="Rechazar">${ICONOS.close}</button>
            </div>` : ''}
        </article>`;
    };

    let contenido = '';
    const seccion = (titulo, lista) => lista.length
      ? `<section class="inbox-sec"><p class="section-caption">${titulo}</p>${lista.map(e => tarjeta(e, false)).join('')}</section>` : '';
    if (tab === 'nuevas') contenido = nuevas.map(e => tarjeta(e, true)).join('');
    else if (tab === 'propuestas') contenido = seccion(`Esperando a ${esc(pareja)}`, enviadas) + seccion('Respondidas', respondidas);

    const tabs = sinVer => `
      <div class="segmented inbox-tabs" role="tablist" aria-label="Propuestas">
        ${pestaña('nuevas', 'Para ti', nuevas.length)}
        ${pestaña('propuestas', 'Propuestas', enviadas.length)}
        ${pestaña('cambios', 'Cambios', sinVer)}
      </div>`;
    if (tab === 'cambios') {
      body.innerHTML = tabs(0) + htmlCambiosPareja();
      return;
    }

    // Estado vacío útil: próximos días en que los dos están libres
    const hoy = D.hoyYmd();
    const libres = hayPlanesCapturados() && seVeAgendaPareja() ? diasLibresParaDos(D.sumarDias(hoy, 1), D.sumarDias(hoy, 45)).slice(0, 3) : [];
    const vacio = `
      <div class="inbox-empty">
        ${svgMarca('marca-pareja')}
        <p class="inbox-empty-title">${tab === 'nuevas' ? '¿Qué les gustaría hacer juntos?' : 'Aún no hay propuestas'}</p>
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
      ${tabs(cambiosSinVer())}
      ${contenido || vacio}
      <button type="button" class="btn-block" data-action="open-hueco">Buscar hueco para los dos</button>
      <button type="button" class="btn-block ${nuevas.length ? '' : 'primary-white'}" data-action="propose-on" data-date="${UI.fechaSel >= hoy ? UI.fechaSel : hoy}">Proponer un plan</button>
    `;
  }

  /** Lo que hizo la otra persona: qué cambió y cuándo. Al verlo deja de contar como nuevo. */
  function htmlCambiosPareja() {
    const pareja = perfilPareja();
    const lista = cambiosDePareja();
    if (UI.cambiosDesde == null) UI.cambiosDesde = Store.P.cambiosVistos || '';
    const ultimo = lista.reduce((m, x) => (String(x.ch.fecha_hora) > m ? String(x.ch.fecha_hora) : m), Store.P.cambiosVistos || '');
    if (ultimo !== Store.P.cambiosVistos) {
      Store.P.cambiosVistos = ultimo;
      Store.guardarPrefs();
      renderDock();
    }
    if (!lista.length) {
      return `
        <div class="inbox-empty">
          <p class="inbox-empty-title">Sin cambios de ${esc(pareja)}</p>
          <p class="inbox-empty-sub">Aquí verás lo que agregue, mueva o borre.</p>
        </div>`;
    }
    const hoy = D.hoyYmd();
    return `
      <div class="card-group">
        ${lista.slice(0, 40).map(({ ch, texto }) => {
          const evento = Store.S.eventos.find(e => e.id === String(ch.entidad_id) && !e.borrado);
          const fecha = evento ? (D.siguienteOcurrencia(evento, D.esSerieEvento(evento) ? hoy : evento.inicio_fecha) || evento.inicio_fecha) : '';
          const nuevo = UI.cambiosDesde && String(ch.fecha_hora) > UI.cambiosDesde;
          const dentro = `
            ${htmlAvatar(pareja, 28)}
            <span class="cambio-txt">
              <b>${esc(String(ch.titulo || 'Sin título'))}</b>
              <span>${esc(texto.accion)}</span>
              ${texto.detalle.map(x => `<span class="cambio-det">${esc(x)}</span>`).join('')}
            </span>
            <small class="cambio-hora tabular">${nuevo ? '<i class="cambio-nuevo" aria-label="Nuevo"></i>' : ''}${esc(textoHace(ch.fecha_hora))}</small>`;
          return evento
            ? `<button type="button" class="cambio" data-action="open-detail" data-event-id="${esc(evento.id)}" data-date="${fecha}">${dentro}</button>`
            : `<div class="cambio">${dentro}</div>`;
        }).join('')}
      </div>`;
  }

  /* --- 6b. Buscar hueco --- */
  function pintarSheetHueco(header, body) {
    const h = UI.hueco;
    const franja = FRANJAS[h.franja];
    const [desde, hasta] = rangoPeriodo(h.periodo);
    const seSabe = seVeAgendaPareja();
    const lista = seSabe && h.dur <= franja[2] - franja[1] ? buscarHuecos(desde, hasta, franja, h.dur) : [];
    const clave = o => `${o.fecha} ${o.min}`;
    h.elegidos = h.elegidos.filter(k => lista.some(o => clave(o) === k));
    const mejor = lista.length > 1 ? clave(lista[0]) : '';
    const n = h.elegidos.length;

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">Buscar hueco</h2>
      <span style="min-width:68px"></span>
    `;
    const chips = (campo, titulo, ops) => `
      <section>
        <p class="section-caption">${titulo}</p>
        <div class="chips" role="radiogroup" aria-label="${titulo}">
          ${ops.map(([v, txt]) => `<button type="button" class="guest-pill ${String(h[campo]) === String(v) ? 'active' : ''}" role="radio" aria-checked="${String(h[campo]) === String(v)}" data-action="hueco-set" data-campo="${campo}" data-val="${v}">${txt}</button>`).join('')}
        </div>
      </section>`;
    const porFecha = lista.slice().sort((a, b) => (a.fecha === b.fecha ? a.min - b.min : a.fecha < b.fecha ? -1 : 1));
    body.innerHTML = `
      ${chips('dur', 'Duración', [[30, '30 min'], [60, '1 h'], [120, '2 h'], [180, '3 h'], [240, '4 h']])}
      ${chips('periodo', 'Cuándo', [['semana', 'Esta semana'], ['finde', 'Fin de semana'], ['proxima', 'Próxima semana'], ['mes', '30 días']])}
      ${chips('franja', 'Horario', Object.keys(FRANJAS).map(k => [k, FRANJAS[k][0]]))}

      <section>
        <p class="section-caption" aria-live="polite">${lista.length ? svgMarca('marca-pareja') + 'Los dos libres. Elige hasta 3' : 'Resultados'}</p>
        ${lista.length ? `
          <div class="opciones">
            ${porFecha.map(o => {
              const k = clave(o);
              const activo = h.elegidos.includes(k);
              return `
                <button type="button" class="opcion" role="checkbox" aria-checked="${activo}" data-action="hueco-elegir" data-k="${k}">
                  <span class="opcion-txt"><b>${esc(mayuscula(textoFechaForm(o.fecha)))}${k === mejor ? '<em>Mejor opción</em>' : ''}</b><span class="tabular">${D.textoHora(o.min)} – ${D.textoHora((o.min + o.dur) % 1440)}</span>
                    <small class="${o.notas.length ? 'warn' : ''}">${o.notas.length ? `Ese día: ${esc(o.notas.join(', '))}` : `Libres de ${D.textoHora(o.libreDesde)} a ${D.textoHora(o.libreHasta)}`}</small></span>
                  <span class="check-circle ${activo ? 'checked' : ''}">${activo ? ICONOS.check : ''}</span>
                </button>`;
            }).join('')}
          </div>` : `<div class="empty-day-box">${seSabe ? 'No hay un hueco así. Prueba con menos tiempo, otro horario u otros días.' : `${esc(perfilPareja())} dejó su calendario solo para sí: no se puede saber cuándo está libre.`}</div>`}
      </section>
      ${hayPlanesCapturados() ? '' : '<p class="ics-sub">La agenda está vacía. Agreguen sus planes para que esto sea confiable.</p>'}
      <p class="ics-sub">Los calendarios que cada quien deja solo para sí no se toman en cuenta.</p>
      <button type="button" class="btn-block primary-white" data-action="hueco-proponer" ${n ? '' : 'disabled'}>${n > 1 ? `Proponer ${n} horarios` : n ? `Proponer a ${esc(perfilPareja())}` : 'Elige un horario'}</button>
    `;
  }

  /* --- 6c. Resumen de la semana --- */
  function datosResumen(lunes) {
    const hoy = D.hoyYmd();
    const domingo = D.sumarDias(lunes, 6);
    const vistos = new Set();
    const planes = expandirVista(null, lunes, domingo).filter(it => {
      const k = `${it.eventoId}::${it.fechaOcurrencia}`;
      if (duenoInstancia(it) !== 'ambos' || it.tipo === 'recordatorio' || vistos.has(k)) return false;
      vistos.add(k);
      return true;
    });
    return { hoy, domingo, planes };
  }

  /** Ratos de 2 horas o más para los dos: entre semana desde las 5 pm; en fin de semana, todo el día. */
  function huecosDeSemana(lunes, domingo) {
    const hoy = D.hoyYmd();
    const res = [];
    for (let f = lunes < hoy ? hoy : lunes; f <= domingo; f = D.sumarDias(f, 1)) {
      const base = D.indiceLunes(f) >= 5 ? 9 * 60 : 17 * 60;
      const ini = f === hoy ? Math.max(base, Math.ceil(D.ahoraMinutos() / 30) * 30) : base;
      huecosLibres(f, ini, 23 * 60, 120).forEach(([a, b]) => res.push({ fecha: f, a, b }));
    }
    return res;
  }

  function pintarSheetResumen(header, body) {
    const lunes = UI.sheet.lunes;
    const r = datosResumen(lunes);
    const huecos = hayPlanesCapturados() && seVeAgendaPareja() ? huecosDeSemana(lunes, r.domingo) : [];
    const actual = D.inicioSemanaLunes(r.hoy);

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">Resumen</h2>
      <span style="min-width:68px"></span>
    `;
    const fila = (it, dato) => `
      <button type="button" class="res-fila ${it.completado ? 'done' : ''}" data-action="open-detail" data-event-id="${esc(it.eventoId)}" data-date="${it.fecha}">
        <span class="res-dia">${esc(fechaCorta(it.fecha))}</span>
        <span class="res-tit">${esc(it.titulo)}</span>
        <span class="res-dato tabular">${esc(dato)}</span>
      </button>`;
    const bloque = (titulo, dato, filas, vacio) => `
      <section>
        <p class="section-caption res-cab"><span>${titulo}</span><span class="tabular">${dato}</span></p>
        ${filas ? `<div class="card-group">${filas}</div>` : `<p class="res-vacio">${vacio}</p>`}
      </section>`;

    body.innerHTML = `
      <div class="res-nav">
        <button type="button" class="nav-step-btn" data-action="step-resumen" data-delta="-7" aria-label="Semana anterior">${ICONOS.chevLeft}</button>
        <h3>${lunes === actual ? 'Esta semana' : textoRangoDias(lunes, 7)}</h3>
        <button type="button" class="nav-step-btn" data-action="step-resumen" data-delta="7" aria-label="Semana siguiente">${ICONOS.chevRight}</button>
      </div>
      ${bloque('Planes juntos', r.planes.length || '', r.planes.map(it => fila(it, esPropuestaPendiente(it) ? 'Por confirmar' : it.todoElDia ? 'Todo el día' : D.textoHora(it.iniMinDia))).join(''), 'Ninguno esta semana.')}
      ${r.domingo < r.hoy ? '' : bloque('Huecos para los dos', '', huecos.slice(0, 5).map(h => `
        <button type="button" class="res-fila" data-action="propose-on" data-date="${h.fecha}" data-min="${h.a}">
          <span class="res-dia">${esc(fechaCorta(h.fecha))}</span>
          <span class="res-tit">${D.textoHora(h.a)} – ${D.textoHora(h.b)}</span>
          <span class="res-dato">Proponer</span>
        </button>`).join(''), hayPlanesCapturados() ? 'Sin ratos de 2 horas o más.' : 'Agreguen sus planes para compararlos.')}
      ${r.domingo < r.hoy ? '' : '<button type="button" class="btn-block" data-action="open-hueco">Buscar otro hueco</button>'}
    `;
  }

  /* --- 5. Sincronización Oculta en Google Sheets + Pareja (Código y QR) --- */
  function pintarSheetSync(header, body) {
    const info = Store.obtenerInfoEstado();
    const conectado = !!(Store.S.conn.url && Store.S.conn.clave);
    const perfilActual = Store.P.perfil || 'Arturo';
    const perfilPareja = perfilActual === 'Arturo' ? 'Mariana' : 'Arturo';

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" style="min-width:44px" data-action="open-calendars">Ajustes</button>
      <h2 class="sheet-header-title" id="sheet-title">Pareja y sincronización</h2>
      <button type="button" class="sheet-btn-primary" style="min-width:44px" data-action="close-sheet">Listo</button>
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
          <label style="color:var(--alerta)">Instálala como App en tu iPhone</label>
          <p style="margin:0;font-size:13px;color:var(--text-soft);line-height:1.45">
            En Safari toca <b>Compartir</b> → <b>Agregar a pantalla de inicio</b>. Si ya vinculaste aquí, toca <b>Copiar código</b> abajo para pegarlo en un toque al abrir el ícono negro.
          </p>
        </div>
      </div>
    ` : '';

    body.innerHTML = `
      ${avisoSafariPWA}
      ${svgMarca('marca-pareja')}

      <section>
        ${Store.S.perfilDuplicado ? `
          <div class="card-group" style="border-color:rgba(255,59,48,0.45);margin-bottom:10px">
            <div class="field-stack">
              <label style="color:var(--alerta)">Los dos teléfonos están como ${esc(perfilActual)}</label>
              <p style="margin:0;font-size:13px;color:var(--text-soft);line-height:1.45">Así el historial confunde quién hizo qué y cada quien ve lo que el otro ocultó. Si este teléfono no es de ${esc(perfilActual)}, toca ${esc(perfilPareja)} abajo.</p>
            </div>
          </div>` : ''}
        <p class="section-caption">Este teléfono es de</p>
        <div class="form-segmented" role="radiogroup" aria-label="Perfil activo">
          <button type="button" class="form-seg-btn ${perfilActual === 'Arturo' ? 'active' : ''}" data-action="set-profile" data-profile="Arturo">
            <span class="cal-dot-inline" style="background:${colorPersona('Arturo')};display:inline-block;margin-right:6px"></span>Arturo
          </button>
          <button type="button" class="form-seg-btn ${perfilActual === 'Mariana' ? 'active' : ''}" data-action="set-profile" data-profile="Mariana">
            <span class="cal-dot-inline" style="background:${colorPersona('Mariana')};display:inline-block;margin-right:6px"></span>Mariana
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
            <button type="button" class="pill-btn" data-action="sync-now">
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
              Escanea este QR con la cámara del otro iPhone o envíale el código. Compártelo solo con tu pareja: da acceso a la agenda.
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

      ${conectado ? `
        <button type="button" class="btn-block danger" data-action="disconnect-sheet">Desvincular este teléfono</button>
      ` : `
        <section>
          <p class="section-caption">Vincular este teléfono</p>
          <div class="card-group">
            <div class="field-stack">
              <p style="margin:0 0 4px;font-size:13px;color:var(--text-soft);line-height:1.45">
                Pega la <b>URL /exec</b> de tu Apps Script, o el <b>código de pareja</b> (AG-…) que aparece en el teléfono de ${esc(perfilPareja)}.
              </p>
              <input type="text" id="pair-code-input" class="field-input" aria-label="Código de vinculación" placeholder="Código AG-… o URL /exec" value="${esc(UI.codigoPegado)}" autocomplete="off" autocapitalize="off" spellcheck="false">
              <div class="btn-row-2" style="margin-top:4px">
                <button type="button" class="btn-block" data-action="paste-clipboard-code">Pegar</button>
                <button type="button" class="btn-block primary-white" data-action="apply-pair-code">Vincular</button>
              </div>
            </div>
          </div>
        </section>
      `}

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
    // Hasta 8 días adelante para los avisos de «1 semana antes»
    const evs = expandirVista(Store.filtroAvisos(), D.sumarDias(hoy, -1), D.sumarDias(hoy, 8));

    evs.forEach(ev => {
      if (ev.completado || ev.avisos === 'sin' || ev.esFestivoAuto) return;
      if (ev.fecha !== ev.fechaOcurrencia) return; // solo el día en que empieza
      const baseDt = D.parseYmd(ev.fecha);
      const hm = ev.todoElDiaEvento ? 9 * 60 : D.hmAMinutos(ev.inicioHora || '09:00');
      const eventoMs = new Date(baseDt.getFullYear(), baseDt.getMonth(), baseDt.getDate(), Math.floor(hm / 60), hm % 60, 0).getTime();
      D.listaAvisos(ev.avisos).forEach(minAntes => {
        const disparoMs = eventoMs - minAntes * 60000;
        const clave = `${ev.eventoId}::${ev.fechaOcurrencia}::${minAntes}`;
        if (disparoMs <= desdeMs || disparoMs > ahoraMs || enviados[clave]) return;
        enviados[clave] = ahoraMs;
        const dia = minAntes >= 1440 ? `${fechaCorta(ev.fecha)}, ` : '';
        const hora = ev.todoElDiaEvento ? 'todo el día' : D.textoHora(ev.inicioHora);
        // La notificación se ve con el teléfono bloqueado: lo privado no dice qué es
        const privado = Store.esPrivadoMio(ev.calendarioId);
        dispararNotificacion(privado ? 'Privado' : ev.titulo, `${dia}${hora}${privado ? '' : ` · ${obtenerCalendario(ev.calendarioId).nombre}`}`);
      });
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
      // La agenda se quedó abierta en «hoy»: que siga en hoy y «+» no cree eventos ayer
      if (UI.fechaSel === ultimoHoy && !UI.sheet && !(arrastre && arrastre.activo)) cambiarFechaSeleccionada(hoy);
      ultimoHoy = hoy;
      // Cambió el día (medianoche o la app volvió de una suspensión): redibujar el resaltado de «hoy»
      renderTodo(false);
    } else {
      if (UI.nivel === 'hoy' && !UI.sheet && !arrastre) renderTodo(false);
      const el = document.getElementById('now-time-line');
      if (el) {
        el.style.top = `${(D.ahoraMinutos() / 60) * ALTO_HORA}px`;
        el.firstElementChild.textContent = textoAhora(D.ahoraMinutos());
        despejarHoraActual();
      }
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

  /** Avanza o retrocede lo que muestra la vista. `porSemana`: en Día, al deslizar la tira de arriba. */
  function pasoTemporal(dir, porSemana) {
    if (UI.nivel === 'hoy') UI.nivel = 'dia';
    if (!dir) return;
    if (UI.nivel === 'mes') {
      desplazarseMes(dir);
      return;
    }
    if (UI.nivel === 'anio') {
      UI.anio += dir;
    } else {
      const dias = UI.nivel === 'semana' || porSemana ? 7 : UI.nivel === 'varios' ? DIAS_VARIOS : 1;
      cambiarFechaSeleccionada(D.sumarDias(UI.fechaSel, dias * dir));
    }
    renderTodo(false, transicionPorDelta(dir));
  }

  function irAHoy() {
    const hoy = D.hoyYmd();
    const anioHoy = parseInt(hoy.slice(0, 4), 10);
    const mesHoy = parseInt(hoy.slice(5, 7), 10) - 1;
    const fechaPrevia = UI.fechaSel;

    if (esMesContinuo()) {
      const lejos = Math.abs(indiceMes(anioHoy, mesHoy) - indiceMes(UI.anio, UI.mes));
      const previo = indiceMes(UI.anio, UI.mes);
      const conResumen = UI.panelDia;
      cambiarFechaSeleccionada(hoy);
      UI.panelDia = false;
      if (lejos > 3) {
        renderTodo(false, indiceMes(anioHoy, mesHoy) > previo ? 'slide-left' : 'slide-right');
        return;
      }
      renderTodo(false);
      const y = destinoMes(indiceMes(anioHoy, mesHoy), hoy);
      if (!mqPC.matches && !lejos && !conResumen && Math.abs(global.scrollY - y) < 60) {
        // Ya estaba en hoy: el segundo toque entra al día
        UI.nivel = 'dia';
        renderTodo('instant', 'zoom-in');
      } else {
        global.scrollTo({ top: y, behavior: 'smooth' });
      }
      return;
    }

    const yaEstaba = UI.fechaSel === hoy && UI.anio === anioHoy && UI.mes === mesHoy;
    cambiarFechaSeleccionada(hoy);
    if (yaEstaba && UI.nivel === 'anio' && !mqPC.matches) {
      UI.nivel = 'mes';
      renderTodo(false, 'zoom-in');
    } else if (yaEstaba && (UI.nivel === 'dia' || UI.nivel === 'varios')) {
      centrarScrollDia(true);
    } else {
      renderTodo('instant', hoy > fechaPrevia ? 'slide-left' : hoy < fechaPrevia ? 'slide-right' : 'fade');
    }
  }

  function desplazarseMes(delta) {
    if (!delta) return;
    const dt = new Date(UI.anio, UI.mes + delta, 1);
    if (esMesContinuo()) {
      const y = destinoMes(indiceMes(dt.getFullYear(), dt.getMonth()));
      if (y !== null) global.scrollTo({ top: y, behavior: 'smooth' });
      return;
    }
    UI.anio = dt.getFullYear();
    UI.mes = dt.getMonth();
    UI.fechaSel = fechaParaMes(UI.anio, UI.mes);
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
  async function borrarConDeshacer(eventoId, fecha) {
    const evento = Store.S.eventos.find(x => x.id === eventoId);
    if (!evento) return;
    let alcance = 'todos';
    const serie = D.esSerieEvento(evento);
    if (serie) {
      alcance = await elegirAlcance(esPrimeraFecha(evento, fecha) ? ['solo', 'todos'] : ['solo', 'siguientes', 'todos'],
        'Eliminar evento', `«${evento.titulo}» se repite. Lo que elijas se borra en los dos teléfonos.`, true);
      if (!alcance) return;
    }
    const antes = Object.assign({}, evento);
    const modo = alcance === 'solo' ? 'solo_este' : alcance;
    if (!Store.eliminarEvento(eventoId, modo, fecha)) return;
    const despues = Object.assign({}, evento);
    cerrarSheet();
    renderTodo(false);
    mostrarToast(!serie ? 'Evento eliminado' : { solo: 'Fecha eliminada', siguientes: 'Esta y las siguientes, eliminadas', todos: 'Serie eliminada' }[alcance], {
      texto: 'Deshacer',
      alTocar: () => {
        const listo = alcance === 'siguientes' ? Store.deshacerGuardado(antes, despues) : Store.deshacerEliminacion(eventoId, modo, fecha);
        renderTodo(false);
        mostrarToast(listo ? 'Listo, sigue en la agenda' : 'No se pudo deshacer');
      }
    });
  }

  /** Aplica al borrador lo que se eligió en «Repetir», «Termina» o los avisos. */
  function cambiarRepeticionOAviso(t) {
    const f = UI.form;
    const v = t.value;
    const r = D.leerRegla(f.repeticion);
    const dia = D.indiceLunes(D.parseYmd(f.inicio_fecha));
    const entero = (max) => Math.max(1, Math.min(max, parseInt(v, 10) || 1));
    switch (t.id) {
      case 'form-repeticion':
        f.repMedida = v === 'medida';
        if (v === 'medida') cambiarRegla(r && r.freq === 'W' && r.dias ? {} : !r || r.freq === 'W' ? { freq: 'W', dias: [dia] } : {});
        else if (v === 'nunca') f.repeticion = 'nunca';
        else f.repeticion = D.escribirRegla(Object.assign({}, D.leerRegla(v), r && r.hasta ? { hasta: r.hasta } : r && r.veces ? { veces: r.veces } : {}));
        break;
      case 'form-rep-cada':
        cambiarRegla({ cada: entero(99) });
        break;
      case 'form-rep-unidad':
        cambiarRegla({ freq: v, dias: v === 'W' ? [dia] : undefined, pos: undefined, diasMes: undefined });
        break;
      case 'form-rep-mes':
        if (v === 'varios') break;
        cambiarRegla({
          pos: v.startsWith('pos:') ? Number(v.slice(4)) : undefined,
          dias: v.startsWith('pos:') ? [dia] : undefined,
          diasMes: v === 'ultimo' ? [-1] : undefined
        });
        break;
      case 'form-rep-fin':
        cambiarRegla({ hasta: v === 'fecha' ? D.sumarDias(f.inicio_fecha, r.freq === 'A' ? 365 * 3 : 90) : undefined, veces: v === 'veces' ? 10 : undefined });
        break;
      case 'form-rep-hasta':
        if (v) cambiarRegla({ hasta: v });
        break;
      case 'form-rep-veces':
        cambiarRegla({ veces: entero(999) });
        break;
      case 'form-aviso-1':
      case 'form-aviso-2': {
        const uno = document.getElementById('form-aviso-1');
        const dos = document.getElementById('form-aviso-2');
        const lista = uno.value === 'sin' ? [] : [uno.value].concat(dos && dos.value !== 'sin' && dos.value !== uno.value ? [dos.value] : []);
        f.avisos = lista.join('|') || 'sin';
        f.avisoElegido = true;
        break;
      }
    }
  }

  async function manejarAccion(accion, el, ev) {
    const menuPrevio = UI.menu;
    if (menuPrevio && !accion.startsWith('ver-')) cerrarMenu(accion === 'close-menu');
    if (UI.form && accion.startsWith('form-') && accion !== 'form-tal-cual' && accion !== 'form-sugerencia' && accion !== 'form-de-cero') {
      sincronizarCamposFormEnMemoria();
      fijarLoEntendido();
    }
    switch (accion) {
      case 'form-de-cero': {
        const f = UI.form;
        const ev = f.esNuevo ? null : Store.S.eventos.find(x => x.id === f.id);
        if (ev) iniciarFormularioEditar(ev, f.occ, { otraFecha: f.reproponer });
        else iniciarFormularioNuevo({ fecha: UI.fechaSel, tipo: f.tipo });
        break;
      }

      case 'form-tal-cual':
        UI.form.talCual = true;
        interpretarFormulario();
        repintarPartesForm();
        break;

      case 'form-sugerencia': {
        const molde = Store.S.eventos.find(x => x.id === el.dataset.eventId);
        if (!molde) return;
        sincronizarCamposFormEnMemoria();
        aplicarSugerencia(molde);
        mostrarPaso();
        break;
      }

      case 'form-abrir': {
        const id = el.dataset.paso;
        if (pasosForm(UI.form).abierto === id) pasoContestado(id);
        else {
          UI.form.abierto = id;
          mostrarPaso();
        }
        break;
      }

      case 'form-siguiente':
        pasoContestado(pasosForm(UI.form).abierto);
        break;

      case 'form-dia': {
        const f = UI.form;
        const antes = f.inicio_fecha;
        let hora = f.inicio_hora;
        if (f.esNuevo && !f.horaElegida && !f.todo_el_dia) {
          // La hora todavía es una sugerencia: que tenga sentido para ese día
          const s = horaInicialSugerida(el.dataset.date);
          if (s.fecha === el.dataset.date) hora = `${D.pad2(s.hora)}:00`;
        }
        moverInicioForm(el.dataset.date, hora);
        ajustarReglaAFecha(f, antes);
        pasoContestado('dia');
        break;
      }

      case 'form-varios-dias': {
        const f = UI.form;
        if (esDeVariosDiasForm(f)) {
          f.variosDias = false;
          cuadrarFin(f);
        } else {
          f.variosDias = true;
          f.fin_fecha = D.sumarDias(f.inicio_fecha, 1);
        }
        repintarPartesForm();
        break;
      }

      case 'form-dura': {
        const f = UI.form;
        const ini = D.hmAMinutos(f.inicio_hora);
        fijarHorario(f, f.inicio_fecha, ini, ini + Number(el.dataset.min));
        f.horaElegida = true;
        repintarPartesForm();
        break;
      }

      case 'form-rep-dia': {
        const f = UI.form;
        const d = Number(el.dataset.d);
        const actuales = D.leerRegla(f.repeticion).dias || [D.indiceLunes(D.parseYmd(f.inicio_fecha))];
        const dias = actuales.indexOf(d) >= 0 ? actuales.filter(x => x !== d) : actuales.concat(d).sort((a, b) => a - b);
        if (dias.length) cambiarRegla({ dias });
        f.repMedida = true;
        repintarPartesForm();
        const boton = document.querySelector(`.rep-dia[data-d="${d}"]`);
        if (boton) boton.focus({ preventScroll: true });
        break;
      }

      case 'form-dup-fecha': {
        const f = UI.form;
        const n = parseInt(el.dataset.n, 10);
        const d = D.parseYmd(f.fechaOriginal);
        const mes = new Date(d.getFullYear(), d.getMonth() + n, 1);
        const destino = el.dataset.u === 'd'
          ? (n === 1 ? D.sumarDias(D.hoyYmd(), 1) : D.sumarDias(f.fechaOriginal, n))
          : D.formatYmd(new Date(mes.getFullYear(), mes.getMonth(), Math.min(d.getDate(), D.diasEnMes(mes.getFullYear(), mes.getMonth()))));
        moverInicioForm(destino, f.inicio_hora);
        pasoContestado('dia');
        break;
      }

      case 'close-menu':
        break;

      case 'menu-vista':
      case 'menu-gente': {
        const cual = accion.slice(5);
        if (menuPrevio !== cual) abrirMenu(cual);
        break;
      }

      case 'set-tema': {
        Store.P.tema = AG.tema.valido(el.dataset.val);
        Store.guardarPrefs();
        AG.tema.aplicar(Store.P.tema);
        redibujarColores();
        const elegida = document.querySelector(`[data-action="set-tema"][data-val="${Store.P.tema}"]`);
        if (elegida) elegida.focus({ preventScroll: true });
        break;
      }

      case 'set-hour-format':
        Store.P.hora24 = el.dataset.hours === '24';
        Store.guardarPrefs();
        D.usarFormato24(Store.P.hora24);
        renderTodo(false);
        break;

      case 'step':
        pasoTemporal(parseInt(el.dataset.delta, 10) || 0);
        break;

      case 'lado-mes':
        ladoMes += parseInt(el.dataset.delta, 10) || 0;
        renderLado();
        break;

      case 'lado-dia': {
        const fecha = el.dataset.date;
        cambiarFechaSeleccionada(fecha);
        if (UI.nivel === 'anio' || UI.nivel === 'hoy') UI.nivel = 'mes';
        if (!esMesContinuo()) {
          renderTodo('instant', 'fade');
          break;
        }
        UI.panelDia = true;
        renderTodo(false);
        const y = destinoMes(indiceMes(UI.anio, UI.mes), fecha);
        if (y !== null) global.scrollTo({ top: y, behavior: 'smooth' });
        break;
      }

      case 'toggle-plan':
        Store.P.planAmplio = !Store.P.planAmplio;
        Store.guardarPrefs();
        renderDock();
        medirTopbar();
        break;

      case 'panel-size':
        cambiarPanel(Number(el.dataset.step));
        break;
      case 'panel-add':
        iniciarFormularioNuevo({ fecha: UI.fechaSel, dia: true });
        break;
      case 'close-day-panel':
        cerrarPanelDia();
        break;

      case 'go-today':
        if (UI.nivel === 'hoy') {
          UI.nivel = 'mes';
          renderTodo(false, 'fade');
        } else irAHoy();
        break;

      case 'open-create':
        iniciarFormularioNuevo({ fecha: UI.fechaSel });
        break;

      case 'create-at-hour':
        iniciarFormularioNuevo({ fecha: el.dataset.date || UI.fechaSel, hora: Math.max(0, Math.min(23, parseInt(el.dataset.hour, 10) || 0)) });
        break;

      case 'zoom-to-year':
        UI.nivel = 'anio';
        renderTodo(false, 'zoom-out');
        break;

      case 'select-month-from-year': {
        const m = parseInt(el.dataset.month, 10) || 0;
        UI.mes = m;
        UI.fechaSel = fechaParaMes(UI.anio, m);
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

      case 'set-month-mode': {
        const nuevoModo = el.dataset.mode || 'detallada';
        const cambio = modoMes() !== nuevoModo || UI.nivel !== 'mes';
        Store.P.modoMes = nuevoModo;
        Store.guardarPrefs();
        if (cambio) {
          if (UI.nivel !== 'mes') cambiarFechaSeleccionada(UI.fechaSel);
          UI.nivel = 'mes';
          UI.panelDia = false;
          renderTodo(false, 'fade');
        }
        break;
      }

      case 'tap-month-cell': {
        const fecha = el.dataset.date;
        if (!fecha) return;
        if (UI.panelDia && UI.fechaSel === fecha) {
          cambiarFechaSeleccionada(fecha);
          UI.nivel = 'dia';
          renderTodo('instant', 'zoom-in');
        } else {
          seleccionarDiaEnMes(fecha);
        }
        break;
      }

      case 'select-day-in-strip':
        if (UI.nivel === 'mes') {
          cambiarFechaSeleccionada(el.dataset.date);
          renderTodo(false, 'fade');
          break;
        }
        if (el.dataset.date && el.dataset.date !== UI.fechaSel) {
          const dir = el.dataset.date > UI.fechaSel ? 1 : -1;
          cambiarFechaSeleccionada(el.dataset.date);
          renderTodo(false, transicionPorDelta(dir));
        }
        break;

      case 'quick-actions':
      case 'open-detail':
        ev.stopPropagation();
        abrirSheet({
          rapido: el.dataset.action === 'quick-actions',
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

      case 'move-date': {
        const evento = Store.S.eventos.find(x => x.id === el.dataset.eventId);
        if (evento) {
          iniciarFormularioEditar(evento, el.dataset.occ);
          UI.form.abierto = 'dia';
          mostrarPaso();
        }
        break;
      }
      case 'quick-complete':
        Store.alternarCompletadoInstancia(el.dataset.eventId, el.dataset.occ);
        cerrarSheet();
        break;
      case 'share-event': {
        const fecha = UI.sheet.fecha;
        const evento = expandirVista(null, fecha, fecha).find(e => e.eventoId === el.dataset.eventId);
        if (!evento) return;
        const text = [evento.titulo, D.formatearFechaLarga(fecha), D.textoHorarioInstancia(evento)].join(' · ');
        try {
          if (navigator.share) await navigator.share({ text });
          else {
            await navigator.clipboard.writeText(text);
            mostrarToast('Título, fecha y hora copiados');
          }
        } catch (error) {
          if (error.name !== 'AbortError') mostrarToast('No se pudo compartir');
        }
        break;
      }
      case 'edit-from-detail': {
        const encontrado = Store.S.eventos.find(x => x.id === el.dataset.eventId);
        if (encontrado) iniciarFormularioEditar(encontrado, el.dataset.occ);
        break;
      }

      case 'duplicate-event': {
        const original = Store.S.eventos.find(x => x.id === el.dataset.eventId);
        if (original) iniciarFormularioDuplicar(original, el.dataset.occ);
        break;
      }

      case 'delete-event':
        await borrarConDeshacer(el.dataset.eventId, el.dataset.occ);
        break;

      case 'settings-view':
        abrirSheet({ tipo: 'calendarios', pagina: 'vista' });
        break;
      case 'toggle-view-pref':
        Store.P[el.dataset.key] = Store.P[el.dataset.key] === false;
        guardarVisualizacion();
        break;
      case 'toggle-side': {
        const key = el.dataset.key;
        Store.P[key] = !Store.P[key];
        guardarVisualizacion();
        break;
      }
      case 'settings-list':
      case 'settings-files':
        abrirSheet({ tipo: 'calendarios', pagina: accion === 'settings-list' ? 'lista' : 'datos' });
        break;

      case 'open-calendars':
        UI.nuevoCalAbierto = false;
        UI.calEdit = null;
        abrirSheet({ tipo: 'calendarios' });
        break;

      // La misma lista está en Ajustes, en el menú y en el panel de la computadora
      case 'ver-lista':
        if (menuPrevio) {
          UI.listaMenu = !UI.listaMenu;
          repintarMenuPersonas();
          if (UI.listaMenu) document.querySelector('#app-menu .elegir-cal').scrollIntoView({ block: 'start' });
        } else {
          UI.listaLado = !UI.listaLado;
          renderLado();
        }
        break;

      case 'ver-cal':
        Store.toggleCalendarioVisible(el.dataset.calId);
        if (UI.sheet) pintarSheet();
        repintarMenuPersonas();
        break;

      case 'ver-todos':
        Store.establecerVisibilidadTodos(el.dataset.show === '1');
        if (UI.sheet) pintarSheet();
        repintarMenuPersonas();
        break;

      case 'open-export':
        abrirSheet({
          tipo: 'exportar',
          cals: new Set(calendariosExportables().filter(c => !Store.esPrivadoMio(c.id) && Store.calendariosVisiblesSet().has(c.id)).map(c => c.id))
        });
        break;

      case 'export-cal': {
        const id = el.dataset.calId;
        if (UI.sheet.cals.has(id)) UI.sheet.cals.delete(id);
        else UI.sheet.cals.add(id);
        pintarSheet();
        break;
      }

      case 'do-export':
        await exportarElegidos();
        break;

      case 'import-past':
        UI.sheet.pasados = !UI.sheet.pasados;
        pintarSheet();
        break;

      case 'do-import':
        importarElegidos();
        break;

      case 'open-new-cal':
        UI.nuevoCalAbierto = true;
        UI.nuevoCalNombre = '';
        UI.nuevoCalDueno = null;
        UI.nuevoCalSolo = false;
        UI.calEdit = null;
        pintarSheet();
        document.getElementById('new-cal-name').focus();
        break;

      case 'edit-cal': {
        const cal = Store.calendariosActivos().find(c => c.id === el.dataset.calId);
        if (!cal) return;
        const quien = { dueno: Store.duenoCalendario(cal.id), solo: Store.esPrivadoMio(cal.id) };
        UI.calEdit = { id: cal.id, nombre: cal.nombre, color: colorCal(cal), aviso: avisoDeCalendario(cal.id), ...quien, alAbrir: quien };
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

      case 'cal-dueno':
      case 'cal-solo': {
        const e = UI.calEdit;
        const n = document.getElementById(e ? 'edit-cal-name' : 'new-cal-name');
        let dueno = e ? e.dueno : UI.nuevoCalDueno;
        let solo = e ? e.solo : UI.nuevoCalSolo;
        const motivo = Store.motivoSinOcultar();
        if (accion === 'cal-dueno') {
          dueno = el.dataset.val;
          // Uno individual empieza siendo exclusivo de su dueño
          solo = dueno === perfilYo() && !motivo;
        } else if (!solo && motivo) {
          mostrarToast(motivo);
          return;
        } else {
          solo = !solo;
        }
        if (e) Object.assign(e, { nombre: n ? n.value : e.nombre, dueno, solo });
        else Object.assign(UI, { nuevoCalNombre: n ? n.value : UI.nuevoCalNombre, nuevoCalDueno: dueno, nuevoCalSolo: solo });
        pintarSheet();
        const mismo = document.querySelector(accion === 'cal-solo' ? '[data-action="cal-solo"]' : `[data-action="cal-dueno"][data-val="${dueno}"]`);
        if (mismo) mismo.focus({ preventScroll: true });
        break;
      }

      case 'cal-quitar-frase': {
        const calId = el.dataset.calId;
        const inp = document.getElementById(`unlock-pass-${calId}`);
        if (inp && !inp.value) { mostrarToast('Escribe tu frase'); return; }
        el.disabled = true;
        const r = await Store.quitarFrase(calId, inp ? inp.value : '');
        el.disabled = false;
        if (!r.ok) { mostrarToast(r.error); return; }
        pintarSheet();
        mostrarToast(`«${obtenerCalendario(calId).nombre}» ya no usa frase`);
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
        Store.P.avisosCal = Object.assign({}, Store.P.avisosCal, { [UI.calEdit.id]: UI.calEdit.aviso });
        Store.guardarPrefs();
        const { id, color, dueno, solo, alAbrir } = UI.calEdit;
        // Si aquí no se tocó de quién es, no se manda: la pareja pudo haberlo cambiado mientras tanto
        const cambioDueno = dueno !== alAbrir.dueno || solo !== alAbrir.solo;
        Store.agregarOEditarCalendario(Object.assign({ id, nombre, color }, cambioDueno ? Store.datosDeDueno(id, dueno, solo) : null));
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
          ? `¿Eliminar «${cal.nombre}»? Sus ${n} ${n === 1 ? 'evento pasará' : 'eventos pasarán'} al calendario Novios${Store.esPrivadoMio(calId) ? ` y ${perfilPareja()} ${n === 1 ? 'lo' : 'los'} verá` : ''}.`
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
        if (UI.nuevoCalDueno === null) return;
        const inp = document.getElementById('new-cal-name');
        const nombre = inp ? inp.value.trim() : '';
        if (!nombre) {
          mostrarToast('Escribe el nombre del calendario');
          return;
        }
        Store.agregarOEditarCalendario(Object.assign({ nombre, color: UI.nuevoCalColor },
          Store.datosDeDueno('', UI.nuevoCalDueno, UI.nuevoCalSolo)));
        UI.nuevoCalAbierto = false;
        UI.nuevoCalNombre = '';
        pintarSheet();
        mostrarToast('Calendario agregado');
        break;
      }

      case 'explorar':
        UI.categoria = el.dataset.id;
        UI.busquedaQ = '';
        pintarSheet();
        break;
      case 'olvidar-busqueda':
        Store.P.recientes.splice(Number(el.dataset.i), 1);
        Store.guardarPrefs();
        pintarSheet();
        break;
      case 'buscar-previa':
        UI.busquedaQ = Store.P.recientes[Number(el.dataset.i)];
        pintarSheet();
        break;
      case 'open-search':
        UI.busquedaQ = '';
        UI.categoria = null;
        abrirSheet({ tipo: 'buscar' });
        setTimeout(() => {
          const inp = document.getElementById('search-global-input');
          if (inp) inp.focus();
        }, 180);
        break;

      case 'jump-search-result':
        if (UI.busquedaQ.trim()) {
          const termino = UI.busquedaQ.trim();
          Store.P.recientes = [termino, ...(Store.P.recientes || []).filter(q => q !== termino)].slice(0, 4);
          Store.guardarPrefs();
        }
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

      case 'set-profile': {
        const nuevo = el.dataset.profile === 'Mariana' ? 'Mariana' : 'Arturo';
        if (nuevo === Store.P.perfil && Store.P.perfilConfirmado) break;
        if (nuevo !== Store.P.perfil) {
          const r = await pedirConfirmacion({
            titulo: `¿Este teléfono es de ${nuevo}?`,
            texto: `Desde ahora lo que hagas aquí quedará a nombre de ${nuevo} y verás los calendarios que ${nuevo} dejó solo para sí. Cámbialo solo si el teléfono es de ${nuevo}.`,
            boton: `Sí, soy ${nuevo}`, peligro: false
          });
          if (r !== 'ok') break;
        }
        Store.fijarPerfil(nuevo);
        pintarSheet();
        renderTopbar();
        mostrarToast(`Este teléfono es de ${nuevo}`);
        break;
      }

      case 'sync-now': {
        mostrarToast('Sincronizando con Google Sheets…');
        const r = await Store.sincronizar(true, false);
        pintarSheet();
        mostrarToast(r.ok ? 'Agenda sincronizada' : (r.error || 'No se pudo sincronizar'));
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
        // Sin código válido: si es la URL de Apps Script, es el primer teléfono que conecta
        const urlSola = !datos && /^https:\/\/script\.google(usercontent)?\.com\/\S+/.test(raw) ? raw : '';
        if (!datos && !urlSola) {
          mostrarToast(raw ? 'Eso no parece un código AG-… ni una URL /exec' : 'Pega el código de pareja');
          return;
        }
        const quien = await elegirPerfil();
        if (!quien) return;
        const opcionesVinculo = confirmarVinculo(datos ? datos.url : urlSola);
        if (!opcionesVinculo) return;
        mostrarToast('Vinculando agenda…');
        const res = datos
          ? await Store.configurarConexion(datos.url, datos.clave, quien, opcionesVinculo)
          : await Store.configurarConexion(urlSola, '', quien, opcionesVinculo);
        UI.codigoPegado = '';
        pintarSheet();
        mostrarToast(res.ok ? '¡Agenda vinculada en pareja!' : (res.error || 'Error al vincular'));
        break;
      }

      case 'open-widget':
        abrirSheet({ tipo: 'widget' });
        traerScriptWidget();
        break;

      case 'set-avisos':
        await elegirQuienAvisa(el.dataset.val);
        break;

      case 'copy-widget':
        try {
          await navigator.clipboard.writeText(scriptWidget);
          mostrarToast('Script copiado. Pégalo en Scriptable.');
        } catch (_) {
          mostrarToast('No se pudo copiar. Toca el botón otra vez.');
        }
        break;

      case 'copy-widget-code':
        try {
          await navigator.clipboard.writeText(AG.qr.codificarCodigoPareja(Store.S.conn.url, Store.S.conn.clave, perfilYo()));
          // Desde aquí avisa Scriptable; si la app siguiera avisando, todo sonaría dos veces
          Store.P.avisosLocales = false;
          Store.P.avisosScriptable = true;
          Store.guardarPrefs();
          pintarSheet();
          mostrarToast('Código copiado. Ahora avisa Scriptable.');
        } catch (_) {
          mostrarToast('No se pudo copiar. Toca el botón otra vez.');
        }
        break;

      case 'form-set-type':
        UI.form.tipo = el.dataset.val === 'recordatorio' ? 'recordatorio' : 'evento';
        if (UI.form.esNuevo && UI.form.tipo === 'recordatorio' && UI.form.calendario_id === 'novios') {
          UI.form.calendario_id = 'recordatorios';
        } else if (UI.form.esNuevo && UI.form.tipo === 'evento' && UI.form.calendario_id === 'recordatorios' && UI.form.para) {
          aplicarParaEnFormulario(UI.form.para);
        }
        pintarSheet();
        break;

      case 'form-toggle-allday':
        {
          const f = UI.form;
          const varios = esDeVariosDiasForm(f);
          f.todo_el_dia = !f.todo_el_dia;
          f.horaElegida = !f.todo_el_dia;
          if (!varios) cuadrarFin(f);
        }
        pintarSheet();
        break;

      case 'form-guest-preset':
        UI.form.invitados = el.dataset.val || '';
        pintarSheet();
        break;

      case 'set-level': {
        const nivel = el.dataset.level;
        if (nivel === 'hoy' || UI.nivel === 'hoy') {
          UI.nivel = nivel;
          cambiarFechaSeleccionada(D.hoyYmd());
          renderTodo('instant', 'fade');
          break;
        }
        const idxNuevo = NIVELES_ORDEN.indexOf(nivel);
        if (idxNuevo < 0 || nivel === UI.nivel) return;
        const idxPrev = NIVELES_ORDEN.indexOf(UI.nivel);
        if (nivel === 'anio') UI.anio = D.parseYmd(UI.fechaSel).getFullYear();
        else cambiarFechaSeleccionada(UI.fechaSel);
        UI.nivel = nivel;
        renderTodo('instant', idxNuevo > idxPrev ? 'zoom-in' : 'zoom-out');
        break;
      }

      case 'set-foco':
        Store.fijarFoco(el.dataset.foco || 'todos');
        break;

      case 'propose-on': {
        ev.stopPropagation();
        const fecha = el.dataset.date || UI.fechaSel;
        const min = parseInt(el.dataset.min, 10);
        const hora = isNaN(min) ? horaParaProponer(fecha) : Math.min(22, Math.ceil(min / 60));
        iniciarFormularioNuevo({ fecha, hora, min: isNaN(min) ? undefined : min, duracion: Number(el.dataset.duration), para: 'juntos' });
        // El día y la hora que solo son una sugerencia se preguntan
        if (isNaN(min)) UI.form.vistos.hora = false;
        if (el.classList.contains('next-plan')) UI.form.vistos.dia = false;
        UI.form.enviarPropuesta = true;
        pintarSheet();
        break;
      }

      case 'open-inbox':
        UI.cambiosDesde = null;
        if (propuestasParaMi().length) UI.bandejaTab = 'nuevas';
        else if (cambiosSinVer()) UI.bandejaTab = 'cambios';
        abrirSheet({ tipo: 'bandeja' });
        break;

      case 'inbox-tab':
        UI.cambiosDesde = null;
        UI.bandejaTab = el.dataset.tab || 'nuevas';
        pintarSheet();
        break;

      case 'proposal-pick':
        UI.eleccion[el.dataset.eventId] = parseInt(el.dataset.i, 10) || 0;
        pintarSheet();
        break;

      case 'proposal-accept': {
        const e = Store.S.eventos.find(x => x.id === el.dataset.eventId);
        if (!e) return;
        const i = eleccionDe(e);
        const o = opcionesPropuesta(e)[i];
        if (UI.sheet && UI.sheet.tipo === 'detalle') UI.sheet.fecha = o.fecha;
        Store.responderPropuesta(e.id, 'aceptada', i);
        delete UI.eleccion[e.id];
        AG.mov.aceptado(svgMarca('encuentro-marca'), e.titulo);
        mostrarToast(`Plan aceptado: ${textoCuando({ fecha: o.fecha, todoElDia: o.todoElDia, iniMinDia: o.ini })}`);
        pintarSheet();
        break;
      }

      case 'open-resumen':
        abrirSheet({ tipo: 'resumen', lunes: el.dataset.date || D.inicioSemanaLunes(D.hoyYmd()) });
        break;

      case 'step-resumen':
        UI.sheet.lunes = D.sumarDias(UI.sheet.lunes, parseInt(el.dataset.delta, 10) || 0);
        pintarSheet();
        break;

      case 'open-hueco':
        UI.hueco.elegidos = [];
        // En domingo ya casi no queda semana
        UI.hueco.periodo = D.indiceLunes(D.hoyYmd()) === 6 ? 'proxima' : 'semana';
        abrirSheet({ tipo: 'hueco' });
        break;

      case 'hueco-set':
        UI.hueco[el.dataset.campo] = el.dataset.campo === 'dur' ? Number(el.dataset.val) : el.dataset.val;
        UI.hueco.elegidos = [];
        pintarSheet();
        break;

      case 'hueco-elegir': {
        const h = UI.hueco;
        const k = el.dataset.k;
        if (h.elegidos.includes(k)) h.elegidos = h.elegidos.filter(x => x !== k);
        else if (h.elegidos.length >= 3) mostrarToast('Máximo 3 horarios');
        else h.elegidos.push(k);
        pintarSheet();
        break;
      }

      case 'hueco-proponer': {
        const h = UI.hueco;
        const ops = h.elegidos.map(k => ({ fecha: k.split(' ')[0], min: Number(k.split(' ')[1]) }))
          .sort((a, b) => (a.fecha === b.fecha ? a.min - b.min : a.fecha < b.fecha ? -1 : 1));
        if (!ops.length) return;
        iniciarFormularioNuevo({ fecha: ops[0].fecha, min: ops[0].min, para: 'juntos' });
        fijarHorario(UI.form, ops[0].fecha, ops[0].min, ops[0].min + h.dur);
        UI.form.enviarPropuesta = true;
        UI.form.horarios = ops.slice(1).map(o => ({ fecha: o.fecha, hora: D.minutosAHm(o.min) }));
        pintarSheet();
        const inp = document.getElementById('form-titulo-input');
        if (inp) inp.focus({ preventScroll: true });
        break;
      }

      case 'form-otro-horario':
        sincronizarCamposFormEnMemoria();
        fijarLoEntendido();
        if (UI.form.horarios.length < 2) UI.form.horarios.push(sugerirOtroHorario(UI.form));
        pintarSheet();
        break;

      case 'form-quitar-horario':
        sincronizarCamposFormEnMemoria();
        UI.form.horarios.splice(parseInt(el.dataset.i, 10), 1);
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
        if (encontrado) iniciarFormularioEditar(encontrado, '', { otraFecha: true });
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

      case 'form-set-para':
        aplicarParaEnFormulario(el.dataset.val);
        pasoContestado('para');
        break;

      case 'form-toggle-proposal':
        UI.form.enviarPropuesta = !UI.form.enviarPropuesta;
        pintarSheet();
        break;

      case 'form-pick-slot': {
        const f = UI.form;
        const ini = parseInt(el.dataset.min, 10);
        if (isNaN(ini)) return;
        let dur = f.fin_fecha === f.inicio_fecha ? D.hmAMinutos(f.fin_hora) - D.hmAMinutos(f.inicio_hora) : 60;
        if (!(dur > 0)) dur = 60;
        f.inicio_hora = D.minutosAHm(ini);
        f.horaElegida = true;
        f.fin_fecha = f.inicio_fecha;
        f.fin_hora = D.minutosAHm(Math.min(1439, ini + dur));
        pintarSheet();
        break;
      }

      case 'save-form':
        guardarFormularioActual();
        break;

      case 'close-sheet':
        if (UI.form && el.classList.contains('sheet-btn-cancel')) UI.form.cerrado = true;
        cerrarSheet();
        break;
    }
  }

  /* =========================================================================
     Listeners del Documento y Gestos Táctiles
     ========================================================================= */
  function registrarEventosDOM() {
    document.querySelectorAll('[data-resize]').forEach(tirador => {
      const id = tirador.dataset.resize;
      const key = id + 'Ancho';
      const ajustar = valor => {
        Store.P[key] = Math.max(id === 'lado' ? 240 : 288, Math.min(valor, id === 'lado' ? 340 : 408));
        document.documentElement.style.setProperty('--' + id + '-ancho', Store.P[key] + 'px');
        tirador.setAttribute('aria-valuenow', Store.P[key]);
      };
      tirador.addEventListener('pointerdown', e => tirador.setPointerCapture(e.pointerId));
      tirador.addEventListener('pointermove', e => {
        if (tirador.hasPointerCapture(e.pointerId)) ajustar(id === 'lado' ? e.clientX : document.documentElement.clientWidth - e.clientX);
      });
      tirador.addEventListener('lostpointercapture', guardarVisualizacion);
      tirador.addEventListener('keydown', e => {
        if (!['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        e.preventDefault();
        e.stopPropagation();
        ajustar(Number(tirador.getAttribute('aria-valuenow')) + (e.key === 'ArrowLeft' ? -12 : 12) * (id === 'lado' ? 1 : -1));
        guardarVisualizacion();
      });
    });
    const panelDia = document.getElementById('day-panel');
    let inicioPanel;
    panelDia.addEventListener('touchstart', e => {
      inicioPanel = e.touches.length === 1 && e.target.closest('.asa-panel, .day-panel-head, .conteo') ? e.touches[0].clientY : null;
    }, { passive: true });
    panelDia.addEventListener('touchend', e => {
      if (inicioPanel == null || !e.changedTouches.length) return;
      const delta = inicioPanel - e.changedTouches[0].clientY;
      inicioPanel = null;
      if (Math.abs(delta) > 32) {
        if (e.cancelable) e.preventDefault();
        cambiarPanel(Math.sign(delta));
      }
    }, { passive: false });
    registrarArrastreDias();           // antes que los demás gestos: así saben que el dedo ya lleva algo
    document.addEventListener('click', ev => {
      const btn = ev.target.closest('[data-action]');
      if (!btn) {
        // En computadora el campo de fecha u hora solo abría su selector al atinarle al icono
        const chip = mqRaton.matches && ev.target.closest('.dt-chip input');
        if (chip && chip.showPicker) try { chip.showPicker(); } catch (_) {}
        return;
      }
      const menu = UI.menu;
      manejarAccion(btn.dataset.action, btn, ev);
      // Al elegir algo del menú, el foco vuelve a su botón para no perder el lugar con VoiceOver
      const ae = document.activeElement;
      const perdido = !ae || ae === document.body || Boolean(ae.closest('#app-menu'));
      if (menu && !UI.menu && !UI.sheet && perdido) {
        const boton = document.getElementById(`btn-menu-${menu}`);
        if (boton) boton.focus({ preventScroll: true });
      }
    });

    document.addEventListener('change', ev => {
      const t = ev.target;
      if (t.dataset.viewPref) {
        Store.P[t.dataset.viewPref] = t.value;
        guardarVisualizacion();
        return;
      }
      if (t.id === 'edit-cal-aviso' && UI.calEdit) UI.calEdit.aviso = t.value;
      if (t.id === 'ics-archivo' && t.files && t.files[0]) {
        abrirImportacion(t.files[0]);
        t.value = '';
        return;
      }
      if (t.id === 'import-cal' && UI.sheet && UI.sheet.tipo === 'importar') {
        UI.sheet.calId = t.value;
        pintarSheet();
        return;
      }
      if (!UI.form) return;
      sincronizarCamposFormEnMemoria();
      if (t.id === 'form-titulo-input') return;
      fijarLoEntendido();

      if (t.id === 'form-inicio-fecha' && t.value) {
        const antes = UI.form.inicio_fecha;
        moverInicioForm(t.value, UI.form.inicio_hora);
        ajustarReglaAFecha(UI.form, antes);
        repintarPartesForm();
      } else if (t.id === 'form-fin-fecha' && t.value) {
        UI.form.fin_fecha = t.value;
        repintarPartesForm();
      } else if (t.id === 'form-inicio-hora' && t.value) {
        UI.form.horaElegida = true;
        moverInicioForm(UI.form.inicio_fecha, t.value);
        repintarPartesForm();
      } else if (t.id === 'form-fin-hora' && t.value) {
        const varios = esDeVariosDiasForm(UI.form);
        UI.form.fin_hora = t.value;
        UI.form.horaElegida = true;
        if (!varios) cuadrarFin(UI.form);
        repintarPartesForm();
      } else if (t.id === 'form-calendario') {
        UI.form.calendario_id = t.value;
        UI.form.para = paraDesdeCalendario(t.value);
        // En uno de una sola persona, un evento nuevo no invita a la otra
        if (UI.form.esNuevo && Store.duenoCalendario(t.value)) UI.form.invitados = Store.duenoCalendario(t.value);
        if (UI.form.para !== 'pareja' && UI.form.para !== 'juntos') UI.form.enviarPropuesta = false;
        pintarSheet();
      } else if (/^form-alt-(fecha|hora)-\d$/.test(t.id) && t.value) {
        const [, , campo, i] = t.id.split('-');
        UI.form.horarios[i][campo] = t.value;
        pintarSheet();
      } else if (/^form-(rep|aviso)/.test(t.id)) {
        cambiarRepeticionOAviso(t);
        // Los números ya se leyeron al escribirlos; repintar aquí se comería el siguiente toque
        if (t.type !== 'number') repintarPartesForm();
      }
    });

    document.addEventListener('input', ev => {
      if (ev.target.id === 'new-cal-name') {
        UI.nuevoCalNombre = ev.target.value;
        document.querySelector('[data-action="create-new-cal"]').disabled = UI.nuevoCalDueno === null || !UI.nuevoCalNombre.trim();
      }
      if (ev.target.id === 'edit-cal-name' && UI.calEdit) UI.calEdit.nombre = ev.target.value;
      if (ev.target && ev.target.id === 'form-titulo-input' && UI.form) {
        UI.form.escribiendo = true;
        sincronizarCamposFormEnMemoria();
        interpretarFormulario();
        repintarPartesForm();
        return;
      }
      if (ev.target && UI.form && /^form-rep-(cada|veces)$/.test(ev.target.id)) {
        cambiarRepeticionOAviso(ev.target);
        const res = document.getElementById('form-rep-resumen');
        if (res) res.textContent = resumenRepeticion(UI.form);
        return;
      }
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
        if (arrastre) {
          terminarArrastre();
          return;
        }
        if (UI.menu) {
          cerrarMenu(true);
          return;
        }
        if (UI.sheet) {
          cerrarSheet();
          return;
        }
        if (UI.panelDia) {
          cerrarPanelDia();
          return;
        }
        const ae = document.activeElement;
        if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return;
        if (UI.nivel === 'dia' || UI.nivel === 'semana' || UI.nivel === 'varios') {
          UI.nivel = 'mes';
          renderTodo(false, 'zoom-out');
        } else if (UI.nivel === 'mes') {
          UI.nivel = 'anio';
          renderTodo(false, 'zoom-out');
        }
        return;
      }
      if (ev.key === 'Enter' && !ev.isComposing && ev.target && ev.target.id === 'form-titulo-input') {
        ev.preventDefault();
        const f = UI.form;
        if (!f) return;
        // Con la fecha en el mismo renglón («Cena viernes 8 pm») o ya todo contestado, Enter guarda
        const { abierto } = pasosForm(f);
        if (f.esNuevo && !f.duplicado && (f.entendido || !abierto)) guardarFormularioActual();
        else if (abierto) mostrarPaso();
        else ev.target.blur();
        return;
      }
      if (ev.key === 'Enter' && !ev.isComposing && UI.form && ev.target && ev.target.matches && ev.target.matches('.paso-cuerpo input')) {
        ev.preventDefault();
        ev.target.blur();              // que el campo avise su último cambio
        manejarAccion('form-siguiente', ev.target, ev);
        return;
      }
      if (ev.key === 'Enter' && ev.target && ev.target.id === 'note-input') {
        ev.preventDefault();
        const btn = document.querySelector('[data-action="send-comment"]');
        if (btn) manejarAccion('send-comment', btn, ev);
        return;
      }
      if (UI.menu && (ev.key === 'ArrowDown' || ev.key === 'ArrowUp')) {
        ev.preventDefault();
        const ops = Array.from(document.querySelectorAll('#app-menu button'));
        const i = ops.indexOf(document.activeElement);
        ops[(i + (ev.key === 'ArrowDown' ? 1 : -1) + ops.length) % ops.length].focus();
        return;
      }
      if (UI.menu || UI.sheet || ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if ((ev.key === 'Enter' || ev.key === ' ') && ev.target && ev.target.matches && ev.target.matches('[role="button"]:not(button)')) {
        ev.preventDefault();
        ev.target.click();
        return;
      }
      const ae = document.activeElement;
      if (ae && (/^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName) || ae.isContentEditable)) return;

      if (ev.key === 'ArrowLeft') {
        ev.preventDefault();
        pasoTemporal(-1);
      } else if (ev.key === 'ArrowRight') {
        ev.preventDefault();
        pasoTemporal(1);
      } else if (/^[th]$/i.test(ev.key)) {
        ev.preventDefault();
        irAHoy();
      } else if (/^n$/i.test(ev.key)) {
        ev.preventDefault();
        iniciarFormularioNuevo({ fecha: UI.fechaSel });
      } else if (ev.key === '/' || /^[amsvd]$/i.test(ev.key)) {
        const k = ev.key.toLowerCase();
        const nivel = { a: 'anio', m: 'mes', s: 'semana', v: 'varios', d: 'dia' }[k];
        ev.preventDefault();
        manejarAccion(k === '/' ? 'open-search' : 'set-level', { dataset: { level: nivel } }, ev);
      }
    });

    // Gestos táctiles horizontales con seguimiento en tiempo real (Swipe entre año, mes, semana o día)
    let touchX0 = null;
    let touchY0 = 0;
    let touchT0 = 0;
    let swipeLock = null;
    let enTira = false;                // el gesto empezó en la tira de la semana (vista Día)
    let swipeDx = 0;
    let snapTimer = null;
    let diaX = 0;                      // dónde empezó la presión sobre un día del Mes
    let diaY = 0;
    const stage = document.getElementById('view-stage');
    if (stage) {
      stage.addEventListener('touchstart', e => {
        // En Mes continuo se navega hacia arriba y abajo, no de lado
        gestoTomado = false;
        if (e.touches.length !== 1 || UI.sheet || esMesContinuo()) return;
        enTira = Boolean(e.target && e.target.closest && e.target.closest('#week-strip-bar'));
        clearTimeout(snapTimer);
        touchX0 = e.touches[0].clientX;
        touchY0 = e.touches[0].clientY;
        touchT0 = performance.now();
        swipeLock = null;
        swipeDx = 0;
      }, { passive: true });

      stage.addEventListener('touchmove', e => {
        if (touchX0 === null || gestoTomado || UI.sheet || e.touches.length !== 1) return;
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
        if (gestoTomado) {
          touchX0 = null;
          swipeLock = null;
          return;
        }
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
          pasoTemporal(dx < 0 ? 1 : -1, enTira);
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

      // En Mes, mantener presionado un día crea un evento en esa fecha
      let diaPresionado = null;
      let timerDia = null;
      const soltarDia = () => {
        clearTimeout(timerDia);
        if (diaPresionado) diaPresionado.classList.remove('presionado');
        diaPresionado = null;
      };
      stage.addEventListener('touchstart', e => {
        soltarDia();
        const celda = e.touches.length === 1 && !UI.sheet && !UI.menu && e.target.closest('.m-dia[data-date]');
        if (!celda) return;
        const t = e.touches[0];
        touchX0 = null;
        diaX = t.clientX;
        diaY = t.clientY;
        timerDia = setTimeout(() => {
          if (arrastre && arrastre.activo) return; // se tomó un evento, no el día
          diaPresionado = celda;
          celda.classList.add('presionado');
        }, MS_PRESION);
      }, { passive: true });
      stage.addEventListener('touchmove', e => {
        const t = e.touches[0];
        if (Math.abs(t.clientX - diaX) > 9 || Math.abs(t.clientY - diaY) > 9) soltarDia();
      }, { passive: true });
      stage.addEventListener('touchcancel', soltarDia, { passive: true });
      stage.addEventListener('touchend', e => {
        const fecha = diaPresionado && diaPresionado.dataset.date;
        soltarDia();
        if (!fecha) return;
        if (e.cancelable) e.preventDefault();
        iniciarFormularioNuevo({ fecha, dia: true });
      }, { passive: false });
      stage.addEventListener('contextmenu', e => { if (e.target.closest('.m-dia')) e.preventDefault(); });
      stage.addEventListener('touchcancel', finalizarSwipeStage, { passive: true });
    }

    // Deslizar hacia abajo para cerrar hojas modales (estilo iOS)
    function registrarCierre(sheetPanel, sheetBackdrop, sheetBody, abierto, cerrar) {
      let shY0 = null;
      let shX0 = 0;
      let shT0 = 0;
      let shDragging = false;
      let shDy = 0;
      let shEnBody = false;

      sheetPanel.addEventListener('touchstart', e => {
        if (!abierto() || e.touches.length !== 1) return;
        const enCabecera = Boolean(e.target && e.target.closest && e.target.closest('.sheet-grabber, .sheet-header, .cab-menu'));
        const enBodyArriba = sheetBody.contains(e.target) && sheetBody.scrollTop <= 0;
        if (!enCabecera && !enBodyArriba) return;
        shY0 = e.touches[0].clientY;
        shX0 = e.touches[0].clientX;
        shT0 = performance.now();
        shDragging = false;
        shDy = 0;
        shEnBody = !enCabecera;
      }, { passive: true });

      sheetPanel.addEventListener('touchmove', e => {
        if (shY0 === null || !abierto() || e.touches.length !== 1) return;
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
          cerrar();
        }
      };

      sheetPanel.addEventListener('touchend', finalizarDragSheet, { passive: true });
      sheetPanel.addEventListener('touchcancel', finalizarDragSheet, { passive: true });
    }

    const menu = document.getElementById('app-menu');
    registrarCierre(menu, document.getElementById('menu-backdrop'), menu, () => UI.menu, () => cerrarMenu(true));
    registrarCierre(document.getElementById('sheet-panel'), document.getElementById('sheet-backdrop'),
      document.getElementById('sheet-body'), () => UI.sheet, cerrarSheet);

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
        const quien = await elegirPerfil();
        if (!quien) return;
        const opcionesVinculo = confirmarVinculo(dec.url);
        if (!opcionesVinculo) return;
        mostrarToast('Conectando agenda compartida…');
        const res = await Store.configurarConexion(dec.url, dec.clave, quien, opcionesVinculo);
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

  /** En computadora la ventana cambia de tamaño: el mes se vuelve a medir para llenarla. */
  let timerTamano = null;
  let anchoPrevio = global.innerWidth;
  function alCambiarTamano() {
    medirTopbar();
    clearTimeout(timerTamano);
    timerTamano = setTimeout(() => {
      const ancho = anchoPrevio !== global.innerWidth;
      anchoPrevio = global.innerWidth;
      // En el teléfono la barra de Safari cambia el alto a cada rato: ahí solo cuenta el ancho
      if (!ancho && !mqPC.matches) return;
      renderTopbar();
      medirTopbar();
      if (esMesContinuo() && flujo && medidasMes(flujo.modo).fila !== flujo.fila) flujo = null;
      renderTodo(false);
      medirTopbar();
    }, 120);
  }

  function iniciar() {
    D.usarFormato24(Store.P.hora24);
    AG.tema.alCambiarSistema(redibujarColores);
    registrarEventosDOM();
    registrarPinza();
    try { global.history.scrollRestoration = 'manual'; } catch (_) {}
    global.addEventListener('resize', alCambiarTamano);
    global.addEventListener('scroll', () => {
      if (scrollPendiente || UI.nivel !== 'mes') return;
      scrollPendiente = true;
      requestAnimationFrame(alDesplazar);
    }, { passive: true });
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
      if (motivo === 'memoria') {
        // Con botón se queda 7 segundos y el texto usa dos renglones en lugar de cortarse
        mostrarToast('No se guardó en este teléfono: la memoria está llena', { texto: 'Entendido', alTocar: () => {} });
        return;
      }
      if (motivo === 'pareja') {
        avisarDeLaPareja(Store.S.avisoPareja);
        return;
      }
      if (motivo === 'perfil') {
        if (Store.S.perfilDuplicado) {
          mostrarToast(`Los dos teléfonos están como ${Store.S.perfilDuplicado}`, { texto: 'Revisar', alTocar: () => abrirSheet({ tipo: 'sync' }) });
        }
        if (UI.sheet && UI.sheet.tipo === 'sync') pintarSheet();
        return;
      }
      if (motivo === 'sync-status') {
        renderTopbar();
        if (UI.sheet && UI.sheet.tipo === 'sync') pintarSheet();
        const filaSync = document.getElementById('sync-row');
        if (filaSync) filaSync.outerHTML = htmlFilaSync();
      } else {
        datosVersion++;
        renderTodo(false);
        if (UI.sheet && ['calendarios', 'detalle', 'sync', 'bandeja', 'resumen', 'hueco'].indexOf(UI.sheet.tipo) >= 0 &&
            !escribiendoEnSheet()) {
          pintarSheet();
        }
      }
    });

    // Atajo de ícono ?vista=dia: se aplica antes del primer dibujo
    const vistaInicial = new URLSearchParams(global.location.search).get('vista') || Store.P.vistaInicial;
    if (Object.hasOwn(NOMBRES_NIVEL, vistaInicial)) {
      UI.nivel = vistaInicial;
    }
    // La primera vez, lo anterior no cuenta como nuevo
    if (!Store.P.cambiosVistos) {
      Store.P.cambiosVistos = new Date().toISOString();
      Store.guardarPrefs();
    }
    renderTodo('instant');
    procesarParametrosIniciales();
    // Abrir un enlace #vincular=… con la app ya abierta en la misma pestaña
    global.addEventListener('hashchange', () => {
      if ((global.location.hash || '').includes('vincular=')) procesarParametrosIniciales();
    });

    if (Store.S.conn.url && Store.S.conn.clave) {
      if (!Store.P.perfilConfirmado && !(global.location.hash || '').includes('vincular=')) {
        setTimeout(async () => {
          const quien = await elegirPerfil('Confirma quién usa este teléfono. Lo que hagas aquí quedará a ese nombre en el historial, y solo aquí verás los calendarios que dejes solo para ti.');
          if (quien) {
            Store.fijarPerfil(quien);
            renderTodo(false);
          }
        }, 400);
      }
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
