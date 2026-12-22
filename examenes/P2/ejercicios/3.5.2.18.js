import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Cuerda, arco y área de sector en parque circular",
    tipo: 1,
    puntos: 15,
    traza: "2012NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra una zona de juegos circular para niños.</p>
      <div class="diagrama-centro">
        <svg width="240" height="230" viewBox="0 0 240 230" style="font-family: Georgia, serif;">
          <!-- Centro O=(120,115), R=85 -->
          <!-- A=(120,30) [ang -90deg]; B: 1.5 rad antihorario desde A -> ang -90-85.94 = -175.94deg -> (35.2, 109.0); C: 2.4 rad más -> ang -175.94-137.51 = -313.45deg = 46.55deg -> (178.4, 176.7) -->
          <!-- Sombreado: Sector AOC (mayor, pasando por D) + Triángulo AOB -->
          <path d="M 120 115 L 120 30 A 85 85 0 0 1 178.4 176.7 Z" fill="#cbd5e1"/>
          <polygon points="120,115 120,30 35.2,109.0" fill="#cbd5e1"/>
          <circle cx="120" cy="115" r="85" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="120" y1="115" x2="120" y2="30" stroke="#111" stroke-width="1.2"/>
          <line x1="120" y1="115" x2="35.2" y2="109.0" stroke="#111" stroke-width="1.2"/>
          <line x1="120" y1="115" x2="178.4" y2="176.7" stroke="#111" stroke-width="1.2"/>
          <line x1="120" y1="30" x2="35.2" y2="109.0" stroke="#111" stroke-width="1.2"/>
          <line x1="35.2" y1="109.0" x2="178.4" y2="176.7" stroke="#111" stroke-width="1.2"/>
          <!-- Arco ángulo 1.5 -->
          <path d="M 120 97 A 18 18 0 0 0 102 113.7" fill="none" stroke="#111" stroke-width="1"/>
          <text x="98" y="96" font-size="11">1.5</text>
          <text x="124" y="75" font-size="11">20 m</text>
          <text x="116" y="23" font-size="12">A</text>
          <text x="20" y="113" font-size="12">B</text>
          <text x="184" y="185" font-size="12">C</text>
          <text x="167" y="42" font-size="12">D</text>
          <text x="124" y="117" font-size="12">O</text>
        </svg>
      </div>
      <p>La circunferencia tiene centro $\\text{O}$ y radio $20\\text{ m}$, y los puntos $\\text{A}$, $\\text{B}$, $\\text{C}$ y $\\text{D}$ pertenecen a la circunferencia. El ángulo $\\text{A}\\widehat{\\text{O}}\\text{B}$ mide $1.5$ radianes.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la longitud de la cuerda $[\\text{AB}]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el área del triángulo $\\text{AOB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El ángulo $\\text{B}\\widehat{\\text{O}}\\text{C}$ mide $2.4$ radianes.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la longitud del arco $\\text{ADC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el área de la región sombreada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) La región sombreada se va a pintar de rojo. La pintura roja se vende en latas que cuestan $\\$32$ cada una. Una lata cubre $140\\text{ m}^2$. ¿Cuánto cuesta comprar la pintura?</div>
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
