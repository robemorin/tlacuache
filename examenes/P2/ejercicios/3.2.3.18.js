import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Ángulos en triángulos usando reglas del coseno y seno",
    tipo: 1,
    puntos: 8,
    traza: "2009MAYMSL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra un triángulo $\\text{ABD}$ con $\\text{AB} = 13\\text{ cm}$ y $\\text{AD} = 6.5\\text{ cm}$. Sea $\\text{C}$ un punto sobre la recta $\\text{BD}$ tal que $\\text{BC} = \\text{AC} = 7\\text{ cm}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">El diagrama no está a escala</div>
        <svg width="380" height="170" viewBox="0 0 380 170" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Triángulo ABD y segmento AC -->
          <polygon points="40,135 270,22 330,135" fill="none" stroke="#111" stroke-width="1.6"/>
          <line x1="270" y1="22" x2="180" y2="135" stroke="#111" stroke-width="1.6"/>
          <!-- Vértices -->
          <text x="272" y="16" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="32" y="150" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="180" y="152" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="334" y="150" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <!-- Medidas -->
          <text x="145" y="70" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">13</text>
          <text x="215" y="82" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">7</text>
          <text x="316" y="78" text-anchor="start" font-family="Georgia, serif" font-size="13" fill="#111">6.5</text>
          <!-- Cotas de BC = 7 -->
          <line x1="94" y1="146" x2="46" y2="146" stroke="#111" stroke-width="1" marker-end="url(#arr4)"/>
          <line x1="126" y1="146" x2="172" y2="146" stroke="#111" stroke-width="1" marker-end="url(#arr4)"/>
          <text x="110" y="151" text-anchor="middle" font-family="Georgia, serif" font-size="13" fill="#111">7</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la medida del ángulo $\\text{A}\\hat{\\text{C}}\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la medida del ángulo $\\text{C}\\hat{\\text{A}}\\text{D}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
