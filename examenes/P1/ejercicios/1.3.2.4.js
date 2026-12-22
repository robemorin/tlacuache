import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.2. Depreciación anual",
    titulo: "Interés compuesto trimestral y depreciación anual",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sophie y Kylie reciben ambas $1200$ dólares australianos (AUD).</p>
      <p>Sophie invierte sus $1200\\text{ AUD}$ en una cuenta que paga un tipo de interés nominal anual del $3.4\\%$, <strong>compuesto trimestralmente</strong>.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> cuál es el valor futuro de su inversión al cabo de $7$ años. Dé la respuesta redondeando a dos lugares decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Kylie decidió comprarse un coche, por el que pagó $1200\\text{ AUD}$, y que se ha ido depreciando a un ritmo (tasa) del $r\\%$ cada año. El valor del coche al cabo de $7$ años es de $669\\text{ AUD}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la tasa de depreciación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
