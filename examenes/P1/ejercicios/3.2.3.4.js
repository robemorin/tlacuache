import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno y área de un parque triangular",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el siguiente diagrama se muestra un parque con forma de triángulo, $\\text{ABC}$. $\\text{AB}$ mide $79\\text{ km}$ y $\\text{BC}$ mide $62\\text{ km}$. El ángulo $\\text{A}\\hat{\\text{B}}\\text{C}$ es de $52^\\circ$.</p>

      <div class="diagrama-nota">el diagrama no está a escala</div>
      <div class="diagrama-centro">
        <svg width="340" height="210" viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Triángulo ABC: A(55,180), B(285,120), C(125,25) -->
          <polygon points="55,180 285,120 125,25" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Arco del ángulo en B -->
          <path d="M 248,130 A 38,38 0 0,1 253,101" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas vértices -->
          <text x="40" y="188" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="292" y="125" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="120" y="18" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <!-- Etiquetas lados y ángulo -->
          <text x="178" y="168" font-family="Georgia, serif" font-size="14" fill="#111">79</text>
          <text x="210" y="68" font-family="Georgia, serif" font-size="14" fill="#111">62</text>
          <text x="255" y="121" font-family="Georgia, serif" font-size="13" fill="#111">52°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la longitud del lado $\\text{AC}$ en $\\text{km}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el área del parque.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Trabajo y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
