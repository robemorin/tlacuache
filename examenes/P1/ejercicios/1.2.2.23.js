import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica infinita con razón y suma convergente",
    tipo: 1,
    puntos: 16,
    traza: "2013NOVMSL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los tres primeros términos de una progresión geométrica infinita son $m - 1$, $6$, $m + 4$, donde $m \\in \\mathbb{Z}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) (i) <strong>Escriba</strong> una expresión para la razón común, $r$.<br>
          <span class="subapartado">(ii) A partir de lo anterior, <strong>compruebe</strong> que $m$ satisface la ecuación $m^2 + 3m - 40 = 0$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) (i) <strong>Halle</strong> los dos posibles valores de $m$.<br>
          <span class="subapartado">(ii) <strong>Halle</strong> los posibles valores de $r$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) La progresión tiene una suma finita.<br>
          <span class="subapartado">(i) <strong>Indique</strong> cuál es el valor de $r$ que conduce a esta suma <strong>y justifique</strong> su respuesta.</span><br>
          <span class="subapartado">(ii) <strong>Calcule</strong> la suma de los términos de la progresión.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
