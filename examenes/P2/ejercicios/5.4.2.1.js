import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Desplazamiento con integral definida de velocidad",
    tipo: 1,
    puntos: 7,
    traza: "2016MAYMSL02-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ2-07</span>
      </div>

      <p><strong>${i}.</strong> Una partícula se mueve en línea recta. Su velocidad $v\\,\\text{m}\\,\\text{s}^{-1}$ al cabo de $t$ segundos viene dada por</p>
      <p style="text-align:center;">$$v = 6t - 6,\\ \\text{para } 0 \\le t \\le 2.$$</p>
      <p>Al cabo de $p$ segundos, la partícula está a $2\\,\\text{m}$ de su posición inicial. <strong>Halle</strong> los posibles valores de $p$.</p>

      <div class="respuesta-box">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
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
