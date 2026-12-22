import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Área de segmento circular y ecuación con calculadora",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYMSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>
      <p><strong>${i}.</strong> El diagrama muestra un círculo de centro $\\text{O}$ y radio $4\\text{ cm}$. Los puntos $\\text{A}$ y $\\text{B}$ pertenecen a la circunferencia del círculo y $\\text{A}\\widehat{\\text{O}}\\text{B} = \\theta$, donde $0 \\le \\theta \\le \\pi$.</p>

      <div class="no-escala">diagrama no dibujado a escala</div>
      <div class="figura-box">
        <svg width="260" height="210" viewBox="0 0 260 210" xmlns="http://www.w3.org/2000/svg">
          <!-- Círculo centro (130,105), radio 80 -->
          <!-- A y B simétricos abajo: ángulo 150° y 30° en coords SVG (y hacia abajo) -->
          <!-- xA = 130 - 80*cos(30°) = 60.72, yA = 105 + 80*sin(30°) = 145 -->
          <!-- xB = 130 + 80*cos(30°) = 199.28, yB = 145 -->
          <path d="M 60.72 145 A 80 80 0 0 0 199.28 145 Z" fill="#b0b0b0" stroke="none"/>
          <circle cx="130" cy="105" r="80" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="130" y1="105" x2="60.72" y2="145" stroke="#111" stroke-width="1.5"/>
          <line x1="130" y1="105" x2="199.28" y2="145" stroke="#111" stroke-width="1.5"/>
          <line x1="60.72" y1="145" x2="199.28" y2="145" stroke="#111" stroke-width="1.5"/>
          <!-- Arco del ángulo theta -->
          <path d="M 110.95 116 A 22 22 0 0 0 149.05 116" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="130" y="96" text-anchor="middle" font-family="Georgia, serif" font-size="15">O</text>
          <text x="130" y="122" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14">θ</text>
          <text x="86" y="121" text-anchor="middle" font-family="Georgia, serif" font-size="14">4</text>
          <text x="48" y="154" text-anchor="middle" font-family="Georgia, serif" font-size="15">A</text>
          <text x="212" y="154" text-anchor="middle" font-family="Georgia, serif" font-size="15">B</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el área de la región sombreada, en función de $\\theta$.</div>
        <div class="apartado-pts">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) El área de la región sombreada es $12\\text{ cm}^2$. <strong>Halle</strong> el valor de $\\theta$.</div>
        <div class="apartado-pts">[3]</div>
      </div>

      <div class="respuesta-box">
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
