import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Inversa de función logarítmica y composición con exponencial",
    tipo: 1,
    puntos: 7,
    traza: "2008MAYMSL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\ln(x + 5) + \\ln 2$, para $x > -5$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $f^{-1}(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>Sea $g(x) = \\text{e}^x$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $(g \\circ f)(x)$, expresando su respuesta en la forma $ax + b$, donde $a, b \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) <em>Método 1:</em> $y = \\ln(2(x+5)) = \\ln(2x+10)$; intercambiando $x$ e $y$: $x = \\ln(2y+10) \\Rightarrow \\text{e}^x = 2y+10 \\Rightarrow f^{-1}(x) = \\dfrac{\\text{e}^x - 10}{2}$.<br><em>Método 2:</em> $y - \\ln 2 = \\ln(x+5) \\Rightarrow \\text{e}^{y-\\ln 2} = x+5 \\Rightarrow f^{-1}(x) = \\text{e}^{x-\\ln 2} - 5$.</span><span style="font-weight:700; white-space:nowrap;">(A1) (M1) (A1) A1 N2 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $(g \\circ f)(x) = g(\\ln(x+5) + \\ln 2) = \\text{e}^{\\ln(2(x+5))} = 2(x+5) = 2x + 10$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
