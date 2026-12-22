import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Composición de funciones lineal y cuadrática",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAASL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> Las funciones $f$ y $g$ están definidas para $x \\in \\mathbb{R}$ por</p>
      $$f(x) = ax + b, \\text{ donde } a, b \\in \\mathbb{Z}$$
      $$g(x) = x^2 + x + 3.$$
      <p><strong>Halle</strong> las dos posibles funciones $f$ tales que $(g \\circ f)(x) = 4x^2 - 14x + 15$.</p>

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
