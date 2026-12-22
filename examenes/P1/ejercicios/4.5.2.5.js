import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución binomial e independencia (Auto y taxi)",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAISL01-TZ2-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Toktam trabaja en una panadería local $5$ días a la semana. Conduce un automóvil viejo al trabajo que tiene una probabilidad del $65\\%$ de arrancar en cualquier mañana dada. La probabilidad de que el automóvil arranque una mañana es independiente de que arranque cualquier otra mañana.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que el automóvil de Toktam arranque exactamente en dos mañanas durante una semana laboral particular de $5$ días.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Toktam camina al trabajo las mañanas en que su automóvil no arranca y <strong>no</strong> está lloviendo. Toktam toma un taxi al trabajo las mañanas en que su automóvil no arranca y está lloviendo.</p>
      <p>Donde vive Toktam, hay una probabilidad del $45\\%$ de lluvia en cualquier mañana dada, independiente de cualquier otra mañana. La probabilidad de que el automóvil de Toktam arranque es independiente del clima.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que Toktam <strong>no</strong> tenga que tomar un taxi en una semana laboral particular.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
