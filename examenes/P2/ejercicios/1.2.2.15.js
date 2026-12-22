import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica infinita y suma parcial",
    tipo: 1,
    puntos: 6,
    traza: "2013MAYMSL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        La suma de los tres primeros términos de una progresión geométrica es igual a $62.755$ y la suma de los infinitos términos de la progresión es igual a $440$. <strong>Halle</strong> la razón común.
      </p>
      <div class="respuesta-caja">
        <tlacuache-renglon n="13" color="#94a3b8"></tlacuache-renglon>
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
