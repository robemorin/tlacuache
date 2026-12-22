import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Sucesos independientes y diagrama de Venn",
    tipo: 1,
    puntos: 7,
    traza: "2014MAYMSL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sean $A$ y $B$ sucesos independientes, donde $\\text{P}(A) = 0.3$ y $\\text{P}(B) = 0.6$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{P}(A \\cap B)$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{P}(A \\cup B)$.</div>
      <div class="inciso-puntos">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c)</div>
    </div>
    <div class="subinciso">
      <div class="inciso-texto">(i) En el siguiente diagrama de Venn, <strong>sombree</strong> la región que representa $A \\cap B'$.</div>
    </div>

    <div class="figura">
      <svg width="280" height="145" viewBox="0 0 280 145" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <rect x="4" y="4" width="272" height="137" fill="none" stroke="#111" stroke-width="1.3"/>
        <circle cx="108" cy="76" r="50" fill="none" stroke="#111" stroke-width="1.4"/>
        <circle cx="172" cy="76" r="50" fill="none" stroke="#111" stroke-width="1.4"/>
        <text x="64" y="28" font-family="Georgia, serif" font-size="14" font-style="italic">A</text>
        <text x="206" y="28" font-family="Georgia, serif" font-size="14" font-style="italic">B</text>
      </svg>
    </div>

    <div class="subinciso">
      <div class="inciso-texto">(ii) <strong>Halle</strong> $\\text{P}(A \\cap B')$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Sustitución correcta: $0.3 \\times 0.6$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\text{P}(A \\cap B) = 0.18$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Sustitución correcta: $\\text{P}(A \\cup B) = 0.3 + 0.6 - 0.18$</span><span style="font-weight:700; white-space:nowrap;">(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\text{P}(A \\cup B) = 0.72$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [2]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) (i) Región de $A$ que queda fuera de $B$ (lúnula izquierda de $A$) correctamente sombreada</span><span style="font-weight:700; white-space:nowrap;">A1 N1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(ii) Enfoque apropiado: $0.3 - 0.18$ o $\\text{P}(A) \\times \\text{P}(B')$</span><span style="font-weight:700; white-space:nowrap;">(M1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\text{P}(A \\cap B') = 0.12$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
