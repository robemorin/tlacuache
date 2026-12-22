import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Gráfica y traslación de función exponencial",
    tipo: 1,
    puntos: 6,
    traza: "2015MAYMSL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\text{e}^{x+1} + 2$, para $-4 \\le x \\le 1$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) &nbsp; En la siguiente cuadrícula, <strong>dibuje aproximadamente</strong> el gráfico de $f$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="figura">
      <tlacuache-ejes width="360" height="330" x-min="-4" x-max="4" y-min="-1" y-max="10"
          x-step="1" y-step="1" x-label="x" y-label="y" grid="major">
      </tlacuache-ejes>
    </div>

    <div class="inciso">
      <div class="inciso-texto">(b) &nbsp; El gráfico de $f$ se traslada mediante el vector $\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ para obtener el gráfico de una función $g$. <strong>Halle</strong> una expresión para $g(x)$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Curva exponencial creciente y cóncava hacia arriba; extremo derecho en $(1, \\text{e}^2 + 2 \\approx 9.39)$; intersección con el eje $y$ en $(0, \\text{e} + 2 \\approx 4.72)$; asintótica a $y = 2$ (por encima de $y = 2$)</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $g(x) = f(x - 3) - 1 = \\text{e}^{(x-3)+1} + 2 - 1 \\Rightarrow g(x) = \\text{e}^{x-2} + 1$</span><span style="font-weight:700; white-space:nowrap;">(M1) A2 [Total: 6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
