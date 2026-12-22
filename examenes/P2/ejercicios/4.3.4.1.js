import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Modelo lineal, regresión y correlación en temperaturas",
    tipo: 1,
    puntos: 15,
    traza: "2023MAYAISL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las temperaturas medias anuales de la Tierra, registradas a intervalos de cincuenta años, se muestran en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Año ($x$)</th>
          <td>$1708$</td>
          <td>$1758$</td>
          <td>$1808$</td>
          <td>$1858$</td>
          <td>$1908$</td>
          <td>$1958$</td>
          <td>$2008$</td>
        </tr>
        <tr>
          <th>Temperatura $^\\circ\\text{C}$ ($y$)</th>
          <td>$8.73$</td>
          <td>$9.22$</td>
          <td>$9.10$</td>
          <td>$9.12$</td>
          <td>$9.13$</td>
          <td>$9.45$</td>
          <td>$9.76$</td>
        </tr>
      </table>

      <p>Tami crea un modelo lineal para estos datos hallando la ecuación de la recta que pasa por los puntos de coordenadas $(1708, 8.73)$ y $(1958, 9.45)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la pendiente de la recta que pasa por estos dos puntos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Interprete</strong> el significado de la pendiente en el contexto de la pregunta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Indique</strong> unas unidades apropiadas para la pendiente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la ecuación de esta recta dando su respuesta en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Utilice el modelo de Tami para <strong>estimar</strong> la temperatura media anual en el año $2000$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Thandizo utiliza la regresión lineal para obtener un modelo para los datos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) (i) <strong>Halle</strong> la ecuación de la recta de regresión de $y$ sobre $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> el valor de $r$, el coeficiente de correlación momento-producto de Pearson.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) Utilice el modelo de Thandizo para <strong>estimar</strong> la temperatura media anual en el año $2000$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Thandizo utiliza su recta de regresión para predecir el año en que la temperatura media anual superará por primera vez los $15\\,^\\circ\\text{C}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Indique</strong> dos razones por las cuales la predicción de Thandizo podría no ser válida.</div>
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
