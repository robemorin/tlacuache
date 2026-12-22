import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritmética y geométrica en ganancias de negocios",
    tipo: 1,
    puntos: 16,
    traza: "2018MAYStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ha abierto una cafetería nueva y, durante la primera semana, obtuvo unos beneficios de $60\\$$.</p>
      <p>Los beneficios de la cafetería aumentan $10\\$$ cada semana.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> los beneficios que obtendrá la cafetería en su $11^{\\text{a}}$ semana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> los beneficios <strong>totales</strong> que habrá obtenido la cafetería en las primeras $12$ semanas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>A la vez que abrió esta cafetería también abrió una casa de té nueva. En la primera semana, también obtuvo unos beneficios de $60\\$$.</p>
      <p>Los beneficios de la casa de té aumentan un $10\\%$ cada semana.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> los beneficios que obtendrá la casa de té en su $11^{\\text{a}}$ semana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> los beneficios <strong>totales</strong> que habrá obtenido la casa de té en las primeras $12$ semanas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>En la $m$-ésima semana, los beneficios <strong>totales</strong> de la casa de té superan a los beneficios <strong>totales</strong> de la cafetería por vez primera desde que ambas abrieron.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el valor de $m$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            Consultar markscheme oficial.
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
