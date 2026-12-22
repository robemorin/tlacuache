import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Cero, mínimo local e intersección de funciones con GDC",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere el gráfico de la función $f(x) = x + \\dfrac{12}{x^2}$, $x \\neq 0$.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="340" height="240" x-min="-6" x-max="7" y-min="-6" y-max="10"
            x-step="2" y-step="2" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="x + 12/(x^2)" color="black" stroke-width="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong>:
          <div class="subapartado">(i) El cero de $f(x)$.</div>
          <div class="subapartado">(ii) Las coordenadas del mínimo local.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>Considere la función $g(x) = 3 - x$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Resuelva</strong> $f(x) = g(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="6" color="gray" alto="28"></tlacuache-renglon>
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
