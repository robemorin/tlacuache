import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Gráfica de velocidad potencial y distancia por integral",
    tipo: 1,
    puntos: 7,
    traza: "2010NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La velocidad, $v\\text{ m s}^{-1}$, de un objeto en el instante $t$ segundos viene dada por $v(t) = 15\\sqrt{t} - 3t$, para $0 \\le t \\le 25$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> la gráfica de $v$, e indique claramente el punto máximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="360" height="340" x-min="0" x-max="26" y-min="0" y-max="26"
            x-step="5" y-step="5" x-label="t" y-label="v(t)" grid="both">
        </tlacuache-ejes>
      </div>

      <p>Sea $d$ la distancia recorrida en los primeros nueve segundos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Escriba</strong> una expresión para $d$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>A partir de lo anterior</strong>, <strong>escriba</strong> el valor de $d$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
