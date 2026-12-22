import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Intersección de recta e hipérbola mediante discriminante",
    tipo: 1,
    puntos: 7,
    traza: "2016NOVMSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016NOVMSL01-TZ0-07</span>
      </div>

      <p><strong>${i}.</strong> Sea $f(x) = m - \\dfrac{1}{x}$, para $x \\ne 0$. La recta $y = x - m$ corta al gráfico de $f$ en dos puntos distintos. <strong>Halle</strong> los posibles valores de $m$.</p>

      <div class="respuesta-box">
        <tlacuache-renglon n="17" color="gray" alto="28"></tlacuache-renglon>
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
