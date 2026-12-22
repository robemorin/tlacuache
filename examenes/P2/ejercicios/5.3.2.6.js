import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de ganancia en venta de fundas celulares",
    tipo: 1,
    puntos: 19,
    traza: "2023NOVAISL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Mosaic Industries es una empresa internacional que vende fundas para teléfonos celulares. Su estudio de mercado predice que el número promedio de fundas que venderán cada mes se modela mediante la ecuación
      </p>
      <p style="text-align:center;">
        $$n = 20\\,000 - 1000x$$
      </p>
      <p>
        donde $x$ representa el precio de venta, en euros (EUR), de cada funda.
      </p>
      <p>
        Un vendedor sugiere que Mosaic Industries debería vender las fundas a $16\\text{ EUR}$ cada una.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el número promedio de fundas que este modelo predice que Mosaic Industries venderá a este precio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el ingreso mensual promedio de Mosaic Industries, antes de cualquier gasto, a este precio de venta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, escriba la función $R(x)$ que puede utilizarse para predecir el ingreso mensual promedio de Mosaic Industries, antes de gastos, para cualquier precio de venta $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>
        Mosaic Industries tiene costos operativos mensuales fijos de $10\\,000\\text{ EUR}$. Además, Mosaic Industries debe pagar a su proveedor de fundas $10\\text{ EUR}$ por cada funda.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el beneficio (ganancia) mensual promedio de Mosaic Industries si venden cada funda a un precio de $16\\text{ EUR}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Muestre que</strong> el beneficio mensual promedio para cualquier precio de venta $x$ puede hallarse mediante la función $P(x) = -1000x^2 + 30\\,000x - 210\\,000$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) (i) <strong>Halle</strong> $P'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Muestre que</strong> el precio de venta del vendedor no maximiza su beneficio mensual promedio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>
        Mosaic Industries negocia un nuevo acuerdo con su proveedor de fundas. Bajo el nuevo acuerdo, el proveedor acepta descontar el costo de cada funda en función del número de fundas compradas por Mosaic Industries. El costo cobrado por el proveedor por cada funda puede hallarse mediante la función
      </p>
      <p style="text-align:center;">
        $$C(n) = 10 - 0.0001n$$
      </p>
      <p>
        donde $n$ representa el número de fundas vendidas por Mosaic Industries.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Halle</strong> la función que puede utilizarse para hallar el beneficio mensual promedio de Mosaic Industries utilizando el nuevo acuerdo con el proveedor.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>A partir de lo anterior</strong>, halle el precio de venta por funda que Mosaic Industries debería elegir para maximizar su beneficio mensual promedio bajo el nuevo acuerdo.</div>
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
