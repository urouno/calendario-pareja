// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: red; icon-glyph: calendar-alt;

// Archivo armado con widgets/armar.js: no lo edites a mano.
const window = {};
(function (global) {
  'use strict';

  const AG = global.AG = global.AG || {};
  const cacheAnios = new Map();

  function pad2(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function ymd(y, m, d) {
    return `${y}-${pad2(m)}-${pad2(d)}`;
  }

  // Enésimo día de la semana en un mes (dow: 0=Dom, 1=Lun, ... 6=Sáb; n: 1..5)
  function enesimoDiaSemana(anio, mes1a12, dow0Dom, n) {
    const primero = new Date(anio, mes1a12 - 1, 1);
    const offset = (dow0Dom - primero.getDay() + 7) % 7;
    const dia = 1 + offset + (n - 1) * 7;
    return ymd(anio, mes1a12, dia);
  }

  // Algoritmo de Meeus/Jones/Butcher para Domingo de Pascua gregoriano
  function domingoPascua(anio) {
    const a = anio % 19;
    const b = Math.floor(anio / 100);
    const c = anio % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31);
    const dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(anio, mes - 1, dia);
  }

  function sumarDiasDate(dt, dias) {
    const d = new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + dias);
    return ymd(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }

  function crearFestivo(anio, fecha, clave, titulo, nota) {
    return {
      id: `mx_${anio}_${clave}`,
      tipo: 'evento',
      titulo: titulo,
      calendario_id: 'festivos_mx',
      todo_el_dia: true,
      inicio_fecha: fecha,
      inicio_hora: '',
      fin_fecha: fecha,
      fin_hora: '',
      repeticion: 'nunca',
      ubicacion: 'México',
      invitados: '',
      avisos: 'sin',
      notas: nota || 'Día festivo en México',
      completado: false,
      completados_fechas: [],
      excepciones_fechas: [],
      es_festivo_auto: true
    };
  }

  function obtenerFestivosAnio(anio) {
    if (cacheAnios.has(anio)) return cacheAnios.get(anio);

    const pascua = domingoPascua(anio);
    const juevesSanto = sumarDiasDate(pascua, -3);
    const viernesSanto = sumarDiasDate(pascua, -2);

    const lista = [
      crearFestivo(anio, ymd(anio, 1, 1), 'anio_nuevo', 'Año Nuevo', 'Descanso obligatorio oficial en México'),
      crearFestivo(anio, ymd(anio, 1, 6), 'reyes', 'Día de Reyes', 'Tradición en México'),
      crearFestivo(anio, enesimoDiaSemana(anio, 2, 1, 1), 'constitucion', 'Día de la Constitución', 'Descanso oficial (primer lunes de febrero)'),
      crearFestivo(anio, ymd(anio, 2, 14), 'san_valentin', 'Día del Amor y la Amistad', 'Celebración tradicional'),
      crearFestivo(anio, enesimoDiaSemana(anio, 3, 1, 3), 'benito_juarez', 'Natalicio de Benito Juárez', 'Descanso oficial (tercer lunes de marzo)'),
      crearFestivo(anio, juevesSanto, 'jueves_santo', 'Jueves Santo', 'Semana Santa'),
      crearFestivo(anio, viernesSanto, 'viernes_santo', 'Viernes Santo', 'Semana Santa'),
      crearFestivo(anio, ymd(anio, 4, 30), 'dia_nino', 'Día del Niño', 'Conmemoración tradicional en México'),
      crearFestivo(anio, ymd(anio, 5, 1), 'trabajo', 'Día del Trabajo', 'Descanso obligatorio oficial en México'),
      crearFestivo(anio, ymd(anio, 5, 10), 'madres', 'Día de las Madres', 'Celebración tradicional en México'),
      crearFestivo(anio, enesimoDiaSemana(anio, 6, 0, 3), 'padres', 'Día del Padre', 'Tercer domingo de junio'),
      crearFestivo(anio, ymd(anio, 9, 16), 'independencia', 'Día de la Independencia', 'Descanso obligatorio oficial en México'),
      crearFestivo(anio, ymd(anio, 11, 2), 'muertos', 'Día de Muertos', 'Tradición mexicana'),
      crearFestivo(anio, enesimoDiaSemana(anio, 11, 1, 3), 'revolucion', 'Día de la Revolución', 'Descanso oficial (tercer lunes de noviembre)'),
      crearFestivo(anio, ymd(anio, 12, 12), 'guadalupe', 'Día de la Virgen de Guadalupe', 'Conmemoración tradicional'),
      crearFestivo(anio, ymd(anio, 12, 24), 'nochebuena', 'Nochebuena', 'Víspera de Navidad'),
      crearFestivo(anio, ymd(anio, 12, 25), 'navidad', 'Navidad', 'Descanso obligatorio oficial en México'),
      crearFestivo(anio, ymd(anio, 12, 31), 'fin_anio', 'Fin de Año', 'Víspera de Año Nuevo')
    ];

    // Transmisión del Poder Ejecutivo Federal cada 6 años desde 2024 (1 de octubre)
    if (anio >= 2024 && (anio - 2024) % 6 === 0) {
      lista.push(crearFestivo(anio, ymd(anio, 10, 1), 'transmision_ejecutivo', 'Transmisión del Poder Ejecutivo', 'Descanso obligatorio sexenal en México'));
    }

    cacheAnios.set(anio, lista);
    return lista;
  }

  function obtenerFestivosRango(desdeYmd, hastaYmd) {
    const a1 = parseInt(String(desdeYmd).slice(0, 4), 10);
    const a2 = parseInt(String(hastaYmd).slice(0, 4), 10);
    if (isNaN(a1) || isNaN(a2)) return [];
    const res = [];
    for (let y = a1; y <= a2; y++) {
      const delAnio = obtenerFestivosAnio(y);
      for (let i = 0; i < delAnio.length; i++) {
        const ev = delAnio[i];
        if (ev.inicio_fecha >= desdeYmd && ev.inicio_fecha <= hastaYmd) {
          res.push(ev);
        }
      }
    }
    return res;
  }

  AG.holidaysMX = {
    obtenerFestivosAnio,
    obtenerFestivosRango
  };
})(window);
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
/* =====================================================================
   Agenda · widgets y avisos para iPhone (Scriptable)

   Solo LEE la hoja: nunca agrega, cambia ni borra eventos.

   Tamaños:
     · Pequeño          Lo próximo.
     · Mediano          Hoy de los dos.
     · Grande           El mes con puntos y lo próximo.
     · Bloqueo          Lo próximo: rectangular, circular y en línea.

   «Parameter» del widget (opcional):
     · vacío    Lo próximo mío y de los dos.
     · todos    Lo próximo de cualquiera.

   Lo privado aparece solo como «Privado». La frase nunca se pide aquí.
   ===================================================================== */

const D = window.AG.dates;
const PERSONAS = ['Arturo', 'Mariana'];
const K = { url: 'agenda.url', clave: 'agenda.clave', cfg: 'agenda.cfg' };
const fm = FileManager.local();
const RUTA = fm.joinPath(fm.documentsDirectory(), 'agenda-widget.json');
const NOMBRE = Script.name() || 'Agenda';
const REUSAR_MS = 60 * 1000;      // varios widgets a la vez comparten una sola consulta
const REFRESCAR_MS = 20 * 60000;  // lo que se le pide a iOS; él decide cuándo
const VIEJO_MS = 12 * 3600000;
const MAX_AVISOS = 30;            // iOS guarda 64 por app y Foco también usa Scriptable
const DIAS_AVISOS = 14;

/* ---------- Colores: los de la app ---------- */
const C = {
  bg: new Color('#151517'), alto: new Color('#262629'), linea: new Color('#343438'),
  txt: new Color('#FFFFFF'), suave: new Color('#E5E5EA'), gris: new Color('#9A9AA0'),
  rojo: new Color('#FF3B30'), aviso: new Color('#FBBF24')
};
const color = h => new Color(/^#[0-9a-f]{6}$/i.test(String(h || '')) ? h : '#FF6B8B');

/* ---------- Configuración de este teléfono ---------- */
function leerCfg() {
  const base = { perfil: '', avisos: 1, h24: 0, sinAviso: null };
  try { return Object.assign(base, JSON.parse(Keychain.get(K.cfg))); } catch (e) { return base; }
}
const guardarCfg = c => Keychain.set(K.cfg, JSON.stringify(c));
const conectado = () => Keychain.contains(K.url) && Keychain.contains(K.clave) && PERSONAS.includes(leerCfg().perfil);

/** El código AG-… que da la app: trae la dirección de la hoja y la clave. */
function leerCodigo(texto) {
  let t = String(texto || '').trim();
  const i = t.indexOf('vincular=');
  if (i >= 0) t = decodeURIComponent(t.slice(i + 9).split('&')[0]);
  t = t.replace(/^AG-/, '').replace(/-/g, '+').replace(/_/g, '/');
  while (t.length % 4) t += '=';
  try {
    const o = JSON.parse(Data.fromBase64String(t).toRawString());
    const url = o.i ? `https://script.google.com/macros/s/${o.i}/exec` : String(o.u || '');
    if (!/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url) || !o.k) return null;
    return { url, clave: String(o.k) };
  } catch (e) { return null; }
}

async function decir(titulo, mensaje) {
  const a = new Alert();
  a.title = titulo;
  a.message = mensaje || '';
  a.addAction('Listo');
  await a.presentAlert();
}

async function conectar() {
  const a = new Alert();
  a.title = 'Conectar con Agenda';
  a.message = 'En Agenda: Ajustes › Widget y avisos › Copiar código. Pégalo aquí. Funciona como una contraseña: no lo compartas.';
  a.addSecureTextField('AG-…', '');
  a.addAction('Conectar');
  a.addCancelAction('Cancelar');
  if (await a.presentAlert() === -1) return false;
  const datos = leerCodigo(a.textFieldValue(0));
  if (!datos) { await decir('El código no es válido', 'Cópialo otra vez desde Agenda y pégalo completo.'); return false; }

  const p = new Alert();
  p.title = '¿De quién es este iPhone?';
  PERSONAS.forEach(x => p.addAction(x));
  p.addCancelAction('Cancelar');
  const quien = await p.presentAlert();
  if (quien < 0) return false;

  Keychain.set(K.url, datos.url);
  Keychain.set(K.clave, datos.clave);
  guardarCfg(Object.assign(leerCfg(), { perfil: PERSONAS[quien], sinAviso: null }));
  if (fm.fileExists(RUTA)) fm.remove(RUTA);
  // El código no se queda en el portapapeles
  Pasteboard.copyString('');
  const r = await cargar(true);
  if (r.error) { await decir('No se pudo leer la hoja', r.error); return false; }
  const n = await programarAvisos(r);
  await decir('Listo', `Conectado. ${n} avisos programados. Ya puedes agregar el widget.`);
  return true;
}

async function desconectar() {
  const a = new Alert();
  a.title = 'Desconectar este iPhone';
  a.message = 'Se borran de Scriptable la conexión, los datos guardados y los avisos de Agenda. Tus eventos siguen en la app.';
  a.addDestructiveAction('Desconectar');
  a.addCancelAction('Cancelar');
  if (await a.presentAlert() === -1) return;
  Object.values(K).forEach(k => { if (Keychain.contains(k)) Keychain.remove(k); });
  if (fm.fileExists(RUTA)) fm.remove(RUTA);
  await programarAvisos(null);
  await decir('Desconectado');
}

/* ---------- Datos ---------- */
const esSi = v => v === true || /^(true|1|s[ií])$/i.test(String(v || '').trim());

/**
 * Se queda solo con lo que pinta el widget. Lo privado de la otra persona no se guarda y lo
 * privado propio pierde aquí mismo título y lugar.
 */
function resumir(j, perfil) {
  const cals = (j.calendarios || [])
    .filter(c => c && c.id && !esSi(c.borrado) && (!c.privado_de || c.privado_de === perfil))
    .map(c => ({ id: String(c.id), nombre: String(c.nombre || ''), color: String(c.color || ''), orden: Number(c.orden) || 99, privado: c.privado_de ? 1 : 0, dueno: PERSONAS.find(p => p.toLowerCase() === c.grupo) || '' }))
    .sort((a, b) => a.orden - b.orden);
  const cal = new Map(cals.map(c => [c.id, c]));
  const desde = D.sumarDias(D.hoyYmd(), -45);
  const evs = (j.eventos || []).filter(e => e && e.id && !esSi(e.borrado) && e.propuesta !== 'rechazada' && cal.has(String(e.calendario_id)))
    .map(e => {
      const privado = cal.get(String(e.calendario_id)).privado;
      const ini = String(e.inicio_fecha || '').slice(0, 10);
      return {
        id: String(e.id),
        tipo: e.tipo === 'recordatorio' ? 'recordatorio' : 'evento',
        titulo: privado ? 'Privado' : String(e.titulo || '').trim(),
        calendario_id: String(e.calendario_id),
        todo_el_dia: esSi(e.todo_el_dia),
        inicio_fecha: ini,
        inicio_hora: String(e.inicio_hora || '').slice(0, 5),
        fin_fecha: String(e.fin_fecha || ini).slice(0, 10),
        fin_hora: String(e.fin_hora || '').slice(0, 5),
        repeticion: String(e.repeticion || 'nunca'),
        ubicacion: privado ? '' : String(e.ubicacion || ''),
        // En un calendario de una sola persona, todo es de ella (ver `dueno`)
        invitados: cal.get(String(e.calendario_id)).dueno || (privado ? '' : String(e.invitados || '')),
        avisos: String(e.avisos ?? '15'),
        propuesta: String(e.propuesta || ''),
        completado: esSi(e.completado),
        completados_fechas: String(e.completados_fechas || ''),
        excepciones_fechas: String(e.excepciones_fechas || ''),
        creado_por: String(e.creado_por || '')
      };
    })
    .filter(e => /^\d{4}-\d\d-\d\d$/.test(e.inicio_fecha) && (D.esSerieEvento(e) || e.fin_fecha >= desde));
  return { cals, evs };
}

function leerGuardado() {
  if (!fm.fileExists(RUTA)) return null;
  try { return JSON.parse(fm.readString(RUTA)); } catch (e) { return null; }
}

/** Lo último de la hoja; sin señal, lo guardado. */
async function cargar(forzar) {
  const guardado = leerGuardado();
  if (!conectado()) return { error: 'sin-conectar' };
  if (!forzar && guardado && Date.now() - guardado.leido < REUSAR_MS) return guardado;
  try {
    const req = new Request(Keychain.get(K.url));
    req.method = 'POST';
    req.timeoutInterval = 20;
    req.headers = { 'Content-Type': 'text/plain;charset=utf-8' };
    // Sin `ops`: esta consulta no cambia nada en la hoja
    req.body = JSON.stringify({ clave: Keychain.get(K.clave), accion: 'sync', ops: [] });
    const j = await req.loadJSON();
    if (!j || !j.ok) throw new Error(j && j.error === 'Clave incorrecta' ? 'La clave cambió. Conecta de nuevo con un código de Agenda.' : (j && j.error) || 'La hoja no respondió bien.');
    const datos = Object.assign({ leido: Date.now() }, resumir(j, leerCfg().perfil));
    fm.writeString(RUTA, JSON.stringify(datos));
    return datos;
  } catch (e) {
    const error = String((e && e.message) || e);
    return guardado ? Object.assign({}, guardado, { error }) : { error };
  }
}

/* ---------- Qué mostrar ---------- */
function dueno(it) {
  const c = it.calendarioId;
  if (it.esFestivoAuto || c === 'festivos_mx') return 'festivo';
  if (c === 'arturo') return 'Arturo';
  if (c === 'mariana') return 'Mariana';
  if (c === 'novios') return 'ambos';
  if (c === 'finanzas') return 'finanzas';
  const a = it.invitados.includes('Arturo');
  const m = it.invitados.includes('Mariana');
  if (a !== m) return a ? 'Arturo' : 'Mariana';
  if (!a && PERSONAS.includes(it.creadoPor)) return it.creadoPor;
  return 'ambos';
}

const expandir = (d, desde, hasta) => D.expandirEventosEnRango(d.evs, null, desde, hasta);
const ahoraMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
const hexDe = (d, it) => (d.cals.find(c => c.id === it.calendarioId) || {}).color || '';
const colorDe = (d, it) => color(hexDe(d, it));
const otraPersona = perfil => PERSONAS.find(p => p !== perfil);

/** Hoy primero lo que tiene hora; lo de todo el día va después para que no tape lo siguiente. */
function proximos(d, perfil, deTodos, cuantos) {
  const hoy = D.hoyYmd();
  const min = ahoraMin();
  const orden = it => `${it.fecha}${it.fecha === hoy ? (it.todoElDia ? 1 : 0) : (it.todoElDia ? 0 : 1)}${D.pad2(Math.floor(it.iniMinDia / 60))}${D.pad2(it.iniMinDia % 60)}`;
  const vistos = new Set();
  return expandir(d, hoy, D.sumarDias(hoy, 60))
    .filter(it => {
      const q = dueno(it);
      if (q === 'festivo' || it.completado || (!deTodos && q === otraPersona(perfil))) return false;
      return it.fecha > hoy || it.todoElDia || (it.tipo === 'recordatorio' ? it.iniMinDia >= min : it.finMinDia > min);
    })
    .sort((a, b) => (orden(a) < orden(b) ? -1 : 1))
    .filter(it => {
      const k = `${it.eventoId}|${it.fechaOcurrencia}`;
      return vistos.has(k) ? false : vistos.add(k);
    })
    .slice(0, cuantos);
}

const enCurso = it => it.fecha === D.hoyYmd() && !it.todoElDia && it.tipo !== 'recordatorio' && it.iniMinDia <= ahoraMin() && it.finMinDia > ahoraMin();

function textoDia(fecha) {
  const hoy = D.hoyYmd();
  if (fecha === hoy) return 'Hoy';
  if (fecha === D.sumarDias(hoy, 1)) return 'Mañana';
  const f = D.parseYmd(fecha);
  return `${D.DIAS_CORTOS[D.indiceLunes(f)]} ${f.getDate()} ${D.MESES_CORTOS[f.getMonth()].toLowerCase()}`;
}

function textoHoras(it, corto) {
  if (it.todoElDia) return 'Todo el día';
  if (enCurso(it)) return `Hasta ${D.textoHora(it.finMinDia)}`;
  const ini = D.textoHora(it.iniMinDia);
  return corto || it.tipo === 'recordatorio' || it.finMinDia <= it.iniMinDia ? ini : `${ini} – ${D.textoHora(it.finMinDia)}`;
}

/** Cuándo conviene volver a dibujar: al empezar o terminar algo, a medianoche o en 20 minutos. */
function proximoCambio(d) {
  const ahora = Date.now();
  const hoy = D.hoyYmd();
  const base = D.parseYmd(hoy).getTime();
  const cortes = [ahora + REFRESCAR_MS, D.parseYmd(D.sumarDias(hoy, 1)).getTime() + 5000];
  if (d && d.evs) expandir(d, hoy, hoy).forEach(it => {
    if (!it.todoElDia) cortes.push(base + it.iniMinDia * 60000 + 5000, base + it.finMinDia * 60000 + 5000);
  });
  return new Date(Math.min(...cortes.filter(t => t > ahora + 30000)));
}

/* ---------- Piezas visuales ---------- */
function texto(st, s, fuente, col, lineas = 1) {
  const t = st.addText(String(s));
  t.font = fuente;
  t.textColor = col;
  t.lineLimit = lineas;
  return t;
}

function punto(st, col, lado = 8) {
  const p = st.addStack();
  p.size = new Size(lado, lado);
  p.cornerRadius = lado / 2;
  p.backgroundColor = col;
}

function anchos() {
  const w = Device.screenSize().width;
  const k = w >= 428 ? 364 / 338 : w <= 375 ? 321 / 338 : 1;
  return { mediano: Math.round(338 * k) - 30 };
}

/** Texto corto a la derecha con su ancho apartado: un título largo no debe cortar la hora. */
function alFinal(st, s, tam = 12) {
  const c = st.addStack();
  c.size = new Size(Math.ceil(String(s).length * tam * 0.58) + 2, 0);
  c.addSpacer();
  texto(c, s, Font.systemFont(tam), C.gris);
}

const atrasado = d => Boolean(d.error) || Date.now() - d.leido > VIEJO_MS;

function pie(w, d, corto) {
  if (!atrasado(d)) return;
  const f = new Date(d.leido);
  const hora = D.textoHora(f.getHours() * 60 + f.getMinutes());
  if (corto) {
    texto(w, `Visto: ${D.formatYmd(f) === D.hoyYmd() ? hora : textoDia(D.formatYmd(f)).toLowerCase()}`, Font.mediumSystemFont(11), C.aviso);
    return;
  }
  texto(w, `Sin actualizar desde ${D.formatYmd(f) === D.hoyYmd() ? hora : `${textoDia(D.formatYmd(f)).toLowerCase()}, ${hora}`}`, Font.mediumSystemFont(11), C.aviso);
}

const nombreDe = (it, perfil) => {
  const q = dueno(it);
  return q === 'ambos' ? 'Juntos' : q === 'finanzas' ? 'Pago' : q === perfil ? '' : q;
};

function dibujarProximo(w, d, perfil, deTodos) {
  const it = proximos(d, perfil, deTodos, 1)[0];
  if (!it) {
    texto(w, 'Agenda', Font.semiboldSystemFont(13), C.gris);
    w.addSpacer();
    texto(w, 'Nada próximo', Font.semiboldSystemFont(17), C.txt, 2);
    w.addSpacer();
    pie(w, d, true);
    return;
  }
  const arriba = w.addStack();
  arriba.centerAlignContent();
  arriba.spacing = 6;
  punto(arriba, colorDe(d, it), 9);
  texto(arriba, enCurso(it) ? 'Ahora' : textoDia(it.fecha), Font.semiboldSystemFont(13), enCurso(it) ? C.txt : C.gris);
  w.addSpacer(8);
  const t = texto(w, it.titulo, Font.semiboldSystemFont(18), C.txt, atrasado(d) || Device.screenSize().height < 800 ? 2 : 3);
  t.minimumScaleFactor = 0.85;
  w.addSpacer();
  texto(w, textoHoras(it), Font.semiboldSystemFont(14), C.suave).minimumScaleFactor = 0.8;
  const extra = [nombreDe(it, perfil), it.origen.propuesta === 'pendiente' ? 'Por confirmar' : /^https?:/.test(it.ubicacion) ? 'Videollamada' : it.ubicacion].filter(Boolean).join(' · ');
  if (extra) texto(w, extra, Font.systemFont(12), C.gris);
  pie(w, d, true);
}

function renglon(st, d, it, ancho, conHora = true) {
  const f = st.addStack();
  f.size = new Size(ancho, 0);
  f.centerAlignContent();
  f.spacing = 6;
  const b = f.addStack();
  b.size = new Size(3, 26);
  b.cornerRadius = 1.5;
  b.backgroundColor = colorDe(d, it);
  const c = f.addStack();
  c.layoutVertically();
  texto(c, it.titulo, Font.mediumSystemFont(13), C.txt);
  if (conHora) texto(c, textoHoras(it, true), Font.systemFont(11), C.gris);
  f.addSpacer();
}

function dibujarHoy(w, d) {
  const hoy = D.hoyYmd();
  const min = ahoraMin();
  const delDia = f => expandir(d, f, f).filter(it => dueno(it) !== 'festivo' && !it.completado);
  let fecha = hoy;
  let lista = delDia(hoy).filter(it => it.todoElDia || (it.tipo === 'recordatorio' ? it.iniMinDia >= min : it.finMinDia > min));
  // Cuando ya no queda nada hoy, sirve más ver mañana
  if (!lista.length && delDia(D.sumarDias(hoy, 1)).length) {
    fecha = D.sumarDias(hoy, 1);
    lista = delDia(fecha);
  }
  const f = D.parseYmd(fecha);
  const ancho = anchos().mediano;
  const cab = w.addStack();
  cab.bottomAlignContent();
  texto(cab, `${fecha === hoy ? 'Hoy' : 'Mañana'}, ${D.DIAS_LARGOS[D.indiceLunes(f)].toLowerCase()} ${f.getDate()}`, Font.semiboldSystemFont(15), C.txt);
  cab.addSpacer();
  const pagos = lista.filter(it => dueno(it) === 'finanzas').length;
  if (pagos) texto(cab, `${pagos} ${pagos === 1 ? 'pago' : 'pagos'}`, Font.mediumSystemFont(12), C.gris);
  w.addSpacer(7);

  if (!lista.length) {
    w.addSpacer();
    texto(w, 'Libres los dos', Font.semiboldSystemFont(17), C.txt);
    texto(w, 'No hay nada más hoy ni mañana.', Font.systemFont(13), C.gris);
    w.addSpacer();
    pie(w, d);
    return;
  }
  const conHoraPrimero = (a, b) => (a.todoElDia - b.todoElDia) || a.iniMinDia - b.iniMinDia;
  const juntos = lista.filter(it => dueno(it) === 'ambos').sort(conHoraPrimero);
  if (juntos.length) {
    const it = juntos[0];
    const caja = w.addStack();
    caja.size = new Size(ancho, 26);
    caja.cornerRadius = 8;
    caja.backgroundColor = C.alto;
    caja.centerAlignContent();
    caja.setPadding(0, 9, 0, 9);
    caja.spacing = 6;
    punto(caja, colorDe(d, it), 7);
    texto(caja, it.titulo, Font.mediumSystemFont(13), C.txt);
    caja.addSpacer();
    alFinal(caja, juntos.length > 1 ? `${textoHoras(it, true)}  +${juntos.length - 1}` : textoHoras(it, true));
    w.addSpacer(6);
  }
  const fila = w.addStack();
  fila.topAlignContent();
  fila.spacing = 12;
  const anchoCol = Math.floor((ancho - 12) / 2);
  const caben = juntos.length ? 1 : 2;
  PERSONAS.forEach(p => {
    const col = fila.addStack();
    col.layoutVertically();
    col.size = new Size(anchoCol, 0);
    col.spacing = 4;
    const suyos = lista.filter(it => dueno(it) === p).sort(conHoraPrimero);
    const sobran = suyos.length - caben;
    const t = col.addStack();
    texto(t, p, Font.semiboldSystemFont(12), color((d.cals.find(c => c.id === p.toLowerCase()) || {}).color));
    t.addSpacer();
    if (sobran > 0) texto(t, `+${sobran}`, Font.mediumSystemFont(12), C.gris);
    if (!suyos.length) texto(col, 'Libre', Font.systemFont(13), C.gris);
    suyos.slice(0, caben).forEach(it => renglon(col, d, it, anchoCol));
  });
  w.addSpacer();
  pie(w, d);
}

function dibujarMes(w, d, perfil) {
  const hoy = D.hoyYmd();
  const f = D.parseYmd(hoy);
  const anio = f.getFullYear();
  const mes = f.getMonth();
  const dias = D.diasEnMes(anio, mes);
  const pre = `${anio}-${D.pad2(mes + 1)}-`;
  const porDia = {};
  expandir(d, `${pre}01`, `${pre}${D.pad2(dias)}`).forEach(it => {
    if (dueno(it) === 'festivo') return;
    const h = hexDe(d, it);
    const l = (porDia[it.fecha] = porDia[it.fecha] || []);
    if (l.length < 3 && !l.includes(h)) l.push(h);
  });

  texto(w, `${D.MESES[mes]} ${anio}`, Font.semiboldSystemFont(17), C.txt);
  w.addSpacer(6);
  const ancho = Math.floor(anchos().mediano / 7);
  const celda = (fila, alto) => {
    const c = fila.addStack();
    c.layoutVertically();
    c.size = new Size(ancho, alto);
    return c;
  };
  const centrado = c => {
    const s = c.addStack();
    s.size = new Size(ancho, 0);
    s.addSpacer();
    return { s, fin: () => s.addSpacer() };
  };
  const cab = w.addStack();
  ['L', 'M', 'Mi', 'J', 'V', 'S', 'D'].forEach(x => {
    const r = centrado(celda(cab, 15));
    texto(r.s, x, Font.mediumSystemFont(11), C.gris);
    r.fin();
  });
  const hueco = D.indiceLunes(`${pre}01`);
  const semanas = Math.ceil((hueco + dias) / 7);
  const alto = semanas > 5 ? 25 : 28;
  for (let s = 0; s < semanas; s++) {
    const fila = w.addStack();
    for (let i = 0; i < 7; i++) {
      const n = s * 7 + i - hueco + 1;
      const c = celda(fila, alto);
      if (n < 1 || n > dias) { c.addSpacer(); continue; }
      const fecha = pre + D.pad2(n);
      const r = centrado(c);
      const num = r.s.addStack();
      num.size = new Size(20, 20);
      num.centerAlignContent();
      if (fecha === hoy) { num.backgroundColor = C.rojo; num.cornerRadius = 10; }
      num.addSpacer();
      texto(num, n, fecha === hoy ? Font.semiboldSystemFont(12) : Font.systemFont(12), fecha < hoy ? C.gris : C.txt);
      num.addSpacer();
      r.fin();
      const pts = centrado(c);
      pts.s.spacing = 2;
      (porDia[fecha] || []).forEach(h => punto(pts.s, color(h), 4));
      pts.fin();
      c.addSpacer();
    }
  }
  w.addSpacer(6);
  const lista = proximos(d, perfil, true, semanas > 5 || Device.screenSize().height < 800 ? 4 : 5);
  if (!lista.length) texto(w, 'Nada próximo', Font.systemFont(13), C.gris);
  lista.forEach(it => {
    const r = w.addStack();
    r.size = new Size(anchos().mediano, 24);
    r.centerAlignContent();
    r.spacing = 7;
    punto(r, colorDe(d, it), 7);
    texto(r, it.titulo, Font.mediumSystemFont(13), C.txt);
    r.addSpacer();
    alFinal(r, enCurso(it) ? textoHoras(it) : `${textoDia(it.fecha)}${it.todoElDia ? '' : `, ${D.textoHora(it.iniMinDia)}`}`);
  });
  w.addSpacer();
  pie(w, d);
}

function dibujarBloqueo(w, d, perfil, deTodos, familia) {
  const it = proximos(d, perfil, deTodos, 1)[0];
  const blanco = new Color('#FFFFFF');
  if (familia === 'accessoryInline') {
    w.addText(!it ? 'Nada próximo' : [[it.fecha === D.hoyYmd() ? '' : textoDia(it.fecha), it.todoElDia ? '' : textoHoras(it, true)].filter(Boolean).join(' '), it.titulo].filter(Boolean).join(' · '));
    return;
  }
  if (familia === 'accessoryCircular') {
    w.addAccessoryWidgetBackground = true;
    const [uno, dos] = !it ? ['Libre', ''] : enCurso(it) ? ['Hasta', D.textoHora(it.finMinDia)] : [it.fecha === D.hoyYmd() ? 'Hoy' : D.DIAS_CORTOS[D.indiceLunes(it.fecha)], it.todoElDia ? `${Number(it.fecha.slice(8))}` : D.textoHora(it.iniMinDia)];
    [[uno, Font.mediumSystemFont(11)], [dos, Font.semiboldSystemFont(15)]].forEach(([s, fuente]) => {
      if (!s) return;
      const t = texto(w, s, fuente, blanco);
      t.centerAlignText();
      t.minimumScaleFactor = 0.6;
    });
    return;
  }
  if (!it) { texto(w, 'Nada próximo', Font.semiboldSystemFont(15), blanco); return; }
  texto(w, enCurso(it) ? `Ahora · ${textoHoras(it).toLowerCase()}` : `${textoDia(it.fecha)} · ${textoHoras(it, true)}`, Font.semiboldSystemFont(13), blanco);
  texto(w, it.titulo, Font.semiboldSystemFont(15), blanco).minimumScaleFactor = 0.85;
  const extra = [nombreDe(it, perfil), /^https?:/.test(it.ubicacion) ? 'Videollamada' : it.ubicacion].filter(Boolean).join(' · ');
  if (extra) { const t = texto(w, extra, Font.systemFont(12), blanco); t.textOpacity = 0.75; }
}

async function crearWidget(familia, parametro) {
  const d = await cargar();
  const cfg = leerCfg();
  D.usarFormato24(cfg.h24);
  const w = new ListWidget();
  const bloqueo = String(familia || '').startsWith('accessory');
  const deTodos = /^todos?$/i.test(String(parametro || '').trim());
  w.url = `scriptable:///run?scriptName=${encodeURIComponent(NOMBRE)}&accion=lista`;
  if (!bloqueo) {
    w.backgroundColor = C.bg;
    w.setPadding(14, 15, 13, 15);
  }
  if (!d.evs) {
    const sin = d.error === 'sin-conectar';
    if (bloqueo) w.addText(sin ? 'Conecta Agenda' : 'Agenda sin señal');
    else {
      texto(w, 'Agenda', Font.semiboldSystemFont(15), C.txt);
      w.addSpacer(6);
      texto(w, sin ? `Abre Scriptable y toca «${NOMBRE}» para conectar.` : 'No se pudo leer la hoja. Se intenta de nuevo en unos minutos.', Font.systemFont(13), C.gris, 4);
    }
  } else if (bloqueo) dibujarBloqueo(w, d, cfg.perfil, deTodos, familia);
  else if (familia === 'medium') dibujarHoy(w, d);
  else if (familia === 'large' || familia === 'extraLarge') dibujarMes(w, d, cfg.perfil);
  else dibujarProximo(w, d, cfg.perfil, deTodos);
  w.refreshAfterDate = proximoCambio(d);
  if (d.evs) { try { await programarAvisos(d); } catch (e) {} }
  return w;
}

/* ---------- Avisos ---------- */
/** Sin elegir nada, avisa de todo menos del calendario personal de la otra persona. */
function sinAvisoDe(cfg) {
  return Array.isArray(cfg.sinAviso) ? cfg.sinAviso : [String(otraPersona(cfg.perfil) || '').toLowerCase(), 'festivos_mx'];
}

function huella(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

function planDeAvisos(d, cfg) {
  const sin = new Set(sinAvisoDe(cfg));
  const ahora = Date.now();
  const hoy = D.hoyYmd();
  const privados = new Set(d.cals.filter(c => c.privado).map(c => c.id));
  const plan = [];
  expandir(d, hoy, D.sumarDias(hoy, DIAS_AVISOS)).forEach(it => {
    if (it.completado || it.esFestivoAuto || it.fecha !== it.fechaOcurrencia || sin.has(it.calendarioId)) return;
    // Igual que en la app: lo de todo el día se cuenta desde las 9 de la mañana
    const m = it.todoElDiaEvento ? 540 : D.hmAMinutos(it.inicioHora);
    const f = D.parseYmd(it.fecha);
    const empieza = new Date(f.getFullYear(), f.getMonth(), f.getDate(), Math.floor(m / 60), m % 60).getTime();
    const nombre = (d.cals.find(c => c.id === it.calendarioId) || {}).nombre || '';
    D.listaAvisos(it.avisos).forEach(antes => {
      const ms = empieza - antes * 60000;
      if (ms <= ahora + 20000) return;
      const aviso = new Date(ms);
      const dif = D.diferenciaDias(D.formatYmd(aviso), it.fecha);
      const dia = dif === 0 ? '' : dif === 1 ? 'Mañana, ' : `${textoDiaFijo(it.fecha)}, `;
      const hora = it.todoElDiaEvento ? 'todo el día' : D.textoHora(it.inicioHora);
      const cuerpo = `${dia}${hora}${privados.has(it.calendarioId) ? '' : ` · ${nombre}`}`;
      plan.push({ ms, titulo: it.titulo, cuerpo: cuerpo[0].toUpperCase() + cuerpo.slice(1), id: `agenda-${huella([it.eventoId, it.fecha, antes, ms, it.titulo, cuerpo].join('|'))}` });
    });
  });
  return plan.sort((a, b) => a.ms - b.ms).slice(0, MAX_AVISOS);
}

/** El aviso se lee otro día: aquí no sirve «hoy» ni «mañana». */
function textoDiaFijo(fecha) {
  const f = D.parseYmd(fecha);
  return `${D.DIAS_LARGOS[D.indiceLunes(f)]} ${f.getDate()}`;
}

/** Deja programado en iOS solo lo vigente. Únicamente toca los avisos de Agenda. */
async function programarAvisos(d) {
  const cfg = leerCfg();
  D.usarFormato24(cfg.h24);
  const plan = d && d.evs && cfg.avisos ? planDeAvisos(d, cfg) : [];
  const vigentes = new Set(plan.map(p => p.id));
  const puestos = (await Notification.allPending()).map(n => n.identifier).filter(id => String(id || '').startsWith('agenda-'));
  const sobran = puestos.filter(id => !vigentes.has(id));
  if (sobran.length) await Notification.removePending(sobran);
  const ya = new Set(puestos);
  for (const p of plan) {
    if (ya.has(p.id)) continue;
    const n = new Notification();
    n.identifier = p.id;
    n.threadIdentifier = 'agenda';
    n.title = p.titulo;
    n.body = p.cuerpo;
    n.sound = 'default';
    n.setTriggerDate(new Date(p.ms));
    await n.schedule();
  }
  return plan.length;
}

/* ---------- Dentro de Scriptable ---------- */
async function verLista() {
  const d = await cargar(true);
  if (!d.evs) {
    if (d.error === 'sin-conectar') await menu();
    else await decir('No se pudo leer la hoja', d.error);
    return;
  }
  const cfg = leerCfg();
  D.usarFormato24(cfg.h24);
  await programarAvisos(d);
  const t = new UITable();
  t.showSeparators = true;
  let dia = '';
  proximos(d, cfg.perfil, true, 40).forEach(it => {
    if (it.fecha !== dia) {
      dia = it.fecha;
      const r = new UITableRow();
      r.isHeader = true;
      r.addText(textoDia(dia));
      t.addRow(r);
    }
    const r = new UITableRow();
    r.height = 54;
    const c = r.addText(it.titulo, [textoHoras(it), nombreDe(it, cfg.perfil), it.ubicacion].filter(Boolean).join(' · '));
    c.titleColor = colorDe(d, it);
    t.addRow(r);
  });
  if (!dia) { const r = new UITableRow(); r.addText('Nada próximo'); t.addRow(r); }
  await t.present();
}

async function elegirCalendariosConAviso() {
  for (;;) {
    const d = leerGuardado();
    if (!d) return;
    const cfg = leerCfg();
    const sin = new Set(sinAvisoDe(cfg));
    const cals = d.cals.filter(c => c.id !== 'festivos_mx');
    const a = new Alert();
    a.title = 'Avisarme de…';
    cals.forEach(c => a.addAction(`${sin.has(c.id) ? 'No' : 'Sí'} · ${c.nombre}`));
    a.addCancelAction('Listo');
    const i = await a.presentSheet();
    if (i < 0) return;
    if (sin.has(cals[i].id)) sin.delete(cals[i].id);
    else sin.add(cals[i].id);
    cfg.sinAviso = Array.from(sin);
    guardarCfg(cfg);
  }
}

async function menu() {
  if (!conectado()) { await conectar(); return; }
  const cfg = leerCfg();
  const ver = fam => async () => { const w = await crearWidget(fam, ''); await w[{ small: 'presentSmall', medium: 'presentMedium', large: 'presentLarge' }[fam]](); };
  const reprogramar = async () => { const d = await cargar(); if (d.evs) await programarAvisos(d); };
  const a = new Alert();
  a.title = 'Agenda';
  a.message = `iPhone de ${cfg.perfil}. Este script solo lee la agenda.`;
  const ops = [
    ['Actualizar ahora', async () => {
      const d = await cargar(true);
      if (d.error) await decir('No se pudo leer la hoja', d.error);
      else await decir('Actualizado', `${await programarAvisos(d)} avisos programados.`);
    }],
    ['Ver lo próximo', verLista],
    [cfg.avisos ? 'Apagar avisos' : 'Encender avisos', async () => { cfg.avisos = cfg.avisos ? 0 : 1; guardarCfg(cfg); await reprogramar(); }],
    ['Avisarme de…', async () => { await elegirCalendariosConAviso(); await reprogramar(); }],
    [cfg.h24 ? 'Usar horas como 5 pm' : 'Usar horas como 17:00', async () => { cfg.h24 = cfg.h24 ? 0 : 1; guardarCfg(cfg); await reprogramar(); }],
    ['Ver widget pequeño', ver('small')],
    ['Ver widget mediano', ver('medium')],
    ['Ver widget grande', ver('large')],
    ['Conectar de nuevo', conectar],
    ['Desconectar', desconectar]
  ];
  ops.forEach((o, i) => (i === ops.length - 1 ? a.addDestructiveAction(o[0]) : a.addAction(o[0])));
  a.addCancelAction('Cerrar');
  const i = await a.presentSheet();
  if (i >= 0) await ops[i][1]();
}

if (config.runsInWidget || config.runsInAccessoryWidget) {
  Script.setWidget(await crearWidget(config.widgetFamily, args.widgetParameter));
} else if ((args.queryParameters || {}).accion === 'lista') {
  await verLista();
} else if (args.shortcutParameter != null || config.runsWithSiri) {
  // Desde una automatización de Atajos: actualiza y deja los avisos al día
  const d = await cargar(true);
  const n = d.evs ? await programarAvisos(d) : 0;
  Script.setShortcutOutput(d.error ? 'Agenda no se pudo actualizar' : `Agenda al día: ${n} avisos`);
} else {
  await menu();
}
Script.complete();
