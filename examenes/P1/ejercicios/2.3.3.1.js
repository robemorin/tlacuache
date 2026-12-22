import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.3. Intersecciones y raíces",
    titulo: "Eje de simetría y forma factorizada de una cuadrática",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = a(x - p)(x - q)$, que se muestra en la siguiente gráfica.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="360" height="230" x-min="-4" x-max="11" y-min="-12" y-max="10"
            x-step="2" y-step="4" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="0.5*(x + 1)*(x - 8)" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="-1,0; 8,0; 0,-4" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p style="text-align:center; font-size:0.92rem; margin-top:-6px;">La gráfica corta al eje $x$ en $(-1, 0)$ y $(8, 0)$, y al eje $y$ en $(0, -4)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la ecuación del eje de simetría.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $p$ y el valor de $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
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
