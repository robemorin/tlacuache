import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.3. Anualidades y amortizaciones de préstamos",
    titulo: "Amortización de préstamo hipotecario y ahorro por abonos",
    tipo: 1,
    puntos: 16,
    traza: "2023NOVAISL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Tiffany quiere comprar una casa por un precio de $285\\,000$ dólares estadounidenses (USD). Ella acude a un banco para obtener un préstamo y comprar la casa. Para poder optar al préstamo, Tiffany debe hacer un pago inicial igual al $15\\%$ del precio de la casa.</p>
      <p>El banco le ofrece un préstamo a $30$ años por el saldo restante, con una tasa de interés nominal anual del $4\\%$, compuesta mensualmente. Tiffany pagará el préstamo en cuotas fijas al final de cada mes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> el monto original del préstamo después de pagar el pago inicial. Dé la respuesta exacta.</div>
          <div class="subapartado">(ii) <strong>Calcule</strong> el pago mensual de Tiffany para este préstamo, redondeado a dos decimales.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilizando su respuesta del apartado (a)(ii), <strong>calcule</strong> el monto total que Tiffany pagará a lo largo de la vida del préstamo, redondeado al dólar más cercano. <strong>No</strong> incluya el pago inicial.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Tiffany desea pagar el préstamo más rápido y aumenta sus pagos de modo que paga $1300\\text{ USD}$ cada mes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el número total de pagos mensuales que necesitará hacer para liquidar el préstamo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Esta estrategia hará que el último pago de Tiffany sea inferior a $1300\\text{ USD}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Determine</strong> el monto del último pago de Tiffany, redondeado a dos decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>A partir de lo anterior, determine</strong> el monto total que Tiffany ahorrará, redondeado al dólar más cercano, al realizar los pagos mensuales más altos.</div>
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
