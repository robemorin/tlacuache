import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Simetría y cálculo de probabilidades en distribución normal",
    tipo: 1,
    puntos: 6,
    traza: "2009NOVMSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $X$ una variable aleatoria que sigue una distribución normal, de media $100\\text{ cm}$ y desviación típica $5\\text{ cm}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Sobre la figura que aparece a continuación, <strong>sombree</strong> la región que representa $\\text{P}(X > 105)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="340" height="125" viewBox="0 0 340 125" xmlns="http://www.w3.org/2000/svg">
          <line x1="25" y1="110" x2="315" y2="110" stroke="#111" stroke-width="1.6"/>
          <path d="M 25 108 C 85 105, 120 18, 170 18 C 220 18, 255 105, 315 108" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que $\\text{P}(X < d) = \\text{P}(X > 105)$, <strong>halle</strong> el valor de $d$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sabiendo que $\\text{P}(X > 105) = 0.16$ (redondeando a dos cifras significativas), <strong>halle</strong> $\\text{P}(d < X < 105)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
