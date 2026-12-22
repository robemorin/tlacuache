import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica decreciente y cota de término",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Considere una progresión geométrica cuyo primer término es $768$ y cuyo segundo término es $576$.</p>
      <p><strong>Halle</strong> el menor valor de $n$ tal que el $n$-ésimo término de la progresión sea menor que $7$.</p>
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
