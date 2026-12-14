// Junta el cálculo de fechas de la app con widgets/fuente.js en un solo archivo para Scriptable.
// Úsalo cada vez que cambie js/recurrence.js, js/holidays-mx.js o widgets/fuente.js:
//   node widgets/armar.js
const fs = require('fs');
const path = require('path');
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8').trim();

const partes = [
  '// Variables used by Scriptable.',
  '// These must be at the very top of the file. Do not edit.',
  '// icon-color: red; icon-glyph: calendar-alt;',
  '',
  '// Archivo armado con widgets/armar.js: no lo edites a mano.',
  'const window = {};',
  leer('../js/holidays-mx.js'),
  leer('../js/recurrence.js'),
  leer('fuente.js'),
  ''
];
fs.writeFileSync(path.join(__dirname, 'Agenda.js'), partes.join('\n'));
console.log('widgets/Agenda.js listo');
