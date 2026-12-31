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
