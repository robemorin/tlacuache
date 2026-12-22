import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Discriminante de ecuación cuadrática con raíces distintas",
    tipo: 1,
    puntos: 6,
    traza: "2012NOVMSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">La ecuación $x^2 - 3x + k^2 = 4$ tiene dos raíces reales distintas. <strong>Halle</strong> los posibles valores de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="14"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$x^2 - 3x + k^2 - 4 = 0$. Discriminante $\\Delta > 0$: $(-3)^2 - 4(1)(k^2 - 4) > 0 \\implies 25 - 4k^2 > 0 \\implies k^2 < \\dfrac{25}{4} \\implies -\\dfrac{5}{2} < k < \\dfrac{5}{2}$ (o $-2.5 < k < 2.5$)</span><span style="font-weight:700; white-space:nowrap;">A1 (M1) R1 A1 (A1) A1 [6]</span></div>
      </div>

      <div class="ms-seccion">SECCIÓN B
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
