import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Descuento porcentual e interés compuesto mensual",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Juan se compra una bicicleta en las rebajas. A Juan le hacen un descuento del $30\\%$ sobre el precio original y paga por la bicicleta $560$ dólares estadounidenses (USD).</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> cuál era el precio original de la bicicleta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Para poder comprarse la bicicleta, Juan pide un préstamo de $560\\text{ USD}$ durante $6$ meses con un tipo de interés anual nominal del $75\\%$, <strong>compuesto mensualmente</strong>. Juan cree que la cantidad total que tendrá que pagar será menor que el precio original de la bicicleta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la diferencia entre el precio original de la bicicleta y la cantidad total que Juan acabará pagando.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
