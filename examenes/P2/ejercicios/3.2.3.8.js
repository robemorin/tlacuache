import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del coseno, seno y área en yacimiento arqueológico",
    tipo: 1,
    puntos: 13,
    traza: "2019MAYStudiesSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Un yacimiento arqueológico se quiere hacer accesible para poder abrirlo al público. Para ello, los arqueólogos han hecho dos caminos rectos que van desde el punto $\\text{A}$ al punto $\\text{B}$ y desde el punto $\\text{B}$ al punto $\\text{C}$, tal y como se muestra en la siguiente figura. El camino $\\text{AB}$ tiene una longitud de $185\\text{ m}$, el camino $\\text{BC}$ tiene una longitud de $250\\text{ m}$ y el ángulo $\\text{A}\\widehat{\\text{B}}\\text{C}$ mide $125^\\circ$.
      </p>

      <div class="diagrama-centro">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="420" height="150" viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
          <!-- Mancha gris del yacimiento -->
          <path d="M 65 55 C 95 25, 165 15, 195 22 C 225 28, 255 18, 305 22 C 345 25, 365 32, 355 42 C 342 54, 285 52, 255 68 C 228 83, 212 96, 172 92 C 130 88, 95 72, 65 55 Z" fill="#b8b8b8" stroke="none"/>
          <!-- Triángulo ABC -->
          <line x1="65" y1="55" x2="205" y2="125" stroke="#111" stroke-width="1.6"/>
          <line x1="205" y1="125" x2="358" y2="38" stroke="#111" stroke-width="1.6"/>
          <line x1="65" y1="55" x2="358" y2="38" stroke="#111" stroke-width="1.3" stroke-dasharray="6,5"/>
          <!-- Arco ángulo B (125°) -->
          <path d="M 183 114 A 24 24 0 0 1 226 113" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="48" y="59" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="200" y="144" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="364" y="42" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="115" y="106" font-family="Georgia, serif" font-size="13" fill="#111">185</text>
          <text x="292" y="96" font-family="Georgia, serif" font-size="13" fill="#111">250</text>
          <text x="193" y="110" font-family="Georgia, serif" font-size="12" fill="#111">125°</text>
          <text x="135" y="38" font-family="Arial, sans-serif" font-size="13" fill="#111">Yacimiento arqueológico</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la distancia que hay entre $\\text{A}$ y $\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Los arqueólogos tienen previsto hacer otros dos caminos rectos: $\\text{AD}$ y $\\text{DC}$. Para que los caminos rodeen al yacimiento, el ángulo $\\text{B}\\widehat{\\text{A}}\\text{D}$ se va a hacer igual a $85^\\circ$ y el ángulo $\\text{B}\\widehat{\\text{C}}\\text{D}$ se va a hacer igual a $70^\\circ$, tal y como se muestra en la siguiente figura.
      </p>

      <div class="diagrama-centro">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="420" height="235" viewBox="0 0 420 235" xmlns="http://www.w3.org/2000/svg">
          <!-- Mancha gris del yacimiento -->
          <path d="M 65 140 C 95 110, 165 100, 195 107 C 225 113, 255 103, 305 107 C 345 110, 365 117, 355 127 C 342 139, 285 137, 255 153 C 228 168, 212 181, 172 177 C 130 173, 95 157, 65 140 Z" fill="#b8b8b8" stroke="none"/>
          <!-- Cuadrilátero ABCD -->
          <polygon points="65,140 205,210 358,123 162,25" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Diagonal discontinua AC -->
          <line x1="65" y1="140" x2="358" y2="123" stroke="#111" stroke-width="1.3" stroke-dasharray="6,5"/>
          <!-- Arco ángulo B (125°) -->
          <path d="M 183 199 A 24 24 0 0 1 226 198" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco ángulo A (85°) -->
          <path d="M 79 123 A 22 22 0 0 1 85 150" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco ángulo C (70°) -->
          <path d="M 337 112 A 23 23 0 0 0 338 134" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="48" y="144" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="200" y="229" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="364" y="127" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="156" y="18" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <text x="115" y="191" font-family="Georgia, serif" font-size="13" fill="#111">185</text>
          <text x="292" y="181" font-family="Georgia, serif" font-size="13" fill="#111">250</text>
          <text x="193" y="195" font-family="Georgia, serif" font-size="12" fill="#111">125°</text>
          <text x="74" y="143" font-family="Georgia, serif" font-size="11.5" fill="#111">85°</text>
          <text x="319" y="128" font-family="Georgia, serif" font-size="11.5" fill="#111">70°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Halle</strong> el valor de
          <div class="subapartado">(i) el ángulo $\\text{B}\\widehat{\\text{A}}\\text{C}$;</div>
          <div class="subapartado">(ii) el ángulo $\\text{C}\\widehat{\\text{A}}\\text{D}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor del ángulo $\\text{A}\\widehat{\\text{C}}\\text{D}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La longitud del camino $\\text{AD}$ es igual a $287\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el área de la región $\\text{ABCD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
