import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Condición de discriminante para raíces reales distintas",
    tipo: 1,
    puntos: 8,
    traza: "2013NOVMSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La ecuación $x^2 + (k + 2)x + 2k = 0$ tiene dos raíces reales distintas.</p>
      <p><strong>Halle</strong> los posibles valores de $k$.</p>
      <div class="respuesta-box">
        <tlacuache-renglon n="16" style="width:100%;"></tlacuache-renglon>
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
