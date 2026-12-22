import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal de velocidades en un radar",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAISL01-TZ1-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un día concreto, la velocidad de los automóviles al pasar por un radar de velocidad puede modelarse mediante una distribución normal con una media de $67.3\\text{ km h}^{-1}$.</p>
      <p>Una velocidad de $75.7\\text{ km h}^{-1}$ está a dos desviaciones típicas de la media.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la desviación típica de la velocidad de los automóviles.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Se imponen multas por exceso de velocidad a todos los conductores que circulan a una velocidad superior a $72\\text{ km h}^{-1}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que un conductor elegido al azar que pasa por el radar reciba una multa por exceso de velocidad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Se observa que el $82\\%$ de los automóviles en esta carretera circulan a velocidades comprendidas entre $p\\text{ km h}^{-1}$ y $q\\text{ km h}^{-1}$, donde $p < q$. Este intervalo incluye automóviles que circulan a una velocidad de $74\\text{ km h}^{-1}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> la región de la distribución normal comprendida entre $p$ y $q$ <strong>no</strong> es simétrica respecto a la media.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $\\sigma = \\dfrac{75.7 - 67.3}{2} = 4.2\\text{ km h}^{-1}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $P(X > 72) = 0.132 \\quad (0.131559\\dots \\text{ o } 13.2\\%)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Si fuera simétrica, $P(X < q) = 0.82 + 0.09 = 0.91 \\Rightarrow q = 72.9\\text{ km h}^{-1} < 74$ (o $P(67.3 < X < 74) = 0.445 > 0.41$). Por tanto, $74$ no estaría en el intervalo y la región no es simétrica.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 R1 AG [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
