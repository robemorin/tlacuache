import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal de tiempos de viaje y binomial",
    tipo: 1,
    puntos: 13,
    traza: "2009MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una furgoneta puede tomar la Ruta A o la Ruta B para un determinado viaje.</p>
      <p>Si toma la Ruta A, se puede suponer que el tiempo de viaje sigue una distribución normal con media $46$ minutos y desviación típica $10$ minutos.</p>
      <p>Si toma la Ruta B, se puede suponer que el tiempo de viaje sigue una distribución normal con media $\\mu$ minutos y desviación típica $12$ minutos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para la Ruta A, <strong>halle</strong> la probabilidad de que el viaje dure <strong>más</strong> de $60$ minutos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Para la Ruta B, la probabilidad de que el viaje dure <strong>menos</strong> de $60$ minutos es $0.85$. <strong>Halle</strong> el valor de $\\mu$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) La furgoneta sale a las 06:00 y necesita llegar antes de las 07:00.
          <div class="subapartado">(i) ¿Qué ruta debería tomar?</div>
          <div class="subapartado">(ii) <strong>Justifique</strong> su respuesta.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) Durante cinco días consecutivos la furgoneta sale a las 06:00 y toma la Ruta B. <strong>Halle</strong> la probabilidad de que
          <div class="subapartado">(i) llegue antes de las 07:00 los cinco días;</div>
          <div class="subapartado">(ii) llegue antes de las 07:00 al menos tres días.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
