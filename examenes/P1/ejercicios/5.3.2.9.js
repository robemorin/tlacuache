import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de área de rectángulo bajo parábola",
    tipo: 1,
    puntos: 7,
    traza: "2017NOVMSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> 
        Sea $f(x) = 15 - x^2$, para $x \\in \\mathbb{R}$. La siguiente figura muestra una parte del gráfico de $f$ y el rectángulo $\\text{OABC}$, donde $\\text{A}$ está situado en el eje $x$ negativo, $\\text{B}$ pertenece al gráfico de $f$, y $\\text{C}$ está situado en el eje $y$.
      </p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="300" height="230" viewBox="0 0 300 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Axes: origin at (150, 195) -->
          <line x1="25" y1="195" x2="275" y2="195" stroke="#111" stroke-width="1.3" />
          <polyline points="269,191 276,195 269,199" fill="none" stroke="#111" stroke-width="1.3" />
          <line x1="150" y1="220" x2="150" y2="16" stroke="#111" stroke-width="1.3" />
          <polyline points="146,22 150,15 154,22" fill="none" stroke="#111" stroke-width="1.3" />
          <!-- Shaded rectangle OABC -->
          <rect x="104" y="70" width="46" height="125" fill="#94a3b8" stroke="#111" stroke-width="1.2" />
          <!-- Parabola y = 15 - x^2 scaled: vertex (150, 32), passes through (104, 70) and (54, 195) and (246, 195) -->
          <path d="M 48 215 Q 150 -150, 252 215" fill="none" stroke="#111" stroke-width="1.6" />
          <!-- Labels -->
          <text x="278" y="200" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">x</text>
          <text x="137" y="20" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">y</text>
          <text x="198" y="65" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">f</text>
          <text x="92" y="210" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="155" y="210" font-family="Georgia, serif" font-size="14" fill="#111">O</text>
          <text x="90" y="72" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="156" y="72" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
        </svg>
      </div>
      <p><strong>Halle</strong> la coordenada $x$ de $\\text{A}$ que hace que el área de $\\text{OABC}$ sea máxima.</p>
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
