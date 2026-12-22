import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Teorema del coseno y perímetro con semicírculo",
    tipo: 1,
    puntos: 7,
    traza: "2017NOVMSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> La siguiente figura muestra el triángulo $\\text{ABC}$, siendo $\\text{AB} = 3\\text{ cm}$, $\\text{BC} = 8\\text{ cm}$, y $\\text{A}\\widehat{\\text{B}}\\text{C} = \\dfrac{\\pi}{3}$.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="280" height="120" viewBox="0 0 280 120" xmlns="http://www.w3.org/2000/svg">
          <polygon points="40,100 85,22 250,100" fill="none" stroke="#111" stroke-width="1.4" />
          <path d="M 64 100 A 24 24 0 0 0 52 79" fill="none" stroke="#111" stroke-width="1.1" />
          <text x="80" y="16" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="25" y="105" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="256" y="105" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="51" y="58" font-family="Georgia, serif" font-size="13" fill="#111">3</text>
          <text x="142" y="116" font-family="Georgia, serif" font-size="13" fill="#111">8</text>
          <text x="53" y="95" font-family="Georgia, serif" font-size="12" fill="#111">π/3</text>
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Muestre que</strong> $\\text{AC} = 7\\text{ cm}$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;En el diagrama que aparece a continuación, la figura se ha formado añadiendo al triángulo un semicírculo de diámetro $[\\text{AC}]$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="280" height="165" viewBox="0 0 280 165" xmlns="http://www.w3.org/2000/svg">
          <!-- B(40,145), A(85,67), C(250,145). Midpoint AC = (167.5, 106), r = 91.2 -->
          <line x1="40" y1="145" x2="85" y2="67" stroke="#111" stroke-width="1.4" />
          <line x1="40" y1="145" x2="250" y2="145" stroke="#111" stroke-width="1.4" />
          <path d="M 85 67 A 91.2 91.2 0 1 1 250 145" fill="none" stroke="#111" stroke-width="1.4" />
          <path d="M 64 145 A 24 24 0 0 0 52 124" fill="none" stroke="#111" stroke-width="1.1" />
          <circle cx="85" cy="67" r="2.2" fill="#111" />
          <circle cx="250" cy="145" r="2.2" fill="#111" />
          <text x="69" y="65" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="25" y="150" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="256" y="150" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="51" y="103" font-family="Georgia, serif" font-size="13" fill="#111">3</text>
          <text x="142" y="160" font-family="Georgia, serif" font-size="13" fill="#111">8</text>
          <text x="53" y="140" font-family="Georgia, serif" font-size="12" fill="#111">π/3</text>
        </svg>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto"><strong>Halle</strong> el perímetro exacto de esta figura.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 4)</div>
        <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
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
