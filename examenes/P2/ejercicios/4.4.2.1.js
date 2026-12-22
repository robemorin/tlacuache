import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Sucesos independientes y probabilidad de la unión",
    tipo: 1,
    puntos: 7,
    traza: "2009NOVMSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere los sucesos independientes $A$ y $B$. Sabiendo que $\\text{P}(B) = 2\\text{P}(A)$, y que $\\text{P}(A \\cup B) = 0.52$, <strong>halle</strong> $\\text{P}(B)$.</p>

      <div class="respuesta-box">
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
