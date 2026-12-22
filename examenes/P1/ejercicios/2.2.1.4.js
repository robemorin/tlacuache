import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Pendientes, perpendicularidad y recta paralela en triángulo",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La figura muestra un triángulo que está definido por los puntos $\\text{A}(3, 9)$, $\\text{B}(15, 6)$ y $\\text{C}(5, 3)$.</p>
      <div class="nota-escala">la figura no está dibujada a escala</div>

      <div class="diagrama-centro">
        <svg width="340" height="190" viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="40" y1="165" x2="310" y2="165" stroke="#111" stroke-width="1.3"/>
          <polyline points="303,160 310,165 303,170" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="316" y="170" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>

          <line x1="40" y1="165" x2="40" y2="18" stroke="#111" stroke-width="1.3"/>
          <polyline points="35,25 40,18 45,25" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="24" y="22" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>

          <!-- Triángulo ABC -->
          <polygon points="82,45 268,110 112,138" fill="none" stroke="#111" stroke-width="1.5"/>
          <circle cx="82" cy="45" r="2.5" fill="#111"/>
          <circle cx="268" cy="110" r="2.5" fill="#111"/>
          <circle cx="112" cy="138" r="2.5" fill="#111"/>

          <text x="68" y="42" font-family="Georgia, serif" font-size="14">A</text>
          <text x="276" y="122" font-family="Georgia, serif" font-size="14">B</text>
          <text x="102" y="156" font-family="Georgia, serif" font-size="14">C</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la pendiente de la recta $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong>, dando una razón, si el ángulo $\\text{A}\\widehat{\\text{C}}\\text{B}$ es un ángulo recto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>La recta $L$ es paralela a $\\text{BC}$ y pasa por $\\text{A}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la ecuación de $L$. Dé la respuesta en la forma $ax + by + d = 0$, donde $a$, $b$ y $d$ son números enteros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="9" color="gray" alto="27"></tlacuache-renglon>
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
