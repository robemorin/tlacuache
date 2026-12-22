import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Parámetros de función coseno desde mínimo y máximo",
    tipo: 1,
    puntos: 7,
    traza: "2010MAYMSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> A continuación se muestra la gráfica de $y = p\\cos qx + r$, para $-5 \\le x \\le 14$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="240" x-min="-6" x-max="15" y-min="-5" y-max="9"
          x-step="4" y-step="2" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="-5*cos(pi*x/4) + 2" x-min="-5" x-max="14" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="0,-3; 4,7" point-style="dot" color="black" size="2.5"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>Hay un punto mínimo en $(0, -3)$ y un punto máximo en $(4, 7)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> el valor de:
          <div class="subapartado">(i) $p$;</div>
          <div class="subapartado">(ii) $q$;</div>
          <div class="subapartado">(iii) $r$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) La ecuación $y = k$ tiene exactamente <strong>dos</strong> soluciones. <strong>Escriba</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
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
