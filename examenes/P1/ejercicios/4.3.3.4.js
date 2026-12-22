import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.3. Coeficiente de correlación de rangos de Spearman",
    titulo: "Correlación de rangos de Spearman en atletismo",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un club de atletismo, Sung-Jin realiza una prueba para determinar si existe alguna asociación entre la edad de un atleta y su mejor tiempo en correr $100\\text{ m}$. Se eligen al azar ocho atletas y sus datos se muestran a continuación.</p>
      <table class="ib-table">
        <tr>
          <th>Atleta</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th>
        </tr>
        <tr>
          <th>Edad (años)</th><td>$13$</td><td>$17$</td><td>$22$</td><td>$18$</td><td>$19$</td><td>$25$</td><td>$11$</td><td>$36$</td>
        </tr>
        <tr>
          <th>Tiempo (segundos)</th><td>$13.4$</td><td>$14.6$</td><td>$13.4$</td><td>$12.9$</td><td>$12.0$</td><td>$11.8$</td><td>$17.0$</td><td>$13.1$</td>
        </tr>
      </table>
      <p>Sung-Jin decide calcular el coeficiente de correlación por rangos de Spearman para su conjunto de datos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> la tabla de rangos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <table class="ib-table">
        <tr>
          <th>Atleta</th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th>
        </tr>
        <tr>
          <th>Rango de edad</th><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>$3$</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td>
        </tr>
        <tr>
          <th>Rango de tiempo</th><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td><td>$1$</td><td>&nbsp;&nbsp;&nbsp;&nbsp;</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el coeficiente de correlación por rangos de Spearman, $r_s$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Interprete</strong> este valor de $r_s$ en el contexto de la pregunta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Sugiera</strong> una razón matemática por la cual Sung-Jin pudo haber decidido no usar el coeficiente de correlación producto-momento de Pearson con sus datos de la tabla original.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
