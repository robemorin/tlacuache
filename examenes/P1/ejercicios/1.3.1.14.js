import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Cambio de divisa e interés compuesto mensual",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Obi viaja de Dubái a Pretoria y, para ello, cambia en un banco $2000$ dírhams de Emiratos Árabes Unidos ($\\text{AED}$). A cambio recibe $6160$ rands sudafricanos ($\\text{ZAR}$).<br>
      El tipo de cambio aplicado es $1\\text{ AED} = x\\text{ ZAR}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Calcule</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Obi decide invertir la mitad del dinero que ha recibido, es decir, $3080\\text{ ZAR}$, en una cuenta donde le pagan un tipo de interés nominal del $9\\%$, <strong>compuesto mensualmente</strong>.</p>
      <p>La cantidad de dinero que hay en la cuenta se habrá duplicado antes de que finalice el $n$-ésimo año de inversión.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Calcule</strong> el mínimo valor de $n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
