import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Raíces, eje de simetría y vértice de parábola",
    tipo: 1,
    puntos: 16,
    traza: "2018NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 16]</div>
      </div>
      <p><strong>${i}.</strong> Sea $f(x) = x^2 - 4x - 5$. La siguiente figura muestra una parte del gráfico de $f$.</p>

      <div class="figura-box">
        <tlacuache-ejes width="320" height="230" x-min="-4" x-max="8" y-min="-11" y-max="12"
            x-step="4" y-step="10" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="x^2 - 4*x - 5" x-min="-2.5" x-max="6.5" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> los puntos de intersección del gráfico de $f$ con el eje $x$.</div>
        <div class="apartado-pts">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación del eje de simetría del gráfico de $f$.</div>
        <div class="apartado-pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) La función se puede escribir en la forma $f(x) = (x - h)^2 + k$.
          <div class="subapartado">(i) <strong>Escriba</strong> el valor de $h$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el valor de $k$.</div>
        </div>
        <div class="apartado-pts">[4]</div>
      </div>

      <p>El gráfico de una segunda función, $g$, se obtiene realizando una simetría del gráfico de $f$ respecto al eje $y$, seguida de una traslación por el vector $\\begin{pmatrix} -3 \\\\ 6 \\end{pmatrix}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> las coordenadas del vértice del gráfico de $g$.</div>
        <div class="apartado-pts">[5]</div>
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
