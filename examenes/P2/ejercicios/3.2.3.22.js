import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del coseno y seno y áreas en circunferencia",
    tipo: 1,
    puntos: 14,
    traza: "2013MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El diagrama muestra una circunferencia de radio $8$ metros. Los puntos $\\text{A}$, $\\text{B}$, $\\text{C}$ y $\\text{D}$ están sobre la circunferencia.</p>
      <div class="figura">
        <svg width="260" height="250" viewBox="0 0 260 250">
          <!-- Círculo centro (130,125), radio 95 -->
          <circle cx="130" cy="125" r="95" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <!-- Puntos aproximados: A(48,173), B(83,43), C(224,113), D(135,220) -->
          <polygon points="48,173 83,43 224,113 135,220" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <!-- Diagonal AC -->
          <line x1="48" y1="173" x2="224" y2="113" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas vértices -->
          <text x="34" y="180" font-family="Georgia, serif" font-size="13">A</text>
          <text x="75" y="34" font-family="Georgia, serif" font-size="13">B</text>
          <text x="230" y="116" font-family="Georgia, serif" font-size="13">C</text>
          <text x="131" y="236" font-family="Georgia, serif" font-size="13">D</text>
          <!-- Medidas -->
          <text x="152" y="73" font-family="Georgia, serif" font-size="12">14</text>
          <text x="180" y="176" font-family="Georgia, serif" font-size="12">11.5</text>
          <text x="82" y="205" font-family="Georgia, serif" font-size="12">8</text>
          <!-- Ángulos -->
          <text x="124" y="210" font-family="Georgia, serif" font-size="11">104°</text>
          <text x="200" y="116" font-family="Georgia, serif" font-size="11">73°</text>
        </svg>
      </div>
      <p style="text-align:center;">$\\text{BC} = 14\\text{ m}$, $\\text{CD} = 11.5\\text{ m}$, $\\text{AD} = 8\\text{ m}$, $\\text{A}\\hat{\\text{D}}\\text{C} = 104^\\circ$ y $\\text{B}\\hat{\\text{C}}\\text{D} = 73^\\circ$.</p>
      <div class="parte">
        <div class="parte-texto">(a) <strong>Halle</strong> $\\text{AC}$.</div>
        <div class="parte-puntos">[3]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(b)
          <div class="subparte">(i) <strong>Halle</strong> $\\text{A}\\hat{\\text{C}}\\text{D}$.</div>
          <div class="subparte">(ii) <strong>A partir de lo anterior, halle</strong> $\\text{A}\\hat{\\text{C}}\\text{B}$.</div>
        </div>
        <div class="parte-puntos">[5]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(c) <strong>Halle</strong> el área del triángulo $\\text{ADC}$.</div>
        <div class="parte-puntos">[2]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(d) <strong>A partir de lo anterior o de otro modo, halle</strong> el área total de las regiones sombreadas.</div>
        <div class="parte-puntos">[4]</div>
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
