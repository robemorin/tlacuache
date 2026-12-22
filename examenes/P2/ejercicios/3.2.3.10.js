import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno y del seno en triángulo ABC",
    tipo: 1,
    puntos: 6,
    traza: "2014MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra el triángulo $\\text{ABC}$.</p>
    <div class="figura">
      <div class="nota-diagrama">diagrama no dibujado a escala</div>
      <svg width="360" height="160" viewBox="0 0 360 160" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Triángulo ABC: B arriba, A abajo izquierda, C abajo derecha -->
        <polygon points="60,130 145,28 310,140" fill="none" stroke="#111" stroke-width="1.6"/>
        <!-- Arco ángulo B (100°) -->
        <path d="M 132,44 A 22,22 0 0 0 164,41" fill="none" stroke="#111" stroke-width="1.2"/>
        <!-- Etiquetas vértices -->
        <text x="45" y="135" font-family="Georgia, serif" font-size="14">A</text>
        <text x="140" y="20" font-family="Georgia, serif" font-size="14">B</text>
        <text x="318" y="146" font-family="Georgia, serif" font-size="14">C</text>
        <!-- Medidas -->
        <text x="86" y="74" font-family="Georgia, serif" font-size="13">6</text>
        <text x="234" y="78" font-family="Georgia, serif" font-size="13">10</text>
        <text x="136" y="54" font-family="Georgia, serif" font-size="12">100°</text>
      </svg>
    </div>
    <p style="text-align:center;">$\\text{AB} = 6\\text{ cm}$, $\\text{BC} = 10\\text{ cm}$ y $\\text{A}\\hat{\\text{B}}\\text{C} = 100^\\circ$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{AC}$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{B}\\hat{\\text{C}}\\text{A}$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Evidencia de elegir el teorema del coseno: $\\text{AC}^2 = \\text{AB}^2 + \\text{BC}^2 - 2(\\text{AB})(\\text{BC})\\cos(\\text{A}\\hat{\\text{B}}\\text{C})$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Sustitución correcta: $6^2 + 10^2 - 2(6)(10)\\cos 100^\\circ$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\text{AC} = 12.5234 \\dots \\implies \\text{AC} = 12.5\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Evidencia de elegir un enfoque válido (teorema del seno o del coseno)</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Sustitución correcta: $\\dfrac{\\sin(\\text{B}\\hat{\\text{C}}\\text{A})}{6} = \\dfrac{\\sin 100^\\circ}{12.5234\\dots}$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\text{B}\\hat{\\text{C}}\\text{A} = 28.1525\\dots \\implies \\text{B}\\hat{\\text{C}}\\text{A} = 28.2^\\circ$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
