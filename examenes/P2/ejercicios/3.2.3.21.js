import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del coseno y del seno, y área de sector circular",
    tipo: 1,
    puntos: 15,
    traza: "2012MAYMSL02-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra un triángulo $\\text{ABC}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">La figura no está dibujada a escala</div>
        <svg width="320" height="190" viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Triángulo ABC: A=(45,165), B=(265,148), C=(232,25) -->
          <polygon points="45,165 265,148 232,25" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Arco ángulo CAB = 0.7 rad -->
          <path d="M 85 162 A 40 40 0 0 0 77 141" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="58" y="156" font-family="Georgia, serif" font-size="13" fill="#111">0.7</text>
          <!-- Vértices -->
          <text x="28" y="172" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="272" y="154" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="228" y="18" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <!-- Lados -->
          <text x="115" y="88" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">5p</text>
          <text x="148" y="174" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">4p</text>
          <text x="256" y="92" font-family="Georgia, serif" font-size="14" fill="#111">6</text>
        </svg>
      </div>

      <p>$\\text{BC} = 6$, $\\text{C}\\widehat{\\text{A}}\\text{B} = 0.7\\text{ radianes}$, $\\text{AB} = 4p$, $\\text{AC} = 5p$, donde $p > 0$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp;(i) &nbsp;<strong>Muestre que</strong> $p^2(41 - 40\\cos 0.7) = 36$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp;<strong>Halle</strong> $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Considere la circunferencia con centro en $\\text{B}$ que pasa por el punto $\\text{C}$. La circunferencia corta a la recta $\\text{CA}$ en $\\text{D}$, y $\\text{A}\\widehat{\\text{D}}\\text{B}$ es obtuso. Parte de la circunferencia se muestra en el siguiente diagrama.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="190" viewBox="0 0 320 190" xmlns="http://www.w3.org/2000/svg">
          <!-- B=(265,148), C=(232,25), R = sqrt(33^2 + 123^2) = 127.35 -->
          <!-- Punto D sobre AC a distancia 127.35 de B: D=(138, 134) aprox -->
          <!-- Segmento circular sombreado entre C=(232,25) y D=(138,134) con arco de radio 127.35 -->
          <path d="M 232 25 A 127.35 127.35 0 0 0 138 134 L 232 25 Z" fill="#c8ccd0" stroke="#111" stroke-width="1.3"/>
          <!-- Triángulo ABC y segmento BD -->
          <polygon points="45,165 265,148 232,25" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="265" y1="148" x2="138" y2="134" stroke="#111" stroke-width="1.5"/>
          <!-- Arco ángulo A -->
          <path d="M 85 162 A 40 40 0 0 0 77 141" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="58" y="156" font-family="Georgia, serif" font-size="13" fill="#111">0.7</text>
          <!-- Etiquetas -->
          <text x="28" y="172" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="272" y="154" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="228" y="18" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="122" y="132" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <text x="256" y="92" font-family="Georgia, serif" font-size="14" fill="#111">6</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Escriba</strong> la longitud de $\\text{BD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp;<strong>Halle</strong> $\\text{A}\\widehat{\\text{D}}\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp;(i) &nbsp;<strong>Muestre que</strong> $\\text{C}\\widehat{\\text{B}}\\text{D} = 1.29\\text{ radianes}$, redondeado a $2$ cifras decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp;<strong>A partir de lo anterior, halle</strong> el área de la región sombreada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
