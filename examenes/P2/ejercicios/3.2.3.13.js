import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del seno y del coseno en un cuadrilátero",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYMSL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>
      <p><strong>${i}.</strong> El siguiente diagrama muestra el cuadrilátero $\\text{ABCD}$.</p>

      <div class="no-escala">diagrama no dibujado a escala</div>
      <div class="figura-box">
        <svg width="380" height="190" viewBox="0 0 380 190" xmlns="http://www.w3.org/2000/svg">
          <!-- A(55,30), B(280,50), C(325,165), D(85,110) -->
          <polygon points="55,30 280,50 325,165 85,110" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="85" y1="110" x2="280" y2="50" stroke="#111" stroke-width="1.3"/>
          <!-- Arcos de ángulos -->
          <path d="M 80 32 A 25 25 0 0 1 65 56" fill="none" stroke="#111" stroke-width="1.1"/>
          <path d="M 76 86 A 24 24 0 0 1 108 103" fill="none" stroke="#111" stroke-width="1.1"/>
          <path d="M 256 57 A 25 25 0 0 0 289 73" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas vértices -->
          <text x="42" y="28" font-family="Georgia, serif" font-size="14">A</text>
          <text x="288" y="45" font-family="Georgia, serif" font-size="14">B</text>
          <text x="332" y="172" font-family="Georgia, serif" font-size="14">C</text>
          <text x="72" y="124" font-family="Georgia, serif" font-size="14">D</text>
          <!-- Etiquetas lados y ángulos -->
          <text x="168" y="34" text-anchor="middle" font-family="Georgia, serif" font-size="14">11</text>
          <text x="313" y="108" font-family="Georgia, serif" font-size="14">6</text>
          <text x="74" y="48" font-family="Georgia, serif" font-size="12">59°</text>
          <text x="90" y="96" font-family="Georgia, serif" font-size="12">100°</text>
          <text x="268" y="72" font-family="Georgia, serif" font-size="12">82°</text>
        </svg>
      </div>

      <p style="text-align:center;">$\\text{AB} = 11\\text{ cm}$, $\\text{BC} = 6\\text{ cm}$, $\\text{B}\\widehat{\\text{A}}\\text{D} = 59^\\circ$, $\\text{A}\\widehat{\\text{D}}\\text{B} = 100^\\circ$ y $\\text{C}\\widehat{\\text{B}}\\text{D} = 82^\\circ$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{DB}$.</div>
        <div class="apartado-pts">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{DC}$.</div>
        <div class="apartado-pts">[3]</div>
      </div>

      <div class="respuesta-box">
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
