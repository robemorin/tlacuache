import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.4. Área del triángulo",
    titulo: "Regla del coseno y área de triángulo en cuadrilátero",
    tipo: 1,
    puntos: 7,
    traza: "2019MAYMSL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> El siguiente diagrama muestra el cuadrilátero $\\text{ABCD}$.</p>
      <div class="nota-escala">el diagrama no está dibujado a escala</div>

      <div class="diagrama-box">
        <svg width="420" height="205" viewBox="0 0 420 205" aria-label="Cuadrilátero ABCD con diagonal BD">
          <!-- Vértices: A(45,115), B(235,180), C(365,115), D(290,25) -->
          <polygon points="45,115 235,180 365,115 290,25" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Diagonal BD -->
          <line x1="235" y1="180" x2="290" y2="25" stroke="#111" stroke-width="1.5"/>
          <!-- Arco ángulo theta en B entre BA y BD -->
          <path d="M 214,173 A 22,22 0 0 1 242,159" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="228" y="168" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">&#952;</text>
          <!-- Arco ángulo 78.2 en C entre CD y CB -->
          <path d="M 347,94 A 28,28 0 0 0 340,127" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="342" y="116" text-anchor="middle" font-family="Georgia, serif" font-size="12.5" fill="#111">78.2°</text>
          <!-- Etiquetas de vértices -->
          <text x="32" y="119" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="235" y="198" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="373" y="120" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="292" y="18" text-anchor="middle" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <!-- Longitudes -->
          <text x="128" y="164" font-family="Georgia, serif" font-size="13.5" fill="#111">6.73</text>
          <text x="310" y="162" font-family="Georgia, serif" font-size="13.5" fill="#111">4.83</text>
          <text x="336" y="68" font-family="Georgia, serif" font-size="13.5" fill="#111">3.80</text>
        </svg>
      </div>

      <p>$\\text{AB} = 6.73\\text{ cm}$, $\\text{BC} = 4.83\\text{ cm}$, $\\widehat{\\text{BCD}} = 78.2^\\circ$ y $\\text{CD} = 3.80\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <strong>Halle</strong> $\\text{BD}$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> El área del triángulo $\\text{ABD}$ es $18.5\\text{ cm}^2$. <strong>Halle</strong> los valores posibles de $\\theta$.</div>
        <span class="puntos">[4]</span>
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
