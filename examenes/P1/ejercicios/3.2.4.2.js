import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.4. Área del triángulo",
    titulo: "Regla del coseno y área exacta de triángulo",
    tipo: 1,
    puntos: 7,
    traza: "2021MAYAASL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> La siguiente figura muestra el triángulo $\\text{ABC}$, donde $\\text{AB} = 10$, $\\text{BC} = x$ y $\\text{AC} = 2x$.</p>

      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="310" height="150" viewBox="0 0 310 150" xmlns="http://www.w3.org/2000/svg">
          <polygon points="55,30 220,30 260,125" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="38" y="34" font-family="Georgia, serif" font-size="14">A</text>
          <text x="226" y="34" font-family="Georgia, serif" font-size="14">B</text>
          <text x="264" y="134" font-family="Georgia, serif" font-size="14">C</text>
          <text x="132" y="23" font-family="Georgia, serif" font-size="14">10</text>
          <text x="247" y="80" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <text x="132" y="96" font-family="Georgia, serif" font-size="14">2<tspan font-style="italic">x</tspan></text>
        </svg>
      </div>

      <p>Sabiendo que $\\cos \\hat{\\text{C}} = \\dfrac{3}{4}$, <strong>halle</strong> el área del triángulo.</p>
      <p><strong>Dé</strong> la respuesta en la forma $\\dfrac{p\\sqrt{q}}{2}$, donde $p, q \\in \\mathbb{Z}^+$.</p>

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
