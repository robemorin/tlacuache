import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Interés compuesto y cambio de divisas en inversión bancaria",
    tipo: 1,
    puntos: 11,
    traza: "2018MAYStudiesSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>Dé sus respuestas a los apartados (b), (c) y (d) redondeadas al número entero más cercano.</strong></p>

      <p>Harinder tiene $14\\,000$ dólares estadounidenses ($\\text{USD}$) para invertir durante un período de cinco años. Tiene dos opciones para invertir el dinero.</p>

      <p><strong>Opción A:</strong> Invertir la cantidad completa, en $\\text{USD}$, en una cuenta de depósito a plazo fijo en un banco estadounidense.</p>
      <p>La cuenta paga una tasa de interés nominal anual del $r\\%$, <strong>compuesta anualmente</strong>, durante los cinco años. El gerente del banco dice que esto le dará a Harinder un monto final de $17\\,500\\text{ USD}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el valor de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p><strong>Opción B:</strong> Invertir la cantidad completa, en rupias indias ($\\text{INR}$), en una cuenta de depósito a plazo fijo en un banco indio. El dinero debe convertirse de $\\text{USD}$ a $\\text{INR}$ antes de invertirse.</p>
      <p>El tipo de cambio es $1\\text{ USD} = 66.91\\text{ INR}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> $14\\,000\\text{ USD}$ en $\\text{INR}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La cuenta en el banco indio paga una tasa de interés nominal anual del $5.2\\%$ <strong>compuesta mensualmente</strong>.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> el monto de esta inversión, en $\\text{INR}$, en esta cuenta después de cinco años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Harinder eligió la opción B. Al final de los cinco años, Harinder convirtió esta inversión de vuelta a $\\text{USD}$. El tipo de cambio, en ese momento, era $1\\text{ USD} = 67.16\\text{ INR}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> cuánto dinero <strong>más</strong>, en $\\text{USD}$, ganó Harinder al elegir la opción B en lugar de la opción A.</div>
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
