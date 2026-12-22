import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Resolución de triángulo mediante regla del seno y coseno",
    tipo: 1,
    puntos: 6,
    traza: "2022NOVAASL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> La siguiente figura muestra el triángulo $\\text{ABC}$, donde $\\text{AC} = 24$, $\\text{BC} = 17$ y $\\text{A}\\hat{\\text{B}}\\text{C} = 113^\\circ$.</p>

      <div class="figura-box">
        <div class="figura-nota">la figura no está dibujada a escala</div>
        <svg width="380" height="175" viewBox="0 0 380 175" xmlns="http://www.w3.org/2000/svg" aria-label="Triángulo ABC">
          <!-- Triángulo ABC -->
          <polygon points="45,145 145,35 335,145" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Arco ángulo B (113°) -->
          <path d="M 127,55 A 26,26 0 0 0 168,48" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas vértices -->
          <text x="30" y="150" font-family="Georgia, serif" font-size="14">A</text>
          <text x="140" y="25" font-family="Georgia, serif" font-size="14">B</text>
          <text x="342" y="150" font-family="Georgia, serif" font-size="14">C</text>
          <!-- Etiquetas medidas -->
          <text x="135" y="74" font-family="Georgia, serif" font-size="13">113°</text>
          <text x="246" y="82" font-family="Georgia, serif" font-size="13">17</text>
          <text x="182" y="164" font-family="Georgia, serif" font-size="13">24</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> $\\text{B}\\hat{\\text{A}}\\text{C}$.</div>
        <div class="puntos">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> $\\text{AB}$.</div>
        <div class="puntos">[3]</div>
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
