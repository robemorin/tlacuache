import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Derivada de función cúbica y pendiente dada",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = x^3 - 3x^2 + 2x + 2$. A continuación se muestra una parte del gráfico de $f$.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="420" height="270" x-min="-2" x-max="4" y-min="-15" y-max="25"
          x-step="1" y-step="5" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="x^3 - 3*x^2 + 2*x + 2" x-min="-1.5" x-max="3.5" color="black" stroke-width="1.8"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; Hay dos puntos en los que la pendiente del gráfico de $f$ es igual a $11$. <strong>Halle</strong> la abscisa (coordenada $x$) de esos puntos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
