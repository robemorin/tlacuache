import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Probabilidad en tabla y prueba chi-cuadrado independencia",
    tipo: 1,
    puntos: 16,
    traza: "2021NOVAISL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> A un grupo de $1280$ alumnos se les preguntó cuál era su dispositivo electrónico preferido. Los resultados, desglosados por grupo de edad, se muestran en la siguiente tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th rowspan="2">Dispositivo preferido</th>
            <th colspan="3">Edad</th>
            <th rowspan="2">Total</th>
          </tr>
          <tr>
            <th>11–13</th>
            <th>14–16</th>
            <th>17–18</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Computadora portátil</th>
            <td>143</td>
            <td>160</td>
            <td>153</td>
            <td>456</td>
          </tr>
          <tr>
            <th>Tableta</th>
            <td>205</td>
            <td>224</td>
            <td>131</td>
            <td>560</td>
          </tr>
          <tr>
            <th>Teléfono móvil</th>
            <td>72</td>
            <td>128</td>
            <td>64</td>
            <td>264</td>
          </tr>
          <tr>
            <th>Total</th>
            <td>420</td>
            <td>512</td>
            <td>348</td>
            <td>1280</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) Se elige al azar a un alumno del grupo. <strong>Calcule</strong> la probabilidad de que el alumno:
          <div class="subapartado">(i) prefiera una tableta.</div>
          <div class="subapartado">(ii) pertenezca al grupo de edad de 11–13 años y prefiera un teléfono móvil.</div>
          <div class="subapartado">(iii) prefiera una computadora portátil <strong>sabiendo que</strong> pertenece al grupo de edad de 17–18 años.</div>
          <div class="subapartado">(iv) prefiera una tableta o pertenezca al grupo de edad de 14–16 años.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[9]</div>
      </div>

      <p>Para determinar si hay independencia, se realizó una prueba (contraste) de $\\chi^2$ con los datos obtenidos, a un nivel de significación del $1\\%$. El valor crítico para esta prueba es $13.277$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Indique</strong> la hipótesis nula y la hipótesis alternativa.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el número de grados de libertad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) <strong>Escriba</strong> el estadístico de la prueba $\\chi^2$.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> el valor del parámetro $p$.</div>
          <div class="subapartado">(iii) <strong>Indique</strong> cuál es la conclusión de la prueba en el contexto de la pregunta. Dé una razón que <strong>justifique</strong> su respuesta.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
