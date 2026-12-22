import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de ganancia en venta de tazas térmicas",
    tipo: 1,
    puntos: 19,
    traza: "2023NOVAISL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Howell Industries es una empresa internacional que vende tazas térmicas de café. Su estudio de mercado predice que el número promedio de tazas que venderán cada mes se modela mediante la ecuación</p>
      $$n = 20\\,000 - 1000x$$
      <p>donde $x$ representa el precio de venta, en euros (EUR), de cada taza.</p>
      <p>Un vendedor sugiere que Howell Industries debería vender las tazas a $16\\text{ EUR}$ cada una.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el número promedio de tazas que este modelo predice que Howell Industries venderá a este precio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el ingreso mensual promedio de Howell Industries, antes de cualquier gasto, a este precio de venta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior, escriba</strong> la función $R(x)$ que se puede utilizar para predecir el ingreso mensual promedio de Howell Industries, antes de gastos, a cualquier precio de venta, $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Howell Industries tiene $10\\,000\\text{ EUR}$ de costos operativos mensuales fijos. Además, Howell Industries debe pagar a su proveedor $10\\text{ EUR}$ por cada taza de café.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> la ganancia mensual promedio de Howell Industries si venden cada taza a un precio de $16\\text{ EUR}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Muestre que</strong> la ganancia mensual promedio para cualquier precio de venta, $x$, se puede hallar utilizando la función $P(x) = -1000x^2 + 30\\,000x - 210\\,000$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (f)
          <div class="subapartado">(i) <strong>Halle</strong> $P'(x)$.</div>
          <div class="subapartado">(ii) <strong>Muestre que</strong> el precio de venta sugerido por el vendedor no maximiza la ganancia mensual promedio.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Howell Industries negocia un nuevo acuerdo con su proveedor de tazas. Bajo el nuevo acuerdo, el proveedor acepta descontar el costo de cada taza según el número de tazas compradas por Howell Industries. El costo cobrado por el proveedor por cada taza se puede hallar mediante la función</p>
      $$C(n) = 10 - 0.0001n$$
      <p>donde $n$ representa el número de tazas vendidas por Howell Industries.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Halle</strong> la función que se puede utilizar para hallar la ganancia mensual promedio de Howell Industries utilizando el nuevo acuerdo con el proveedor.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>A partir de lo anterior, halle</strong> el precio de venta, por taza, que Howell Industries debería elegir para maximizar su ganancia mensual promedio bajo el nuevo acuerdo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
