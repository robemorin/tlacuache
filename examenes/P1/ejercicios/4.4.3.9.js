import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Probabilidad sin reposición, valor esperado y condicionada",
    tipo: 1,
    puntos: 16,
    traza: "2013MAYMSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La urna A contiene tres canicas rojas y cinco canicas verdes. Se extraen dos canicas de la urna, una tras otra, sin reposición.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que
          <div class="subapartado">(i) ninguna de las canicas sea verde;</div>
          <div class="subapartado">(ii) exactamente una canica sea verde.</div>
        </div>
        <span class="puntaje">[5]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número esperado de canicas verdes extraídas de la urna.</div>
        <span class="puntaje">[3]</span>
      </div>
      <p>La urna B contiene seis canicas rojas y dos canicas verdes. Se lanza un dado cúbico equilibrado de seis caras. Si el resultado es $1$ o $2$, se extrae una canica de la urna A. En caso contrario, se extrae una canica de la urna B.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c)
          <div class="subapartado">(i) <strong>Escriba</strong> la probabilidad de que la canica se extraiga de la urna B.</div>
          <div class="subapartado">(ii) Sabiendo que la canica se extrajo de la urna B, <strong>escriba</strong> la probabilidad de que sea roja.</div>
        </div>
        <span class="puntaje">[2]</span>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Sabiendo que la canica es roja, <strong>halle</strong> la probabilidad de que se haya extraído de la urna A.</div>
        <span class="puntaje">[6]</span>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $\\text{P}(\\text{ninguna verde}) = \\dfrac{3}{8} \\times \\dfrac{2}{7} = \\dfrac{6}{56} = \\dfrac{3}{28}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $\\text{P}(\\text{exactamente una verde}) = \\dfrac{5}{8} \\times \\dfrac{3}{7} + \\dfrac{3}{8} \\times \\dfrac{5}{7} = \\dfrac{30}{56} = \\dfrac{15}{28}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1) A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{P}(\\text{ambas verdes}) = \\dfrac{5}{8} \\times \\dfrac{4}{7} = \\dfrac{20}{56}$. $\\text{E}(X) = 0 \\times \\dfrac{6}{56} + 1 \\times \\dfrac{30}{56} + 2 \\times \\dfrac{20}{56} = \\dfrac{70}{56} = \\dfrac{5}{4}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(i) $\\text{P}(\\text{urna B}) = \\dfrac{4}{6} = \\dfrac{2}{3}$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c)(ii) $\\text{P}(\\text{roja} \\mid \\text{urna B}) = \\dfrac{6}{8} = \\dfrac{3}{4}$</span><span style="font-weight:700; white-space:nowrap;">A1 [1]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $\\text{P}(\\text{roja}) = \\dfrac{1}{3} \\times \\dfrac{3}{8} + \\dfrac{2}{3} \\times \\dfrac{6}{8} = \\dfrac{1}{8} + \\dfrac{1}{2} = \\dfrac{5}{8}$. Luego $\\text{P}(\\text{urna A} \\mid \\text{roja}) = \\dfrac{1/8}{5/8} = \\dfrac{1}{5}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1)(M1)(A1) A1 A1 [6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
