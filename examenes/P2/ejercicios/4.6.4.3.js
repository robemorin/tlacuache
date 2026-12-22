import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Estadística descriptiva y prueba chi-cuadrado de independencia",
    tipo: 1,
    puntos: 15,
    traza: "2017NOVStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Un grupo de $800$ estudiantes tuvieron que contestar a $40$ preguntas de la categoría que cada uno eligiera, de entre Historia, Ciencias y Literatura.
      </p>
      <p>
        Para cada estudiante se anotó la categoría elegida y el número de respuestas correctas $N$. Los resultados obtenidos se representan en la siguiente tabla.
      </p>

      <table class="ib-table">
        <thead>
          <tr>
            <th rowspan="2" colspan="2" style="background: #fff; border-top: none; border-left: none;"></th>
            <th colspan="4">Número de respuestas correctas, $N$</th>
            <th rowspan="2">Número total<br>de estudiantes</th>
          </tr>
          <tr>
            <th>$1 \\le N \\le 10$</th>
            <th>$11 \\le N \\le 20$</th>
            <th>$21 \\le N \\le 30$</th>
            <th>$31 \\le N \\le 40$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th rowspan="3" style="writing-mode: vertical-rl; transform: rotate(180deg); padding: 8px 6px;">Categoría</th>
            <td style="text-align: left;">Historia</td>
            <td>$46$</td>
            <td>$80$</td>
            <td>$68$</td>
            <td>$39$</td>
            <td><strong>$233$</strong></td>
          </tr>
          <tr>
            <td style="text-align: left;">Ciencias</td>
            <td>$37$</td>
            <td>$82$</td>
            <td>$85$</td>
            <td>$56$</td>
            <td><strong>$260$</strong></td>
          </tr>
          <tr>
            <td style="text-align: left;">Literatura</td>
            <td>$31$</td>
            <td>$110$</td>
            <td>$104$</td>
            <td>$62$</td>
            <td><strong>$307$</strong></td>
          </tr>
          <tr>
            <th colspan="2">Número total de estudiantes</th>
            <td><strong>$114$</strong></td>
            <td><strong>$272$</strong></td>
            <td><strong>$257$</strong></td>
            <td><strong>$157$</strong></td>
            <td><strong>$800$</strong></td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Indique</strong> si $N$ es una variable discreta o continua.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Escriba</strong>, para $N$,</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; la clase modal;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; el valor central del intervalo correspondiente a la clase modal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Utilice</strong> la calculadora de pantalla gráfica para obtener una estimación de</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; la media de $N$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; la desviación típica de $N$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Con estos resultados se realiza una prueba de $\\chi^2$ a un nivel de significación del $5\\%$. El valor crítico para esta prueba es $12.592$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Halle</strong> el valor esperado correspondiente a elegir la categoría de Ciencias y obtener entre $31$ y $40$ respuestas correctas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Escriba</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; la hipótesis nula correspondiente a esta prueba;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; el número de grados de libertad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Escriba</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; el valor del parámetro $p$ correspondiente a esta prueba;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; el estadístico $\\chi^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) &nbsp; <strong>Indique</strong> el resultado de la prueba. <strong>Dé una razón</strong> que justifique su respuesta.</div>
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
