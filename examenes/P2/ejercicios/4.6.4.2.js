import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Probabilidad en tabla y prueba chi-cuadrado de independencia",
    tipo: 1,
    puntos: 16,
    traza: "2017MAYStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        En un colegio, a todos los alumnos de Estudios Matemáticos NM se les tomó un examen. El examen constaba de cuatro preguntas y cada una correspondía a una unidad distinta del programa de estudios. La calidad de cada pregunta se calificaba de satisfactoria o de no satisfactoria. Cada alumno respondía solo tres de las cuatro preguntas, cada una en una hoja de respuesta distinta.
      </p>
      <p>
        La siguiente tabla muestra, para cada pregunta, el número de respuestas satisfactorias y no satisfactorias que hubo.
      </p>

      <table class="ib-table">
        <thead>
          <tr>
            <th colspan="2" rowspan="2" style="background:#fff; border-top:none; border-left:none;"></th>
            <th colspan="5">Unidad del programa de estudios</th>
          </tr>
          <tr>
            <th>Cálculo</th>
            <th>Probabilidad</th>
            <th>Geometría</th>
            <th>Lógica</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th rowspan="2">Calidad de la<br>respuesta</th>
            <th style="text-align:left;">Satisfactoria</th>
            <td>10</td>
            <td>16</td>
            <td>20</td>
            <td>14</td>
            <td>60</td>
          </tr>
          <tr>
            <th style="text-align:left;">No satisfactoria</th>
            <td>8</td>
            <td>6</td>
            <td>10</td>
            <td>6</td>
            <td>30</td>
          </tr>
          <tr>
            <td style="border-bottom:none; border-left:none;"></td>
            <th style="text-align:left;">Total</th>
            <td>18</td>
            <td>22</td>
            <td>30</td>
            <td>20</td>
            <td>90</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; Si el profesor elige una respuesta al azar, <strong>halle</strong> la probabilidad de que</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; sea una respuesta a la pregunta de Cálculo;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; sea una respuesta satisfactoria a la pregunta de Cálculo;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) &nbsp; sea una respuesta satisfactoria, sabiendo que es una respuesta correspondiente a la pregunta de Cálculo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; El profesor agrupa las respuestas por unidad, y elige dos respuestas a la pregunta de Lógica. <strong>Halle</strong> la probabilidad de que las dos respuestas hayan sido no satisfactorias.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Con los datos que se muestran en la tabla se realizó una prueba de $\\chi^2$ a un nivel de significación del $5\\%$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Indique</strong> la hipótesis nula para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Muestre que</strong> la frecuencia esperada de respuestas satisfactorias a la pregunta de Cálculo es igual a $12$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Escriba</strong> el número de grados de libertad de esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; Utilice la calculadora de pantalla gráfica para <strong>hallar</strong> el estadístico $\\chi^2$ para estos datos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Para esta prueba, el valor crítico es $7.815$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) &nbsp; <strong>Indique</strong> la conclusión de esta prueba de $\\chi^2$. <strong>Dé una razón</strong> que justifique su respuesta.</div>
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
