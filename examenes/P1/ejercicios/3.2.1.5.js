import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.1. Razones trigonométricas en triángulos rectángulos",
    titulo: "Trigonometría en velas triangulares rectángulas",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El velero de Temi tiene una vela con forma de triángulo rectángulo, $\\text{ABC}$. $\\text{BC} = 5.45\\text{ m}$, ángulo $\\text{C}\\hat{\\text{A}}\\text{B} = 76^\\circ$ y ángulo $\\text{A}\\hat{\\text{B}}\\text{C} = 90^\\circ$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> $\\text{AC}$, la altura de la vela de Temi.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama-centro">
        <svg width="520" height="230" viewBox="0 0 520 230" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, Helvetica, sans-serif; font-size: 13px;">
          <text x="510" y="18" text-anchor="end" font-style="italic" font-size="12">el diagrama no está a escala</text>
          <!-- Vela de Temi -->
          <polygon points="100,25 100,180 175,148" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Mástil -->
          <line x1="100" y1="25" x2="100" y2="195" stroke="#111" stroke-width="2.2"/>
          <!-- Ángulo recto en B -->
          <polyline points="163,153 158,141 170,136" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco 76 grados en A -->
          <path d="M 100,152 A 28,28 0 0,1 126,169" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="106" y="166" font-size="11">76°</text>
          <!-- Etiquetas Temi -->
          <text x="95" y="20">C</text>
          <text x="84" y="184">A</text>
          <text x="181" y="152">B</text>
          <text x="148" y="88">5.45 m</text>
          <!-- Casco Temi -->
          <path d="M 55,195 L 205,195 L 195,212 L 68,212 Z" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>
          <text x="130" y="226" text-anchor="middle" font-size="12">Barco de Temi</text>

          <!-- Vela de William -->
          <polygon points="310,25 310,180 415,180" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Mástil -->
          <line x1="310" y1="25" x2="310" y2="195" stroke="#111" stroke-width="2.2"/>
          <!-- Ángulo recto en R -->
          <polyline points="310,166 324,166 324,180" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas William -->
          <text x="305" y="20">T</text>
          <text x="295" y="184">R</text>
          <text x="421" y="184">S</text>
          <text x="362" y="194" text-anchor="middle">2.80 m</text>
          <!-- Casco William -->
          <path d="M 275,198 L 435,198 L 425,212 L 288,212 Z" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>
          <text x="355" y="226" text-anchor="middle" font-size="12">Barco de William</text>
        </svg>
      </div>
      <p>William también tiene un velero con una vela en forma de triángulo rectángulo, $\\text{TRS}$. $\\text{RS} = 2.80\\text{ m}$. El área de la vela de William es $10.7\\text{ m}^2$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> $\\text{RT}$, la altura de la vela de William.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la medida del ángulo $\\text{R}\\hat{\\text{S}}\\text{T}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
