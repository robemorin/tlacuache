import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.1. Geometría de sólidos (3D)",
    seccion: "3.1.1. Área superficial de cuerpos compuestos",
    titulo: "Área lateral de cono y tronco de cono",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un cono circular recto sólido tiene un radio de la base de $21\\text{ cm}$ y una generatriz de $35\\text{ cm}$.<br>
      Un cono circular recto más pequeño tiene una altura de $12\\text{ cm}$ y una generatriz de $15\\text{ cm}$, y se retira de la parte superior del cono más grande, como se muestra en el diagrama.</p>

      <div class="diagrama-centro">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="320" height="270" viewBox="0 0 320 270" xmlns="http://www.w3.org/2000/svg">
          <!-- Tronco de cono sombreado -->
          <path d="M 122,120 L 72,225 A 88,26 0 0 0 248,225 L 198,120 Z" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>
          <!-- Base inferior -->
          <ellipse cx="160" cy="225" rx="88" ry="26" fill="#cbd5e1" stroke="#111" stroke-width="1.5"/>
          <!-- Base superior del tronco -->
          <ellipse cx="160" cy="120" rx="38" ry="12" fill="#e2e8f0" stroke="#111" stroke-width="1.4"/>
          <!-- Cono superior retirado (discontinuo) -->
          <line x1="160" y1="30" x2="122" y2="120" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <line x1="160" y1="30" x2="198" y2="120" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <!-- Altura cono pequeño -->
          <line x1="160" y1="30" x2="160" y2="120" stroke="#111" stroke-width="1.2" stroke-dasharray="4,4"/>
          <text x="145" y="82" font-family="Georgia, serif" font-size="14">12</text>
          <!-- Cota generatriz 15 -->
          <line x1="145" y1="28" x2="108" y2="115" stroke="#111" stroke-width="1"/>
          <text x="102" y="72" font-family="Georgia, serif" font-size="14">15</text>
          <!-- Cota generatriz 35 -->
          <line x1="175" y1="28" x2="262" y2="220" stroke="#111" stroke-width="1"/>
          <text x="234" y="122" font-family="Georgia, serif" font-size="14">35</text>
          <!-- Radio 21 -->
          <line x1="72" y1="225" x2="160" y2="225" stroke="#111" stroke-width="1.3"/>
          <circle cx="160" cy="225" r="2.5" fill="#111"/>
          <text x="108" y="218" font-family="Georgia, serif" font-size="14">21</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el radio de la base del cono que ha sido retirado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el área de la superficie lateral (curva) del cono que ha sido retirado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> el área de la superficie lateral (curva) del sólido restante.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
