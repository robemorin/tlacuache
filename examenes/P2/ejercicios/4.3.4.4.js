import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Dispersión, correlación, regresión lineal y punto de equilibrio",
    tipo: 1,
    puntos: 18,
    traza: "2017MAYStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        El director de una fábrica de carpetas fue anotando durante seis meses consecutivos el número de carpetas producidas en la fábrica ese mes (en miles) y los costes de producción (en miles de euros).
      </p>

      <table class="ib-table">
        <thead>
          <tr>
            <th></th>
            <th>Enero</th>
            <th>Febrero</th>
            <th>Marzo</th>
            <th>Abril</th>
            <th>Mayo</th>
            <th>Junio</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th style="text-align:left;">Carpetas producidas, $x$<br>(miles)</th>
            <td>10</td>
            <td>15</td>
            <td>22</td>
            <td>30</td>
            <td>28</td>
            <td>21</td>
          </tr>
          <tr>
            <th style="text-align:left;">Costes de producción, $C$<br>(miles de euros)</th>
            <td>35</td>
            <td>40</td>
            <td>60</td>
            <td>72</td>
            <td>68</td>
            <td>55</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; Con estos datos, <strong>dibuje con precisión</strong> un diagrama de dispersión. Utilice la siguiente escala: en el eje horizontal, $2\\text{ cm}$ para representar $5000$ carpetas y en el eje vertical, $2\\text{ cm}$ para representar $10\\,000$ euros.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Escriba</strong>, para este conjunto de datos</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; la media del número de carpetas producidas, $\\bar{x}$;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; la media de los costes de producción, $\\bar{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Rotule</strong> el punto $\\text{M}(\\bar{x}, \\bar{C})$ en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; Utilice la calculadora de pantalla gráfica para <strong>hallar</strong> el coeficiente de correlación momento–producto de Pearson, $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Indique</strong> un motivo que explique por qué la recta de regresión de $C$ sobre $x$ resulta apropiada para modelizar la relación que existe entre estas variables.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; Utilice la calculadora de pantalla gráfica para <strong>hallar</strong> la ecuación de la recta de regresión de $C$ sobre $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) &nbsp; <strong>Dibuje con precisión</strong> la recta de regresión de $C$ sobre $x$ en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Cada mes, la fábrica vende todas las carpetas que ha producido ese mes. Cada carpeta se vende por $2.99$ euros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) &nbsp; Utilice la ecuación de la recta de regresión para <strong>estimar</strong> el número mínimo de carpetas que tiene que vender la fábrica en un mes para superar los costes de producción de ese mes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
