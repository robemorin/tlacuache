import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.3. Intersecciones y raíces",
    titulo: "Raíces, eje de simetría y vértice de parábola",
    tipo: 1,
    puntos: 7,
    traza: "2010MAYMSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = 8x - 2x^2$. A continuación se muestra una parte del gráfico de $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="360" height="230" x-min="-1" x-max="5.5" y-min="-2" y-max="10"
          x-step="10" y-step="20" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="8*x - 2*x^2" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> las intersecciones del gráfico con el eje $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) (i) <strong>Escriba</strong> la ecuación del eje de simetría.<br>
          <span class="subapartado">(ii) <strong>Halle</strong> la coordenada $y$ del vértice.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
