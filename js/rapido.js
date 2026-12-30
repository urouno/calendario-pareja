/**
 * Agenda · Escribir un evento en una línea
 * Convierte «Cena viernes 8 pm» en título, fecha y hora. No toca la pantalla ni los datos.
 */
(function (global) {
  'use strict';

  const AG = (global.AG = global.AG || {});
  const D = AG.dates;

  const DIAS = { lunes: 0, lun: 0, martes: 1, miercoles: 2, mie: 2, jueves: 3, jue: 3, viernes: 4, vie: 4, sabado: 5, sab: 5, domingo: 6, dom: 6 };
  const NUMEROS = { un: 1, una: 1, media: 0.5, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6 };

  const DIA = '(lunes|martes|miercoles|jueves|viernes|sabado|domingo|lun|mie|jue|vie|sab|dom)';
  const DIA_PLURAL = '(lunes|martes|miercoles|jueves|viernes|sabados?|domingos?)';
  const MES = '(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre|ene|feb|mar|abr|may|jun|jul|ago|sept|sep|oct|nov|dic)';
  const NUM = '(\\d{1,3}|una?|dos|tres|cuatro|cinco|seis)';
  const HORA = '(\\d{1,2})(?:[:.]([0-5]\\d))?';
  // Va después de la hora: «8 pm», «8 de la noche», «20 hrs»
  const SUFIJO = '(?:\\s*(a\\.?\\s?m\\b\\.?|p\\.?\\s?m\\b\\.?|hrs?\\b|h\\b)|\\s+(?:de|en|por)\\s+la\\s+(manana|tarde|noche|madrugada)\\b)';
  const Y_MEDIA = '(?:\\s+y\\s+(media|cuarto)\\b)?';

  const DE_NOCHE = /\b(cena|cenar|cenamos|cine|antro|bar|fiesta|concierto|teatro|posada|peda|tragos|boda|xv)\b/;
  const DE_MANANA = /\b(desayuno|desayunar|gym|gimnasio|yoga|correr|entrenar|vuelo|escuela|clase)\b/;

  const YA_LEIDO = '\u0001';

  /** Minúsculas y sin acentos, letra por letra, para que las posiciones sigan siendo las mismas. */
  function aplanar(texto) {
    return texto.split('').map(c => (c.normalize('NFD')[0] || c).toLowerCase()[0] || c).join('');
  }

  const numero = t => (t in NUMEROS ? NUMEROS[t] : parseInt(t, 10));
  const numeroMes = t => ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'se', 'oct', 'nov', 'dic'].findIndex(p => t.startsWith(p));
  const numeroDia = t => DIAS[t] ?? DIAS[t.replace(/s$/, '')];
  const existe = (a, m, d) => m >= 0 && m < 12 && d >= 1 && d <= D.diasEnMes(a, m);
  const ymd = (a, m, d) => `${a}-${D.pad2(m + 1)}-${D.pad2(d)}`;

  /** Próxima vez que cae ese día de la semana, contando hoy. */
  function proximoDia(hoy, indice) {
    return D.sumarDias(hoy, (indice - D.indiceLunes(hoy) + 7) % 7);
  }

  /** Próximo día `d` del mes (y mes `m`, si se dijo). Nunca regresa una fecha que ya pasó. */
  function proximaFecha(hoy, d, m, anio) {
    const h = D.parseYmd(hoy);
    if (anio) return existe(anio, m, d) ? ymd(anio, m, d) : null;
    for (let i = 0; i < 60; i++) {
      const f = m == null
        ? new Date(h.getFullYear(), h.getMonth() + i, 1)
        : new Date(h.getFullYear() + i, m, 1);
      if (!existe(f.getFullYear(), f.getMonth(), d)) continue;
      const r = ymd(f.getFullYear(), f.getMonth(), d);
      if (r >= hoy) return r;
    }
    return null;
  }

  const anioDe = t => (t ? (t.length === 2 ? 2000 + Number(t) : Number(t)) : 0);

  /**
   * Minutos desde las 0:00 para una hora escrita. Devuelve null si no es una hora.
   * Sin «am» ni «pm» se usa lo más común: de 1 a 6 es tarde y de 7 a 11 es mañana,
   * salvo que el título diga otra cosa (cena, cine, desayuno…).
   */
  function minutosDe(hh, mm, marca, franja, extra, contexto) {
    const h = parseInt(hh, 10);
    const m = extra === 'media' ? 30 : extra === 'cuarto' ? 15 : parseInt(mm || '0', 10);
    if (h > 24 || (h === 24 && m)) return null;
    const ap = marca ? marca.replace(/[^aph]/g, '')[0] : '';
    if (ap === 'a' || ap === 'p') {
      if (h < 1 || h > 12) return null;
      return (h % 12 + (ap === 'p' ? 12 : 0)) * 60 + m;
    }
    if (franja) {
      if (h < 1 || h > 12) return h * 60 + m;
      if (franja === 'noche' && h === 12) return 1440 + m;
      const tarde = franja === 'tarde' || (franja === 'noche' && h >= 5);
      return (h % 12 + (tarde ? 12 : 0)) * 60 + m;
    }
    if (ap === 'h' || h === 0 || h > 12 || hh.length === 2 && hh[0] === '0') return h * 60 + m;
    if (h === 12) return 720 + m;
    const tarde = h < 5 || (h < 7 && !DE_MANANA.test(contexto)) || (h < 12 && DE_NOCHE.test(contexto));
    return (h + (tarde ? 12 : 0)) * 60 + m;
  }

  /**
   * Lee el texto y regresa lo que entendió, o null si no hay fecha, hora ni nada más que aplicar.
   * { titulo, fecha, finFecha, ini, fin, dur, todoElDia, repeticion, ubicacion, para }
   * `ini` y `fin` son minutos desde las 0:00 de `fecha` (más de 1440 = al día siguiente).
   */
  function interpretar(texto, opciones) {
    const hoy = (opciones && opciones.hoy) || D.hoyYmd();
    const ahora = opciones && opciones.ahora != null ? opciones.ahora : D.ahoraMinutos();
    let original = String(texto || '').normalize('NFC');
    let plano = aplanar(original);
    const contexto = plano;
    const r = { titulo: '', fecha: null, finFecha: null, ini: null, fin: null, dur: null, todoElDia: false, repeticion: '', ubicacion: '', para: '' };
    let hubo = false;

    /** Busca un patrón; si `usar` lo acepta, lo quita del título. */
    const leer = (patron, usar) => {
      const re = new RegExp(`(^|[^a-z0-9])${patron}`, 'g');
      let m;
      while ((m = re.exec(plano))) {
        const grupos = m.slice(2);
        const desde = m.index + m[1].length;
        const largo = m[0].length - m[1].length;
        if (usar(grupos, plano.slice(desde + largo), plano.slice(0, desde)) !== false) {
          const tapa = YA_LEIDO.repeat(largo);
          original = original.slice(0, desde) + tapa + original.slice(desde + largo);
          plano = plano.slice(0, desde) + tapa + plano.slice(desde + largo);
          hubo = true;
          return true;
        }
        re.lastIndex = desde + 1;
      }
      return false;
    };

    // Enlace de videollamada
    leer('(https?://[^\\s\\u0001]+)', (g, despues) => {
      const fin = original.length - despues.length;
      r.ubicacion = original.slice(fin - g[0].length, fin);
    });

    // --- Repetición ---
    let regla = null;
    const ORDEN = { primer: 1, primero: 1, segundo: 2, tercer: 3, tercero: 3, cuarto: 4, ultimo: -1 };
    const cada = t => (t === 'otra' || t === 'otro' ? 2 : numero(t));
    const variosDias = `(?:cada |(?:todos )?los |el )?(${DIA_PLURAL}(?:(?:\\s*,\\s*(?:y\\s+)?|\\s+y\\s+)(?:los |el )?${DIA_PLURAL})+)\\b`;
    leer(variosDias, g => {
      const dias = Array.from(new Set(g[0].match(new RegExp(DIA_PLURAL, 'g')).map(numeroDia))).sort((a, b) => a - b);
      if (dias.length < 2) return false;
      regla = { freq: 'W', cada: 1, dias };
      r.fecha = dias.map(d => proximoDia(hoy, d)).sort()[0];
      // El de hoy ya pasó: empieza en el siguiente día de la lista (se revisa al final, ya con la hora)
    }) ||
    leer(`(?:el )?(primer|segundo|tercer|cuarto|ultimo) ${DIA_PLURAL} de (?:cada|todos los) mes(?:es)?\\b`, g => {
      regla = { freq: 'M', cada: 1, dias: [numeroDia(g[1])], pos: ORDEN[g[0]] };
    }) ||
    leer('(?:el )?ultimo dia (?:de cada|del) mes\\b', () => { regla = { freq: 'M', cada: 1, diasMes: [-1] }; }) ||
    leer(`cada (\\d{1,2}|dos|tres|cuatro|cinco|seis|otra) (dias?|semanas?|mes(?:es)?|anos?)\\b`, g => {
      const n = cada(g[0]);
      if (!(n > 0)) return false;
      regla = { freq: { d: 'D', s: 'W', m: 'M', a: 'A' }[g[1][0]], cada: n };
    });
    if (regla) {
      r.repeticion = D.escribirRegla(regla);
    } else {
      leer('(todos los dias|cada dia|a diario|diariamente)\\b', () => { r.repeticion = 'diario'; }) ||
      leer('(de lunes a viernes|entre semana)\\b', () => { r.repeticion = 'laboral'; }) ||
      leer('(cada quincena|todas las quincenas)\\b', () => { r.repeticion = 'quincena_mes'; }) ||
      leer('(cada semana|todas las semanas)\\b', () => { r.repeticion = 'semanal'; }) ||
      leer(`(?:todos )?los ${DIA_PLURAL}\\b`, g => { r.repeticion = 'semanal'; r.fecha = proximoDia(hoy, numeroDia(g[0])); }) ||
      leer(`cada ${DIA_PLURAL}\\b`, g => { r.repeticion = 'semanal'; r.fecha = proximoDia(hoy, numeroDia(g[0])); }) ||
      leer('(?:el )?(?:dia )?(\\d{1,2}) de cada mes\\b', g => {
        r.fecha = proximaFecha(hoy, Number(g[0]));
        if (!r.fecha) return false;
        r.repeticion = 'mensual';
      }) ||
      leer('(cada mes|todos los meses)\\b', () => { r.repeticion = 'mensual'; }) ||
      leer('(cada ano|todos los anos)\\b', () => { r.repeticion = 'anual'; });
    }

    // --- Final de la repetición: «10 veces», «hasta el 30 de enero» ---
    if (r.repeticion) {
      const terminar = fin => {
        const base = D.leerRegla(r.repeticion);
        r.repeticion = D.escribirRegla(Object.assign({}, base, fin));
      };
      leer('(?:por |durante )?(\\d{1,3}) veces\\b', g => (Number(g[0]) > 0 ? terminar({ veces: Number(g[0]) }) : false)) ||
      leer(`hasta (?:el )?(\\d{1,2}) (?:de )?${MES}\\b(?:(?: del?)? (\\d{4})\\b)?`, g => {
        const f = proximaFecha(hoy, Number(g[0]), numeroMes(g[1]), anioDe(g[2]));
        return f ? terminar({ hasta: f }) : false;
      });
    }

    leer('todo el dia\\b', () => { r.todoElDia = true; });

    // --- Varios días: «del 26 al 29 de diciembre», «del viernes al domingo» ---
    const rango = (d1, m1, d2, m2, a) => {
      const anio = anioDe(a);
      let fin = proximaFecha(hoy, Number(d2), m2, anio);
      if (!fin) return false;
      const f = D.parseYmd(fin);
      const mesIni = m1 != null ? m1 : f.getMonth();
      let anioIni = f.getFullYear();
      if (mesIni > f.getMonth()) anioIni--;
      if (!existe(anioIni, mesIni, Number(d1))) return false;
      const ini = ymd(anioIni, mesIni, Number(d1));
      if (ini >= fin || D.diferenciaDias(ini, fin) > 120) return false;
      r.fecha = ini;
      r.finFecha = fin;
    };
    if (!r.fecha) {
      leer(`(?:del? )?(\\d{1,2})(?: de)? ${MES} (?:al?|-|–) (\\d{1,2})(?: de)? ${MES}\\b(?:(?: del?)? (\\d{4})\\b)?`,
        g => rango(g[0], numeroMes(g[1]), g[2], numeroMes(g[3]), g[4])) ||
      leer(`(?:del? )?(\\d{1,2}) ?(?:al?|-|–) ?(\\d{1,2})(?: de)? ${MES}\\b(?:(?: del?)? (\\d{4})\\b)?`,
        g => rango(g[0], null, g[1], numeroMes(g[2]), g[3])) ||
      leer('del (\\d{1,2}) al (\\d{1,2})\\b', (g, despues) => /^\s*(%|anos)/.test(despues) ? false : rango(g[0], null, g[1], null, '')) ||
      leer(`del? ${DIA} al? ${DIA}\\b`, g => {
        r.fecha = proximoDia(hoy, DIAS[g[0]]);
        r.finFecha = D.sumarDias(r.fecha, (DIAS[g[1]] - DIAS[g[0]] + 7) % 7 || 7);
      });
    }

    // --- Fechas con número ---
    const antesDia = `(?:(?:para )?(?:el |este )?(?:${DIA},? )?(?:dia )?)`;
    const conMes = (d, m, a) => {
      const f = proximaFecha(hoy, Number(d), m, anioDe(a));
      if (!f) return false;
      r.fecha = f;
    };
    if (!r.fecha) {
      leer(`${antesDia}(\\d{1,2}|primero|1ro) (?:de )?${MES}\\b(?:(?: del?)? (\\d{4})\\b)?`,
        g => conMes(/^(primero|1ro)$/.test(g[1]) ? 1 : g[1], numeroMes(g[2]), g[3])) ||
      leer(`${antesDia}(\\d{1,2})/(\\d{1,2})(?:/(\\d{4}|\\d{2}))?(?![\\d/])`,
        g => (Number(g[2]) > 12 ? false : conMes(g[1], Number(g[2]) - 1, g[3])));
    }

    // --- Duración: «por 2 horas», «durante 3 días» ---
    const minutosDuracion = (n, unidad, media) => {
      const v = numero(n);
      if (!(v > 0)) return 0;
      return Math.round((unidad[0] === 'h' ? v * 60 : v) + (media ? 30 : 0));
    };
    let diasDur = 0;
    leer(`(?:por|durante) ${NUM} (dias?|semanas?)\\b`, g => {
      diasDur = numero(g[0]) * (g[1][0] === 's' ? 7 : 1);
      return diasDur >= 1 && diasDur <= 120 ? undefined : (diasDur = 0, false);
    });
    leer(`(?:por|durante) (?:${NUM.replace('(', '(media|')} ?)?(horas?|hrs?|h|minutos?|mins?)\\b(?: y (media))?`, g => {
      const dur = minutosDuracion(g[0] || 'una', g[1], g[2]);
      if (!dur || dur > 1440) return false;
      r.dur = dur;
    });

    // --- Horas ---
    const noEsHora = /^\s*(anos?|personas|dias?|semanas?|mes(es)?|km|kilos?|pesos|mil|%|min|veces|de (enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre))\b/;
    const rangoHoras = (g, despues, ini) => {
      const [h1, m1, ap1, fr1, h2, m2, ap2, fr2] = g;
      const claro = ap1 || fr1 || ap2 || fr2 || (m1 && m2) || ini;
      if (!claro || noEsHora.test(despues)) return false;
      let b = minutosDe(h2, m2, ap2, fr2, '', contexto);
      let a = minutosDe(h1, m1, ap1, fr1, '', contexto);
      if (a == null || b == null) return false;
      const sinMarca = (h, ap, fr) => !ap && !fr && Number(h) >= 1 && Number(h) <= 12;
      if (sinMarca(h1, ap1, fr1) && (ap2 || fr2)) {
        // «8 a 10 pm»: el inicio más cercano antes del final
        const base = (Number(h1) % 12) * 60 + Number(m1 || 0);
        a = base + 720 < b ? base + 720 : base;
      } else if (sinMarca(h2, ap2, fr2)) {
        const base = (Number(h2) % 12) * 60 + Number(m2 || 0);
        b = [base, base + 720, base + 1440].find(x => x > a);
      }
      if (b <= a) b += 1440;
      if (b - a > 1080) return false;
      r.ini = a;
      r.fin = b;
    };
    const unaHora = (g, despues) => {
      if (noEsHora.test(despues)) return false;
      const min = minutosDe(g[0], g[1], g[2], g[3], g[4], contexto);
      if (min == null) return false;
      r.ini = min;
    };
    const H_SUF = `${HORA}${SUFIJO}?`;
    leer(`(?:de|desde|entre)(?: las?)? ${H_SUF}\\s*(?:a|y|-|–|hasta)(?: las?)?\\s*${H_SUF}(?![\\d:])`, (g, d) => rangoHoras(g, d, true)) ||
    leer(`(?:a )?(?:las? )?${H_SUF}\\s*(?:a|-|–|hasta)(?: las?)?\\s*${H_SUF}(?![\\d:])`, (g, d, antes) =>
      // «lunes 9 a 6»: pegado a la fecha y al final también es un horario
      rangoHoras(g, d, /\u0001\s*$/.test(antes) && /^\s*($|\u0001|,)/.test(d))) ||
    leer(`(?:a|desde|para|como a|tipo)(?: eso de)? las? ${HORA}(?![\\d:])${SUFIJO}?${Y_MEDIA}`, unaHora) ||
    leer(`${HORA}(?![\\d:])${SUFIJO}`, (g, d) =>
      // «2 h» suelto es una duración, no las 2:00
      g[2] && g[2][0] === 'h' && !g[1] && Number(g[0]) < 13 ? false : unaHora(g, d)) ||
    leer('(\\d{1,2}):([0-5]\\d)(?![\\d:])', unaHora) ||
    leer('(?:al? )?mediodia\\b', () => { r.ini = 720; });

    if (r.ini != null && r.fin == null && !r.dur) {
      leer(`${NUM.replace('(', '(media|')} (horas?|hrs?|h|minutos?|mins?)\\b(?: y (media))?`, g => {
        const dur = minutosDuracion(g[0], g[1], g[2]);
        if (!dur || dur > 1440) return false;
        r.dur = dur;
      });
    }

    // --- Hoy, mañana, días de la semana y «el 20» ---
    if (!r.fecha) {
      leer('(?:para )?pasado manana\\b', () => { r.fecha = D.sumarDias(hoy, 2); }) ||
      leer('(?:para )?(?:el dia de )?hoy\\b', () => { r.fecha = hoy; }) ||
      leer('(?:para )?(?:el dia de )?manana\\b', (g, despues, antes) => {
        if (/\b(la|una|cada|media|esta)\s+$/.test(antes)) return false;
        r.fecha = D.sumarDias(hoy, 1);
      }) ||
      leer(`(?:en|dentro de) ${NUM} (dias?|semanas?|mes(?:es)?)\\b`, g => {
        const n = numero(g[0]);
        if (g[1][0] !== 'm') {
          r.fecha = D.sumarDias(hoy, n * (g[1][0] === 's' ? 7 : 1));
          return;
        }
        const h = D.parseYmd(hoy);
        const dest = new Date(h.getFullYear(), h.getMonth() + n, 1);
        r.fecha = ymd(dest.getFullYear(), dest.getMonth(), Math.min(h.getDate(), D.diasEnMes(dest.getFullYear(), dest.getMonth())));
      }) ||
      // «viernes 18» solo si el 18 de verdad cae en viernes
      leer(`(?:para )?(?:el |este )?${DIA},? (\\d{1,2})\\b(?![:/%])`, g => {
        const f = proximaFecha(hoy, Number(g[1]));
        if (!f || D.indiceLunes(f) !== DIAS[g[0]]) return false;
        r.fecha = f;
      }) ||
      leer(`(?:para )?(?:el |este )?(?:proximo )?${DIA}\\b(?: (proximo|que viene|que entra|de la (?:proxima semana|otra semana|semana que viene)))?`, (g, despues, antes) => {
        // «Domingo de ramos»: ahí el día es parte del nombre
        if (!g[1] && /^\s+de\s+(?!la\s+(proxima|otra|semana))[a-z]/.test(despues) && !antes.trim()) return false;
        const i = DIAS[g[0]];
        if (g[1] && g[1].startsWith('de la')) {
          r.fecha = D.sumarDias(D.inicioSemanaLunes(hoy), 7 + i);
          return;
        }
        r.fecha = proximoDia(hoy, i);
        // Si hoy es ese día y la hora ya pasó, es el de la semana que entra
        if (r.fecha === hoy && r.ini != null && r.ini <= ahora) r.fecha = D.sumarDias(hoy, 7);
      }) ||
      leer('(?:para )?el (?:dia )?(\\d{1,2})(?![\\d:/%])', (g, despues) => {
        if (/^\s*(de|anos?|por ciento)\b/.test(despues)) return false;
        const f = proximaFecha(hoy, Number(g[0]));
        if (!f) return false;
        r.fecha = f;
      });
    }

    // Una serie que empieza entre semana no puede arrancar en sábado
    if (r.repeticion === 'laboral') {
      let f = r.fecha || (opciones && opciones.fechaBase) || hoy;
      while (D.esFinDeSemana(f)) f = D.sumarDias(f, 1);
      r.fecha = f;
    }
    const serie = D.leerRegla(r.repeticion);
    if (serie && (serie.dias || serie.diasMes) || r.repeticion === 'semanal') {
      // Empieza en la primera fecha que cumple la regla y que no haya pasado
      const desde = r.fecha || (opciones && opciones.fechaBase) || hoy;
      const yaPaso = desde === hoy && r.ini != null && r.ini <= ahora;
      const primera = D.siguienteOcurrencia({ inicio_fecha: desde, repeticion: r.repeticion }, yaPaso ? D.sumarDias(desde, 1) : desde);
      if (primera) r.fecha = primera;
    }
    if (diasDur > 1 && !r.finFecha) {
      r.fecha = r.fecha || (opciones && opciones.fechaBase) || hoy;
      r.finFecha = D.sumarDias(r.fecha, diasDur - 1);
    }
    // Hoy sin «am» ni «pm» y esa hora de la mañana ya pasó: es de la tarde
    if (r.fecha === hoy && r.ini != null && r.fin == null && r.ini < 720 && r.ini <= ahora && r.ini + 720 > ahora &&
        !/\d\s*a\.?\s?m\b|manana|madrugada|\b0\d:/.test(contexto)) r.ini += 720;

    leer('(?:solo )?para mi(?=\\s*($|\\u0001|,))', () => { r.para = 'yo'; });

    // «en La Casona»: el lugar se queda en el título y además se guarda como ubicación
    if (!r.ubicacion) {
      const lugar = /(?:^|\s)en ([A-ZÁÉÍÓÚÑ][^\u0001,]*)/.exec(original);
      if (lugar && hubo) r.ubicacion = lugar[1].replace(/\s+(con|para|a|de|el|la|los|y|por)\s*$/, '').trim();
    }

    if (!hubo) return null;

    r.titulo = original
      .replace(/(?:(?:^|\s)(?:el|la|las|de|del|a|al|para|por|en|desde|los|,|-|–))+\s*(?=\u0001)/gi, ' ')
      .replace(/\s*\u0001+\s*/g, ' ')
      .replace(/\s+([,.;:])/g, '$1')
      .replace(/\s+/g, ' ')
      .replace(/^[\s,.;:–-]+|[\s,;:–-]+$/g, '');
    if (r.titulo) r.titulo = r.titulo[0].toUpperCase() + r.titulo.slice(1);
    return r;
  }

  AG.rapido = { interpretar };
})(typeof window !== 'undefined' ? window : globalThis);
