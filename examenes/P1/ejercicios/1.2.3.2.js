import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Crecimiento poblacional porcentual y notación científica",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La población de la ciudad de Nouméa, a finales de 2008, era de $97\\,579$ habitantes.</p>
      <p>Un año más tarde, a finales de 2009, la población de Nouméa era de $99\\,921$ habitantes.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la variación porcentual que se produjo en la población desde finales de 2008 hasta finales de 2009.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Suponga ahora que la población de Nouméa sigue creciendo con la misma tasa de variación porcentual.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice la respuesta hallada en el apartado (a) para <strong>estimar</strong> cuál será la población a finales de 2016.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la respuesta hallada en el apartado (b) en la forma $a \\times 10^k$, donde $1 \\le a < 10$, $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
