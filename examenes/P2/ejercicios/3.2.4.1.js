import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.4. Área del triángulo",
    titulo: "Área del triángulo y regla del coseno con ángulo obtuso",
    tipo: 1,
    puntos: 7,
    traza: "2014MAYMSL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el triángulo $\\text{ABC}$, $\\text{AB} = 6\\text{ cm}$ y $\\text{AC} = 8\\text{ cm}$. El área del triángulo es igual a $16\\text{ cm}^2$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> los dos posibles valores de $\\hat{A}$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) Sabiendo que $\\hat{A}$ es obtuso, <strong>halle</strong> $\\text{BC}$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Sustitución correcta en la fórmula de área: $\\frac{1}{2}(6)(8)\\sin A = 16 \\implies \\sin A = \\frac{2}{3}$</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$A = 0.730\\text{ rad};\\; 2.41\\text{ rad}$ (aceptar en grados: $41.8^\\circ;\\; 138^\\circ$)</span><span style="font-weight:700; white-space:nowrap;">A1A1 N3 [4]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Evidencia de elegir el teorema del coseno: $\\text{BC}^2 = 6^2 + 8^2 - 2(6)(8)\\cos(2.41186\\dots)$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\text{BC} = 13.09786\\dots \\implies \\text{BC} = 13.1\\text{ cm}$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
