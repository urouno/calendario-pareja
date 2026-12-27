/*
 * Apariencia de este teléfono: 'claro' (la de siempre), 'oscuro' o 'auto' (la del iPhone).
 * Se carga antes que los estilos para que la app abra ya con sus colores, sin destello.
 */
(function (global) {
  'use strict';

  const AG = global.AG || (global.AG = {});
  const RAIZ = document.documentElement;
  const FONDO = { claro: '#F8F7F3', oscuro: '#1A1B18' };
  const sistema = global.matchMedia('(prefers-color-scheme: dark)');
  let elegido = 'claro';

  const valido = v => (v === 'oscuro' || v === 'auto' ? v : 'claro');
  const esOscuro = () => RAIZ.dataset.tema === 'oscuro';

  /** Pone los colores. Devuelve true si cambiaron, para saber si hay que volver a dibujar. */
  function aplicar(preferencia) {
    elegido = valido(preferencia);
    const tema = elegido === 'auto' ? (sistema.matches ? 'oscuro' : 'claro') : elegido;
    const cambio = RAIZ.dataset.tema !== tema;
    RAIZ.dataset.tema = tema;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = FONDO[tema];
    return cambio;
  }

  /** Avisa cuando el iPhone cambia entre claro y oscuro y aquí se eligió «Automático». */
  function alCambiarSistema(avisar) {
    const revisar = () => { if (elegido === 'auto' && aplicar('auto')) avisar(); };
    if (sistema.addEventListener) sistema.addEventListener('change', revisar);
    // Con la app suspendida el aviso puede no llegar: se revisa al volver
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') revisar(); });
  }

  let guardado = null;
  try { guardado = JSON.parse(global.localStorage.getItem('agenda_pareja.prefs.v1') || 'null'); } catch (_) {}
  aplicar(guardado && guardado.tema);

  AG.tema = { aplicar, valido, esOscuro, alCambiarSistema };
})(window);
