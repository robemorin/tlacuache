import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Evaluación de función inversa y función compuesta",
    tipo: 1,
    puntos: 6,
    traza: "2013MAYMSL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\sqrt{x - 5}$, para $x \\ge 5$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $f^{-1}(2)$.</div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sea $g$ una función tal que $g^{-1}$ existe para todos los números reales. Sabiendo que $g(30) = 3$, <strong>halle</strong> $(f \\circ g^{-1})(3)$.</div>
        <span class="puntaje">[3]</span>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" style="width:100%; display:block;"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $2 = \\sqrt{x - 5} \\implies 4 = x - 5 \\implies f^{-1}(2) = 9$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $g(30) = 3 \\implies g^{-1}(3) = 30$, luego $(f \\circ g^{-1})(3) = f(30) = \\sqrt{30 - 5} = \\sqrt{25} = 5$ (no aceptar $\\pm 5$)</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) A1 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
