import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Cinemática con calculadora: distancia máxima y desplazamiento",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL02-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> <strong>Nota: En esta pregunta, la distancia se mide en metros y el tiempo en segundos.</strong></p>
      <p>
        Una partícula se mueve a lo largo de una recta horizontal partiendo de un punto fijo $\\text{A}$. La velocidad $v$ de la partícula, en el instante $t$, está dada por $v(t) = \\dfrac{2t^2 - 4t}{t^2 - 2t + 2}$, para $0 \\le t \\le 5$. La siguiente figura muestra la gráfica de $v$.
      </p>
      <div class="figura-box">
        <tlacuache-ejes width="420" height="290" x-min="-0.4" x-max="5.4" y-min="-2.5" y-max="2.5"
            x-step="1" y-step="1" x-label="t" y-label="v" grid="none">
          <tlacuache-plot fn="(2*x^2 - 4*x)/(x^2 - 2*x + 2)" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>Hay intersecciones con el eje $t$ en $(0, 0)$ y $(2, 0)$.</p>
      <p><strong>Halle</strong> la distancia máxima de la partícula desde $\\text{A}$ durante el tiempo $0 \\le t \\le 5$ y <strong>justifique</strong> su respuesta.</p>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 7)</div>
        <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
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
