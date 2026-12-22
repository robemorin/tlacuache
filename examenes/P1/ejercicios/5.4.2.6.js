import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Integral definida con potencias fraccionarias",
    tipo: 1,
    puntos: 5,
    traza: "2022MAYAASL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

      <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> La expresión $\\dfrac{3\\sqrt{x} - 5}{\\sqrt{x}}$ se puede escribir como $3 - 5x^p$. <strong>Escriba</strong> el valor de $p$.</div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>A partir de lo anterior</strong>, <strong>halle</strong> el valor de $\\displaystyle\\int_{1}^{9} \\left(\\frac{3\\sqrt{x} - 5}{\\sqrt{x}}\\right)\\mathrm{d}x$.</div>
        <span class="puntos">[4]</span>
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
