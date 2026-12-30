// Genera la web en "public" a partir de los vídeos de la carpeta "videos".
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const root = __dirname, out = path.join(root, 'public'), dir = path.join(root, 'videos');
const game = fs.readFileSync(path.join(root, 'src/index.html'), 'utf8');
const lista = n => Function('return ' + game.match(new RegExp('const ' + n + ' = (\\[.*?\\]);'))[1])();
const JUG = lista('JUGADORES'), EQ = lista('EQUIPOS');
const norm = s => s.normalize('NFD').replace(/[\u0300-\u036f'’.]/g, '').replace(/[-\s]+/g, ' ').toLowerCase().trim();
const nombre = (slug, list) => {
  const hit = list.find(x => norm(x) === norm(slug));
  if (hit) return hit;
  const nuevo = slug.split('-').filter(Boolean).map(w => w[0].toUpperCase() + w.slice(1)).join(' ');
  console.log('AVISO: "' + nuevo + '" no está en la lista, revisa que esté bien escrito.');
  return nuevo;
};

fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(path.join(out, 'v'), {recursive: true});
const errores = [], datos = [], fechas = new Set();
for (const file of fs.readdirSync(dir).sort()) {
  if (file.startsWith('.') || file === 'LEEME.txt') continue;
  const m = file.normalize('NFC').match(/^(\d{4}-\d{2}-\d{2})_([^_]+)_(\d{4})_([^_]+)\.mp4$/i);
  if (!m) { errores.push(file + ': el nombre no sigue el formato'); continue; }
  const [, f, jug, anio, riv] = m, d = new Date(f + 'T12:00:00Z');
  if (isNaN(d) || d.toISOString().slice(0, 10) !== f) { errores.push(file + ': la fecha no existe'); continue; }
  if (fechas.has(f)) { errores.push(file + ': ya hay otro vídeo para ese día'); continue; }
  fechas.add(f);
  const bytes = fs.readFileSync(path.join(dir, file));
  if (bytes.length > 25 * 1024 * 1024) { errores.push(file + ': pesa más de 25 MB'); continue; }
  const v = 'v/' + crypto.createHash('sha256').update(bytes).update(f).digest('hex').slice(0, 16) + '.mp4';
  fs.writeFileSync(path.join(out, v), bytes);
  const sol = {jugador: nombre(jug, JUG), anio, rival: nombre(riv, EQ)};
  datos.push({f, v, s: Buffer.from(JSON.stringify(sol)).toString('base64')});
}
if (errores.length) { console.error('ERRORES:\n' + errores.join('\n')); process.exit(1); }
fs.writeFileSync(path.join(out, 'index.html'), game);
fs.writeFileSync(path.join(out, 'retos.js'), 'window.DATOS = ' + JSON.stringify(datos) + ';');
console.log('Web generada con ' + datos.length + ' retos.');
