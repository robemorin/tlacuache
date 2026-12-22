import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.2. Porcentaje de error",
    titulo: "Cambio de divisa y porcentaje de error",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sebastian viaja desde Fiji a Brasil. Cambia $5000$ dólares fijianos (FJD) a reales brasileños (BRL), a un tipo de cambio de $1\\text{ FJD} = 1.1824\\text{ BRL}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad <strong>exacta</strong> de BRL que recibe Sebastian.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Sebastian había estimado que recibiría $6000\\text{ BRL}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el porcentaje de error que cometió en su estimación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Mientras está en Brasil Sebastian gasta $4000\\text{ BRL}$. En el viaje de vuelta a Fiji vuelve a cambiar los BRL que le han sobrado a FJD, al mismo tipo de cambio: $1\\text{ FJD} = 1.1824\\text{ BRL}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la cantidad de FJD que recibe. Dé la respuesta redondeando a dos lugares decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
