import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.1. Antiderivadas de funciones de potencia",
    titulo: "Derivada e integral indefinida de función potencia",
    tipo: 1,
    puntos: 6,
    traza: "2013NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\sqrt[3]{x^4} - \\dfrac{1}{2}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\displaystyle \\int f(x)\\,\\text{d}x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" style="width:100%;"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Expresar $f(x) = x^{4/3} - \\dfrac{1}{2} \\implies f'(x) = \\dfrac{4}{3}x^{1/3} = \\dfrac{4}{3}\\sqrt[3]{x}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\displaystyle \\int f(x)\\,\\text{d}x = \\dfrac{x^{7/3}}{7/3} - \\dfrac{x}{2} + c = \\dfrac{3}{7}x^{7/3} - \\dfrac{x}{2} + c$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1A1A1 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
