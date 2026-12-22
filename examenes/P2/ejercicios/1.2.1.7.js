import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Máximos periódicos y suma de progresión aritmética",
    tipo: 1,
    puntos: 8,
    traza: "2018MAYMSL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 8]</div>
      </div>
      <p><strong>${i}.</strong> Sea $f(x) = \\mathrm{e}^{2\\sin\\left(\\frac{\\pi x}{2}\\right)}$, para $x > 0$.</p>
      <p>El $k$-ésimo punto máximo del gráfico de $f$ tiene coordenada $x$ igual a $x_k$, donde $k \\in \\mathbb{Z}^+$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Sabiendo que $x_{k+1} = x_k + a$, <strong>halle</strong> $a$.</div>
        <div class="apartado-pts">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior, halle</strong> el valor de $n$ tal que $\\displaystyle\\sum_{k=1}^{n} x_k = 861$.</div>
        <div class="apartado-pts">[4]</div>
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
