import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno y del seno en triángulo ABC",
    tipo: 1,
    puntos: 6,
    traza: "2011MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra el triángulo $\\text{ABC}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="360" height="145" viewBox="0 0 360 145" xmlns="http://www.w3.org/2000/svg">
          <!-- Triangle ABC -->
          <polygon points="45,120 140,32 315,108" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Angle arc at B -->
          <path d="M 122,49 A 24,24 0 0,0 162,42" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Labels -->
          <text x="28" y="126" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="135" y="23" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="322" y="113" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="80" y="70" font-family="Georgia, serif" font-size="13" fill="#111">7</text>
          <text x="225" y="60" font-family="Georgia, serif" font-size="13" fill="#111">9</text>
          <text x="132" y="62" font-family="Georgia, serif" font-size="12" fill="#111">120°</text>
        </svg>
      </div>
      <p>$\\text{AB} = 7\\text{ cm}$, $\\text{BC} = 9\\text{ cm}$ y $\\text{A}\\hat{\\text{B}}\\text{C} = 120^\\circ$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{B}\\hat{\\text{A}}\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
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
