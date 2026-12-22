import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica y suma: muñecas matrioskas",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las muñecas matrioskas, o muñecas rusas, son muñecas de diseño similar que se abren y encajan unas dentro de otras.</p>
      <p>El juego más grande de este tipo de muñecas consta de $51$ piezas y se completó en $2003$. La altura de la pieza más grande de este juego es de $54\\text{ cm}$. Las alturas de las muñecas sucesivamente más pequeñas son el $94\\%$ de la muñeca inmediatamente anterior, como se muestra.</p>

      <div class="diagrama-centro">
        <svg width="460" height="140" viewBox="0 0 460 140" xmlns="http://www.w3.org/2000/svg">
          <line x1="15" y1="125" x2="445" y2="125" stroke="#111" stroke-width="1.2"/>
          <!-- Cota h -->
          <line x1="36" y1="20" x2="36" y2="125" stroke="#111" stroke-width="1"/>
          <polygon points="36,20 33,27 39,27" fill="#111"/>
          <polygon points="36,125 33,118 39,118" fill="#111"/>
          <text x="20" y="76" font-family="Georgia, serif" font-style="italic" font-size="14">h</text>
          <!-- Muñeca 1 (h = 105) -->
          <g transform="translate(80, 125)">
            <ellipse cx="0" cy="-38" rx="26" ry="38" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
            <circle cx="0" cy="-84" r="18" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>
            <line x1="-26" y1="-38" x2="26" y2="-38" stroke="#111" stroke-width="1"/>
          </g>
          <!-- Cota 0.94h -->
          <line x1="126" y1="26" x2="126" y2="125" stroke="#111" stroke-width="1"/>
          <polygon points="126,26 123,33 129,33" fill="#111"/>
          <polygon points="126,125 123,118 129,118" fill="#111"/>
          <text x="108" y="20" font-family="Georgia, serif" font-size="12">0.94<tspan font-style="italic">h</tspan></text>
          <!-- Muñeca 2 (0.94) -->
          <g transform="translate(172, 125) scale(0.94)">
            <ellipse cx="0" cy="-38" rx="26" ry="38" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
            <circle cx="0" cy="-84" r="18" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>
            <line x1="-26" y1="-38" x2="26" y2="-38" stroke="#111" stroke-width="1"/>
          </g>
          <!-- Muñeca 3 (0.88) -->
          <g transform="translate(256, 125) scale(0.88)">
            <ellipse cx="0" cy="-38" rx="26" ry="38" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
            <circle cx="0" cy="-84" r="18" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>
            <line x1="-26" y1="-38" x2="26" y2="-38" stroke="#111" stroke-width="1"/>
          </g>
          <!-- Muñeca 4 (0.83) -->
          <g transform="translate(334, 125) scale(0.83)">
            <ellipse cx="0" cy="-38" rx="26" ry="38" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
            <circle cx="0" cy="-84" r="18" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>
            <line x1="-26" y1="-38" x2="26" y2="-38" stroke="#111" stroke-width="1"/>
          </g>
          <!-- Muñeca 5 (0.78) -->
          <g transform="translate(405, 125) scale(0.78)">
            <ellipse cx="0" cy="-38" rx="26" ry="38" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
            <circle cx="0" cy="-84" r="18" fill="#e2e8f0" stroke="#111" stroke-width="1.3"/>
            <line x1="-26" y1="-38" x2="26" y2="-38" stroke="#111" stroke-width="1"/>
          </g>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la altura de la muñeca más pequeña de este juego.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la altura <strong>total</strong> si las $51$ muñecas se colocaran una encima de otra.</div>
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
