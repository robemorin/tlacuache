import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Diagrama de dispersión, correlación y regresión lineal IB",
    tipo: 1,
    puntos: 17,
    traza: "2016NOVStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El mes previo a los exámenes del Diploma del IB, ocho alumnos varones fueron anotando el número de horas que pasaban en las redes sociales.</p>
      <p>En la siguiente tabla se muestra, para cada alumno, el número de horas que pasó en las redes sociales ($x$) y el número de puntos del Diploma del IB que ha obtenido ($y$).</p>

      <table class="ib-table">
        <tr>
          <th>Horas que pasó en las redes sociales ($x$)</th>
          <td>$6$</td><td>$15$</td><td>$26$</td><td>$12$</td><td>$13$</td><td>$40$</td><td>$33$</td><td>$23$</td>
        </tr>
        <tr>
          <th>Puntos del Diploma del IB ($y$)</th>
          <td>$43$</td><td>$33$</td><td>$27$</td><td>$36$</td><td>$39$</td><td>$17$</td><td>$20$</td><td>$33$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) En un papel milimetrado, <strong>dibuje con precisión</strong> un diagrama de dispersión que represente estos datos. Utilice la siguiente escala: $2\\text{ cm}$ para representar $5\\text{ horas}$ en el eje $x$ y $2\\text{ cm}$ para representar $10\\text{ puntos}$ en el eje $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice la calculadora de pantalla gráfica para <strong>hallar</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $\\bar{x}$, la media del número de horas que pasaron en las redes sociales;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $\\bar{y}$, la media del número de puntos del Diploma del IB.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Sitúe</strong> en el diagrama de dispersión el punto $(\\bar{x}, \\bar{y})$ y rotúlelo con una $\\text{M}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> para estos datos el valor del coeficiente de correlación momento-producto de Pearson $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Escriba</strong> la ecuación de la recta de regresión de $y$ sobre $x$ correspondiente a los datos de estos ocho alumnos varones.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Dibuje con precisión</strong>, sobre el diagrama de dispersión, la recta de regresión del apartado (e).</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p style="margin-top: 14px;">Diez alumnas también anotaron el número de horas que pasaban en las redes sociales durante el mes previo a los exámenes del Diploma del IB. Cada una de estas alumnas pasó entre $3$ y $30$ horas en las redes sociales.</p>
      <p>La ecuación de la recta de regresión de $y$ sobre $x$ correspondiente a los datos de estas diez alumnas es</p>
      $$y = -\\frac{2}{3}x + \\frac{125}{3}.$$
      <p>Una undécima alumna cuenta que pasó $34$ horas en las redes sociales durante el mes previo a los exámenes del Diploma del IB.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) Utilice la ecuación de la recta de regresión dada para <strong>estimar</strong> el número de puntos del Diploma del IB que ha obtenido esta alumna.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>Escriba</strong> un motivo que explique por qué esta estimación no es fiable.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
