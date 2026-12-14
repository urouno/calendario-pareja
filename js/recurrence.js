(function (global) {
  'use strict';

  const AG = global.AG = global.AG || {};

  const MESES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  const MESES_CORTOS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  // Índice lunes=0 .. domingo=6
  const DIAS_LETRA = ['L', 'Ma', 'Mi', 'J', 'V', 'S', 'D'];
  const DIAS_LARGOS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
  const DIAS_CORTOS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function hoyYmd() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function ahoraMinutos() {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  }

  function parseYmd(str) {
    if (!str || typeof str !== 'string') return new Date();
    const p = str.split('-');
    return new Date(+p[0], (+p[1] || 1) - 1, +p[2] || 1);
  }

  function formatYmd(dateObj) {
    return `${dateObj.getFullYear()}-${pad2(dateObj.getMonth() + 1)}-${pad2(dateObj.getDate())}`;
  }

  function sumarDias(ymdStr, dias) {
    const d = parseYmd(ymdStr);
    d.setDate(d.getDate() + dias);
    return formatYmd(d);
  }

  function diasEnMes(anio, mes0a11) {
    return new Date(anio, mes0a11 + 1, 0).getDate();
  }

  // Devuelve 0=Lunes .. 6=Domingo
  function indiceLunes(dateOrYmd) {
    const d = typeof dateOrYmd === 'string' ? parseYmd(dateOrYmd) : dateOrYmd;
    return (d.getDay() + 6) % 7;
  }

  function esFinDeSemana(dateOrYmd) {
    const idx = indiceLunes(dateOrYmd);
    return idx === 5 || idx === 6;
  }

  function inicioSemanaLunes(ymdStr) {
    const idx = indiceLunes(ymdStr);
    return sumarDias(ymdStr, -idx);
  }

  function diferenciaDias(desdeYmd, hastaYmd) {
    const d1 = parseYmd(desdeYmd);
    const d2 = parseYmd(hastaYmd);
    const utc1 = Date.UTC(d1.getFullYear(), d1.getMonth(), d1.getDate());
    const utc2 = Date.UTC(d2.getFullYear(), d2.getMonth(), d2.getDate());
    return Math.round((utc2 - utc1) / 86400000);
  }

  function hmAMinutos(hm) {
    if (!hm || typeof hm !== 'string') return 0;
    const p = hm.trim().split(':');
    const h = Math.max(0, Math.min(23, parseInt(p[0], 10) || 0));
    const m = Math.max(0, Math.min(59, parseInt(p[1], 10) || 0));
    return h * 60 + m;
  }

  function minutosAHm(min) {
    const m = Math.max(0, Math.min(1439, Math.round(min)));
    return `${pad2(Math.floor(m / 60))}:${pad2(m % 60)}`;
  }

  // Formato en que se muestran las horas en este teléfono. Los datos siempre se guardan en 24 h.
  let formato24 = false;

  function usarFormato24(activo) {
    formato24 = Boolean(activo);
  }

  /** Hora para leer: recibe 'HH:MM' o minutos desde las 0:00. «8 pm», «8:30 pm» o «20:30». */
  function textoHora(valor) {
    if (valor === '' || valor == null) return '';
    const min = typeof valor === 'number' ? Math.round(valor) : valor.trim() === '24:00' ? 1440 : hmAMinutos(valor);
    if (formato24) return min >= 1440 ? '24:00' : minutosAHm(min);
    const m = min % 1440;
    const h = Math.floor(m / 60);
    // Espacio que no se parte: «8» y «pm» nunca quedan en renglones distintos
    return `${h % 12 || 12}${m % 60 ? ':' + pad2(m % 60) : ''}\u00a0${h < 12 ? 'am' : 'pm'}`;
  }

  function formatearTituloDia(ymdStr) {
    const d = parseYmd(ymdStr);
    const nomDia = DIAS_LARGOS[indiceLunes(d)];
    return `${nomDia}, ${d.getDate()} ${MESES_CORTOS[d.getMonth()]}`;
  }

  function formatearFechaLarga(ymdStr) {
    const d = parseYmd(ymdStr);
    const nomDia = DIAS_LARGOS[indiceLunes(d)];
    return `${nomDia}, ${d.getDate()} de ${MESES[d.getMonth()].toLowerCase()}`;
  }

  function formatearFechaCortaChip(ymdStr) {
    const d = parseYmd(ymdStr);
    return `${DIAS_CORTOS[indiceLunes(d)]}, ${d.getDate()} ${MESES_CORTOS[d.getMonth()]} ${d.getFullYear()}`;
  }

  function normalizarTextoBusqueda(txt) {
    return String(txt || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function aConjuntoFechas(val) {
    if (!val) return new Set();
    if (Array.isArray(val)) return new Set(val.map(String).filter(Boolean));
    if (typeof val === 'string') {
      const s = val.trim();
      if (!s) return new Set();
      if (s.startsWith('[')) {
        try { return new Set(JSON.parse(s).map(String)); } catch (_) {}
      }
      return new Set(s.split(',').map(x => x.trim()).filter(Boolean));
    }
    return new Set();
  }

  function textoRepeticion(rep) {
    const mapa = {
      nunca: 'Nunca',
      '': 'Nunca',
      diario: 'Todos los días',
      laboral: 'Entre semana (L–V)',
      semanal: 'Cada semana',
      quincenal: 'Cada 2 semanas',
      quincena_mes: 'Quincenal (15 y fin de mes)',
      mensual: 'Cada mes',
      anual: 'Cada año'
    };
    return mapa[rep || 'nunca'] || 'Nunca';
  }

  function textoAviso(aviso) {
    const mapa = {
      sin: 'Sin aviso',
      '': 'Sin aviso',
      '0': 'A la hora del evento',
      '5': '5 min antes',
      '15': '15 min antes',
      '30': '30 min antes',
      '60': '1 hora antes',
      '1440': '1 día antes'
    };
    return mapa[String(aviso ?? '15')] || '15 min antes';
  }

  function esSerieEvento(ev) {
    return !!(ev && ev.repeticion && ev.repeticion !== 'nunca');
  }

  /** Días que dura cada ocurrencia (0 = termina el mismo día). */
  function duracionDiasEvento(ev) {
    if (!ev || !ev.inicio_fecha || ev.tipo === 'recordatorio') return 0;
    const fin = ev.fin_fecha && ev.fin_fecha > ev.inicio_fecha ? ev.fin_fecha : ev.inicio_fecha;
    return Math.max(0, diferenciaDias(ev.inicio_fecha, fin));
  }

  /**
   * ¿La regla de repetición de `ev` genera una ocurrencia que EMPIEZA en `ymd`?
   * No considera excepciones.
   */
  function esOcurrencia(ev, ymd) {
    if (!ev || !ev.inicio_fecha || !ymd || ymd < ev.inicio_fecha) return false;
    const rep = ev.repeticion || 'nunca';
    if (rep === 'nunca') return ymd === ev.inicio_fecha;

    const dOrigen = parseYmd(ev.inicio_fecha);
    const dc = parseYmd(ymd);
    if (rep === 'diario') return true;
    if (rep === 'laboral') return indiceLunes(dc) < 5;
    if (rep === 'semanal') return indiceLunes(dc) === indiceLunes(dOrigen);
    if (rep === 'quincenal') {
      const diff = diferenciaDias(ev.inicio_fecha, ymd);
      return diff >= 0 && diff % 14 === 0;
    }
    if (rep === 'quincena_mes') {
      const ultimo = diasEnMes(dc.getFullYear(), dc.getMonth());
      return dc.getDate() === 15 || dc.getDate() === ultimo;
    }
    if (rep === 'mensual') {
      const ultimo = diasEnMes(dc.getFullYear(), dc.getMonth());
      return dc.getDate() === Math.min(dOrigen.getDate(), ultimo);
    }
    if (rep === 'anual') {
      if (dc.getMonth() !== dOrigen.getMonth()) return false;
      const ultimo = diasEnMes(dc.getFullYear(), dc.getMonth());
      return dc.getDate() === Math.min(dOrigen.getDate(), ultimo);
    }
    return false;
  }

  /**
   * Crea la instancia visible de una ocurrencia en un día concreto.
   * - fechaDia: día que se pinta.
   * - fechaOcurrencia: día en que empieza esa ocurrencia (clave de completados/excepciones).
   * - finOcurrencia: día en que termina esa ocurrencia.
   * En eventos con hora que cruzan días, el primer tramo va de la hora de inicio a 24:00,
   * los intermedios son de día completo y el último va de 00:00 a la hora de fin.
   */
  function crearInstancia(ev, fechaDia, fechaOcurrencia, finOcurrencia, compSet) {
    const esSerie = esSerieEvento(ev);
    const ocurrencia = fechaOcurrencia || fechaDia;
    const finOcc = finOcurrencia && finOcurrencia > ocurrencia ? finOcurrencia : ocurrencia;
    const completadoInstancia = esSerie ? compSet.has(ocurrencia) : !!ev.completado;
    const todoElDiaEvento = !!ev.todo_el_dia;
    const inicioHora = todoElDiaEvento ? '' : (ev.inicio_hora || '09:00');
    const finHora = todoElDiaEvento ? '' : (ev.fin_hora || ev.inicio_hora || '10:00');

    let segmento = 'unico';
    if (finOcc > ocurrencia) {
      if (fechaDia === ocurrencia) segmento = 'inicio';
      else if (fechaDia === finOcc) segmento = 'fin';
      else segmento = 'medio';
    }

    let iniMinDia = 0;
    let finMinDia = 1440;
    let todoElDia = todoElDiaEvento;
    if (!todoElDiaEvento) {
      if (segmento === 'unico') {
        iniMinDia = hmAMinutos(inicioHora);
        finMinDia = hmAMinutos(finHora);
      } else if (segmento === 'inicio') {
        iniMinDia = hmAMinutos(inicioHora);
        finMinDia = 1440;
      } else if (segmento === 'fin') {
        iniMinDia = 0;
        finMinDia = hmAMinutos(finHora);
      } else {
        // Día intermedio de un evento con hora: ocupa el día completo
        todoElDia = true;
      }
    }

    return {
      instanciaId: `${ev.id}::${fechaDia}`,
      eventoId: ev.id,
      fecha: fechaDia,
      fechaOcurrencia: ocurrencia,
      finFecha: finOcc,
      segmento,
      esSerie,
      completado: completadoInstancia,
      todoElDia,
      todoElDiaEvento,
      iniMinDia,
      finMinDia,
      tipo: ev.tipo || 'evento',
      titulo: ev.titulo || '(Sin título)',
      calendarioId: ev.calendario_id || 'novios',
      inicioHora,
      finHora,
      ubicacion: ev.ubicacion || '',
      invitados: ev.invitados || '',
      avisos: ev.avisos || 'sin',
      notas: ev.notas || '',
      repeticion: ev.repeticion || 'nunca',
      esFestivoAuto: !!ev.es_festivo_auto,
      creadoPor: ev.creado_por || '',
      actualizadoPor: ev.actualizado_por || '',
      origen: ev
    };
  }

  /** Texto corto del horario de una instancia en el día que se pinta. */
  function textoHorarioInstancia(inst) {
    if (!inst) return '';
    if (inst.todoElDiaEvento || inst.segmento === 'medio') return 'Todo el día';
    if (inst.tipo === 'recordatorio') return textoHora(inst.inicioHora);
    if (inst.segmento === 'inicio') return `${textoHora(inst.inicioHora)} – ${textoHora(1440)}`;
    if (inst.segmento === 'fin') return `${textoHora(0)} – ${textoHora(inst.finHora)}`;
    return `${textoHora(inst.inicioHora)} – ${textoHora(inst.finHora)}`;
  }

  /** Texto del rango completo de la ocurrencia (para el detalle). */
  function textoRangoCompleto(inst) {
    if (!inst) return '';
    const corta = ymd => {
      const d = parseYmd(ymd);
      return `${d.getDate()} ${MESES_CORTOS[d.getMonth()].toLowerCase()}`;
    };
    if (inst.finFecha <= inst.fechaOcurrencia) {
      if (inst.todoElDiaEvento) return 'Todo el día';
      if (inst.tipo === 'recordatorio') return textoHora(inst.inicioHora);
      return `${textoHora(inst.inicioHora)} – ${textoHora(inst.finHora)}`;
    }
    if (inst.todoElDiaEvento) {
      return `${corta(inst.fechaOcurrencia)} → ${corta(inst.finFecha)} · Todo el día`;
    }
    return `${corta(inst.fechaOcurrencia)} ${textoHora(inst.inicioHora)} → ${corta(inst.finFecha)} ${textoHora(inst.finHora)}`;
  }

  /**
   * Normaliza el filtro de visibilidad: acepta un Set de IDs visibles,
   * una función (calId) => boolean o null (todo visible).
   */
  function crearFiltroVisibilidad(filtro) {
    if (typeof filtro === 'function') return filtro;
    if (filtro instanceof Set) return calId => filtro.has(calId);
    return () => true;
  }

  /**
   * Expande todos los eventos visibles dentro del rango [desdeYmd, hastaYmd],
   * incluyendo festivos automáticos de México si el calendario 'festivos_mx' está activo.
   */
  function expandirEventosEnRango(eventos, filtroVisibles, desdeYmd, hastaYmd) {
    const resultado = [];
    const esVisible = crearFiltroVisibilidad(filtroVisibles);

    // Claves de eventos reales para no duplicar festivos si el usuario creó uno igual
    const clavesUsuario = new Set();

    for (let i = 0; i < eventos.length; i++) {
      const ev = eventos[i];
      if (!ev || ev.borrado) continue;
      if (!esVisible(ev.calendario_id)) continue;
      if (!ev.inicio_fecha) continue;
      if (ev.inicio_fecha > hastaYmd) continue;

      const excSet = aConjuntoFechas(ev.excepciones_fechas);
      const compSet = aConjuntoFechas(ev.completados_fechas);
      const duracion = duracionDiasEvento(ev);
      // Si el último día termina exactamente a las 00:00, ese día no tiene tramo visible
      const omitirUltimo = duracion > 0 && !ev.todo_el_dia && hmAMinutos(ev.fin_hora || ev.inicio_hora || '10:00') === 0;

      // Ocurrencias que empiezan antes del rango pero siguen activas dentro de él
      const desdeOcurrencias = sumarDias(desdeYmd, -duracion);
      const ocurrencias = [];
      if (!esSerieEvento(ev)) {
        if (ev.inicio_fecha >= desdeOcurrencias) ocurrencias.push(ev.inicio_fecha);
      } else {
        let cursor = ev.inicio_fecha > desdeOcurrencias ? ev.inicio_fecha : desdeOcurrencias;
        const limite = diferenciaDias(cursor, hastaYmd) + 2;
        for (let n = 0; n < limite && cursor <= hastaYmd; n++) {
          if (esOcurrencia(ev, cursor)) ocurrencias.push(cursor);
          cursor = sumarDias(cursor, 1);
        }
      }

      for (let o = 0; o < ocurrencias.length; o++) {
        const occ = ocurrencias[o];
        if (excSet.has(occ)) continue;
        const finOcc = duracion ? sumarDias(occ, duracion) : occ;
        for (let d = 0; d <= duracion; d++) {
          if (omitirUltimo && d === duracion) break;
          const dia = d ? sumarDias(occ, d) : occ;
          if (dia < desdeYmd) continue;
          if (dia > hastaYmd) break;
          resultado.push(crearInstancia(ev, dia, occ, finOcc, compSet));
          if (ev.calendario_id === 'festivos_mx') {
            clavesUsuario.add(`${dia}::${normalizarTextoBusqueda(ev.titulo)}`);
          }
        }
      }
    }

    // Agregar festivos automáticos de México cuando el calendario esté visible
    if (esVisible('festivos_mx') && AG.holidaysMX) {
      const festivos = AG.holidaysMX.obtenerFestivosRango(desdeYmd, hastaYmd);
      for (let i = 0; i < festivos.length; i++) {
        const f = festivos[i];
        const clave = `${f.inicio_fecha}::${normalizarTextoBusqueda(f.titulo)}`;
        if (!clavesUsuario.has(clave)) {
          resultado.push(crearInstancia(f, f.inicio_fecha, f.inicio_fecha, f.inicio_fecha, new Set()));
        }
      }
    }

    resultado.sort(compararInstancias);
    return resultado;
  }

  function compararInstancias(a, b) {
    if (a.fecha !== b.fecha) return a.fecha < b.fecha ? -1 : 1;
    if (a.todoElDia !== b.todoElDia) return a.todoElDia ? -1 : 1;
    if (!a.todoElDia) {
      const ma = a.iniMinDia != null ? a.iniMinDia : hmAMinutos(a.inicioHora);
      const mb = b.iniMinDia != null ? b.iniMinDia : hmAMinutos(b.inicioHora);
      if (ma !== mb) return ma - mb;
    }
    return String(a.titulo).localeCompare(String(b.titulo), 'es');
  }

  /**
   * Calcula posición vertical (top/height) y columnas para eventos traslapados en la Vista Día.
   * alturaHoraPx = 64px por hora.
   */
  function calcularLayoutHorario(instanciasDia, alturaHoraPx) {
    const pxPorHora = alturaHoraPx || 64;
    const todoElDia = [];
    const conHora = [];

    for (let i = 0; i < instanciasDia.length; i++) {
      const it = instanciasDia[i];
      if (it.todoElDia) {
        todoElDia.push(it);
      } else {
        const iniMin = it.iniMinDia != null ? it.iniMinDia : hmAMinutos(it.inicioHora || '09:00');
        let finMin = it.tipo === 'recordatorio'
          ? iniMin + 30
          : (it.finMinDia != null ? it.finMinDia : hmAMinutos(it.finHora || it.inicioHora || '10:00'));
        if (finMin <= iniMin) finMin = Math.min(1440, iniMin + 30);
        const durVisual = Math.max(28, finMin - iniMin);
        conHora.push(Object.assign({}, it, {
          iniMin,
          finMin,
          finVisual: Math.min(1440, iniMin + durVisual)
        }));
      }
    }

    conHora.sort((a, b) => a.iniMin - b.iniMin || (b.finVisual - b.iniMin) - (a.finVisual - a.iniMin));

    // Agrupar bloques que se traslapan para repartir el ancho en columnas limpias
    const grupos = [];
    let grupoActual = [];
    let finGrupo = -1;

    for (let i = 0; i < conHora.length; i++) {
      const ev = conHora[i];
      if (!grupoActual.length || ev.iniMin < finGrupo) {
        grupoActual.push(ev);
        finGrupo = Math.max(finGrupo, ev.finVisual);
      } else {
        grupos.push(grupoActual);
        grupoActual = [ev];
        finGrupo = ev.finVisual;
      }
    }
    if (grupoActual.length) grupos.push(grupoActual);

    const posicionados = [];
    for (let g = 0; g < grupos.length; g++) {
      const grp = grupos[g];
      const colsFin = [];
      for (let i = 0; i < grp.length; i++) {
        const ev = grp[i];
        let colAsignada = -1;
        for (let c = 0; c < colsFin.length; c++) {
          if (colsFin[c] <= ev.iniMin) {
            colAsignada = c;
            colsFin[c] = ev.finVisual;
            break;
          }
        }
        if (colAsignada === -1) {
          colAsignada = colsFin.length;
          colsFin.push(ev.finVisual);
        }
        ev.colIndex = colAsignada;
      }
      const totalCols = Math.max(1, colsFin.length);
      for (let i = 0; i < grp.length; i++) {
        const ev = grp[i];
        ev.totalCols = totalCols;
        ev.topPx = Math.round((ev.iniMin / 60) * pxPorHora * 10) / 10;
        ev.heightPx = Math.max(28, Math.round(((ev.finVisual - ev.iniMin) / 60) * pxPorHora * 10) / 10);
        posicionados.push(ev);
      }
    }

    return { todoElDia, bloques: posicionados };
  }

  AG.dates = {
    MESES,
    MESES_CORTOS,
    DIAS_LETRA,
    DIAS_LARGOS,
    DIAS_CORTOS,
    pad2,
    hoyYmd,
    ahoraMinutos,
    parseYmd,
    formatYmd,
    sumarDias,
    diasEnMes,
    indiceLunes,
    esFinDeSemana,
    inicioSemanaLunes,
    diferenciaDias,
    hmAMinutos,
    minutosAHm,
    usarFormato24,
    textoHora,
    formatearTituloDia,
    formatearFechaLarga,
    formatearFechaCortaChip,
    normalizarTextoBusqueda,
    aConjuntoFechas,
    textoRepeticion,
    textoAviso,
    esSerieEvento,
    esOcurrencia,
    duracionDiasEvento,
    textoHorarioInstancia,
    textoRangoCompleto,
    expandirEventosEnRango,
    calcularLayoutHorario
  };
})(window);
