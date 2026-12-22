import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Cinemática con calculadora: velocidad, aceleración y distancia",
    tipo: 1,
    puntos: 15,
    traza: "2018MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 15]</div>
      </div>
      <p><strong>${i}.</strong> Una partícula $\\text{P}$ se mueve a lo largo de una recta. La velocidad $v\\text{ m s}^{-1}$ de $\\text{P}$ después de $t$ segundos está dada por $v(t) = 7\\cos t - 5t^{\\cos t}$, para $0 \\le t \\le 7$.</p>
      <p>El siguiente diagrama muestra el gráfico de $v$.</p>

      <div class="figura-box">
        <tlacuache-ejes width="360" height="240" x-min="-0.2" x-max="7.5" y-min="-27" y-max="11"
            x-step="2" y-step="10" x-label="t" y-label="v" grid="none">
          <tlacuache-plot fn="7*cos(x) - 5*x^(cos(x))" x-min="0.001" x-max="7" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la velocidad inicial de $\\text{P}$.</div>
        <div class="apartado-pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la rapidez máxima de $\\text{P}$.</div>
        <div class="apartado-pts">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el número de veces que la aceleración de $\\text{P}$ es $0\\text{ m s}^{-2}$.</div>
        <div class="apartado-pts">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la aceleración de $\\text{P}$ cuando cambia de sentido.</div>
        <div class="apartado-pts">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> la distancia total recorrida por $\\text{P}$.</div>
        <div class="apartado-pts">[3]</div>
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
