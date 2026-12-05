# Agenda · Calendario en Pareja

Aplicación web progresiva (PWA) minimalista en modo oscuro (**Agenda Nocturna**) diseñada para iPhone Safari («Agregar a pantalla de inicio») y sincronizada de forma privada entre dos personas mediante una hoja oculta de Google Sheets + Apps Script.

## Características principales

- **Navegación por niveles de acercamiento**:
  - **Año**: Los 12 meses en miniatura con el mes actual y el día de hoy en rojo (`#FF3B30`) y fines de semana en gris.
  - **Mes**: 4 vistas intercambiables (**Detallada**, **Compacta**, **Apilada** y **Lista**).
  - **Día**: Tira semanal interactiva arriba, eventos de «Todo el día» separados, línea de tiempo proporcional por horas y línea roja de la hora actual en vivo.
- **Calendarios por color con visibilidad independiente**:
  - *Novios*, *Arturo*, *Mariana*, *Finanzas y pagos*, *Cumpleaños*, *Días festivos de México* (precargados automáticamente) y *Recordatorios programados*.
  - Cada persona puede mostrar u ocultar calendarios con una palomita en su teléfono sin borrar nada.
- **Eventos y Recordatorios completos**:
  - Título, inicio y fin, todo el día, repetición (diaria, L–V, semanal, quincenal 15/fin de mes, mensual, anual), ubicación o videollamada, invitados, calendario, avisos y notas.
- **Base de datos privada fuera del repositorio público**:
  - Este repositorio no contiene IDs ni URLs de la base de datos. Todo se guarda primero en el dispositivo (*offline-first*) y se sincroniza con tu propia hoja de Google Sheets registrando además el historial de cambios en la pestaña `Cambios`.
- **Vinculación en pareja con Código o QR**:
  - Una vez conectada en el primer iPhone, genera un **Código QR** local y un código compacto `AG-...` para vincular el segundo iPhone en un toque.

## Cómo activar la base de datos oculta (una sola vez)

1. Abre tu hoja privada de Google Sheets (`Eventos`, `Calendarios`, `Cambios`, `Ajustes`).
2. En el menú superior entra a **Extensiones → Apps Script**.
3. Pega el contenido de [`apps-script/Code.gs`](apps-script/Code.gs) en `Código.gs`, personaliza `CLAVE_ACCESO` y guarda.
4. Pulsa **Implementar → Nueva implementación**:
   - **Tipo**: Aplicación web
   - **Ejecutar como**: Yo
   - **Quién tiene acceso**: Cualquier persona
5. Copia la URL terminada en `/exec`, abre la app, toca **Vincular** arriba a la derecha y pega la URL junto con tu clave.
6. Para instalar en iPhone: abre el enlace de GitHub Pages en **Safari → Compartir → Agregar a pantalla de inicio** y comparte el QR o código `AG-...` con tu pareja.
