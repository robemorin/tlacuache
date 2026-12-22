import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Función compuesta exponencial y límite al infinito",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVMSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Sean $f(x) = 1 + \\mathrm{e}^{-x}$ y $g(x) = 2x + b$, para $x \\in \\mathbb{R}$, donde $b$ es una constante.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Halle</strong> $(g \\circ f)(x)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;Sabiendo que $\\displaystyle\\lim_{x \\to +\\infty} (g \\circ f)(x) = -3$, <strong>halle</strong> el valor de $b$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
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
