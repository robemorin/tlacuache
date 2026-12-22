import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal y binomial anidada en masas de manzanas",
    tipo: 1,
    puntos: 17,
    traza: "2018MAYMSL02-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 17]</div>
      </div>
      <p><strong>${i}.</strong> La masa $M$ de unas manzanas, en gramos, sigue una distribución normal con media $\\mu$. La siguiente tabla muestra probabilidades para valores de $M$.</p>

      <table class="ib-table">
        <tr>
          <th>Valores de $M$</th>
          <td>$M < 93$</td>
          <td>$93 \\le M \\le 119$</td>
          <td>$M > 119$</td>
        </tr>
        <tr>
          <th>$\\mathrm{P}(X)$</th>
          <td>$k$</td>
          <td>$0.98$</td>
          <td>$0.01$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor de $k$.</div>
          <div class="subapartado">(ii) <strong>Muestre que</strong> $\\mu = 106$.</div>
        </div>
        <div class="apartado-pts">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\mathrm{P}(M < 95)$.</div>
        <div class="apartado-pts">[5]</div>
      </div>

      <p>Las manzanas se empacan en bolsas de diez. Cualquier manzana con una masa menor que $95\\text{ g}$ se clasifica como pequeña.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que una bolsa de manzanas seleccionada al azar contenga a lo sumo una manzana pequeña.</div>
        <div class="apartado-pts">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) Una caja contiene $50$ bolsas de manzanas. Se selecciona una caja al azar.
          <div class="subapartado">(i) <strong>Halle</strong> el número esperado de bolsas en esta caja que contienen a lo sumo una manzana pequeña.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> la probabilidad de que al menos $48$ bolsas en esta caja contengan a lo sumo una manzana pequeña.</div>
        </div>
        <div class="apartado-pts">[5]</div>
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
