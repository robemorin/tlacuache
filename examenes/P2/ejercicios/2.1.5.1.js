import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Composición de función lineal con cúbica y ecuación",
    tipo: 1,
    puntos: 5,
    traza: "2014NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sean $f(x) = 2x + 3$ y $g(x) = x^3$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $(f \\circ g)(x)$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Resuelva</strong> la ecuación $(f \\circ g)(x) = 0$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $(f \\circ g)(x) = 2x^3 + 3$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $2x^3 = -3 \\implies x^3 = -\\frac{3}{2}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$x = \\sqrt[3]{-\\frac{3}{2}}$ (exacto) o $x = -1.14$</span><span style="font-weight:700; white-space:nowrap;">A1 N3 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
