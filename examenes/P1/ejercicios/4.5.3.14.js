import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Cálculo de media y desviación típica en distribución normal",
    tipo: 1,
    puntos: 6,
    traza: "2006NOVMSL01-TZ0-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las alturas de ciertas flores siguen una distribución normal. Se sabe que el $20\\%$ de estas flores tienen una altura menor que $3\\text{ cm}$ y el $10\\%$ tienen una altura mayor que $8\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Halle</strong> el valor de la media $\\mu$ y la desviación típica $\\sigma$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
