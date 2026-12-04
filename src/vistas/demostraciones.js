import { h } from '../ui/atomos/h.js';
import { rompecabezas } from '../ui/organismos/demostracion.js';
import { DEMOSTRACIONES } from '../estudio/demostraciones.js';
import { MODULOS } from '../temario/indice.js';

export function vistaDemostraciones(raiz, { consulta }) {
  document.title = 'Demostraciones · Integrando Ando';
  raiz.append(h('div', { class: 'pagina' },
    h('header', { class: 'pagina__cabecera' },
      h('h1', { class: 'pagina__titulo' }, 'Armá la demostración'),
      h('p', { class: 'pagina__bajada' }, `${DEMOSTRACIONES.length} teoremas de la materia, con los que más se toman en el final. Ordená los pasos en tu demostración: arrastralos por la manija, tocalos para pasarlos de una lista a la otra o usá las flechas. Ojo: hay bloques trampa que parecen razonables y no lo son.`)),
    MODULOS.filter((m) => DEMOSTRACIONES.some((d) => d.modulo === m.id)).map((m) =>
      h('section', { class: 'bloque', dataset: { parcial: m.parcial } },
        h('h2', { class: 'bloque__titulo' }, h('a', { href: `#/modulo/${m.id}?s=demostraciones` }, `TP ${m.tp}: ${m.titulo}`)),
        DEMOSTRACIONES.filter((d) => d.modulo === m.id).map(rompecabezas)))));
  const d = consulta.get('d');
  if (d) requestAnimationFrame(() => document.getElementById(d)?.scrollIntoView());
}
