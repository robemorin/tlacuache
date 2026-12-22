import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Probabilidad de sucesos excluyentes e independientes",
    tipo: 1,
    puntos: 6,
    traza: "2013NOVMSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sean $A$ y $B$ dos sucesos tales que $\\text{P}(A) = 0.2$ y $\\text{P}(A \\cup B) = 0.5$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Sabiendo que $A$ y $B$ son mutuamente excluyentes, <strong>halle</strong> $\\text{P}(B)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que $A$ y $B$ son independientes, <strong>halle</strong> $\\text{P}(B)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" style="width:100%;"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Mutuamente excluyentes $\\implies \\text{P}(A \\cap B) = 0 \\implies 0.5 = 0.2 + \\text{P}(B) \\implies \\text{P}(B) = 0.3$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Independientes $\\implies \\text{P}(A \\cap B) = 0.2\\,\\text{P}(B)$. Luego $0.5 = 0.2 + \\text{P}(B) - 0.2\\,\\text{P}(B) \\implies 0.8\\,\\text{P}(B) = 0.3 \\implies \\text{P}(B) = \\dfrac{3}{8} = 0.375$</span><span style="font-weight:700; white-space:nowrap;">A1 (M1) (A1) A1 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
