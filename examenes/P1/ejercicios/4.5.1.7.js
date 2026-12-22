import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución de variable aleatoria discreta y valor esperado",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una variable aleatoria discreta $X$ tiene la siguiente distribución de probabilidad.</p>

    <table class="tabla-ib">
      <tr>
        <th>$x$</th>
        <td>0</td>
        <td>1</td>
        <td>2</td>
        <td>3</td>
      </tr>
      <tr>
        <th>$\\text{P}(X = x)$</th>
        <td>$\\dfrac{3}{10}$</td>
        <td>$\\dfrac{4}{10}$</td>
        <td>$\\dfrac{2}{10}$</td>
        <td>$p$</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $p$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{E}(X)$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\frac{3}{10} + \\frac{4}{10} + \\frac{2}{10} + p = 1 \\implies p = \\frac{1}{10}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1) A1 N3 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{E}(X) = 0\\left(\\frac{3}{10}\\right) + 1\\left(\\frac{4}{10}\\right) + 2\\left(\\frac{2}{10}\\right) + 3\\left(\\frac{1}{10}\\right) = \\frac{11}{10}$ (o $1.1$)</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1) A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
