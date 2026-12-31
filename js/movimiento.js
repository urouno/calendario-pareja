/*
 * Movimiento con carácter: las animaciones propias de la app.
 * Solo decoran lo que ya está pintado; no leen ni cambian datos.
 * Todo se apaga si el teléfono tiene activado «Reducir movimiento».
 */
(function (global) {
  'use strict';

  const AG = global.AG || (global.AG = {});
  const SUAVE = 'cubic-bezier(0.2, 0.8, 0.2, 1)';
  const REBOTE = 'cubic-bezier(0.3, 1.5, 0.5, 1)';
  const quieto = () => global.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const puede = el => Boolean(el && el.animate) && !quieto();

  /** Dibuja un trazo SVG de principio a fin. */
  function trazar(path, duracion, espera) {
    if (!puede(path) || !path.getTotalLength) return;
    const largo = path.getTotalLength();
    const raya = `${largo} ${largo + 6}`;
    path.animate([
      { strokeDasharray: raya, strokeDashoffset: largo + 3 },
      { strokeDasharray: raya, strokeDashoffset: 0 }
    ], { duration: duracion, delay: espera || 0, easing: 'ease-in-out', fill: 'backwards' });
  }

  /** Marca: cada quien viene por su línea, se encuentran y siguen juntas. */
  function marca(svg, espera) {
    if (!svg) return;
    const [a, b, juntos] = svg.querySelectorAll('path');
    const t = espera || 0;
    trazar(a, 620, t);
    trazar(b, 620, t);
    trazar(juntos, 340, t + 580);
  }

  /** Al aceptar una propuesta: la marca en grande, en medio de la pantalla. */
  function aceptado(svgHtml, titulo) {
    if (quieto()) return;
    const previo = document.querySelector('.encuentro');
    if (previo) previo.remove();
    const capa = document.createElement('div');
    capa.className = 'encuentro';
    capa.setAttribute('aria-hidden', 'true'); // el aviso de abajo ya lo anuncia
    capa.innerHTML = `<div class="encuentro-hoja">${svgHtml}<b>Ya es plan de los dos</b><span></span></div>`;
    capa.querySelector('span').textContent = titulo || '';
    document.body.appendChild(capa);
    if (!capa.animate) { capa.remove(); return; }
    marca(capa.querySelector('svg'), 120);
    const hoja = capa.firstElementChild;
    hoja.animate([{ opacity: 0, transform: 'translateY(14px) scale(0.96)' }, { opacity: 1, transform: 'none' }],
      { duration: 260, easing: SUAVE });
    capa.animate([{ opacity: 1 }, { opacity: 1, offset: 0.86 }, { opacity: 0 }],
      { duration: 2100, fill: 'forwards' }).onfinish = () => capa.remove();
  }

  /** Marcar como hecho o pagado: el círculo da un brinco y la palomita se dibuja. */
  function palomear(boton) {
    if (!puede(boton)) return;
    const svg = boton.querySelector('svg');
    if (!svg) return;
    svg.animate([{ transform: 'scale(0.4)' }, { transform: 'scale(1)' }], { duration: 380, easing: REBOTE });
    trazar(svg.querySelector('path'), 360, 80);
    if (boton.classList.contains('check-circle')) {
      boton.animate([{ transform: 'scale(0.8)' }, { transform: 'scale(1)' }], { duration: 380, easing: REBOTE });
    }
  }

  const ALTERNAR = ['toggle-complete', 'toggle-complete-detail', 'toggle-complete-fin'];

  // Se escucha antes que la app (captura) para recordar cómo estaba la barra de pagos
  document.addEventListener('click', ev => {
    const el = ev.target.closest && ev.target.closest('[data-action]');
    if (!el || ALTERNAR.indexOf(el.dataset.action) < 0) return;
    const { action, eventId, occ } = el.dataset;
    const barra = document.querySelector('#sheet-body .fin-bar i');
    const antes = barra && barra.style.width;
    const estabaHecho = el.getAttribute('aria-pressed') === 'true' || /pendiente/.test(el.textContent);
    // La app ya volvió a pintar cuando corre este cuadro
    global.requestAnimationFrame(() => {
      const nueva = document.querySelector('#sheet-body .fin-bar i');
      if (antes && puede(nueva) && antes !== nueva.style.width) {
        nueva.animate([{ width: antes }, { width: nueva.style.width }], { duration: 650, easing: SUAVE });
      }
      if (estabaHecho) return;
      const nuevo = Array.from(document.querySelectorAll(`[data-action="${action}"]`))
        .find(x => x.dataset.eventId === eventId && x.dataset.occ === occ);
      palomear(nuevo);
    });
  }, true);

  /** Cambiar de mes en Finanzas o de semana en Resumen: cifras y lista entran juntas desde ese lado. */
  document.addEventListener('click', ev => {
    const el = ev.target.closest && ev.target.closest('[data-action="step-fin-month"], [data-action="step-resumen"]');
    if (!el || quieto()) return;
    const lado = Number(el.dataset.delta) < 0 ? -1 : 1;
    global.requestAnimationFrame(() => {
      const nav = document.querySelector('#sheet-body .fin-month-nav');
      if (!nav) return;
      // Las flechas no se mueven: así se pueden tocar varias veces seguidas
      [nav.querySelector('h3')].concat(Array.from(nav.parentElement.children).filter(x => x !== nav)).forEach(x => {
        if (!puede(x)) return;
        x.animate([{ opacity: 0, transform: `translateX(${lado * 18}px)` }, { opacity: 1, transform: 'none' }],
          { duration: 220, easing: SUAVE });
      });
    });
  }, true);

  /** Lo recién guardado «aterriza» en el calendario para que se vea dónde quedó. */
  function guardado(id, fecha) {
    if (quieto()) return;
    // Espera a que termine de bajar la ventana
    global.setTimeout(() => {
      const stage = document.getElementById('view-stage');
      if (!stage) return;
      let piezas = Array.from(stage.querySelectorAll('[data-event-id]')).filter(x => x.dataset.eventId === id);
      // Mejor la de esa fecha; en Mes, si quedó dentro de «+N más», el día
      const exactas = piezas.filter(x => x.dataset.date === fecha);
      const dia = Array.from(stage.querySelectorAll(`.m-dia[data-date="${fecha}"]`));
      if (exactas.length || dia.length) piezas = exactas.length ? exactas : dia;
      piezas.slice(0, 8).forEach(el => {
        if (!el.animate) return;
        el.animate([
          { transform: 'scale(1.09)', boxShadow: '0 0 0 2px var(--ciruela)' },
          { transform: 'scale(1)', boxShadow: '0 0 0 2px var(--ciruela)', offset: 0.45 },
          { transform: 'scale(1)', boxShadow: '0 0 0 2px transparent' }
        ], { duration: 1100, easing: SUAVE });
      });
    }, 320);
  }

  /** «Libres los dos»: el tramado se va pintando de izquierda a derecha. */
  function libres(raices) {
    if (quieto()) return;
    let n = 0;
    (raices || []).forEach(raiz => {
      if (!raiz) return;
      raiz.querySelectorAll('.free-pill, .free-day').forEach(el => {
        if (!el.animate || n >= 12) return;
        el.animate([{ clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0 0 0)' }],
          { duration: 480, delay: 140 + 60 * n++, easing: SUAVE, fill: 'backwards' });
      });
    });
  }

  AG.mov = { marca, aceptado, guardado, libres };
})(window);
