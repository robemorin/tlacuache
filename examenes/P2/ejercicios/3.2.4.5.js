import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.4. Área del triángulo",
    titulo: "Área del triángulo y regla del coseno en ABC",
    tipo: 1,
    puntos: 6,
    traza: "2013MAYMSL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un triángulo $\\text{ABC}$.</p>
      <div class="figura-centro">
        <svg width="260" height="150" viewBox="0 0 260 150" aria-label="Triángulo ABC">
          <polygon points="30,125 220,125 105,25" fill="none" stroke="#111" stroke-width="1.6"/>
          <path d="M 54,125 A 24,24 0 0 0 46,107" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="18" y="135" font-family="Georgia, serif" font-size="13">A</text>
          <text x="224" y="135" font-family="Georgia, serif" font-size="13">B</text>
          <text x="102" y="18" font-family="Georgia, serif" font-size="13">C</text>
          <text x="48" y="118" font-family="Georgia, serif" font-size="12">$50^\\circ$</text>
          <text x="56" y="72" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
          <text x="120" y="142" font-family="Georgia, serif" font-size="13">18</text>
        </svg>
        <div class="nota-escala">la figura no está<br>dibujada a escala</div>
      </div>
      <p>
        El área del triángulo $\\text{ABC}$ es $80\\text{ cm}^2$, $\\text{AB} = 18\\text{ cm}$, $\\text{AC} = x\\text{ cm}$ y $\\text{B}\\hat{\\text{A}}\\text{C} = 50^\\circ$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{BC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-caja">
        <tlacuache-renglon n="10" color="#94a3b8"></tlacuache-renglon>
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
