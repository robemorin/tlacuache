import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.3. Anualidades y amortizaciones de préstamos",
    titulo: "Interés compuesto y amortización de préstamo hipotecario",
    tipo: 1,
    puntos: 19,
    traza: "2021MAYAISL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>Dé sus respuestas en los apartados (a), (d)(i), (e) y (f) redondeadas al dólar más cercano.</strong></p>

      <p>Daisy invirtió $37\\,000$ dólares australianos ($\\text{AUD}$) en una cuenta de depósito a plazo fijo con una tasa de interés anual del $6.4\\%$ compuesto <strong>trimestralmente</strong>.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Calcule</strong> el valor de la inversión de Daisy después de $2$ años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Después de $m$ meses, la cantidad de dinero en la cuenta de depósito a plazo fijo ha aumentado a más de $50\\,000\\text{ AUD}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Halle</strong> el valor mínimo de $m$, donde $m \\in \\mathbb{N}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Daisy está ahorrando para comprar un apartamento nuevo. El precio del apartamento es de $200\\,000\\text{ AUD}$.</p>
      <p>Daisy realiza un pago inicial del $25\\%$ y solicita un préstamo para pagar el resto.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Escriba</strong> el monto del préstamo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>El préstamo es a $10$ años, con capitalización mensual, y con pagos mensuales iguales de $1700\\text{ AUD}$ realizados por Daisy al final de cada mes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) &nbsp; Para este préstamo, <strong>halle</strong><br>
          <span class="subapartado">(i) &nbsp; la cantidad de intereses pagados por Daisy.</span><br>
          <span class="subapartado">(ii) &nbsp; la tasa de interés anual del préstamo.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>Después de $5$ años de estar pagando este préstamo, Daisy decide pagar el <strong>saldo restante</strong> en un único pago final.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Halle</strong> el monto del pago final de Daisy.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Halle</strong> cuánto dinero ahorró Daisy al realizar un único pago final después de $5$ años.</div>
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
