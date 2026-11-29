// Sprint 53: portada animada antes de la introducción.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const raiz = path.join(__dirname, '..');
const app = fs.readFileSync(path.join(raiz, 'js', 'app.js'), 'utf8');
const html = fs.readFileSync(path.join(raiz, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(raiz, 'css', 'estilos.css'), 'utf8');

test('S53: la primera vez la compra pasa por la portada y luego por la introducción', () => {
  assert.match(app, /!estado\.introVista\) \{ location\.replace\('#portada'\)/);
  assert.match(app, /if \(p\[0\] === 'portada'\) return r\('portada'/);
  assert.match(app, /btn-empezar-portada'\)\.addEventListener\('click', function \(\) \{ location\.replace\('#bienvenida'\)/);
  assert.match(app, /'portada': 'portada'/);
});

test('S53: la portada tiene marca, texto, botón y los personajes', () => {
  assert.match(html, /id="pantalla-portada"/);
  assert.match(html, /Tu camino a tu primer departamento/);
  assert.match(html, /Compra directa, en grupo o con respaldo familiar\. Te decimos tu paso a paso\./);
  assert.match(html, /id="btn-empezar-portada"/);
  assert.ok(fs.existsSync(path.join(raiz, 'fotos', 'monos-grupo.webp')));
});

test('S53: hay cuatro escaleras y la animación respeta reducir movimiento', () => {
  assert.equal((app.match(/\{ n: 'Camino (azul|verde|amarillo|rojo)'/g) || []).length, 4);
  assert.match(css, /prefers-reduced-motion: reduce\) \{\s*\.pt-marca/);
});
