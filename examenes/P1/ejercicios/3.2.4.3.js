import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.4. Área del triángulo",
    titulo: "Área de triángulo usando coseno y relación pitagórica",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAASL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>${i}.</strong> En el siguiente triángulo $\\text{ABC}$, $\\text{AB} = \\sqrt{15}\\,\\text{cm}$, $\\text{AC} = 16\\,\\text{cm}$ y $\\cos\\text{B}\\widehat{\\text{A}}\\text{C} = \\dfrac{1}{4}$.</p>

    <div class="diagrama-centro">
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <svg width="320" height="125" viewBox="0 0 320 125" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
        <polygon points="65,98 112,24 275,98" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Arco en ángulo A -->
        <path d="M 88,98 A 23,23 0 0 0 77,79" fill="none" stroke="#111" stroke-width="1.1"/>
        <!-- Vértices -->
        <text x="53" y="103" font-weight="bold">A</text>
        <text x="112" y="16" text-anchor="middle" font-weight="bold">B</text>
        <text x="284" y="103" font-weight="bold">C</text>
        <!-- Longitudes -->
        <text x="72" y="57" text-anchor="end">√15 cm</text>
        <text x="170" y="117" text-anchor="middle">16 cm</text>
      </svg>
    </div>

    <p><strong>Halle</strong> el área del triángulo $\\text{ABC}$.</p>

    <div class="respuesta-box">
      <tlacuache-renglon n="12" color="gray" alto="26"></tlacuache-renglon>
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
