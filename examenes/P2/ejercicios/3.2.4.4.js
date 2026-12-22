import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.4. Área del triángulo",
    titulo: "Área del triángulo con ángulo obtuso y regla del coseno",
    tipo: 1,
    puntos: 7,
    traza: "2010NOVMSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra el triángulo $\\text{ABC}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <span class="nota-escala">la figura no está dibujada a escala</span>
        <svg width="320" height="150" viewBox="0 0 320 150" xmlns="http://www.w3.org/2000/svg">
          <!-- Triángulo obtusángulo en C: A(40,120), C(125,120), B(265,25) -->
          <polygon points="40,120 125,120 265,25" fill="none" stroke="#111" stroke-width="1.6"/>
          <text x="26" y="132" font-family="Georgia, serif" font-size="14">A</text>
          <text x="122" y="138" font-family="Georgia, serif" font-size="14">C</text>
          <text x="270" y="28" font-family="Georgia, serif" font-size="14">B</text>
          <text x="78" y="136" font-family="Georgia, serif" font-size="13">5</text>
          <text x="200" y="88" font-family="Georgia, serif" font-size="13">13.6</text>
        </svg>
      </div>

      <p>El ángulo en $\\text{C}$ es obtuso, $\\text{AC} = 5\\text{ cm}$, $\\text{BC} = 13.6\\text{ cm}$ y el área es igual a $20\\text{ cm}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{A}\\widehat{\\text{C}}\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{AB}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
