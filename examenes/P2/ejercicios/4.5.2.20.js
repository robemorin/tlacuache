import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución binomial, valor esperado y condicionada",
    tipo: 1,
    puntos: 15,
    traza: "2013MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una bolsa contiene cuatro bolas doradas y seis bolas plateadas.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) Se sacan al azar dos bolas de la bolsa, con reposición. Sea $X$ el número de bolas doradas que se sacan de la bolsa.
          <div class="subapartado">
            <div>(i) <strong>Halle</strong> $\\mathrm{P}(X = 0)$.</div>
            <div>(ii) <strong>Halle</strong> $\\mathrm{P}(X = 1)$.</div>
            <div>(iii) A partir de lo anterior, <strong>halle</strong> $\\mathrm{E}(X)$.</div>
          </div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
      </div>
      <p>Se sacan catorce bolas de la bolsa, con reposición.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que exactamente cinco de las bolas sean doradas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que como máximo cinco de las bolas sean doradas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Sabiendo que como máximo cinco de las bolas son doradas, <strong>halle</strong> la probabilidad de que exactamente cinco de las bolas sean doradas. Dé la respuesta con una aproximación de dos cifras decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
