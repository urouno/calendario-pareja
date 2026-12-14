# Widget y avisos en el iPhone

Se usa **Scriptable**, una app gratis de la App Store (pide iOS 17 o más nuevo). Cada teléfono que quiera widget o avisos con la app cerrada la necesita.

## Instalar

En Agenda abre **Calendarios › Widget y avisos**. Ahí están los botones.

1. Instala Scriptable.
2. Toca **Copiar script**. En Scriptable toca **+**, pega y ponle de nombre **Agenda**.
3. Toca **Copiar código**. En Scriptable toca **Agenda**, pega el código y elige de quién es el iPhone.
4. Acepta las notificaciones cuando iOS pregunte.
5. Mantén presionada la pantalla de inicio: **Editar › Agregar widget › Scriptable**. Elige el tamaño, toca el widget y en **Script** elige **Agenda**.
6. Pantalla bloqueada: mantenla presionada, **Personalizar › Pantalla bloqueada › Agregar widgets › Scriptable**, y elige **Agenda**.

Si una versión nueva de Agenda trae cambios en el widget, hay que copiar y pegar el script otra vez. La conexión se conserva.

## Qué muestra

| Widget | Contenido |
|---|---|
| Pequeño | Lo próximo tuyo o de los dos. Con `todos` en **Parameter**, también lo de tu pareja. |
| Mediano | Hoy de los dos. Cuando ya no queda nada, mañana. |
| Grande | El mes con puntos y lo próximo. |
| Bloqueo | Lo próximo: rectangular, circular o en línea. |

## Avisos

- Usan los avisos de cada evento (uno, dos o ninguno). Lo de todo el día se cuenta desde las 9 de la mañana.
- De inicio avisan de todo menos del calendario personal de tu pareja. Se cambia en Scriptable › Agenda › **Avisarme de…**
- Al copiar el código, Agenda deja de avisar y avisa Scriptable. Así no suenan dos veces.

## Límites

- **iOS decide cuándo se actualiza el widget**: casi siempre cada 15 a 60 minutos. Con batería baja o si casi no ves el widget, puede tardar más.
- **Los avisos se programan en cada actualización.** Los ya programados suenan aunque no haya internet y Agenda esté cerrada. Si algo se crea, se mueve o se borra poco antes de su hora, el aviso puede faltar o llegar con la hora anterior.
- Para ponerlo al día en el momento: abre Scriptable y toca **Agenda › Actualizar ahora**.
- Hace falta al menos un widget en la pantalla. Sin widget, los avisos solo se actualizan al abrir el script o con una automatización de Atajos (Hora del día › Ejecutar script › Agenda).
- Se programan los 30 avisos más próximos, hasta 14 días. iOS permite 64 por app y Foco también usa Scriptable.
- Tocar el widget abre la lista en Scriptable. iOS no permite abrir desde ahí una app web instalada.

## Privacidad

- La dirección de la hoja y la clave se guardan en el llavero del iPhone. No están en el script ni en este repositorio.
- El script solo lee la hoja; nunca escribe.
- Lo privado aparece como «Privado», sin título ni lugar. Lo privado de la otra persona no se guarda ni se muestra.
- **Desconectar** borra la conexión, los datos guardados y los avisos.

## Si esto no basta: notificaciones web (push)

No están construidas. Comparación para decidir:

| | Scriptable | Push |
|---|---|---|
| Cambio de último momento | Puede no llegar | Llega en uno o pocos minutos |
| Widget | Sí | No |
| Qué instalar | Scriptable en cada iPhone | Nada; solo dar permiso |
| Qué se necesita | Nada más | Un servidor propio que revise la hoja cada pocos minutos |
| Costo | 0 | 0 en planes gratis, con límites que pueden cambiar |
| Riesgo | Avisos atrasados | Otra cuenta que mantener y la clave de la hoja fuera de tus teléfonos. Si el servidor falla, no avisa |

Apps Script no trae la firma que piden estas notificaciones; por eso haría falta otro servicio.

## Para cambiar el script

Edita `widgets/fuente.js` y corre `node widgets/armar.js`. Eso vuelve a crear `widgets/Agenda.js` con el mismo cálculo de fechas de la app. Hazlo también si cambias `js/recurrence.js` o `js/holidays-mx.js`.
