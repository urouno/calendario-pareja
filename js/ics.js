/**
 * Agenda · Archivos .ics (Calendario de iPhone, Google Calendar, Outlook)
 * Convierte entre el archivo y los eventos de la app. No toca la pantalla ni los datos.
 */
(function (global) {
  'use strict';

  const AG = (global.AG = global.AG || {});
  const D = AG.dates;
  const SUFIJO_UID = '@agenda-pareja';

  /* ================= Leer ================= */

  const desescapar = t => String(t || '').replace(/\\([\\;,nN])/g, (_, c) => (c === 'n' || c === 'N' ? '\n' : c)).trim();

  /** «DTSTART;TZID=America/Mexico_City:20261220T190000» → { nombre, params, valor } */
  function leerLinea(linea) {
    let comillas = false;
    let i = 0;
    for (; i < linea.length; i++) {
      if (linea[i] === '"') comillas = !comillas;
      else if (linea[i] === ':' && !comillas) break;
    }
    if (i >= linea.length) return null;
    const partes = linea.slice(0, i).match(/(?:[^;"]|"[^"]*")+/g) || [];
    const params = {};
    partes.slice(1).forEach(p => {
      const j = p.indexOf('=');
      if (j > 0) params[p.slice(0, j).toUpperCase()] = p.slice(j + 1).replace(/^"|"$/g, '');
    });
    return { nombre: String(partes[0] || '').toUpperCase(), params, valor: linea.slice(i + 1) };
  }

  const ymdHm = d => ({ fecha: D.formatYmd(d), hora: `${D.pad2(d.getHours())}:${D.pad2(d.getMinutes())}` });

  /** Pasa una hora de otra zona a la de este teléfono. Si la zona no se conoce, la deja igual. */
  function desdeZona(partes, zona) {
    const [a, m, d, h, mi] = partes;
    const comoUtc = Date.UTC(a, m - 1, d, h, mi);
    try {
      const fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: zona, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric'
      });
      const desfase = ms => {
        const p = {};
        fmt.formatToParts(new Date(ms)).forEach(x => { p[x.type] = Number(x.value); });
        return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute) - ms;
      };
      // Dos vueltas: la primera puede caer del otro lado de un cambio de horario
      return ymdHm(new Date(comoUtc - desfase(comoUtc - desfase(comoUtc))));
    } catch (_) {
      return { fecha: `${a}-${D.pad2(m)}-${D.pad2(d)}`, hora: `${D.pad2(h)}:${D.pad2(mi)}` };
    }
  }

  /** Fecha de un campo: { fecha, hora, original } con hora '' si es de todo el día. */
  function leerFecha(valor, params) {
    const m = /^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/.exec(String(valor || '').trim());
    if (!m) return null;
    const n = m.slice(1, 6).map(Number);
    if (n[1] < 1 || n[1] > 12 || n[2] < 1 || n[2] > 31) return null;
    const original = `${m[1]}-${m[2]}-${m[3]}`;
    if (m[4] === undefined) return { fecha: original, hora: '', original };
    const local = m[7] ? ymdHm(new Date(Date.UTC(n[0], n[1] - 1, n[2], n[3], n[4])))
      : params && params.TZID ? desdeZona(n, params.TZID)
        : { fecha: original, hora: `${m[4]}:${m[5]}` };
    return Object.assign(local, { original });
  }

  /** Minutos de una duración «PT1H30M», «-P1D», «P1W»; null si no se entiende. */
  function leerDuracion(txt) {
    const m = /^([+-])?P(?:(\d+)W)?(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(String(txt || '').trim().toUpperCase());
    if (!m) return null;
    const v = i => Number(m[i] || 0);
    return (m[1] === '-' ? -1 : 1) * (v(2) * 10080 + v(3) * 1440 + v(4) * 60 + v(5));
  }

  function huella(txt) {
    let a = 0xdeadbeef;
    let b = 0x41c6ce57;
    for (let i = 0; i < txt.length; i++) {
      const c = txt.charCodeAt(i);
      a = Math.imul(a ^ c, 2654435761);
      b = Math.imul(b ^ c, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }

  /** El mismo evento da siempre el mismo id: importar dos veces no lo duplica. */
  function idDeUid(uid, recurrencia) {
    const propio = uid.endsWith(SUFIJO_UID) ? uid.slice(0, -SUFIJO_UID.length) : '';
    if (/^[a-z0-9_]+$/i.test(propio) && !recurrencia) return propio;
    return `ics_${huella(`${uid}|${recurrencia || ''}`)}`;
  }

  function eventoDesdeCampos(campos) {
    const uno = n => campos.find(c => c.nombre === n);
    const texto = n => desescapar((uno(n) || {}).valor);
    const cIni = uno('DTSTART');
    const ini = cIni && leerFecha(cIni.valor, cIni.params);
    if (!ini) return null;
    const todoElDia = !ini.hora;

    let finFecha = ini.fecha;
    let finHora = '';
    const cFin = uno('DTEND');
    const fin = cFin && leerFecha(cFin.valor, cFin.params);
    const dur = uno('DURATION') && leerDuracion(uno('DURATION').valor);
    if (todoElDia) {
      // En el archivo, el final de un evento de todo el día es el día siguiente al último
      if (fin) finFecha = D.sumarDias(fin.fecha, -1);
      else if (dur > 1440) finFecha = D.sumarDias(ini.fecha, Math.ceil(dur / 1440) - 1);
      if (finFecha < ini.fecha) finFecha = ini.fecha;
    } else if (fin && fin.hora && `${fin.fecha}${fin.hora}` > `${ini.fecha}${ini.hora}`) {
      finFecha = fin.fecha;
      finHora = fin.hora;
    } else {
      const m = D.hmAMinutos(ini.hora) + (dur > 0 ? dur : 60);
      finFecha = D.sumarDias(ini.fecha, Math.floor(m / 1440));
      finHora = D.minutosAHm(m % 1440);
    }

    const ev = {
      id: '',
      tipo: texto('X-AGENDA-TIPO') === 'recordatorio' ? 'recordatorio' : 'evento',
      titulo: (texto('SUMMARY') || 'Sin título').replace(/\s+/g, ' ').slice(0, 140),
      todo_el_dia: todoElDia,
      inicio_fecha: ini.fecha,
      inicio_hora: ini.hora,
      fin_fecha: finFecha,
      fin_hora: finHora,
      repeticion: 'nunca',
      ubicacion: texto('LOCATION').replace(/\s*\n\s*/g, ', ') || (/^https?:\/\//.test(texto('URL')) ? texto('URL') : ''),
      invitados: '',
      notas: texto('DESCRIPTION').slice(0, 4000),
      excepciones_fechas: ''
    };
    if (ev.tipo === 'recordatorio') {
      ev.fin_fecha = ev.inicio_fecha;
      ev.fin_hora = ev.inicio_hora;
    }

    let repeticionParcial = false;
    const rr = uno('RRULE');
    if (rr) {
      const r = D.leerRegla(`RRULE:${rr.valor}`);
      if (r) {
        const s = Object.assign({}, r);
        const corrida = D.diferenciaDias(ini.original, ini.fecha);
        if (corrida && s.dias) s.dias = s.dias.map(d => (d + corrida + 7) % 7).sort((a, b) => a - b);
        const hasta = /UNTIL=([0-9TZ]+)/i.exec(rr.valor);
        const limite = hasta && leerFecha(hasta[1].toUpperCase());
        if (limite) s.hasta = limite.fecha;
        ev.repeticion = D.escribirRegla(s);
        const primera = D.siguienteOcurrencia(ev, ev.inicio_fecha);
        if (!primera) ev.repeticion = 'nunca';
        else if (primera !== ev.inicio_fecha) {
          ev.fin_fecha = D.sumarDias(primera, D.diferenciaDias(ev.inicio_fecha, ev.fin_fecha));
          ev.inicio_fecha = primera;
        }
        ev.repeticion = D.simplificarRepeticion(ev.repeticion, ev.inicio_fecha);
      } else repeticionParcial = true;
    }
    if (uno('RDATE')) repeticionParcial = true;

    const omitidas = [];
    campos.filter(c => c.nombre === 'EXDATE').forEach(c => c.valor.split(',').forEach(v => {
      const f = leerFecha(v, c.params);
      if (f) omitidas.push(f.fecha);
    }));

    const avisos = campos.filter(c => c.nombre === 'TRIGGER' && c.params.VALUE !== 'DATE-TIME' && c.params.RELATED !== 'END')
      .map(c => leerDuracion(c.valor))
      .filter(m => m !== null)
      // Los avisos de todo el día se cuentan desde las 9:00, como en la app
      .map(m => (todoElDia ? 540 - m : -m))
      .filter(m => m >= 0)
      .sort((a, b) => a - b);
    ev.avisos = Array.from(new Set(avisos)).slice(0, 2).join('|') || 'sin';

    return { ev, omitidas, repeticionParcial };
  }

  /**
   * Lee un archivo .ics. Regresa { eventos, parciales, ilegibles }:
   * parciales = cuántos tenían una repetición que la app no maneja (entra solo su primera fecha).
   */
  function leer(texto) {
    const lineas = String(texto || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, '').split('\n');
    if (!lineas.some(l => /^BEGIN:VCALENDAR\s*$/i.test(l))) throw new Error('Este archivo no es de un calendario (.ics)');

    const series = new Map();
    const sueltos = [];
    let parciales = 0;
    let ilegibles = 0;
    let campos = null;
    let dentroDe = '';
    lineas.forEach(l => {
      const c = leerLinea(l);
      if (!c) return;
      const v = c.valor.trim().toUpperCase();
      if (c.nombre === 'BEGIN') {
        if (v === 'VEVENT') campos = [];
        else if (campos) dentroDe = v;
        return;
      }
      if (c.nombre === 'END' && v !== 'VEVENT') { dentroDe = ''; return; }
      if (c.nombre !== 'END') {
        // De un aviso solo interesa cuándo suena
        if (campos && (!dentroDe || (dentroDe === 'VALARM' && c.nombre === 'TRIGGER'))) campos.push(c);
        return;
      }
      if (!campos) return;
      const leido = campos;
      campos = null;
      dentroDe = '';
      const r = eventoDesdeCampos(leido);
      if (!r) { ilegibles++; return; }
      const valor = n => ((leido.find(x => x.nombre === n) || {}).valor || '').trim();
      const uid = valor('UID') || `${r.ev.titulo}|${r.ev.inicio_fecha}|${r.ev.inicio_hora}`;
      const cRec = leido.find(x => x.nombre === 'RECURRENCE-ID');
      const cancelado = valor('STATUS').toUpperCase() === 'CANCELLED';
      const rec = cRec && leerFecha(cRec.valor, cRec.params);
      r.ev.id = idDeUid(uid, rec ? rec.fecha : '');
      if (rec) {
        // Una fecha cambiada de una serie: se quita de la serie y va como evento suelto
        r.ev.repeticion = 'nunca';
        sueltos.push({ uid, fecha: rec.fecha, ev: cancelado ? null : r.ev });
        return;
      }
      if (cancelado) return;
      if (r.repeticionParcial) parciales++;
      series.set(uid, r);
    });

    sueltos.forEach(s => {
      const madre = series.get(s.uid);
      if (madre) madre.omitidas.push(s.fecha);
    });
    const eventos = [];
    series.forEach(r => {
      if (D.esSerieEvento(r.ev)) {
        r.ev.excepciones_fechas = Array.from(new Set(r.omitidas)).filter(f => D.esOcurrencia(r.ev, f)).sort().join(',');
      }
      eventos.push(r.ev);
    });
    sueltos.forEach(s => { if (s.ev) eventos.push(s.ev); });
    return { eventos, parciales, ilegibles };
  }

  /* ================= Escribir ================= */

  const escapar = t => String(t || '').replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  const compacta = (fecha, hora) => fecha.replace(/-/g, '') + (hora ? `T${hora.replace(':', '')}00` : '');

  /** Las líneas de más de 75 bytes se parten, como pide el formato. */
  function doblar(linea) {
    const partes = [];
    let actual = '';
    let bytes = 0;
    for (const c of linea) {
      const n = c.codePointAt(0);
      const b = n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4;
      if (bytes + b > 74) {
        partes.push(actual);
        actual = '';
        bytes = 1;
      }
      actual += c;
      bytes += b;
    }
    partes.push(actual);
    return partes.join('\r\n ');
  }

  function lineasDeEvento(ev, sello) {
    const todoElDia = Boolean(ev.todo_el_dia);
    const hora = todoElDia ? '' : (ev.inicio_hora || '09:00');
    const campo = (nombre, fecha, h) => `${nombre}${h ? '' : ';VALUE=DATE'}:${compacta(fecha, h)}`;
    const l = ['BEGIN:VEVENT', `UID:${ev.id}${SUFIJO_UID}`, `DTSTAMP:${sello}`, campo('DTSTART', ev.inicio_fecha, hora)];
    if (todoElDia) l.push(campo('DTEND', D.sumarDias(ev.fin_fecha > ev.inicio_fecha ? ev.fin_fecha : ev.inicio_fecha, 1)));
    else if (ev.tipo !== 'recordatorio' && ev.fin_hora && `${ev.fin_fecha}${ev.fin_hora}` > `${ev.inicio_fecha}${hora}`) {
      l.push(campo('DTEND', ev.fin_fecha, ev.fin_hora));
    }
    const r = D.leerRegla(ev.repeticion);
    if (r) {
      const s = Object.assign({}, r);
      const dia = D.parseYmd(ev.inicio_fecha).getDate();
      let regla = D.reglaAIcs(s);
      // «Cada mes el 31» cae en el último día de los meses cortos; el formato pide decirlo así
      if (r.freq === 'M' && !r.pos && !r.diasMes && dia > 28) {
        regla += `;BYMONTHDAY=${[28, 29, 30, 31].filter(d => d <= dia).join(',')};BYSETPOS=-1`;
      }
      // Con hora, el final de la serie también lleva hora
      if (s.hasta && !todoElDia) regla = regla.replace(/UNTIL=\d{8}/, `UNTIL=${compacta(s.hasta, '23:59')}`);
      l.push(`RRULE:${regla}`);
      Array.from(D.aConjuntoFechas(ev.excepciones_fechas)).sort().forEach(f => l.push(campo('EXDATE', f, hora)));
    }
    l.push(`SUMMARY:${escapar(ev.titulo)}`);
    if (ev.ubicacion) l.push(`LOCATION:${escapar(ev.ubicacion)}`);
    if (ev.notas) l.push(`DESCRIPTION:${escapar(ev.notas)}`);
    if (ev.tipo === 'recordatorio') l.push('X-AGENDA-TIPO:recordatorio');
    D.listaAvisos(ev.avisos).forEach(min => {
      const antes = todoElDia ? min - 540 : min;
      l.push('BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escapar(ev.titulo)}`, `TRIGGER:${antes > 0 ? '-' : ''}PT${Math.abs(antes)}M`, 'END:VALARM');
    });
    l.push('END:VEVENT');
    return l;
  }

  /** Texto de un archivo .ics con esos eventos. Las horas van sin zona: son las del teléfono. */
  function escribir(eventos, nombre) {
    const sello = `${new Date().toISOString().replace(/[-:]/g, '').slice(0, 15)}Z`;
    return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Agenda//Calendario en pareja//ES', 'CALSCALE:GREGORIAN', `X-WR-CALNAME:${escapar(nombre || 'Agenda')}`]
      .concat(...eventos.map(ev => lineasDeEvento(ev, sello)), 'END:VCALENDAR')
      .map(doblar)
      .join('\r\n') + '\r\n';
  }

  AG.ics = { leer, escribir };
})(typeof window !== 'undefined' ? window : globalThis);
