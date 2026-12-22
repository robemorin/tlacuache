import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Dominio e interpretación gráfica de función racional",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La función $f$ es de la forma $f(x) = ax + b + \\dfrac{c}{x}$, donde $a$, $b$ y $c$ son enteros positivos.</p>
      <p>Parte de la gráfica de $y = f(x)$ se muestra en los siguientes ejes. La gráfica de la función tiene su máximo local en $(-2, -2)$ y su mínimo local en $(2, 6)$.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="420" height="320" x-min="-10" x-max="10" y-min="-8" y-max="12"
            x-step="2" y-step="2" x-label="x" y-label="y" grid="major">
          <tlacuache-plot fn="x + 2 + 4/x" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el dominio de la función.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Dibuje con precisión</strong> la recta $y = -6$ en los ejes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Escriba</strong> el número de soluciones de $f(x) = -6$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el conjunto de valores de $k$ para los cuales $f(x) = k$ no tiene solución.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
