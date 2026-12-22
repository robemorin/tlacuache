import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Cálculo de lado en triángulo mediante regla del seno",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> La siguiente figura muestra el triángulo $\\text{PQR}$.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="240" height="230" viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Q=(150, 25), R=(150, 205), P=(75, 130) -->
          <polygon points="150,25 150,205 75,130" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Arco en Q (30°) -->
          <path d="M 134 47 A 28 28 0 0 0 150 53" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco en R (45°) -->
          <path d="M 150 177 A 28 28 0 0 0 130 185" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="150" y="18">Q</text>
          <text x="150" y="222">R</text>
          <text x="60" y="135">P</text>
          <text x="95" y="75">13</text>
          <text x="131" y="65" font-size="11">30°</text>
          <text x="129" y="172" font-size="11">45°</text>
        </svg>
      </div>
      <p style="text-align:center;">$\\text{P}\\hat{\\text{Q}}\\text{R} = 30^\\circ$, $\\text{Q}\\hat{\\text{R}}\\text{P} = 45^\\circ$ y $\\text{PQ} = 13\\text{ cm}$.</p>
      <div class="inciso">
        <div class="inciso-texto"><strong>Halle</strong> $\\text{PR}$.</div>
        <div class="inciso-puntos">[6]</div>
      </div>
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
