import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética: primer término y diferencia",
    tipo: 1,
    puntos: 6,
    traza: "2009NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">
        <h3>SECCIÓN A</h3>
        <p><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en los espacios provistos.</p>
      </div>
      <p>En una progresión aritmética, $S_{40} = 1900$ y $u_{40} = 106$. <strong>Halle</strong> el valor de $u_1$ y el de $d$.</p>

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
