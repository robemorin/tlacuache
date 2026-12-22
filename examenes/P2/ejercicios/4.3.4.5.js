import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación de Pearson, regresión lineal y porcentaje de error",
    tipo: 1,
    puntos: 14,
    traza: "2017MAYStudiesSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        La siguiente tabla muestra el peso corporal promedio, $x$, y el peso promedio del cerebro, $y$, de siete especies de mamíferos. Ambos están medidos en kilogramos ($\\text{kg}$).
      </p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>Especie</th>
            <th>Peso corporal promedio, $x$ ($\\text{kg}$)</th>
            <th>Peso promedio del cerebro, $y$ ($\\text{kg}$)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Gato</td><td>$3$</td><td>$0.026$</td></tr>
          <tr><td>Vaca</td><td>$465$</td><td>$0.423$</td></tr>
          <tr><td>Burro</td><td>$187$</td><td>$0.419$</td></tr>
          <tr><td>Jirafa</td><td>$529$</td><td>$0.680$</td></tr>
          <tr><td>Cabra</td><td>$28$</td><td>$0.115$</td></tr>
          <tr><td>Jaguar</td><td>$100$</td><td>$0.157$</td></tr>
          <tr><td>Oveja</td><td>$56$</td><td>$0.175$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el rango de los pesos corporales promedio de estas siete especies de mamíferos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Para los datos de estas siete especies:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) <strong>calcule</strong> $r$, el coeficiente de correlación momento-producto de Pearson;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>describa</strong> la correlación entre el peso corporal promedio y el peso promedio del cerebro.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la ecuación de la recta de regresión de $y$ sobre $x$, en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El peso corporal promedio de los lobos grises es $36\\text{ kg}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Utilice su recta de regresión para <strong>estimar</strong> el peso promedio del cerebro de los lobos grises.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En realidad, el peso promedio del cerebro de los lobos grises es $0.120\\text{ kg}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el porcentaje de error en su estimación del apartado (d).</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El peso corporal promedio de los ratones es $0.023\\text{ kg}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Indique</strong> si es válido utilizar la recta de regresión para estimar el peso promedio del cerebro de los ratones. <strong>Dé una razón</strong> para su respuesta.</div>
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
