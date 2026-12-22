import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Cálculo de media y desviación típica en normal",
    tipo: 1,
    puntos: 8,
    traza: "2012NOVMSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una gran ciudad, el tiempo que se tarda en ir al trabajo sigue una distribución normal con media $\\mu$ y desviación típica $\\sigma$. Se observa que el $4\\,\\%$ de la población tarda menos de $5$ minutos en llegar al trabajo, y el $70\\,\\%$ tarda menos de $25$ minutos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Halle</strong> el valor de $\\mu$ y el de $\\sigma$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
      </div>
      <tlacuache-renglon n="16" alto="24"></tlacuache-renglon>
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
