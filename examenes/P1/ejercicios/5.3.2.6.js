import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del área superficial de una lata",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una empresa vende zumos de frutas en latas cilíndricas, cada una de las cuales tiene un volumen de $340\\text{ cm}^3$. El área de la superficie total de una lata es $A\\text{ cm}^2$ y viene dada por la fórmula</p>
      $$A = 2\\pi r^2 + \\frac{680}{r},$$
      <p>donde $r$ es el radio de la lata, en $\\text{cm}$.</p>
      <p>Para reducir el coste de una lata, se debe minimizar el área de su superficie.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\dfrac{\\text{d}A}{\\text{d}r}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el valor de $r$ que minimiza el área de la superficie de una lata.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
