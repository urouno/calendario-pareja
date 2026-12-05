(function (global) {
  'use strict';

  const AG = global.AG = global.AG || {};

  const MESES = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  const MESES_CORTOS = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  // Índice lunes=0 .. domingo=6
  const DIAS_LETRA = ['L', 'M', 'X', 'J', 'V', 'S', 'D'];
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

  function crearInstancia(ev, fechaInstancia, finInstancia, excSet, compSet) {
    const esSerie = ev.repeticion && ev.repeticion !== 'nunca';
    const completadoInstancia = esSerie ? compSet.has(fechaInstancia) : !!ev.completado;
    return {
      instanciaId: `${ev.id}::${fechaInstancia}`,
      eventoId: ev.id,
      fecha: fechaInstancia,
      finFecha: finInstancia || fechaInstancia,
      esSerie: !!esSerie,
      completado: completadoInstancia,
      todoElDia: !!ev.todo_el_dia,
      tipo: ev.tipo || 'evento',
      titulo: ev.titulo || '(Sin título)',
      calendarioId: ev.calendario_id || 'novios',
      inicioHora: ev.todo_el_dia ? '' : (ev.inicio_hora || '09:00'),
      finHora: ev.todo_el_dia ? '' : (ev.fin_hora || ev.inicio_hora || '10:00'),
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

  /**
   * Expande todos los eventos visibles dentro del rango [desdeYmd, hastaYmd],
   * incluyendo festivos automáticos de México si el calendario 'festivos_mx' está activo.
   */
  function expandirEventosEnRango(eventos, calendariosVisiblesSet, desdeYmd, hastaYmd) {
    const resultado = [];
    const visibles = calendariosVisiblesSet instanceof Set ? calendariosVisiblesSet : null;

    // Claves de eventos reales para no duplicar festivos si el usuario creó uno igual
    const clavesUsuario = new Set();

    for (let i = 0; i < eventos.length; i++) {
      const ev = eventos[i];
      if (!ev || ev.borrado) continue;
      if (visibles && !visibles.has(ev.calendario_id)) continue;
      if (!ev.inicio_fecha) continue;

      const rep = ev.repeticion || 'nunca';
      const excSet = aConjuntoFechas(ev.excepciones_fechas);
      const compSet = aConjuntoFechas(ev.completados_fechas);

      if (rep === 'nunca') {
        const ini = ev.inicio_fecha;
        const fin = ev.fin_fecha && ev.fin_fecha >= ini ? ev.fin_fecha : ini;
        if (fin < desdeYmd || ini > hastaYmd) continue;

        let cursor = ini < desdeYmd ? desdeYmd : ini;
        const tope = fin > hastaYmd ? hastaYmd : fin;
        while (cursor <= tope) {
          if (!excSet.has(cursor)) {
            const inst = crearInstancia(ev, cursor, fin, excSet, compSet);
            resultado.push(inst);
            if (ev.calendario_id === 'festivos_mx') {
              clavesUsuario.add(`${cursor}::${normalizarTextoBusqueda(ev.titulo)}`);
            }
          }
          cursor = sumarDias(cursor, 1);
        }
        continue;
      }

      // Evento o recordatorio repetido
      if (ev.inicio_fecha > hastaYmd) continue;
      const dOrigen = parseYmd(ev.inicio_fecha);
      const diaMesOrigen = dOrigen.getDate();
      const mesOrigen = dOrigen.getMonth();
      const dowOrigen = indiceLunes(dOrigen);

      let cursor = ev.inicio_fecha > desdeYmd ? ev.inicio_fecha : desdeYmd;
      let seguridad = 0;

      while (cursor <= hastaYmd && seguridad < 1500) {
        seguridad++;
        if (cursor >= ev.inicio_fecha && !excSet.has(cursor)) {
          const dc = parseYmd(cursor);
          let coincide = false;

          if (rep === 'diario') {
            coincide = true;
          } else if (rep === 'laboral') {
            coincide = indiceLunes(dc) < 5;
          } else if (rep === 'semanal') {
            coincide = indiceLunes(dc) === dowOrigen;
          } else if (rep === 'quincenal') {
            const diff = diferenciaDias(ev.inicio_fecha, cursor);
            coincide = diff >= 0 && diff % 14 === 0;
          } else if (rep === 'quincena_mes') {
            const ultimo = diasEnMes(dc.getFullYear(), dc.getMonth());
            coincide = dc.getDate() === 15 || dc.getDate() === ultimo;
          } else if (rep === 'mensual') {
            const ultimo = diasEnMes(dc.getFullYear(), dc.getMonth());
            const objetivo = Math.min(diaMesOrigen, ultimo);
            coincide = dc.getDate() === objetivo;
          } else if (rep === 'anual') {
            if (dc.getMonth() === mesOrigen) {
              const ultimo = diasEnMes(dc.getFullYear(), mesOrigen);
              coincide = dc.getDate() === Math.min(diaMesOrigen, ultimo);
            }
          }

          if (coincide) {
            resultado.push(crearInstancia(ev, cursor, cursor, excSet, compSet));
          }
        }
        cursor = sumarDias(cursor, 1);
      }
    }

    // Agregar festivos automáticos de México cuando el calendario esté visible
    if (!visibles || visibles.has('festivos_mx')) {
      if (AG.holidaysMX) {
        const festivos = AG.holidaysMX.obtenerFestivosRango(desdeYmd, hastaYmd);
        for (let i = 0; i < festivos.length; i++) {
          const f = festivos[i];
          const clave = `${f.inicio_fecha}::${normalizarTextoBusqueda(f.titulo)}`;
          if (!clavesUsuario.has(clave)) {
            resultado.push(crearInstancia(f, f.inicio_fecha, f.fin_fecha, new Set(), new Set()));
          }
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
      const ma = hmAMinutos(a.inicioHora);
      const mb = hmAMinutos(b.inicioHora);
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
        const iniMin = hmAMinutos(it.inicioHora || '09:00');
        let finMin = it.tipo === 'recordatorio' && (!it.finHora || it.finHora === it.inicioHora)
          ? iniMin + 30
          : hmAMinutos(it.finHora || it.inicioHora || '10:00');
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
    formatearTituloDia,
    formatearFechaLarga,
    formatearFechaCortaChip,
    normalizarTextoBusqueda,
    aConjuntoFechas,
    textoRepeticion,
    textoAviso,
    expandirEventosEnRango,
    calcularLayoutHorario
  };
})(window);
