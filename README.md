# Agenda · Calendario en Pareja

Aplicación web progresiva (PWA) con diseño editorial claro («dos líneas que se encuentran») diseñada para iPhone Safari («Agregar a pantalla de inicio») y sincronizada de forma privada entre dos personas mediante una hoja oculta de Google Sheets + Apps Script.

## Diseño

Editorial, cálido y tranquilo: 80 % neutros y el color solo para informar.

- **Papel** `#F8F7F3`, **tinta** `#232521`, **grafito** `#686A64`, **piedra** `#E3E3DC`.
- **Ultramar** `#3956B8` = Arturo · **Terracota** `#B04F38` = Mariana · **Ciruela** `#80528B` = juntos · **Verde bosque** `#39735D` = finanzas. Estos colores son fijos; los demás calendarios se muestran en una versión suavizada de su color (la hoja no cambia).
- Tipografías **Instrument Sans** (lectura) y **Newsreader** (títulos y nombres). Van guardadas en `letras/` (licencia OFL), así que también se ven sin conexión.
- Marca: dos líneas que se encuentran y siguen juntas. Sin sombras, degradados, cristal ni corazones.
- **Libres los dos** se ve con un tramado diagonal ciruela: el tiempo libre es información de primer nivel.
- **Movimiento** (`js/movimiento.js`): la marca se dibuja cuando cambia el próximo plan; al aceptar una propuesta aparece «Ya es plan de los dos»; la palomita se traza; lo recién guardado se resalta en su lugar; el tramado de libres se pinta y la hora actual late. Se apaga con «Reducir movimiento» del iPhone.
- Abajo siempre está el **Próximo plan juntos** (o «Proponer uno» si no hay) y la navegación: Calendario · Propuestas · + · Ajustes.
- En Propuestas, la línea discontinua se vuelve continua cuando el plan se acepta.

## Características principales

- **Cinco vistas**: Año · Mes · Semana · Día en las pestañas de arriba; Varios días y los modos del mes en el menú de vistas:
  - **Año**: los 12 meses en miniatura. Cada día se pinta con el color de quien tiene planes (Arturo, Mariana o juntos), más intenso entre más planes; si son de varios, se reparte en franjas. Un punto verde marca los pagos.
  - **Mes**: el relleno dice de quién es cada cosa: color lleno lo que falta, claro lo que ya pasó o se hizo, contorno lo que está por aceptarse. Los meses se deslizan hacia arriba y abajo sin fin. Lo que dura varios días se ve como una sola barra. Tocar un día abre su resumen; tocarlo otra vez entra al día. Se puede ver como **Detallada**, **Compacta**, **Apilada** o **Lista**.
  - **Semana**: una fila por día y un renglón por evento, con la inicial de quién es.
  - **Varios días**: tres días lado a lado con sus horas.
  - **Día**: dos columnas (Arturo | Mariana), una línea de color por persona, todo el día aparte y una línea de tinta con la hora actual. Deslizar cambia de día; deslizar la tira de arriba cambia de semana.
- **Acercar y alejar con dos dedos**: abrir los dedos pasa de Año a Mes, Semana, Varios días y Día, entrando a lo que está entre los dedos; cerrarlos regresa. Es un nivel por gesto y si se suelta antes, vuelve a su lugar. En computadora funciona al pellizcar el panel táctil (o Ctrl + rueda). El zoom de página queda apagado en el calendario y sigue disponible en las ventanas de detalle.
- **Horas como «5 pm»** o, desde el menú de vista, en formato de 24 horas. Se elige en cada teléfono.
- **Pensada para dos**:
  - **Ver solo** (Todos, Arturo, Mariana, Juntos, Finanzas) en el botón de personas; en computadora, en el panel izquierdo. Mientras hay un filtro, el botón muestra su inicial. *Arturo* y *Mariana* incluyen todos los calendarios de cada quien.
  - **«Libres los dos»** con botón *Proponer* en Mes, Semana y Día. Nunca en días u horas que ya pasaron ni con la agenda vacía, y siempre revisa la agenda completa aunque haya un filtro puesto.
  - En Día, lo de *Novios* ocupa el ancho completo.
  - **Nuevo evento → ¿Para quién?** (Para mí · Para mi pareja · Juntos) elige el calendario y los invitados. Muestra la disponibilidad de los dos ese día, con horas sugeridas.
  - **Propuestas**: un plan puede mandarse como propuesta. A tu pareja le llega a Propuestas (botón de abajo, con contador) para *Aceptar*, pedir *Otra fecha* o rechazar. Mientras está pendiente se ve solo el contorno.
  - **Detalle del evento**: quién va, **«¿Llegamos juntos?»** (quién pasa por quién) y **notas entre los dos** dentro del evento.
  - **Próximo plan juntos** siempre a la vista en la barra inferior.
- **Calendarios separados: compartidos, de Arturo y de Mariana**:
  - *Compartidos*: *Novios*, *Finanzas y pagos*, *Recordatorios programados*, *Cumpleaños*, *Días festivos de México* (se llena solo) y los que agreguen.
  - *De Arturo* y *de Mariana*: el personal de cada quien y los que agreguen para uno solo. Se elige en **¿De quién es?** al crear un calendario o al tocar su lápiz en Ajustes. Sus eventos cuentan como de esa persona en todas las vistas.
  - **Solo yo lo veo**: en un calendario propio, también el personal. En el teléfono de la otra persona no aparecen ni el calendario ni sus eventos. Los nuevos individuales empiezan así. No hay frase ni cifrado: es un filtro de la app, y quien abra la hoja de Google sí puede leerlos.
  - Si alguien deja solo para sí su calendario **personal**, a la otra persona ya no se le ofrece «Libres los dos», «Buscar hueco» ni «Para (esa persona)»: no se podría saber.
  - **Lista completa para mostrar u ocultar**: en el botón de personas (en computadora, siempre a la vista en el panel izquierdo) y en Ajustes. Cada teléfono guarda lo suyo y no se borra nada. La palomita siempre dice lo que se está viendo: si se toca con un filtro puesto, el filtro pasa a ser «Selección».
- **Un formulario que pregunta una cosa a la vez**: primero solo el título; al escribir aparece **¿Qué día?**, luego **¿A qué hora?** y luego **¿Para quién?**. Lo contestado se dobla en un renglón y se vuelve a abrir con un toque.
  - **Guardar** funciona en cualquier momento: «Si guardas ahora» dice qué llevará lo que falta.
  - Lo que ya se sabe no se pregunta: el día o la hora que se tocó en el calendario, o lo que dice el título.
  - Lugar, repetición, invitados y notas son botones «+» que aparecen al final. Calendario y aviso muestran su valor.
  - Al editar se ve todo en renglones y se abre solo lo que se quiere cambiar.
- **Crear y mover rápido**:
  - **En una línea**: escribe «Cena viernes 8 pm» y la fecha y la hora se llenan solas. También entiende «mañana», «el 20», «del 26 al 29 de diciembre», «de 4 a 6», «por 2 horas», «todos los martes» o «cada mes». Debajo del título se ve lo que entendió, con una ✕ para dejar el texto tal cual. La lectura está en `js/rapido.js` y funciona sin internet. También entiende repeticiones: «lunes y miércoles», «primer lunes de cada mes», «cada 3 días», «10 veces», «hasta el 30 de enero».
  - **Sugerencias**: al escribir un título que ya usaron, un toque copia su calendario, lugar, duración y aviso.
  - **Arrastrar a otro día** (en el teléfono, mantener presionado el evento y llevarlo; en computadora, arrastrarlo con el ratón). Conserva la hora y deja *Deshacer*:
    - En **Mes** (Detallada y Lista), en **Semana**, en lo de «todo el día» y desde el resumen del día. En Compacta y Apilada, desde el resumen.
    - Al acercarlo a la orilla de arriba o de abajo, el mes sigue avanzando. En computadora también se puede soltar en el mini calendario.
    - En **Día**, sobre un día de la tira de arriba se va a ese día; dentro de las horas, cambia de hora (de 15 en 15 minutos). En **Varios días**, a otra columna.
  - **Mantener presionado** un espacio vacío en Día y Varios días, o un día en Mes, crea un evento ahí.
  - Al mover un evento que se repite se elige **Solo esta fecha**, **Esta y las siguientes** o **Toda la serie**. A otro día solo se mueve esa fecha.
  - **Duplicar** desde el detalle, con atajos para mañana, una semana o un mes después.
  - Si el horario **se empalma** con otro plan de quienes van, se avisa con cuál.
- **Crear y borrar sin sustos**:
  - Un evento nuevo propone la siguiente hora completa (o la hora que tocaste en el día). Al mover el inicio, conserva su duración.
  - Al crear, editar, mover, importar o borrar aparece **Deshacer** durante 7 segundos.
- **Eventos y Recordatorios completos**:
  - Título, inicio y fin, todo el día, repetición, ubicación o videollamada, invitados, calendario, avisos y notas.
- **Repetición a la medida**: cada N días, semanas, meses o años; varios días de la semana; «el segundo martes», «el último viernes» o «el último día del mes». Termina nunca, en una fecha o tras varias veces.
  - Al editar o borrar se elige **Solo esta fecha**, **Esta y las siguientes** o **Toda la serie**.
- **Dos avisos por evento** y, al editar un calendario, el aviso que llevan sus eventos nuevos (se elige en cada teléfono). En una notificación, lo que solo ves tú dice nada más «Privado», por si la pantalla está a la vista.
- **Importar y exportar `.ics`** (Ajustes, hasta abajo): trae eventos de Calendario de iPhone, Google u Outlook, o guarda una copia. Importar el mismo archivo dos veces no duplica. Lo que solo ves tú queda fuera de la copia salvo que lo elijas.
- **Base de datos privada fuera del repositorio público**:
  - Este repositorio no contiene IDs ni URLs de la base de datos. Todo se guarda primero en el dispositivo (*offline-first*) y se sincroniza con tu propia hoja de Google Sheets registrando además el historial de cambios en la pestaña `Cambios`.
- **Vinculación en pareja con Código o QR**:
  - Sin claves que inventar: pega la URL `/exec` en cualquier iPhone y queda vinculado (la hoja genera su clave sola). Para tu pareja, el iPhone vinculado muestra un **QR** y un código `AG-...`.
- **Widget y avisos con la app cerrada**: con Scriptable (gratis). Lo próximo, hoy de los dos o el mes, y avisos en cada iPhone. Se instala desde Ajustes › Widget y avisos. Guía y límites en [widgets/README.md](widgets/README.md).
- **Para coordinarse**:
  - **Buscar hueco**: duración, días y horario; propone hasta 6 ratos en que los dos están libres. No toma en cuenta los calendarios que la otra persona dejó solo para sí.
  - **Propuestas con hasta 3 horarios**: la otra persona elige uno y ve con qué se le empalma.
  - **Propuestas › Cambios**: qué cambió la otra persona, qué decía antes y cuándo. Un punto en Propuestas avisa si hay cambios nuevos.
  - **Resumen de la semana**: planes juntos y huecos para los dos.

- **Finanzas y pagos** es un calendario como los demás: sus eventos se ven en todas las vistas, pueden llevar monto y se marcan como pagados desde el evento. La pantalla que los enlistaba se quitó en la v39.

## Cómo activar la base de datos oculta (una sola vez)

1. Abre tu hoja privada de Google Sheets (`Eventos`, `Calendarios`, `Cambios`, `Ajustes`).
2. En el menú superior entra a **Extensiones → Apps Script**.
3. Pega el contenido de [`apps-script/Code.gs`](apps-script/Code.gs) en `Código.gs` y guarda.
4. Pulsa **Implementar → Nueva implementación**:
   - **Tipo**: Aplicación web
   - **Ejecutar como**: Yo
   - **Quién tiene acceso**: Cualquier persona
5. Copia la URL terminada en `/exec`, abre la app, toca **Ajustes** (abajo) → **Pareja y sincronización** → **Vincular este teléfono**, pega solo la URL y toca **Vincular**. La clave se crea sola.
6. Para instalar en iPhone: abre el enlace de GitHub Pages en **Safari → Compartir → Agregar a pantalla de inicio** En el iPhone de tu pareja: **Pareja y sincronización → Vincular este teléfono** con el QR o el código `AG-...` (en el mismo campo).
   - Si al pegar un `Code.gs` nuevo la hoja se queda sin clave, el primer teléfono vinculado que sincroniza se la devuelve solo.

## Actualizar el Apps Script

Cuando cambie `Code.gs`, pégalo de nuevo y entra a **Implementar → Administrar implementaciones → ✏️ → Versión: Nueva versión**. Así se conserva la misma URL `/exec` y los teléfonos no tienen que volver a vincularse. La primera petición agrega sola la columna `servidor_en` a las pestañas `Eventos` y `Calendarios`.

### Actualización de propuestas, llegada y notas (esquema 4)

Esta versión agrega las columnas `propuesta`, `propuesta_para`, `llegada` y `comentarios` a la pestaña `Eventos`. Pega el nuevo `Code.gs` y publica una **Nueva versión** como se indica arriba: la primera sincronización las crea solas. Mientras no actualices el Apps Script, la app funciona igual, pero las propuestas, la llegada y las notas no se guardan en la hoja y se borran en la siguiente sincronización.

### Calendarios que solo ve uno (esquema 5)

Usa la columna `privado_de` de `Calendarios` (`Arturo`, `Mariana` o vacía). De quién es un calendario va en la columna `grupo` (`arturo`, `mariana`; cualquier otro valor es compartido); no hay que tocar Apps Script. Si la hoja aún tiene un Apps Script anterior, la app pide actualizarlo antes de ocultar.

- Hasta la v36 estos calendarios se cifraban con una frase (columnas `cifrado` y `verificador`). Los que quedaron así siguen funcionando; en **Ajustes** su dueño toca **Quitar la frase** y sus eventos suben otra vez sin cifrar.
- Las notas entre los dos y «¿Llegamos juntos?» no aparecen en estos eventos.

### Repetición a la medida y dos avisos (sin cambio de hoja)

No hay que tocar Apps Script: usan las columnas que ya existen. `repeticion` guarda el nombre de siempre (`semanal`) o una regla estándar (`RRULE:FREQ=WEEKLY;BYDAY=MO,WE`), y `avisos` guarda uno o dos valores en minutos (`15|1440`).

**Actualiza los dos teléfonos el mismo día.** Uno con la versión `v9` o anterior no muestra los eventos con repetición nueva (no los borra; aparecen al actualizar).

### Montos, varios horarios y cambios (esquema 6)

Agrega las columnas `monto` y `horarios` al final de `Eventos`. No mueve ni borra nada. La pestaña `Cambios` empieza a guardar qué decía antes y qué dice ahora cada evento; el texto de las notas no se copia ahí.

1. **Respaldo**: en la hoja, **Archivo → Hacer una copia**. No la compartas.
2. **Extensiones → Apps Script**. Revisa la línea `const CLAVE_ACCESO`. Si tiene tu clave entre comillas, primero guárdala en **Configuración del proyecto → Propiedades de la secuencia de comandos** con el nombre `CLAVE_ACCESO` (los teléfonos ya vinculados siguen funcionando igual).
3. Pega el nuevo `Code.gs` completo y guarda.
4. **Implementar → Administrar implementaciones → ✏️ → Versión: Nueva versión → Implementar**. Nunca «Nueva implementación»: cambiaría la URL.
5. Abre Agenda y sincroniza. Las columnas aparecen solas.

Funciona con la app anterior, así que el script se actualiza **antes** de publicar la app. Un teléfono sin actualizar no borra los montos ni los horarios. Si la app se actualiza antes que el script, los montos esperan en el teléfono y suben solos.

## Publicar cambios

1. Sube el número de `CACHE` en `sw.js` (por ejemplo `v12` → `v13`). **Es obligatorio**: la app abre siempre con la copia guardada en el teléfono y solo busca archivos nuevos cuando cambia ese número.
2. Publica en `main`. GitHub Pages tarda 1 o 2 minutos.
3. En cada iPhone aparece «Hay una versión nueva · **Actualizar**». También se aplica sola al cerrar y volver a abrir la app.

La versión nueva se descarga completa antes de usarse: si se corta la señal a la mitad, sigue funcionando la anterior.

## En computadora

Abre la misma dirección en el navegador. Desde 1024 px de ancho la barra de abajo pasa a un panel a la izquierda (mini calendario, lista de calendarios, propuestas y ajustes); desde 1240 px el resumen del día queda a la derecha del mes y la semana se ve en siete columnas. Los eventos se mueven arrastrándolos con el ratón en todas las vistas menos Año.

Teclas: `N` nuevo · `H` hoy · `←` `→` anterior y siguiente · `/` buscar · `A` `M` `S` `V` `D` año, mes, semana, varios días y día · `Esc` cerrar.

## Notas importantes

- **La URL `/exec`, el código `AG-…`, el QR y el enlace `#vincular=` dan acceso a la agenda**: compártelos solo con tu pareja. Si se filtran, haz una implementación nueva (cambia la URL), borra la propiedad `CLAVE_ACCESO` en Apps Script y vuelve a vincular los dos teléfonos.
- **Quién es quién**: al vincular, la app pregunta quién usa el teléfono (Arturo o Mariana). Eso decide a nombre de quién quedan los cambios y qué calendarios ocultos ves. Se puede cambiar en **Pareja y sincronización → Este teléfono es de**. Si los dos teléfonos quedan con el mismo nombre, la app lo avisa (cada teléfono se anota en la pestaña `Ajustes`).
- **Historial**: cada cambio queda a nombre del teléfono que lo envió.
- **Puedes volver a vincular cuando quieras** pegando la URL `/exec` (por ejemplo, si borras la app para reinstalarla).
- **Sincronización**: el estado y el código de vinculación están en **Ajustes → Pareja y sincronización**. Si algo falla, el botón de personas (arriba) muestra un «!» hasta que se logre.
- **Avisos**: una web instalada en iPhone no puede programar notificaciones con la app cerrada. En cada teléfono se elige quién avisa: nadie, Agenda (solo abierta) o Scriptable (también cerrada). Nunca los dos, para que no suenen dos veces.
- **Widgets**: una app web no puede poner widgets en la pantalla de inicio ni de bloqueo del iPhone; eso solo lo permiten las apps nativas.
- **Conflictos**: las horas de cada cambio se corrigen con el reloj del servidor, y marcar como completada u omitir una fecha de una serie se fusiona en la hoja, así que dos personas pueden marcar fechas distintas sin pisarse. Al editar un evento solo se sube lo que cambió, así que la hora que mueve uno y la nota que escribe el otro se quedan las dos. Si los dos cambian el mismo dato, la app pregunta cuál se queda. Si lo hacen casi al mismo tiempo (antes de que el cambio de uno llegue al otro), gana el último: **Cambios** dice qué había antes, salvo en las notas, donde solo dice que cambiaron.

