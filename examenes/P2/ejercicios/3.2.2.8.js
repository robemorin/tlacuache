import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno y área en triángulo ABC",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra el triángulo $\\text{ABC}$.</p>
    <div class="nota-diagrama">diagrama no dibujado a escala</div>

    <div class="figura">
      <svg width="360" height="175" viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg">
        <!-- A(45,90), B(235,28), C(315,155) -->
        <polygon points="45,90 235,28 315,155" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Arco en A (35°) -->
        <path d="M 85 77 A 42 42 0 0 1 85 100" fill="none" stroke="#111" stroke-width="1"/>
        <text x="64" y="94" font-family="Georgia, serif" font-size="13">35°</text>
        <!-- Arco en B (80°) -->
        <path d="M 207 37 A 30 30 0 0 0 250 53" fill="none" stroke="#111" stroke-width="1"/>
        <text x="218" y="48" font-family="Georgia, serif" font-size="13">80°</text>
        <!-- Etiquetas -->
        <text x="28" y="95" font-family="Georgia, serif" font-size="14">A</text>
        <text x="232" y="20" font-family="Georgia, serif" font-size="14">B</text>
        <text x="320" y="162" font-family="Georgia, serif" font-size="14">C</text>
        <text x="284" y="88" font-family="Georgia, serif" font-size="13">10</text>
      </svg>
    </div>

    <p style="text-align:center;">$\\text{BC} = 10\\text{ cm}$, $\\text{A}\\widehat{\\text{B}}\\text{C} = 80^\\circ$ y $\\text{B}\\widehat{\\text{A}}\\text{C} = 35^\\circ$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; <strong>Halle</strong> $\\text{AC}$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; <strong>Halle</strong> el área del triángulo $\\text{ABC}$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Teorema del seno: $\\frac{\\text{AC}}{\\sin 80^\\circ} = \\frac{10}{\\sin 35^\\circ} \\Rightarrow \\text{AC} = 17.1695 \\Rightarrow 17.2\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{A}\\widehat{\\text{C}}\\text{B} = 65^\\circ$; $\\text{Área} = \\frac{1}{2} \\times 10 \\times 17.1695 \\times \\sin 65^\\circ = 77.8047 \\Rightarrow 77.8\\text{ cm}^2$</span><span style="font-weight:700; white-space:nowrap;">(A1) (A1) A1 [Total: 6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
