import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Interés compuesto mensual y valor presente",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>En esta pregunta dé todas las respuestas aproximadas a dos cifras decimales.</strong></p>
      <p>Diogo depositó $8000$ pesos argentinos (ARS) en una cuenta bancaria que paga un tipo de interés anual nominal del $15\\%$, <strong>compuesto mensualmente</strong>.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> cuánto <strong>interés</strong> ha ganado Diogo al cabo de $2$ años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Carmen también depositó ARS en una cuenta bancaria. Su cuenta paga un tipo de interés anual nominal del $17\\%$, <strong>compuesto anualmente</strong>. Al cabo de tres años, la cantidad total en la cuenta de Carmen es $10\\,000\\text{ ARS}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la cantidad que depositó Carmen en la cuenta bancaria.</div>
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
