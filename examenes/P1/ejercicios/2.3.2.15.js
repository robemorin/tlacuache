import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Eje de simetría, parámetro y recorrido cuadrático",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El gráfico de la función cuadrática $f(x) = c + bx - x^2$ corta al eje $x$ en el punto $\\text{A}(-1, 0)$ y su vértice se encuentra en el punto $\\text{B}(3, 16)$.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="400" height="250" x-min="-2" x-max="8" y-min="-2" y-max="19"
            x-step="10" y-step="25" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="7 + 6*x - x^2" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="-1,0; 3,16" point-style="dot" color="black" size="2.5"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la ecuación del eje de simetría de este gráfico.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el recorrido de $f(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
