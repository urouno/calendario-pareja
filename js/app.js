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
    users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    qr: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h7M20 20v0"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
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
    nivel: 'mes',                      // 'anio' | 'mes' | 'dia'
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
    codigoPegado: ''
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

  function mostrarToast(msg) {
    const el = document.getElementById('app-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function esIOS() {
    return /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function esStandalonePWA() {
    return !!navigator.standalone || global.matchMedia('(display-mode: standalone)').matches;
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
    } else {
      stage.innerHTML = htmlVistaDia();
      if (scrollDiaHora) {
        requestAnimationFrame(() => centrarScrollDia());
      }
    }

    revisarAvisosLocales();
  }

  function renderTopbar() {
    const row = document.getElementById('topbar-row');
    const modesBar = document.getElementById('month-modes-bar');
    if (!row || !modesBar) return;

    const infoSync = Store.obtenerInfoEstado();
    const cals = Store.calendariosActivos();
    const vis = Store.calendariosVisiblesSet();
    const hayOcultos = vis.size < cals.length;

    const inicialPerfil = (Store.P.perfil || 'Arturo').slice(0, 1).toUpperCase();
    const derechaHTML = `
      <div class="topbar-right">
        <button type="button" class="sync-pill-btn" data-sync="${infoSync.codigo}" data-action="open-sync" aria-label="Pareja y sincronización: ${esc(infoSync.titulo)}" title="${esc(infoSync.titulo)}">
          <span class="sync-dot"></span>
          <span>${esc(inicialPerfil)}</span>
        </button>
        <button type="button" class="icon-btn" data-action="open-search" aria-label="Buscar eventos">
          ${ICONOS.search}
        </button>
        <button type="button" class="icon-btn" data-action="open-calendars" aria-label="Calendarios y filtros">
          ${UI.nivel === 'anio' ? ICONOS.calendars : ICONOS.sliders}
          ${hayOcultos ? '<span class="filter-badge" aria-hidden="true"></span>' : ''}
        </button>
      </div>
    `;

    if (UI.nivel === 'anio') {
      modesBar.hidden = true;
      row.innerHTML = `
        <div class="year-header-nav">
          <h1 class="year-title-big tabular">${UI.anio}</h1>
          <button type="button" class="nav-step-btn" data-action="step-year" data-delta="-1" aria-label="Año anterior">${ICONOS.chevLeft}</button>
          <button type="button" class="nav-step-btn" data-action="step-year" data-delta="1" aria-label="Año siguiente">${ICONOS.chevRight}</button>
        </div>
        ${derechaHTML}
      `;
    } else if (UI.nivel === 'mes') {
      modesBar.hidden = false;
      const modo = Store.P.modoMes || 'detallada';
      ['compacta', 'apilada', 'detallada', 'lista'].forEach(m => {
        const b = document.getElementById(`mode-btn-${m}`);
        if (b) {
          b.classList.toggle('active', m === modo);
          b.setAttribute('aria-selected', String(m === modo));
        }
      });

      row.innerHTML = `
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
    } else {
      modesBar.hidden = true;
      const d = D.parseYmd(UI.fechaSel);
      const nombreMes = D.MESES[d.getMonth()];
      row.innerHTML = `
        <div class="topbar-left">
          <button type="button" class="back-btn" data-action="zoom-to-month" aria-label="Volver a ${nombreMes}">
            ${ICONOS.back}
            <span>${nombreMes}</span>
          </button>
        </div>
        <div class="topbar-center">
          <h1 class="topbar-title tabular">${D.formatearTituloDia(UI.fechaSel)}</h1>
        </div>
        ${derechaHTML}
      `;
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
      Store.S.eventos,
      visibles,
      `${UI.anio}-01-01`,
      `${UI.anio}-12-31`
    );

    // Mapa ligero de primer color relevante por fecha (priorizando eventos propios sobre festivos automáticos)
    const colorPorFecha = new Map();
    for (let i = 0; i < instanciasAnio.length; i++) {
      const it = instanciasAnio[i];
      if (it.esFestivoAuto) continue;
      if (!colorPorFecha.has(it.fecha)) {
        colorPorFecha.set(it.fecha, obtenerCalendario(it.calendarioId).color);
      }
    }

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
        const dotColor = !esHoy ? colorPorFecha.get(fechaStr) : '';

        celdas += `
          <div class="mini-day tabular ${wknd ? 'wknd' : ''} ${esHoy ? 'is-today' : ''}">
            <span>${d}</span>
            ${dotColor ? `<i class="mini-day-dot" style="background:${dotColor}"></i>` : ''}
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

    return `<section class="year-grid" id="year-grid">${htmlMeses}</section>`;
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
    const instancias = D.expandirEventosEnRango(Store.S.eventos, visibles, desde, hasta);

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
        const dots = evs.slice(0, 4).map(ev =>
          `<i style="background:${obtenerCalendario(ev.calendarioId).color}"></i>`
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
          <div class="cell-pill ${ev.completado ? 'done' : ''}" style="${varsColorCalendario(ev.calendarioId)}" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${c.fecha}">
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
          ${calsVisibles.map(c => `<span class="legend-chip"><i style="background:${colorCal(c)}"></i>${esc(c.nombre)}</span>`).join('')}
        </div>
      `;
    }

    const delDiaSel = porDia.get(UI.fechaSel) || D.expandirEventosEnRango(Store.S.eventos, visibles, UI.fechaSel, UI.fechaSel);
    const esSelHoy = UI.fechaSel === hoy;

    const resumenHTML = `
      <section class="day-summary-panel">
        <div class="day-summary-header">
          <h2 class="day-summary-title">${esc(D.formatearFechaLarga(UI.fechaSel))}</h2>
          <div class="day-summary-actions">
            ${esSelHoy ? `<span class="day-summary-badge">Hoy${delDiaSel.length ? ' · ' + delDiaSel.length : ''}</span>` : ''}
            <button type="button" class="open-day-link" data-action="zoom-to-day" data-date="${UI.fechaSel}">
              Ver día ›
            </button>
          </div>
        </div>
        ${delDiaSel.length
          ? `<div class="agenda-card-list">${delDiaSel.map(ev => htmlTarjetaEventoFila(ev, hoy)).join('')}</div>`
          : `<button type="button" class="empty-day-box" style="width:100%" data-action="open-create">Sin eventos programados · Toca aquí o <b>+</b> para agregar</button>`
        }
      </section>
    `;

    return `
      ${cabDias}
      <div class="month-grid mode-${modo}" id="month-grid">${htmlCeldas}</div>
      ${leyendaHTML}
      ${resumenHTML}
    `;
  }

  function htmlMesLista(visibles) {
    const ultimoDia = D.diasEnMes(UI.anio, UI.mes);
    const desde = `${UI.anio}-${D.pad2(UI.mes + 1)}-01`;
    const hasta = `${UI.anio}-${D.pad2(UI.mes + 1)}-${D.pad2(ultimoDia)}`;
    const instancias = D.expandirEventosEnRango(Store.S.eventos, visibles, desde, hasta);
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

    const textoHorario = D.textoHorarioInstancia(ev);

    const subPartes = [cal.nombre];
    if (ev.ubicacion) subPartes.push(ev.ubicacion);
    else if (ev.invitados) subPartes.push(ev.invitados);

    const mostrarCheck = !ev.esFestivoAuto && (ev.tipo === 'recordatorio' || ev.calendarioId === 'finanzas' || ev.calendarioId === 'recordatorios');

    return `
      <div class="agenda-row-card tabular ${ev.completado ? 'done' : ''} ${esAhora ? 'is-now' : ''}" style="${varsColorCalendario(ev.calendarioId)}">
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

    const instanciasDia = D.expandirEventosEnRango(Store.S.eventos, visibles, UI.fechaSel, UI.fechaSel);
    const layout = D.calcularLayoutHorario(instanciasDia, 64);

    // Banda separada para eventos de "Todo el día"
    const todoElDiaHTML = layout.todoElDia.length ? `
      <section class="allday-strip" aria-label="Eventos de todo el día">
        <span class="allday-label">Todo<br>el día</span>
        <div class="allday-pills">
          ${layout.todoElDia.map(ev => `
            <button type="button" class="allday-pill ${ev.completado ? 'done' : ''}" style="${varsColorCalendario(ev.calendarioId)}" data-action="open-detail" data-event-id="${esc(ev.eventoId)}" data-date="${ev.fecha}">
              <i></i>
              <span>${esc(ev.titulo)}</span>
            </button>
          `).join('')}
        </div>
      </section>
    ` : '';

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

    // Bloques posicionados proporcionalmente a su duración y columnas
    let bloquesHTML = '';
    for (let i = 0; i < layout.bloques.length; i++) {
      const b = layout.bloques[i];
      const anchoPct = 100 / b.totalCols;
      const izqPct = b.colIndex * anchoPct;
      const esCompacto = b.heightPx < 44;
      const mostrarLoc = b.heightPx >= 68 && b.ubicacion;
      const iconoLoc = esLinkVideollamada(b.ubicacion) ? ICONOS.video : ICONOS.pin;

      bloquesHTML += `
        <button type="button"
          class="time-block tabular ${esCompacto ? 'compact' : ''} ${b.completado ? 'done' : ''}"
          style="${varsColorCalendario(b.calendarioId)}top:${b.topPx}px;height:${b.heightPx}px;left:calc(${izqPct}% + 2px);width:calc(${anchoPct}% - 5px);"
          data-action="open-detail"
          data-event-id="${esc(b.eventoId)}"
          data-date="${b.fecha}">
          <span class="time-block-title">${esc(b.titulo)}</span>
          <span class="time-block-time">${esc(D.textoHorarioInstancia(b))}${!mostrarLoc && b.ubicacion && !esCompacto ? ' · ' + esc(b.ubicacion) : ''}</span>
          ${mostrarLoc ? `<span class="time-block-loc">${iconoLoc.replace('<svg ', '<svg width="13" height="13" ')}<span>${esc(b.ubicacion)}</span></span>` : ''}
        </button>
      `;
    }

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
      </div>
      <div class="timeline-scroll" id="timeline-scroll">
        <div class="timeline-canvas">
          ${horasHTML}
          ${lineaRojaHTML}
          <div class="timeline-events-layer">${bloquesHTML}</div>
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
      const evs = D.expandirEventosEnRango(Store.S.eventos, Store.filtroVisibilidad(), UI.fechaSel, UI.fechaSel).filter(e => !e.todoElDia);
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
      notas: ''
    };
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
      notas: ev.notas || ''
    };
    abrirSheet({ tipo: 'form' });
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

    body.innerHTML = `
      <div class="form-segmented" role="tablist" aria-label="Tipo de elemento">
        <button type="button" class="form-seg-btn ${!esRec ? 'active' : ''}" data-action="form-set-type" data-val="evento">Evento</button>
        <button type="button" class="form-seg-btn ${esRec ? 'active' : ''}" data-action="form-set-type" data-val="recordatorio">Recordatorio</button>
      </div>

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
        <textarea class="notes-textarea" id="form-notas" placeholder="Notas, monto de pago o detalles adicionales…">${esc(f.notas)}</textarea>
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
      notas: f.notas.trim()
    }, f.esNuevo);

    UI.fechaSel = guardado.inicio_fecha;
    const dObj = D.parseYmd(UI.fechaSel);
    UI.anio = dObj.getFullYear();
    UI.mes = dObj.getMonth();

    cerrarSheet();
    renderTodo(false);
    mostrarToast(f.esNuevo ? 'Guardado en la agenda' : 'Cambios guardados');
  }

  /* --- 2. Detalle de Evento / Recordatorio --- */
  function pintarSheetDetalle(header, body) {
    const { eventoId, fecha } = UI.sheet;
    const instancias = D.expandirEventosEnRango(Store.S.eventos, null, fecha, fecha);
    const inst = instancias.find(x => x.eventoId === eventoId) || null;

    if (!inst) {
      cerrarSheet();
      return;
    }

    const cal = obtenerCalendario(inst.calendarioId);
    const esAuto = inst.esFestivoAuto;

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="close-sheet">Cerrar</button>
      <h2 class="sheet-header-title" id="sheet-title">${inst.tipo === 'recordatorio' ? 'Recordatorio' : 'Detalle'}</h2>
      ${!esAuto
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
      </div>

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

  /* --- 3. Calendarios y Filtros (con palomitas por color) --- */
  function pintarSheetCalendarios(header, body) {
    const cals = Store.calendariosActivos();
    const visibles = Store.calendariosVisiblesSet();
    const edit = UI.calEdit;
    const mis = cals.filter(c => c.grupo !== 'compartidos');
    const otros = cals.filter(c => c.grupo === 'compartidos');
    const todosVisibles = visibles.size === cals.length;

    header.innerHTML = `
      <button type="button" class="sheet-btn-cancel" data-action="open-sync">Pareja / QR</button>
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
              ${sub ? `<p class="cal-filter-sub">${ICONOS.users.replace('<svg ', '<svg width="13" height="13" ')}<span>${esc(sub)}</span></p>` : ''}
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

    body.innerHTML = `
      <section>
        <p class="section-caption">Mis Calendarios</p>
        <div class="card-group">${mis.map(renderFilaCal).join('')}</div>
      </section>

      <section>
        <p class="section-caption">Compartidos y Otros</p>
        <div class="card-group">${otros.map(renderFilaCal).join('')}</div>
      </section>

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
    const instancias = D.expandirEventosEnRango(Store.S.eventos, null, desde, hasta);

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
              <button type="button" class="btn-block" data-action="paste-clipboard-code">Pegar portapapeles</button>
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
            <input type="url" id="cfg-gas-url" class="field-input" placeholder="https://script.google.com/macros/s/…/exec" value="${esc(Store.S.conn.url)}" autocomplete="off" autocapitalize="off" spellcheck="false">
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

      ${Store.S.cambiosRecientes && Store.S.cambiosRecientes.length ? `
        <section>
          <p class="section-caption">Últimos cambios registrados en Google Sheets</p>
          <div class="card-group">
            ${Store.S.cambiosRecientes.slice(0, 8).map(ch => `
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
    const evs = D.expandirEventosEnRango(Store.S.eventos, Store.filtroVisibilidad(), D.sumarDias(hoy, -1), D.sumarDias(hoy, 2));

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

      case 'set-month-mode':
        Store.P.modoMes = el.dataset.mode || 'detallada';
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
        pintarSheet();
      }
    });

    document.addEventListener('input', ev => {
      if (ev.target && ev.target.id === 'search-global-input') {
        UI.busquedaQ = ev.target.value;
        const cont = document.getElementById('search-results-container');
        if (cont) cont.innerHTML = htmlResultadosBusqueda();
      }
    });

    document.addEventListener('keydown', ev => {
      if (ev.key === 'Escape' && UI.sheet) cerrarSheet();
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
    registrarEventosDOM();

    Store.suscribir(motivo => {
      if (motivo === 'sync-status') {
        renderTopbar();
        if (UI.sheet && UI.sheet.tipo === 'sync') pintarSheet();
      } else {
        renderTodo(false);
        if (UI.sheet && (UI.sheet.tipo === 'calendarios' || UI.sheet.tipo === 'detalle' || UI.sheet.tipo === 'sync')) {
          pintarSheet();
        }
      }
    });

    // Atajo de ícono ?vista=dia: se aplica antes del primer dibujo
    if (new URLSearchParams(global.location.search).get('vista') === 'dia') {
      UI.nivel = 'dia';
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
