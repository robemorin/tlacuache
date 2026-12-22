import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Crecimiento exponencial de población de conejos",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una población de $200$ conejos fue introducida en una isla. Una semana después, el número de conejos era $210$. El número de conejos, $N$, puede modelizarse mediante la función</p>
      $$N(t) = 200 \\times b^t, \\quad t \\ge 0,$$
      <p>donde $t$ es el tiempo, en semanas, desde que los conejos fueron introducidos en la isla.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el número de conejos en la isla al cabo de $10$ semanas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Un ecólogo estima que la isla tiene suficiente alimento para mantener una población máxima de $1000$ conejos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> el número de semanas que tarda la población de conejos en alcanzar este máximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
