import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Tangente y mínimo local en función cúbica",
    tipo: 1,
    puntos: 16,
    traza: "2018NOVMSL01-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 16]</div>
      </div>
      <p><strong>${i}.</strong> Sea $f(x) = x^3 - 2x^2 + ax + 6$. La siguiente figura muestra una parte del gráfico de $f$.</p>

      <div class="figura-box">
        <tlacuache-ejes width="320" height="240" x-min="-2.5" x-max="4.5" y-min="-4" y-max="12"
            x-step="2" y-step="6" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="x^3 - 2*x^2 - 4*x + 6" x-min="-2.1" x-max="3.4" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot fn="-4*x + 6" x-min="-1.2" x-max="2.5" color="black" stroke-width="1.4"></tlacuache-plot>
          <tlacuache-plot points="0,6; 2,-2" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
        <div style="font-size:0.88rem; color:#333; margin-top:-6px;">(El punto en el eje $y$ es $\\text{P}$, el mínimo local es $\\text{Q}$ y la recta tangente es $L$.)</div>
      </div>

      <p>El gráfico de $f$ corta al eje $y$ en el punto $\\text{P}$. La recta $L$ es tangente al gráfico de $f$ en $\\text{P}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> las coordenadas de $\\text{P}$.</div>
        <div class="apartado-pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> $f'(x)$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, halle</strong> la ecuación de $L$ en función de $a$.</div>
        </div>
        <div class="apartado-pts">[6]</div>
      </div>

      <p>El gráfico de $f$ tiene un mínimo local en el punto $\\text{Q}$. La recta $L$ pasa por $\\text{Q}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $a$.</div>
        <div class="apartado-pts">[8]</div>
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
