import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Número de raíces cuadráticas mediante discriminante",
    tipo: 1,
    puntos: 7,
    traza: "2018MAYMSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = px^2 + qx - 4p$, donde $p \\neq 0$. <strong>Halle</strong> el número de raíces de la ecuación $f(x) = 0$. <strong>Justifique</strong> su respuesta.</p>

    <div class="respuesta-box">
      <tlacuache-renglon n="16" color="gray" alto="26"></tlacuache-renglon>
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
