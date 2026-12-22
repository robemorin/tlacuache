import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Rango intercuartílico en una distribución normal",
    tipo: 1,
    puntos: 7,
    traza: "2013MAYMSL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="parte">
        <div class="parte-texto">Una variable aleatoria $X$ sigue una distribución normal con $\\mu = 150$ y $\\sigma = 10$.
          <p><strong>${i}.</strong> <strong>Halle</strong> el rango intercuartílico de $X$.</p>
        </div>
        <div class="parte-puntos">[7]</div>
      </div>
      <div class="espacio-respuesta">
        <tlacuache-renglon n="14" color="#cbd5e1"></tlacuache-renglon>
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
