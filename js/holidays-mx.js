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
