import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Chi-cuadrado de independencia y probabilidad condicionada",
    tipo: 1,
    puntos: 15,
    traza: "2019NOVStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El restaurante Casanova tiene un menú del día en el que el cliente elige <strong>uno</strong> de los siguientes platos: pasta, pescado o marisco.</p>
      <p>El encargado hizo una encuesta a $150$ clientes y fue anotando la edad del cliente y el plato que había elegido. Los datos se muestran en la siguiente tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th></th>
            <th>Pasta</th>
            <th>Pescado</th>
            <th>Marisco</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Adultos</th>
            <td>$24$</td>
            <td>$25$</td>
            <td>$32$</td>
            <td>$81$</td>
          </tr>
          <tr>
            <th>Niños</th>
            <td>$20$</td>
            <td>$14$</td>
            <td>$35$</td>
            <td>$69$</td>
          </tr>
          <tr>
            <th>Total</th>
            <td>$44$</td>
            <td>$39$</td>
            <td>$67$</td>
            <td>$150$</td>
          </tr>
        </tbody>
      </table>

      <p>Se realizó una prueba $\\chi^2$ a un nivel de significación del $10\\%$. El valor crítico para esta prueba es $4.605$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> cuál es la hipótesis nula, $H_0$, para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el número de grados de libertad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> el número esperado de niños que eligieron marisco es $31$, redondeando a dos cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Escriba</strong>
          <div class="subapartado">(i) el estadístico $\\chi^2$;</div>
          <div class="subapartado">(ii) el valor del parámetro $p$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Indique</strong> la conclusión que se puede extraer de esta prueba. <strong>Dé una razón</strong> que justifique su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (f) Se escoge un cliente al azar.
          <div class="subapartado">(i) <strong>Calcule</strong> la probabilidad de que el cliente sea un adulto.</div>
          <div class="subapartado">(ii) <strong>Calcule</strong> la probabilidad de que el cliente sea un adulto o de que el cliente haya elegido marisco.</div>
          <div class="subapartado">(iii) Sabiendo que el cliente es un niño, <strong>calcule</strong> la probabilidad de que haya elegido pasta o pescado.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
