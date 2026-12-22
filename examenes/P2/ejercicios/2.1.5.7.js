import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Recorrido cuadrático y composición de funciones",
    tipo: 1,
    puntos: 6,
    traza: "2021MAYAASL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
    </div>

    <p><strong>${i}.</strong> Las funciones $f$ y $g$ se definen para $x \\in \\mathbb{R}$ como $f(x) = 6x^2 - 12x + 1$ y $g(x) = -x + c$, donde $c \\in \\mathbb{R}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> el recorrido de $f$.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> Sabiendo que $(g \\circ f)(x) \\le 0$ para todo $x \\in \\mathbb{R}$, <strong>determine</strong> el conjunto de posibles valores de $c$.</div>
      <span class="puntos">[4]</span>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
