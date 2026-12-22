import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética de figuras y suma de términos",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ1-04</span>
      </div>

      <p><strong>${i}.</strong> Considere la siguiente sucesión de figuras.</p>

      <div class="figura-centrada">
        <svg width="520" height="105" viewBox="0 0 520 105" aria-label="Sucesión de figuras 1, 2 y 3">
          <!-- Figura 1: 1 cuadrado con diagonal -->
          <rect x="20" y="12" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="20" y1="72" x2="80" y2="12" stroke="#111" stroke-width="1.3"/>
          <text x="50" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Figura 1</text>

          <!-- Figura 2: 2 cuadrados con diagonales -->
          <rect x="115" y="12" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="115" y1="72" x2="175" y2="12" stroke="#111" stroke-width="1.3"/>
          <rect x="175" y="12" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="175" y1="72" x2="235" y2="12" stroke="#111" stroke-width="1.3"/>
          <text x="175" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Figura 2</text>

          <!-- Figura 3: 3 cuadrados con diagonales -->
          <rect x="275" y="12" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="275" y1="72" x2="335" y2="12" stroke="#111" stroke-width="1.3"/>
          <rect x="335" y="12" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="335" y1="72" x2="395" y2="12" stroke="#111" stroke-width="1.3"/>
          <rect x="395" y="12" width="60" height="60" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="395" y1="72" x2="455" y2="12" stroke="#111" stroke-width="1.3"/>
          <text x="365" y="92" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Figura 3</text>
        </svg>
      </div>

      <p>La Figura 1 contiene $5$ segmentos de recta.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) Sabiendo que la Figura $n$ contiene $801$ segmentos de recta, <strong>muestre que</strong> $n = 200$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el número total de segmentos de recta en las primeras $200$ figuras.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
