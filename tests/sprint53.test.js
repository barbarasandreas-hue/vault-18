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
  assert.ok(fs.existsSync(path.join(raiz, 'fotos', 'monos-bci-grupo.webp')));
});

test('S53: hay cuatro escaleras y la animación respeta reducir movimiento', () => {
  assert.equal((app.match(/\{ n: 'Camino (azul|verde|amarillo|rojo)'/g) || []).length, 4);
  assert.match(css, /prefers-reduced-motion: reduce\) \{\s*\.pt-marca/);
});

test('S53: la introducción usa la mini escalera 3D en vez de las barras', () => {
  assert.match(html, /class="intro-escalera intro-mini"/);
  assert.doesNotMatch(html, /intro-escalera"[^>]*><i><\/i>/);
  assert.match(app, /return r\('intro', null, construirIntroMini\)/);
  assert.match(html, /btn-empezar-intro">Siguiente</);
});

test('S53: en la bienvenida de las preguntas, Siguiente va abajo y el perfil de ejemplo tiene más margen', () => {
  assert.match(app, /classList\.toggle\('pregunta-bienvenida', n === 1\)/);
  assert.match(css, /#inicio-principal\.pregunta-bienvenida \.accion-fija \{ margin-top: auto; \}/);
  assert.match(css, /\.pregunta-bienvenida \.bienvenida-texto \{ margin-bottom: 32px; \}/);
});

test('S53: las casillas de texto tienen forma de píldora', () => {
  assert.match(css, /--radio-input: 48px/);
  assert.match(css, /\.campo input, \.campo-select[^{]*\{ border-radius: var\(--radio-input\); \}/);
  assert.match(css, /\.campo-texto \{ border-radius: 24px;/);
});
