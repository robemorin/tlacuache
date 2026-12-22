import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal inversa, condicional y ganancia",
    tipo: 1,
    puntos: 16,
    traza: "2021NOVAASL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 16]</span>
      </div>

      <p><strong>${i}.</strong> La variable aleatoria $X$ sigue una distribución normal de media $\\mu$ y desviación típica igual a $\\sigma$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Halle</strong> $P(\\mu - 1.5\\sigma < X < \\mu + 1.5\\sigma)$.
        </div>
        <span class="puntos">[3]</span>
      </div>

      <p>
        Los pesos (en gramos) de los aguacates que se cultivan en un determinado campo siguen una distribución normal de media $\\mu$ y desviación típica igual a $\\sigma$. Los aguacates se clasifican, según su peso, en pequeños, medianos, grandes o extragrandes. La siguiente tabla muestra la probabilidad de que un aguacate cultivado en este campo se clasifique como pequeño, mediano, grande o extragrande.
      </p>

      <table class="tabla-ib">
        <tr>
          <th>Categoría</th>
          <td>Pequeño</td><td>Mediano</td><td>Grande</td><td>Extragrande</td>
        </tr>
        <tr>
          <th>Probabilidad</th>
          <td>0.04</td><td>0.576</td><td>0.288</td><td>0.096</td>
        </tr>
      </table>

      <p>
        El peso máximo de un aguacate pequeño es de $106.2$ gramos.<br>
        El peso mínimo de un aguacate extragrande es de $182.6$ gramos.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Halle</strong> el valor de $\\mu$ y el de $\\sigma$.
        </div>
        <span class="puntos">[5]</span>
      </div>

      <p>Un supermercado compra todos los aguacates de ese campo que pesan más de $106.2$ gramos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span><strong>Halle</strong> la probabilidad de que un aguacate de esta compra elegido al azar se clasifique como:
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span>Mediano
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span>Grande
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(iii)</span>Extragrande
        </div>
        <span class="puntos">[4]</span>
      </div>

      <p>En la siguiente tabla se muestra el precio de venta que tienen en este supermercado las distintas categorías de aguacates:</p>

      <table class="tabla-ib">
        <tr>
          <th>Categoría</th>
          <td>Mediano</td><td>Grande</td><td>Extragrande</td>
        </tr>
        <tr>
          <th>Precio de venta (USD) por aguacate</th>
          <td>1.10</td><td>1.29</td><td>1.96</td>
        </tr>
      </table>

      <p>
        El supermercado paga a la granja $\\text{USD } 200$ estadounidenses por los aguacates y asume que los venderá exactamente en la misma proporción que se los compró a la granja.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(d)</span>Según este modelo, <strong>halle</strong> la cantidad mínima de aguacates que deben venderse a fin de que la ganancia neta para el supermercado sea al menos de $\\text{USD } 438$ estadounidenses.
        </div>
        <span class="puntos">[4]</span>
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
