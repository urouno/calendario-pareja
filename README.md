# Agenda · Calendario en Pareja

Aplicación web progresiva (PWA) para iPhone Safari («Agregar a pantalla de inicio»), sincronizada de forma privada entre dos personas mediante una hoja oculta de Google Sheets + Apps Script.

**Dos vidas, un mismo calendario.** La identidad son dos líneas —una por persona— que se separan, se encuentran y convergen en lo que hacen juntos.

## Sistema de diseño (editorial)

- **Color con significado, 80 % neutros**: papel `#F8F7F3`, tinta `#232521`, grafito `#72746E` y piedra `#E3E3DC`. Ultramar `#3956B8` = Arturo, terracota `#C45E43` = Mariana, ciruela `#80528B` = los dos y verde bosque `#39735D` = finanzas. Son colores fijos de identidad: no cambian con el color de un calendario.
- **Tipografía**: Instrument Sans para la interfaz y Newsreader para meses, fechas protagonistas, títulos de planes y montos. Números tabulares en horas, fechas e importes.
- **Geometría**: márgenes de 20 pt, radios de 4–8 pt, divisiones de 1 pt, líneas de identidad de 2–3 pt. Sin sombras, sin degradados, sin tarjetas flotantes.
- **Tiempo libre visible**: el hueco en que los dos están libres se marca con un tramado diagonal fino en todas las vistas.
- **Movimiento discreto** (150–300 ms): subrayados que se deslizan, tramado que aparece, línea discontinua que se vuelve continua al aceptar una propuesta y palomita que se dibuja al pagar.

## Características principales

- **Cabecera editorial**: marca de dos líneas, título del periodo en Newsreader (año, mes, semana o día) y niveles **Año · Mes · Semana · Día** con subrayado.
- **Filtros por persona** (Todo, Arturo, Mariana, Juntos, Finanzas) como texto con punto de color.
- **Año — el año de ambos**: póster de 12 meses en retícula 3 × 4 con mapa de calor (de libre a lleno) y un punto ciruela en los días con planes juntos.
- **Mes**: retícula sin divisiones verticales con mapa de calor y un punto por persona; hoy en círculo de tinta. Debajo, el día elegido con horario a la izquierda y el primer hueco libre de los dos. Vistas Compacta (por defecto), Apilada, Detallada y Lista.
- **Semana — dos ritmos**: retícula horaria con carril izquierdo (Arturo), derecho (Mariana) y los planes juntos a todo lo ancho. El tramado marca cuándo están libres los dos; el botón **Coincidencias** muestra todos los huecos y atenúa lo demás. Abajo, los próximos huecos con **+** para proponer.
- **Día — la intersección**: dos líneas recorren el día; cada evento es un nodo sobre su línea y en los planes juntos las líneas convergen al centro y vuelven a separarse. Franja tramada «Libres los dos» con botón *Proponer*.
- **Próximo plan juntos** siempre encima de la navegación. Si no hay ninguno, sugiere el siguiente día libre de los dos.
- **Navegación inferior**: Calendario · Propuestas · **+** · Finanzas · Ajustes.
- **Nuevo evento como invitación**: «¿Qué vamos a hacer?», Arturo · Mariana · Los dos, fecha y hora, disponibilidad de los dos con el hueco común tramado y horas sugeridas, y *Enviar como propuesta*.
- **Propuestas — planes por decidir**: «Mariana propone» con línea discontinua, título en cursiva, cuándo y dónde, disponibilidad y *Aceptar el plan* / *Proponer otra fecha* / *Rechazar*.
- **Detalle del evento**: fecha en versalitas, título en cursiva, las dos líneas convergiendo en los planes juntos, «¿Llegamos juntos?» y **notas compartidas** sin burbujas.
- **Finanzas — el libro de cuentas**: total por pagar del mes en grande, avance, y Atrasados / Próximos / Pagados con importes alineados a la derecha. Marcar pagado muestra *Deshacer*. El importe se lee del título o de las notas (por ejemplo «$4,500»).
- **Privacidad**: los calendarios privados de tu pareja no se ven, pero sus horas cuentan como «ocupado» al buscar tiempo libre juntos (en Semana y Día aparecen como tramo punteado, sin título).
- **Calendarios por color con visibilidad independiente**:
  - *Novios*, *Arturo*, *Mariana*, *Finanzas y pagos*, *Cumpleaños*, *Días festivos de México* (precargados automáticamente) y *Recordatorios programados*.
  - Cada persona puede mostrar u ocultar calendarios con una palomita en su teléfono sin borrar nada.
  - Los calendarios que no tienen eventos en el mes se pliegan en una sola fila («2 sin eventos en dic») para no estorbar.
  - **Calendarios privados**: al editar un calendario (por ejemplo *Finanzas y pagos*) puedes elegir **Hacer privado (solo yo)** con una frase. Tu pareja deja de verlo, y su título, lugar, invitados y notas se cifran en tu teléfono (AES-GCM) antes de subir a la hoja: ahí solo se lee «🔒 Privado». Las fechas y horas siguen en claro para poder sincronizar. En otro teléfono tuyo la app te pide la frase para abrirlos.
- **Eventos y Recordatorios completos**:
  - Título, inicio y fin, todo el día, repetición (diaria, L–V, semanal, quincenal 15/fin de mes, mensual, anual), ubicación o videollamada, invitados, calendario, avisos y notas.
- **Base de datos privada fuera del repositorio público**:
  - Este repositorio no contiene IDs ni URLs de la base de datos. Todo se guarda primero en el dispositivo (*offline-first*) y se sincroniza con tu propia hoja de Google Sheets registrando además el historial de cambios en la pestaña `Cambios`.
- **Vinculación en pareja con Código o QR**:
  - Una vez conectada en el primer iPhone, genera un **Código QR** local y un código compacto `AG-...` para vincular el segundo iPhone en un toque.

## Cómo activar la base de datos oculta (una sola vez)

1. Abre tu hoja privada de Google Sheets (`Eventos`, `Calendarios`, `Cambios`, `Ajustes`).
2. En el menú superior entra a **Extensiones → Apps Script**.
3. Pega el contenido de [`apps-script/Code.gs`](apps-script/Code.gs) en `Código.gs` y guarda.
   - Define tu clave en **Configuración del proyecto (⚙) → Propiedades de la secuencia de comandos** con el nombre `CLAVE_ACCESO` (mínimo 12 caracteres). Así no queda escrita en el código.
   - El servidor rechaza claves cortas o de ejemplo (como `pareja-2026`): mientras no pongas una propia, la sincronización queda bloqueada.
4. Pulsa **Implementar → Nueva implementación**:
   - **Tipo**: Aplicación web
   - **Ejecutar como**: Yo
   - **Quién tiene acceso**: Cualquier persona
5. Copia la URL terminada en `/exec`, abre la app, toca la inicial de tu perfil arriba a la derecha (Pareja y nube) y pega la URL junto con tu clave.
6. Para instalar en iPhone: abre el enlace de GitHub Pages en **Safari → Compartir → Agregar a pantalla de inicio** y comparte el QR o código `AG-...` con tu pareja.

## Actualizar el Apps Script

Cuando cambie `Code.gs`, pégalo de nuevo y entra a **Implementar → Administrar implementaciones → ✏️ → Versión: Nueva versión**. Así se conserva la misma URL `/exec` y los teléfonos no tienen que volver a vincularse. La primera petición agrega sola la columna `servidor_en` a las pestañas `Eventos` y `Calendarios`.

### Actualización de propuestas, llegada y notas (esquema 4)

Esta versión agrega las columnas `propuesta`, `propuesta_para`, `llegada` y `comentarios` a la pestaña `Eventos`. Pega el nuevo `Code.gs` y publica una **Nueva versión** como se indica arriba: la primera sincronización las crea solas. Mientras no actualices el Apps Script, la app funciona igual, pero las propuestas, la llegada y las notas no se guardan en la hoja y se borran en la siguiente sincronización.

### Calendarios privados (esquema 5)

Esta versión agrega la columna `cifrado` a `Eventos` y `privado_de` y `verificador` a `Calendarios`. **Actualiza el Apps Script antes de hacer privado un calendario**: si la hoja aún tiene la versión anterior, la app no te deja hacerlo (se perdería el contenido cifrado).

- **Guarda tu frase** en tu gestor de contraseñas. Nadie puede recuperarla: sin ella, los eventos privados quedan ilegibles en la hoja.
- La pestaña `Cambios` conserva el historial anterior con los títulos en claro. La app ya no se los manda a tu pareja, pero si quieres limpiarlo borra esas filas a mano en la hoja.
- Las notas entre los dos y «¿Llegamos juntos?» no aparecen en eventos privados.

## Notas importantes

- **El código `AG-…`, el QR y el enlace `#vincular=` contienen la clave**: trátalos como una contraseña y compártelos solo con tu pareja. Si se filtran, cambia `CLAVE_ACCESO` y vuelve a vincular ambos teléfonos.
- **Avisos**: una web instalada en iPhone no puede programar notificaciones con la app cerrada (eso requeriría un servidor de notificaciones push). Los avisos suenan con la app abierta o recién suspendida; si se retrasan hasta 15 minutos, se muestran al volver a abrirla.
- **Widgets**: una app web no puede poner widgets en la pantalla de inicio ni de bloqueo del iPhone; eso solo lo permiten las apps nativas.
- **Conflictos**: las horas de cada cambio se corrigen con el reloj del servidor, y marcar como completada u omitir una fecha de una serie se fusiona en la hoja, así que dos personas pueden marcar fechas distintas sin pisarse. Si los dos editan el mismo evento a la vez, gana el último cambio.

