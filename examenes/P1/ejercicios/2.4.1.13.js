import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Crecimiento exponencial de población de moscas",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un experimento, se coloca un número de moscas de la fruta en un recipiente. La población de moscas de la fruta, $P$, aumenta y puede modelarse mediante la función</p>
      $$P(t) = 12 \\times 3^{0.498t}, \\quad t \\ge 0,$$
      <p>donde $t$ es el número de días transcurridos desde que se colocaron las moscas de la fruta en el recipiente.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el número de moscas de la fruta
          <div class="subapartado">(i) que se colocaron inicialmente en el recipiente;</div>
          <div class="subapartado">(ii) que hay en el recipiente después de $6$ días.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>La capacidad máxima del recipiente es de $8000$ moscas de la fruta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número de días hasta que el recipiente alcance su capacidad máxima.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
