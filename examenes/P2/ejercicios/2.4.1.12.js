import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo de decaimiento exponencial de población",
    tipo: 1,
    puntos: 7,
    traza: "2022NOVAASL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> La población de una ciudad $t$ años después del 1 de enero de 2014 se puede modelizar mediante la función</p>
      $$P(t) = 15\\,000\\text{e}^{kt}, \\text{ donde } k < 0 \\text{ y } t \\ge 0.$$
      <p>Se sabe que, entre el 1 de enero de 2014 y el 1 de enero de 2022, la población disminuyó un $11\\%$.</p>
      <p><strong>Utilice</strong> este modelo para estimar cuál será la población de esta ciudad el 1 de enero de 2041.</p>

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
