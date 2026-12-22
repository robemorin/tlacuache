import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Cuadrilátero con teoremas del seno, coseno y área",
    tipo: 1,
    puntos: 14,
    traza: "2015NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en hojas aparte (cuadernillo de respuestas). Empiece una página nueva para cada respuesta.</p>

      <span class="traza-tag">2015NOVMSL02-TZ0-08</span>
      </div>

      <p>La siguiente figura muestra el cuadrilátero $\\text{ABCD}$.</p>

      <div class="figura-centrada">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="310" height="215" viewBox="0 0 310 215" aria-label="Cuadrilátero ABCD">
          <!-- Coordenadas: D(50, 25), C(215, 25), A(90, 105), B(265, 195) -->
          <polygon points="50,25 215,25 265,195 90,105" fill="none" stroke="#111" stroke-width="1.5"/>
          <line x1="90" y1="105" x2="215" y2="25" stroke="#111" stroke-width="1.4"/>
          <!-- Arco ángulo theta en A (DAC) -->
          <path d="M 79 83 A 24 24 0 0 1 110 92" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco ángulo 83° en C (ACB) -->
          <path d="M 196 37 A 23 23 0 0 0 221 47" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco ángulo 44° en B (ABC) -->
          <path d="M 242 183 A 25 25 0 0 1 258 171" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas vértices -->
          <text x="35" y="28" font-family="Georgia, serif" font-size="14">D</text>
          <text x="220" y="28" font-family="Georgia, serif" font-size="14">C</text>
          <text x="82" y="122" font-family="Georgia, serif" font-size="14">A</text>
          <text x="270" y="200" font-family="Georgia, serif" font-size="14">B</text>
          <!-- Etiquetas medidas -->
          <text x="58" y="76" font-family="Georgia, serif" font-size="13">6</text>
          <text x="164" y="164" font-family="Georgia, serif" font-size="13">15</text>
          <text x="90" y="96" font-family="Georgia, serif" font-style="italic" font-size="13">θ</text>
          <text x="200" y="54" font-family="Georgia, serif" font-size="12">83°</text>
          <text x="237" y="177" font-family="Georgia, serif" font-size="12">44°</text>
        </svg>
      </div>

      <p style="text-align:center;">
        $\\text{AD} = 6\\text{ cm}, \\quad \\text{AB} = 15\\text{ cm}, \\quad \\text{A}\\hat{\\text{B}}\\text{C} = 44^\\circ, \\quad \\text{A}\\hat{\\text{C}}\\text{B} = 83^\\circ \\quad \\text{y} \\quad \\text{D}\\hat{\\text{A}}\\text{C} = \\theta$
      </p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{AC}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el área del triángulo $\\text{ABC}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <p>El área del triángulo $\\text{ACD}$ es la mitad del área del triángulo $\\text{ABC}$.</p>

      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> los posibles valores de $\\theta$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) Sabiendo que $\\theta$ es obtuso, <strong>halle</strong> $\\text{CD}$.</div>
        <div class="inciso-puntos">[3]</div>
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
