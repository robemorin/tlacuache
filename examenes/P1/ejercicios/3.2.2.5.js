import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno y área de un sello postal triangular",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-13"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el siguiente diagrama se muestra un sello postal triangular, $\\text{ABC}$, tal que $\\text{AB} = 5\\text{ cm}$, $\\text{B}\\hat{\\text{A}}\\text{C} = 34^\\circ$, $\\text{A}\\hat{\\text{B}}\\text{C} = 26^\\circ$ y $\\text{A}\\hat{\\text{C}}\\text{B} = 120^\\circ$.</p>

      <div class="nota-escala">el diagrama no está a escala</div>
      <div class="diagrama-centro">
        <svg width="360" height="165" viewBox="0 0 360 165" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Triángulo ABC -->
          <polygon points="45,135 315,135 190,30" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Arcos de ángulos -->
          <path d="M 85,135 A 40,40 0 0,0 75,110" fill="none" stroke="#111" stroke-width="1"/>
          <path d="M 275,135 A 40,40 0 0,1 284,109" fill="none" stroke="#111" stroke-width="1"/>
          <path d="M 164,52 A 34,34 0 0,0 216,52" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Etiquetas vértices -->
          <text x="32" y="140">A</text>
          <text x="322" y="140">B</text>
          <text x="190" y="20" text-anchor="middle">C</text>
          <!-- Etiquetas ángulos y lados -->
          <text x="95" y="128" text-anchor="middle">34°</text>
          <text x="264" y="128" text-anchor="middle">26°</text>
          <text x="190" y="64" text-anchor="middle">120°</text>
          <text x="180" y="155" text-anchor="middle">5 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la longitud de $\\text{BC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área del sello postal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
