import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Probabilidad condicionada y distribución binomial",
    tipo: 1,
    puntos: 14,
    traza: "2013NOVMSL02-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Samantha va al colegio cinco días por semana. Cuando llueve, la probabilidad de que Samantha vaya en autobús al colegio es igual a $0.5$. Cuando no llueve, la probabilidad de que Samantha vaya en autobús al colegio es igual a $0.3$. En un día cualquiera, la probabilidad de que llueva es igual a $0.2$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que, en un día escolar elegido al azar, Samantha vaya al colegio en autobús.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que el lunes Samantha fue al colegio en autobús, <strong>halle</strong> la probabilidad de que estuviera lloviendo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que, durante una semana escolar elegida al azar, Samantha vaya en autobús al colegio exactamente tres días.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Tras $n$ días de colegio, la probabilidad de que Samantha haya ido al colegio en autobús al menos un día es mayor que $0.95$. <strong>Halle</strong> el menor valor de $n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\text{P}(\\text{autobús}) = 0.2 \\times 0.5 + 0.8 \\times 0.3 = 0.1 + 0.24 = 0.34$</span><span style="font-weight:700; white-space:nowrap;">(M1) (A1) (A1) A1 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $\\text{P}(\\text{lluvia} \\mid \\text{autobús}) = \\dfrac{0.2 \\times 0.5}{0.34} = \\dfrac{5}{17} \\approx 0.294$</span><span style="font-weight:700; white-space:nowrap;">(R1) A1 A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) $X \\sim \\text{B}(5, 0.34) \\implies \\text{P}(X = 3) = \\binom{5}{3}(0.34)^3(0.66)^2 = 0.171$</span><span style="font-weight:700; white-space:nowrap;">(R1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $1 - \\text{P}(\\text{ningún día}) &gt; 0.95 \\implies 1 - (0.66)^n &gt; 0.95 \\implies (0.66)^n &lt; 0.05 \\implies n &gt; 7.209 \\implies n = 8$</span><span style="font-weight:700; white-space:nowrap;">(M1) (M1) A1 (A1) A1 [5]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
