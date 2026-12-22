import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Rectas tangente y normal en un punto de una función",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAISL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La recta $L_1$ es tangente a la gráfica de una función $f(x)$ en el punto $\\text{P}(3, -1)$. La recta $L_2$ viene dada por la ecuación $y = -\\dfrac{1}{2}x - \\dfrac{5}{2}$ y es perpendicular a $L_1$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la pendiente de $L_1$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación de $L_1$ en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> $L_2$ no es la recta normal a $f(x)$ en el punto $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $m = 2$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $-1 = 2(3) + c \\Rightarrow y = 2x - 7$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Al sustituir $\\text{P}(3, -1)$ en $L_2$: $-\\dfrac{1}{2}(3) - \\dfrac{5}{2} = -4 \\ne -1$, por tanto $\\text{P}$ no pertenece a $L_2$ (o la normal en $\\text{P}$ es $y = -\\dfrac{1}{2}x + \\dfrac{1}{2}$). Así, $L_2$ no es la normal en $\\text{P}$.</span><span style="font-weight:700; white-space:nowrap;">(M1) R1 AG [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
