# Agenda: cómo trabajar en este repositorio

- **La única versión buena es `main`.** Es la que publica GitHub Pages en https://urouno.github.io/calendario-pareja/.
- **Antes de revisar o cambiar algo**, trae `main` y parte de ahí, aunque la sesión haya abierto otra rama:
  `git fetch origin main` y `git checkout -B <rama-de-trabajo> origin/main`.
  Si la copia local no contiene el último commit de `origin/main`, no la revises: es una versión vieja.
- **Antes de publicar**, vuelve a traer `main` y comprueba que tu rama lo contiene. Nunca subas a `main` con `--force`.
- **En cada publicación** sube el número de `CACHE` en `sw.js`; si no, los teléfonos no se enteran del cambio.
- Prueba con datos inventados. No leas, marques ni borres datos de la hoja real sin permiso.
- La persona dueña no programa: explica en español sencillo y entrega todo listo para usar.
