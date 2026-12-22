import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.5. Ángulos de elevación y depresión",
    titulo: "Ángulos de elevación y depresión en torre vertical",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> $\\text{AC}$ es una torre de comunicaciones vertical cuya base se encuentra en $\\text{C}$. La torre tiene una terraza panorámica, $\\text{D}$, que está situada a tres cuartos de la subida a la parte superior de la torre, $\\text{A}$.</p>

      <div class="diagrama-centro">
        <svg width="420" height="230" viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
          <text x="330" y="20" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#111" text-anchor="middle">la figura no está</text>
          <text x="330" y="34" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#111" text-anchor="middle">dibujada a escala</text>
          <!-- Torre estilizada -->
          <polygon points="274,200 282,75 288,75 296,200" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <ellipse cx="285" cy="75" rx="22" ry="6" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <!-- Segmentos geométricos -->
          <line x1="60" y1="200" x2="285" y2="200" stroke="#111" stroke-width="1.5"/>
          <line x1="285" y1="200" x2="285" y2="35" stroke="#111" stroke-width="1.5"/>
          <line x1="60" y1="200" x2="285" y2="75" stroke="#111" stroke-width="1.5"/>
          <!-- Ángulo recto en C -->
          <polyline points="273,200 273,188 285,188" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco de 48° -->
          <path d="M 105 200 A 45 45 0 0 0 99 178" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Puntos -->
          <circle cx="60" cy="200" r="2.8" fill="#111"/>
          <circle cx="285" cy="200" r="2.8" fill="#111"/>
          <circle cx="285" cy="75" r="2.8" fill="#111"/>
          <circle cx="285" cy="35" r="2.8" fill="#111"/>
          <!-- Etiquetas -->
          <text x="48" y="212" font-family="Georgia, serif" font-size="13" fill="#111">B</text>
          <text x="292" y="212" font-family="Georgia, serif" font-size="13" fill="#111">C</text>
          <text x="294" y="79" font-family="Georgia, serif" font-size="13" fill="#111">D</text>
          <text x="294" y="39" font-family="Georgia, serif" font-size="13" fill="#111">A</text>
          <text x="172" y="218" font-family="Georgia, serif" font-size="13" fill="#111" text-anchor="middle">250 m</text>
          <text x="112" y="193" font-family="Georgia, serif" font-size="12" fill="#111">48°</text>
        </svg>
      </div>

      <p>Desde un punto $\\text{B}$, situado en el suelo, en terreno horizontal y a $250\\text{ m}$ de $\\text{C}$, el ángulo de elevación de $\\text{D}$ es igual a $48^\\circ$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> $\\text{CD}$, la altura sobre el nivel del suelo a la que se encuentra la terraza panorámica.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el ángulo de depresión desde $\\text{A}$ hasta $\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
