import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Área de segmento circular con teorema del coseno",
    tipo: 1,
    puntos: 7,
    traza: "2017MAYMSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> La siguiente figura muestra la cuerda $[\\text{AB}]$ en una circunferencia de radio $8\\text{ cm}$, donde $\\text{AB} = 12\\text{ cm}$.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="260" height="220" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Shaded minor segment -->
          <path d="M 65 158 A 88 88 0 0 0 195 158 Z" fill="#cbd5e1" stroke="none" />
          <!-- Circle -->
          <circle cx="130" cy="100" r="88" fill="none" stroke="#111" stroke-width="1.5" />
          <!-- Chord AB -->
          <line x1="65" y1="158" x2="195" y2="158" stroke="#111" stroke-width="1.5" />
          <!-- Labels -->
          <text x="48" y="164" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="200" y="164" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="122" y="152" font-family="Georgia, serif" font-size="14" fill="#111">12</text>
        </svg>
      </div>
      <p><strong>Halle</strong> el área del segmento sombreado.</p>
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
