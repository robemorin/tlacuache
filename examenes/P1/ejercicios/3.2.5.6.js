import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.5. Ángulos de elevación y depresión",
    titulo: "Ángulo de elevación y altura en escalera de bomberos",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una escalera de un camión de bomberos tiene su base en el punto $B$, que está a $4$ metros por encima del suelo. La escalera se extiende y su otro extremo se apoya sobre una pared vertical en el punto $C$, a $16$ metros por encima del suelo. La distancia horizontal entre $B$ y $C$ es de $9$ metros.</p>
      <div class="diagrama-centro">
        <svg width="420" height="225" viewBox="0 0 420 225" xmlns="http://www.w3.org/2000/svg">
          <text x="410" y="16" text-anchor="end" font-family="Arial, sans-serif" font-size="11" font-weight="700">el diagrama no está a escala</text>
          <!-- Ground -->
          <line x1="20" y1="205" x2="365" y2="205" stroke="#111" stroke-width="1.5"/>
          <!-- Wall -->
          <line x1="330" y1="25" x2="330" y2="205" stroke="#111" stroke-width="1.8"/>
          <!-- Right angle at wall base -->
          <polyline points="318,205 318,193 330,193" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Fire truck simplified block -->
          <rect x="40" y="155" width="150" height="36" fill="#f1f5f9" stroke="#111" stroke-width="1.3"/>
          <circle cx="75" cy="195" r="10" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <circle cx="160" cy="195" r="10" fill="#fff" stroke="#111" stroke-width="1.5"/>
          <!-- Point B and vertical to ground (4 m) -->
          <circle cx="190" cy="155" r="3" fill="#111"/>
          <text x="180" y="148" font-family="Georgia, serif" font-size="13" font-weight="700">B</text>
          <line x1="190" y1="155" x2="190" y2="205" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <text x="198" y="185" font-family="Georgia, serif" font-size="13">4</text>
          <!-- Horizontal line from B to wall (9 m) -->
          <line x1="190" y1="155" x2="330" y2="155" stroke="#111" stroke-width="1.2"/>
          <text x="260" y="170" text-anchor="middle" font-family="Georgia, serif" font-size="13">9</text>
          <!-- Ladder BC -->
          <line x1="190" y1="155" x2="330" y2="35" stroke="#111" stroke-width="2.2"/>
          <circle cx="330" cy="35" r="3" fill="#111"/>
          <text x="318" y="30" font-family="Georgia, serif" font-size="13" font-weight="700">C</text>
          <!-- Height 16 m dimension -->
          <line x1="350" y1="35" x2="350" y2="205" stroke="#111" stroke-width="1.1"/>
          <polygon points="350,35 346,43 354,43" fill="#111"/>
          <polygon points="350,205 346,197 354,197" fill="#111"/>
          <text x="360" y="124" font-family="Georgia, serif" font-size="13">16</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el ángulo de elevación desde $B$ hasta $C$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Llega un segundo camión cuya escalera, cuando está completamente extendida, mide $30$ metros de longitud. La base de esta escalera también está a $4$ metros por encima del suelo. Por razones de seguridad, el ángulo de elevación máximo que puede formar la escalera es de $70^\\circ$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la altura máxima en la pared que puede alcanzar la escalera del segundo camión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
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
