import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Traslación y reflexión de función cuadrática y su vértice",
    tipo: 1,
    puntos: 6,
    traza: "2007NOVMSL01-TZ0-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra parte de la gráfica de $f(x) = 5 - x^2$ con vértice $\\text{V}(0, 5)$. Su imagen $y = g(x)$ tras una traslación de vector $\\begin{pmatrix} h \\\\ k \\end{pmatrix}$ tiene vértice $\\text{T}(3, 6)$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="230" x-min="-8.5" x-max="8.5" y-min="-5" y-max="8" x-step="8" y-step="10" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="5 - x^2" x-min="-3.2" x-max="3.2" color="black" stroke-width="1.8"></tlacuache-plot>
          <tlacuache-plot fn="6 - (x - 3)^2" x-min="-0.3" x-max="6.3" color="black" stroke-width="1.8"></tlacuache-plot>
          <tlacuache-plot points="0,5; 3,6" point-style="dot" color="black" size="2.5"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong> el valor de
          <div class="subapartado">(i) $h$ ;</div>
          <div class="subapartado">(ii) $k$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> una expresión para $g(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) En el mismo diagrama, <strong>dibuje aproximadamente</strong> la gráfica de $y = g(-x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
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
