import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del coste mínimo de cercado rectangular",
    tipo: 1,
    puntos: 7,
    traza: "2009NOVMSL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un agricultor desea crear un cercado rectangular, $\\text{ABCD}$, de $525\\text{ m}^2$ de área, como se muestra a continuación.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="160" viewBox="0 0 320 160" xmlns="http://www.w3.org/2000/svg">
          <rect x="40" y="25" width="240" height="110" fill="none" stroke="#111" stroke-width="1.6"/>
          <text x="34" y="20" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <text x="278" y="20" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="34" y="152" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="278" y="152" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
        </svg>
      </div>

      <p>La valla utilizada para cercar el lado $\\text{AB}$ cuesta $11\\,\\$$ por metro. La valla utilizada para los otros tres lados cuesta $3\\,\\$$ por metro. El agricultor crea un cercado de modo que el coste sea mínimo. <strong>Halle</strong> este coste mínimo.</p>

      <div class="respuesta-box">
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
