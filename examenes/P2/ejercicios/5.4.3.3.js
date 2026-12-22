import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Vértice de parábola y área encerrada entre dos curvas",
    tipo: 1,
    puntos: 7,
    traza: "2018MAYMSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
      </div>
      <p><strong>${i}.</strong> Sea $g(x) = -(x - 1)^2 + 5$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> las coordenadas del vértice del gráfico de $g$.</div>
        <div class="apartado-pts">[1]</div>
      </div>

      <p>Sea $f(x) = x^2$. El siguiente diagrama muestra parte del gráfico de $f$.</p>

      <div class="figura-box">
        <tlacuache-ejes width="420" height="440" x-min="-5" x-max="5" y-min="-6" y-max="6"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
          <tlacuache-plot fn="x^2" x-min="-2.45" x-max="2.45" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>El gráfico de $g$ corta al gráfico de $f$ en $x = -1$ y en $x = 2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) En la cuadrícula anterior, <strong>dibuje aproximadamente</strong> el gráfico de $g$ para $-2 \\le x \\le 4$.</div>
        <div class="apartado-pts">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el área de la región encerrada por los gráficos de $f$ y $g$.</div>
        <div class="apartado-pts">[3]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
