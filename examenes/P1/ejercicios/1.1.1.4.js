import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.1. Notación científica",
    titulo: "Notación científica: velocidad de la luz y Polaris",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La velocidad de la luz es igual a $300\\,000$ kilómetros por segundo. La distancia promedio entre el Sol y la Tierra es igual a $149.6$ millones de km.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el tiempo, <strong>en minutos</strong>, que tarda la luz del Sol en llegar a la Tierra.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Un año luz es la distancia que recorre la luz en un año y es igual a $9\\,467\\,280$ millones de km. Polaris es una estrella brillante que es visible desde el hemisferio norte. La distancia que hay entre la Tierra y Polaris es igual a $323$ años luz.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la distancia que hay entre la Tierra y Polaris en millones de km. Dé la respuesta en la forma $a \\times 10^k$, donde $1 \\leq a < 10$ y $k \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
