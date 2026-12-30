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
    return `${DIAS_CORTOS[indiceLunes(d)]}, ${d.getDate()} ${MESES_CORTOS[d.getMonth()]} ${d.getFullYear()}`.toLowerCase();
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

  /* ================= Reglas de repetición =================
   * La columna `repeticion` guarda un nombre corto («semanal») o, si es a la medida, la regla
   * estándar de los archivos .ics: «RRULE:FREQ=WEEKLY;BYDAY=MO,WE;UNTIL=20270131».
   * Aquí se manejan como { freq, cada, dias, pos, diasMes, hasta, veces }:
   * - freq: 'D' días, 'W' semanas, 'M' meses, 'A' años; cada: de cuántos en cuántos.
   * - dias: días de la semana (0 = lunes). Con `pos` es «el segundo martes» (-1 = el último).
   * - diasMes: días fijos del mes (-1 = el último día).
   * - hasta: última fecha posible; veces: cuántas fechas en total.
   */
  const REGLAS_CORTAS = {
    diario: { freq: 'D', cada: 1 },
    laboral: { freq: 'W', cada: 1, dias: [0, 1, 2, 3, 4] },
    semanal: { freq: 'W', cada: 1 },
    quincenal: { freq: 'W', cada: 2 },
    quincena_mes: { freq: 'M', cada: 1, diasMes: [15, -1] },
    mensual: { freq: 'M', cada: 1 },
    anual: { freq: 'A', cada: 1 }
  };
  const TEXTO_CORTO = {
    nunca: 'Nunca',
    diario: 'Todos los días',
    laboral: 'Entre semana (L–V)',
    semanal: 'Cada semana',
    quincenal: 'Cada 2 semanas',
    quincena_mes: 'Quincenal (15 y fin de mes)',
    mensual: 'Cada mes',
    anual: 'Cada año'
  };
  const FREQ_ICS = { D: 'DAILY', W: 'WEEKLY', M: 'MONTHLY', A: 'YEARLY' };
  const DIAS_ICS = ['MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'];
  const cacheReglas = new Map();
  const cacheFinales = new Map();

  /** Regla de un texto de `repeticion`; null si no se repite o no se entiende. */
  function leerRegla(rep) {
    const txt = String(rep || 'nunca');
    if (cacheReglas.has(txt)) return cacheReglas.get(txt);
    let r = null;
    if (REGLAS_CORTAS[txt]) r = Object.assign({}, REGLAS_CORTAS[txt]);
    else if (/^RRULE:/i.test(txt)) r = leerRRule(txt.slice(6));
    if (r) Object.freeze(r);
    if (cacheReglas.size > 500) cacheReglas.clear();
    cacheReglas.set(txt, r);
    return r;
  }

  function leerRRule(txt) {
    const p = {};
    txt.trim().toUpperCase().split(';').forEach(x => {
      const i = x.indexOf('=');
      if (i > 0) p[x.slice(0, i)] = x.slice(i + 1);
    });
    const freq = Object.keys(FREQ_ICS).find(k => FREQ_ICS[k] === p.FREQ);
    if (!freq) return null;
    const r = { freq, cada: Math.max(1, Math.min(99, parseInt(p.INTERVAL, 10) || 1)) };

    if (p.BYDAY) {
      const dias = [];
      let pos = parseInt(p.BYSETPOS, 10) || 0;
      const partes = p.BYDAY.split(',');
      for (let i = 0; i < partes.length; i++) {
        const m = /^([+-]?\d)?(MO|TU|WE|TH|FR|SA|SU)$/.exec(partes[i]);
        if (!m) return null;
        if (m[1]) pos = parseInt(m[1], 10);
        dias.push(DIAS_ICS.indexOf(m[2]));
      }
      if (freq === 'D') {
        if (r.cada > 1) return null;
        r.freq = 'W';
      }
      r.dias = Array.from(new Set(dias)).sort((a, b) => a - b);
      if (freq === 'M' || freq === 'A') {
        if (r.dias.length !== 1 || !pos || pos < -1 || pos > 4) return null;
        r.pos = pos;
      }
    } else if (p.BYMONTHDAY && freq === 'M') {
      const dias = p.BYMONTHDAY.split(',').map(Number);
      // «28,29,30,31 y el último de esos» es el día 31, o el último en meses cortos
      if (p.BYSETPOS === '-1' && dias[0] === 28) { /* igual que «cada mes» */ }
      else if (dias.some(d => !(d === -1 || (d >= 1 && d <= 31)))) return null;
      else if (dias.length > 1 || dias[0] === -1) r.diasMes = dias;
    }
    if (p.BYWEEKNO || p.BYYEARDAY || p.BYHOUR || (p.BYSETPOS && !r.pos && p.BYSETPOS !== '-1')) return null;
    if (p.BYMONTH && (freq !== 'A' || p.BYMONTH.includes(','))) return null;

    const u = /^(\d{4})(\d{2})(\d{2})/.exec(p.UNTIL || '');
    if (u) r.hasta = `${u[1]}-${u[2]}-${u[3]}`;
    const veces = parseInt(p.COUNT, 10);
    if (!r.hasta && veces > 0) r.veces = Math.min(999, veces);
    return r;
  }

  /** Texto estándar de una regla, sin el prefijo «RRULE:». */
  function reglaAIcs(r) {
    const p = [`FREQ=${FREQ_ICS[r.freq]}`];
    if (r.cada > 1) p.push(`INTERVAL=${r.cada}`);
    if (r.dias && r.dias.length) p.push(`BYDAY=${r.dias.map(d => (r.pos || '') + DIAS_ICS[d]).join(',')}`);
    if (r.diasMes) p.push(`BYMONTHDAY=${r.diasMes.join(',')}`);
    if (r.hasta) p.push(`UNTIL=${r.hasta.replace(/-/g, '')}`);
    else if (r.veces) p.push(`COUNT=${r.veces}`);
    return p.join(';');
  }

  /** Nombre corto de la regla sin contar cuándo termina, o '' si es a la medida. */
  function nombreRegla(r) {
    if (!r) return 'nunca';
    const base = x => JSON.stringify([x.freq, x.cada, x.dias || [], x.pos || 0, x.diasMes || []]);
    return Object.keys(REGLAS_CORTAS).find(k => base(REGLAS_CORTAS[k]) === base(r)) || '';
  }

  /** Lo que se guarda en `repeticion`: el nombre corto si alcanza; si no, la regla completa. */
  function escribirRegla(r) {
    if (!r) return 'nunca';
    const corto = nombreRegla(r);
    return corto && !r.hasta && !r.veces ? corto : `RRULE:${reglaAIcs(r)}`;
  }

  /** Quita de la regla lo que ya dice la fecha de inicio: «cada semana: lun» que empieza en lunes es «cada semana». */
  function simplificarRepeticion(rep, inicio) {
    const r = leerRegla(rep);
    if (!r) return rep || 'nunca';
    const s = Object.assign({}, r);
    if (s.freq === 'W' && s.dias && s.dias.length === 1 && s.dias[0] === indiceLunes(parseYmd(inicio))) delete s.dias;
    return escribirRegla(s);
  }

  const ORDINALES = { 1: 'primer', 2: 'segundo', 3: 'tercer', 4: 'cuarto', '-1': 'último' };

  /** «el segundo martes» */
  function textoPosicion(pos, dia) {
    return `el ${ORDINALES[pos]} ${DIAS_LARGOS[dia].toLowerCase()}`;
  }

  function unirLista(lista) {
    return lista.length < 2 ? lista.join('') : `${lista.slice(0, -1).join(', ')} y ${lista[lista.length - 1]}`;
  }

  function textoRepeticion(rep) {
    const r = leerRegla(rep);
    if (!r) return rep && rep !== 'nunca' ? 'Se repite' : 'Nunca';
    let txt = TEXTO_CORTO[nombreRegla(r)];
    if (!txt) {
      const n = r.cada;
      txt = { D: n > 1 ? `Cada ${n} días` : 'Todos los días', W: n > 1 ? `Cada ${n} semanas` : 'Cada semana', M: n > 1 ? `Cada ${n} meses` : 'Cada mes', A: n > 1 ? `Cada ${n} años` : 'Cada año' }[r.freq];
      if (r.pos) txt += `, ${textoPosicion(r.pos, r.dias[0])}`;
      else if (r.dias) txt += `: ${unirLista(r.dias.map(d => DIAS_CORTOS[d].toLowerCase()))}`;
      else if (r.diasMes) txt += `: día ${unirLista(r.diasMes.map(d => (d < 0 ? 'último' : String(d))))}`;
    }
    if (r.hasta) {
      const d = parseYmd(r.hasta);
      txt += `, hasta el ${d.getDate()} ${MESES_CORTOS[d.getMonth()].toLowerCase()} ${d.getFullYear()}`;
    } else if (r.veces) txt += `, ${r.veces} ${r.veces === 1 ? 'vez' : 'veces'}`;
    return txt;
  }

  /** ¿La fecha cumple la regla? Sin contar `veces`. */
  function caeEnRegla(r, inicio, ymd) {
    if (ymd < inicio || (r.hasta && ymd > r.hasta)) return false;
    const d0 = parseYmd(inicio);
    const d = parseYmd(ymd);
    if (r.freq === 'D') return diferenciaDias(inicio, ymd) % r.cada === 0;
    if (r.freq === 'W') {
      const dia = indiceLunes(d);
      if (r.dias && r.dias.length ? r.dias.indexOf(dia) < 0 : dia !== indiceLunes(d0)) return false;
      if (r.cada === 1) return true;
      const semanas = (diferenciaDias(inicio, ymd) + indiceLunes(d0) - dia) / 7;
      return semanas % r.cada === 0;
    }
    const meses = (d.getFullYear() - d0.getFullYear()) * 12 + d.getMonth() - d0.getMonth();
    if (r.freq === 'A' ? meses % (12 * r.cada) !== 0 : meses % r.cada !== 0) return false;
    const ultimo = diasEnMes(d.getFullYear(), d.getMonth());
    if (r.pos) {
      if (indiceLunes(d) !== r.dias[0]) return false;
      return r.pos < 0 ? d.getDate() > ultimo - 7 : Math.ceil(d.getDate() / 7) === r.pos;
    }
    if (r.diasMes) return r.diasMes.some(x => d.getDate() === (x < 0 ? ultimo : x));
    return d.getDate() === Math.min(d0.getDate(), ultimo);
  }

  /** Última fecha de una serie con número de veces. */
  function ultimaPorVeces(r, inicio) {
    const k = `${inicio}|${reglaAIcs(r)}`;
    if (cacheFinales.has(k)) return cacheFinales.get(k);
    let quedan = r.veces;
    let f = inicio;
    let ultima = inicio;
    for (let i = 0; i < 40000 && quedan > 0; i++) {
      if (caeEnRegla(r, inicio, f)) { ultima = f; quedan--; }
      f = sumarDias(f, 1);
    }
    if (cacheFinales.size > 500) cacheFinales.clear();
    cacheFinales.set(k, ultima);
    return ultima;
  }

  /** Primera fecha de la serie desde `desde`, o null si ya no hay. */
  function siguienteOcurrencia(ev, desde) {
    const r = leerRegla(ev.repeticion);
    if (r && desde > ev.inicio_fecha && (r.hasta ? desde > r.hasta : r.veces && desde > ultimaPorVeces(r, ev.inicio_fecha))) return null;
    let f = desde;
    for (let i = 0; i < 1500; i++) {
      if (esOcurrencia(ev, f)) return f;
      f = sumarDias(f, 1);
    }
    return null;
  }

  /** Cuántas fechas de la serie caen antes de `ymd`. */
  function ocurrenciasAntes(ev, ymd) {
    let n = 0;
    for (let f = ev.inicio_fecha; f < ymd; f = sumarDias(f, 1)) if (esOcurrencia(ev, f)) n++;
    return n;
  }

  /* ================= Avisos =================
   * `avisos` guarda minutos antes: «15», «15|1440» (dos avisos) o «sin».
   */
  const OPCIONES_AVISO = [
    ['0', 'A la hora'],
    ['5', '5 min antes'],
    ['15', '15 min antes'],
    ['30', '30 min antes'],
    ['60', '1 hora antes'],
    ['120', '2 horas antes'],
    ['1440', '1 día antes'],
    ['2880', '2 días antes'],
    ['10080', '1 semana antes']
  ];

  function listaAvisos(avisos) {
    return Array.from(new Set(String(avisos ?? '15').split('|').map(x => parseInt(x, 10)).filter(n => n >= 0))).slice(0, 2);
  }

  function textoMinutosAviso(min) {
    const op = OPCIONES_AVISO.find(o => Number(o[0]) === min);
    if (op) return op[1];
    if (min % 1440 === 0) return `${min / 1440} días antes`;
    return min % 60 === 0 ? `${min / 60} horas antes` : `${min} min antes`;
  }

  function textoAviso(avisos) {
    const lista = listaAvisos(avisos);
    if (!lista.length) return 'Sin aviso';
    const txt = lista.map(textoMinutosAviso);
    return txt.length === 2 && /antes$/.test(txt[0]) && /antes$/.test(txt[1]) ? `${txt[0].replace(/ antes$/, '')} y ${txt[1]}` : txt.join(' y ');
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
    if (!esSerieEvento(ev)) return ymd === ev.inicio_fecha;
    const r = leerRegla(ev.repeticion);
    // Una regla que esta versión no entiende: al menos se ve su primera fecha
    if (!r) return ymd === ev.inicio_fecha;
    return caeEnRegla(r, ev.inicio_fecha, ymd) && (!r.veces || ymd <= ultimaPorVeces(r, ev.inicio_fecha));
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
    textoPosicion,
    leerRegla,
    escribirRegla,
    simplificarRepeticion,
    nombreRegla,
    reglaAIcs,
    siguienteOcurrencia,
    ocurrenciasAntes,
    OPCIONES_AVISO,
    listaAvisos,
    textoMinutosAviso,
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
