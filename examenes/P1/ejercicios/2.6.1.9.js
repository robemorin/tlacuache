import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Ecuación logarítmica con discriminante cuadrático",
    tipo: 1,
    puntos: 7,
    traza: "2017NOVMSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Considere $f(x) = \\log_k(6x - 3x^2)$, para $0 < x < 2$, donde $k > 0$.</p>
      <p>La ecuación $f(x) = 2$ tiene exactamente una solución. <strong>Halle</strong> el valor de $k$.</p>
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
