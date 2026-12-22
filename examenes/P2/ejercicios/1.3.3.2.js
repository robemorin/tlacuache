import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.3. Anualidades y amortizaciones de préstamos",
    titulo: "Amortización de préstamo automotriz y ahorro por abonos",
    tipo: 1,
    puntos: 16,
    traza: "2023NOVAISL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Ruben quiere comprar un automóvil por un precio de $285\\,000$ rands sudafricanos (ZAR). Acude a un banco para solicitar un préstamo para comprar el automóvil. Para poder acceder al préstamo, Ruben debe realizar un pago inicial (enganche) igual al $25\\%$ del precio del automóvil.
      </p>
      <p>
        El banco le ofrece un préstamo a $5$ años por el saldo restante, con una tasa de interés nominal anual del $4.5\\%$, compuesto mensualmente. Ruben pagará el préstamo en cuotas fijas al final de cada mes.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) <strong>Halle</strong> el monto original del préstamo después de realizar el pago inicial. Dé la respuesta exacta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Calcule</strong> el pago mensual de Ruben para este préstamo, redondeado a dos cifras decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilizando su respuesta del apartado (a)(ii), <strong>calcule</strong> la cantidad total que pagará Ruben a lo largo de la vida del préstamo, redondeada al ZAR más cercano. <strong>No</strong> incluya el pago inicial.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        A Ruben le gustaría pagar el préstamo más rápido y aumenta sus pagos de modo que paga $4600\\text{ ZAR}$ cada mes.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el número total de pagos mensuales que necesitará realizar para liquidar el préstamo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Esta estrategia hará que el último pago de Ruben sea inferior a $4600\\text{ ZAR}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Determine</strong> el monto del último pago de Ruben, redondeado a dos cifras decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>A partir de lo anterior</strong>, determine la cantidad total que ahorrará Ruben, redondeada al ZAR más cercano, al realizar los pagos mensuales más altos.</div>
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
