import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Área de triángulo obtusángulo y sector circular",
    tipo: 1,
    puntos: 8,
    traza: "2016MAYMSL01-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ2-05</span>
      </div>

      <p><strong>${i}.</strong> La siguiente figura muestra un triángulo $\\text{ABC}$ y un sector $\\text{BDC}$ de un círculo de centro $\\text{B}$ y radio $6\\text{ cm}$. Los puntos $\\text{A}$, $\\text{B}$ y $\\text{D}$ están sobre una misma recta.</p>

      <div class="figura-centrada">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="150" viewBox="0 0 360 150" aria-label="Triángulo ABC y sector BDC">
          <!-- A(45, 118), B(150, 118), D(300, 118), C en ángulo 30° desde BD con r=150 -> (150+129.9, 118-75) = (279.9, 43) -->
          <line x1="45" y1="118" x2="300" y2="118" stroke="#111" stroke-width="1.4"/>
          <line x1="45" y1="118" x2="279.9" y2="43" stroke="#111" stroke-width="1.4"/>
          <line x1="150" y1="118" x2="279.9" y2="43" stroke="#111" stroke-width="1.4"/>
          <path d="M 300 118 A 150 150 0 0 0 279.9 43" fill="none" stroke="#111" stroke-width="1.4"/>
          <circle cx="45" cy="118" r="2" fill="#111"/>
          <circle cx="150" cy="118" r="2" fill="#111"/>
          <circle cx="300" cy="118" r="2" fill="#111"/>
          <circle cx="279.9" cy="43" r="2" fill="#111"/>
          <!-- Etiquetas -->
          <text x="30" y="122" font-family="Georgia, serif" font-size="13">A</text>
          <text x="145" y="136" font-family="Georgia, serif" font-size="13">B</text>
          <text x="306" y="122" font-family="Georgia, serif" font-size="13">D</text>
          <text x="282" y="36" font-family="Georgia, serif" font-size="13">C</text>
          <text x="86" y="136" font-family="Georgia, serif" font-size="13">2√3</text>
          <text x="220" y="92" font-family="Georgia, serif" font-size="13">6</text>
        </svg>
      </div>

      <p style="text-align:center;">
        $\\text{AB} = 2\\sqrt{3}\\text{ cm}, \\quad \\text{BC} = 6\\text{ cm}, \\quad \\text{área del triángulo ABC} = 3\\sqrt{3}\\text{ cm}^2, \\quad \\text{A}\\hat{\\text{B}}\\text{C} \\text{ es obtuso.}$
      </p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{A}\\hat{\\text{B}}\\text{C}$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el área exacta del sector $\\text{BDC}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
