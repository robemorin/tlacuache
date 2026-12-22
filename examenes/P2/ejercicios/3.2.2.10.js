import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Cuadrilátero con teoremas del seno y del coseno",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ2-02</span>
      </div>

      <p><strong>${i}.</strong> El siguiente diagrama muestra un cuadrilátero $\\text{ABCD}$.</p>

      <div class="nota-escala">el diagrama no está a escala</div>
      <div class="figura">
        <svg width="400" height="235" viewBox="0 0 400 235" xmlns="http://www.w3.org/2000/svg">
          <!-- A(45, 118), B(180, 22), C(355, 88), D(158, 212) -->
          <polygon points="45,118 180,22 355,88 158,212" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="180" y1="22" x2="158" y2="212" stroke="#111" stroke-width="1.3"/>
          <!-- Puntos -->
          <circle cx="45" cy="118" r="2.2" fill="#111"/>
          <circle cx="180" cy="22" r="2.2" fill="#111"/>
          <circle cx="355" cy="88" r="2.2" fill="#111"/>
          <circle cx="158" cy="212" r="2.2" fill="#111"/>
          <!-- Arco en A (1.75) -->
          <path d="M 69 101 A 29 29 0 0 1 67 137" fill="none" stroke="#111" stroke-width="1"/>
          <text x="53" y="123" font-family="Georgia, serif" font-size="11.5">1.75</text>
          <!-- Arco en B (0.82) -->
          <path d="M 155 40 A 30 30 0 0 0 176 52" fill="none" stroke="#111" stroke-width="1"/>
          <text x="157" y="45" font-family="Georgia, serif" font-size="11.5">0.82</text>
          <!-- Etiquetas vértices -->
          <text x="29" y="122" font-family="Georgia, serif" font-size="13">A</text>
          <text x="176" y="15" font-family="Georgia, serif" font-size="13">B</text>
          <text x="362" y="92" font-family="Georgia, serif" font-size="13">C</text>
          <text x="153" y="229" font-family="Georgia, serif" font-size="13">D</text>
          <!-- Longitudes -->
          <text x="90" y="178" font-family="Georgia, serif" font-size="13">7</text>
          <text x="268" y="47" font-family="Georgia, serif" font-size="13">8</text>
          <text x="263" y="165" font-family="Georgia, serif" font-size="13">12</text>
        </svg>
      </div>

      <p style="text-align:center;">$\\text{AD} = 7\\,\\text{cm},\\ \\text{BC} = 8\\,\\text{cm},\\ \\text{CD} = 12\\,\\text{cm},\\ \\text{D}\\widehat{\\text{A}}\\text{B} = 1.75\\text{ radianes},\\ \\text{A}\\widehat{\\text{B}}\\text{D} = 0.82\\text{ radianes.}$</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{BD}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{D}\\widehat{\\text{B}}\\text{C}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="respuesta-box">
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
