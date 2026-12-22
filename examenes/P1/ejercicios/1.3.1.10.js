import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Interés compuesto mensual y semestral (inversión de Imon)",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>En esta pregunta, dé las respuestas redondeando al número entero más próximo.</strong></p>
      <p>Imon invierte $25\\,000$ dólares de Singapur (SGD) en un depósito a plazo fijo que ofrece un tipo de interés nominal anual del $3.6\\%$, compuesto <strong>mensualmente</strong>.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el valor de la inversión de Imon al cabo de $5$ años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Al final de esos $5$ años, Imon saca $x\\text{ SGD}$ de ese depósito a plazo fijo y los reinvierte en una cuenta de superahorro que ofrece un tipo de interés nominal anual del $5.7\\%$, compuesto <strong>semestralmente</strong>. El valor de esa cuenta de superahorro aumenta hasta los $20\\,000\\text{ SGD}$ al cabo de $18$ meses.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
