import { h } from '../atomos/h.js';
import { enLinea } from '../atomos/matematica.js';
import { boton, chip } from '../atomos/controles.js';
import { corregir } from '../../estudio/demostraciones.js';
import { FINALES } from '../../examenes/finales.js';

const enunciado = (d) => [
  h('p', {}, h('strong', {}, 'Hipótesis. '), enLinea(d.hipotesis)),
  h('p', {}, h('strong', {}, 'Tesis. '), enLinea(d.tesis))];

const enFinales = (d) => d.finales?.length && h('p', { class: 'demo__finales' }, 'La tomaron en: ',
  d.finales.map(([id, n], i) => [i ? ', ' : '', h('a', { href: `#/final/${id}?i=${n}` }, `${FINALES.find((f) => f.id === id).fecha} (${n})`)]));

// Para leer en la teoría: enunciado y prueba completa.
export const demostracionLeida = (d) =>
  h('section', { class: 'teoria demo', id: `demo-${d.id}` },
    h('h3', { class: 'teoria__titulo' }, d.titulo),
    h('div', { class: 'prosa' }, enunciado(d),
      h('p', {}, h('strong', {}, 'Demostración.')),
      h('ol', {}, d.pasos.flat().map((p) => h('li', {}, enLinea(p))))),
    enFinales(d),
    h('a', { class: 'enlace-lab', href: `#/demostraciones?d=${d.id}` }, 'Armarla como rompecabezas'));

const mezclar = (xs) => {
  for (let i = xs.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [xs[i], xs[j]] = [xs[j], xs[i]]; }
  return xs;
};

// Rompecabezas: los pasos verdaderos y las trampas, mezclados. Se arman arrastrando por la manija,
// tocando un bloque (lo pasa de una lista a la otra) o con las flechas (teclado).
export function rompecabezas(d) {
  const banco = h('ol', { class: 'puzzle__lista', 'aria-label': 'Bloques disponibles' });
  const armado = h('ol', { class: 'puzzle__lista puzzle__lista--armado', 'aria-label': 'Tu demostración' });
  const aviso = h('p', { class: 'puzzle__aviso', role: 'status' });

  const pieza = (b) => {
    const por = b.por && h('p', { class: 'pieza__por', hidden: true }, enLinea(b.por));
    const el = h('li', { class: 'pieza' },
      h('span', { class: 'pieza__asa', 'aria-hidden': 'true', onpointerdown: (e) => arrastrar(e, el) }, '⠿'),
      h('button', { type: 'button', class: 'pieza__texto', onclick: () => pasar(el) }, enLinea(b.texto)),
      h('span', { class: 'pieza__flechas' },
        h('button', { type: 'button', 'aria-label': 'Subir', onclick: () => mover(el, -1) }, '↑'),
        h('button', { type: 'button', 'aria-label': 'Bajar', onclick: () => mover(el, 1) }, '↓')),
      por);
    el.bloque = b;
    return el;
  };

  function cambio() {
    aviso.textContent = '';
    for (const el of [...banco.children, ...armado.children]) {
      delete el.dataset.estado;
      el.querySelector('.pieza__por')?.setAttribute('hidden', '');
    }
  }
  function pasar(el) {
    (el.parentNode === banco ? armado : banco).append(el);
    el.querySelector('.pieza__texto').focus();
    cambio();
  }
  function mover(el, paso) {
    const otro = paso < 0 ? el.previousElementSibling : el.nextElementSibling;
    if (!otro) return;
    el.parentNode.insertBefore(el, paso < 0 ? otro : otro.nextSibling);
    el.querySelector(`[aria-label="${paso < 0 ? 'Subir' : 'Bajar'}"]`).focus();
    cambio();
  }
  // Arrastre con pointer events (mouse y táctil): el bloque se mueve en vivo a la posición bajo el dedo.
  function arrastrar(e, el) {
    if (e.button > 0) return;
    e.preventDefault();
    const asa = e.currentTarget;
    asa.setPointerCapture(e.pointerId);
    el.classList.add('pieza--arrastrando');
    const seguir = (ev) => {
      const lista = [armado, banco].find((l) => {
        const r = l.getBoundingClientRect();
        return ev.clientX >= r.left && ev.clientX <= r.right && ev.clientY >= r.top - 24 && ev.clientY <= r.bottom + 24;
      });
      if (!lista) return;
      const antes = [...lista.children].find((c) => c !== el && ev.clientY < c.getBoundingClientRect().top + c.offsetHeight / 2);
      if (antes !== el.nextSibling || el.parentNode !== lista) lista.insertBefore(el, antes || null);
    };
    const soltar = () => {
      asa.removeEventListener('pointermove', seguir);
      el.classList.remove('pieza--arrastrando');
      cambio();
    };
    asa.addEventListener('pointermove', seguir);
    asa.addEventListener('pointerup', soltar, { once: true });
    asa.addEventListener('pointercancel', soltar, { once: true });
  }

  function comprobar() {
    const piezas = [...armado.children];
    const { estados, faltan, completo } = corregir(d, piezas.map((el) => el.bloque.grupo));
    piezas.forEach((el, i) => {
      el.dataset.estado = estados[i];
      if (estados[i] === 'trampa') el.querySelector('.pieza__por')?.removeAttribute('hidden');
    });
    const trampas = estados.filter((e) => e === 'trampa').length, fuera = estados.filter((e) => e === 'lugar').length;
    aviso.textContent = completo ? '¡Demostración completa!' : [
      trampas && `${trampas} ${trampas > 1 ? 'bloques son trampas' : 'bloque es una trampa'} (leé por qué)`,
      fuera && `${fuera} fuera de lugar`,
      faltan && `${faltan > 1 ? 'faltan' : 'falta'} ${faltan} ${faltan > 1 ? 'pasos' : 'paso'}`,
    ].filter(Boolean).join(' · ');
    caja.dataset.resultado = completo ? 'bien' : 'mal';
  }

  function armar(resuelto = false) {
    const verdaderos = d.pasos.flatMap((p, g) => [p].flat().map((texto) => ({ texto, grupo: g })));
    const falsos = d.trampas.map(([texto, por]) => ({ texto, por, grupo: -1 }));
    banco.replaceChildren(...(resuelto ? falsos : mezclar([...verdaderos, ...falsos])).map(pieza));
    armado.replaceChildren(...(resuelto ? verdaderos.map(pieza) : []));
    delete caja.dataset.resultado;
    cambio();
    if (resuelto) comprobar();
  }

  const caja = h('article', { class: 'puzzle', id: d.id },
    h('header', { class: 'puzzle__cabecera' }, h('h3', { class: 'puzzle__titulo' }, d.titulo), d.finales?.length && chip('Tomada en finales', { tono: 'eje' })),
    h('div', { class: 'puzzle__enunciado prosa' }, enunciado(d)),
    h('div', { class: 'puzzle__tablero' },
      h('div', {}, h('h4', { class: 'puzzle__rotulo' }, 'Bloques'), banco),
      h('div', {}, h('h4', { class: 'puzzle__rotulo' }, 'Tu demostración'), armado)),
    aviso,
    h('div', { class: 'ejercicio__acciones' },
      boton('Comprobar', comprobar, { variante: 'primario', icono: 'ok' }),
      boton('Mezclar de nuevo', () => armar(), { icono: 'reiniciar' }),
      boton('Ver la solución', () => armar(true), { variante: 'fantasma' })));
  armar();
  return caja;
}
