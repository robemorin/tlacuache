import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba Chi-cuadrado de independencia (bebida y grado)",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un colegio, se les pidió a los estudiantes de los grados 9 a 12 que eligieran su bebida preferida. Las opciones fueron leche, jugo y agua. Los datos obtenidos se organizan en la siguiente tabla.</p>

      <table class="ib-table" style="width: 78%;">
        <thead>
          <tr>
            <th></th>
            <th>Leche</th>
            <th>Jugo</th>
            <th>Agua</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Grado 9</td><td>$25$</td><td>$34$</td><td>$15$</td><td><strong>$74$</strong></td></tr>
          <tr><td>Grado 10</td><td>$31$</td><td>$x$</td><td>$13$</td><td><strong>$74$</strong></td></tr>
          <tr><td>Grado 11</td><td>$18$</td><td>$35$</td><td>$17$</td><td><strong>$70$</strong></td></tr>
          <tr><td>Grado 12</td><td>$9$</td><td>$36$</td><td>$26$</td><td><strong>$71$</strong></td></tr>
          <tr><td><strong>Total</strong></td><td><strong>$83$</strong></td><td><strong>$135$</strong></td><td><strong>$71$</strong></td><td><strong>$289$</strong></td></tr>
        </tbody>
      </table>

      <p>Se realiza una prueba de $\\chi^2$ con un nivel de significación del $5\\%$ con las siguientes hipótesis:</p>
      <p style="margin-left: 36px;">
        $\\text{H}_0$: la bebida preferida es independiente del grado<br>
        $\\text{H}_1$: la bebida preferida no es independiente del grado
      </p>
      <p>El valor crítico de $\\chi^2$ para esta prueba es $12.6$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el número de grados de libertad para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Use</strong> su calculadora de pantalla gráfica para <strong>hallar</strong> el estadístico $\\chi^2$ de esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> la conclusión de esta prueba. Dé una razón para su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
