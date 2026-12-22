import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica: suma y término general",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL02-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ1-06</span>
      </div>

      <p><strong>${i}.</strong> En una progresión geométrica, el cuarto término es $8$ veces el primer término. La suma de los primeros $10$ términos es $2557.5$. <strong>Halle</strong> el décimo término de esta progresión.</p>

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
