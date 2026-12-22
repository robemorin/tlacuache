import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Caso ambiguo y perímetro mínimo con regla del coseno",
    tipo: 1,
    puntos: 5,
    traza: "2021NOVAASL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> Considere el triángulo $\\text{ABC}$, donde $\\text{AC} = 12$, $\\text{CB} = 7$ y $\\mathrm{B\\hat{A}C} = 25^\\circ$.</p>
      <p><strong>Halle</strong> el menor perímetro posible del triángulo $\\text{ABC}$.</p>

      <div class="respuesta-box">
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
