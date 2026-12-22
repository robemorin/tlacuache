import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Intersección, asíntotas y límite al infinito de racional",
    tipo: 1,
    puntos: 7,
    traza: "2018NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
      </div>
      <p><strong>${i}.</strong> 
        Sea $f(x) = \\dfrac{6x - 1}{2x + 3}$, para $x \\neq -\\dfrac{3}{2}$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span>Para el gráfico de $f$,</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(i)</span><strong>halle</strong> el punto de intersección con el eje $y$;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span><strong>halle</strong> la ecuación de la asíntota vertical;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(iii)</span><strong>halle</strong> la ecuación de la asíntota horizontal.</div>
        <div class="puntos">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>A partir de lo anterior, o de cualquier otro modo</strong>, <strong>escriba</strong> $\\displaystyle\\lim_{x \\to \\infty} \\left(\\frac{6x - 1}{2x + 3}\\right)$.</div>
        <div class="puntos">[2]</div>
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
