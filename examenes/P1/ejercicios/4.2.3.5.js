import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.3. Medidas de tendencia central (media, mediana, moda)",
    titulo: "Frecuencias desconocidas a partir de la media en dado",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un dado tetraédrico (de cuatro caras) lleva escritos los números $1$, $2$, $3$ y $4$. El dado se tira muchas veces y se va anotando la puntuación que sale. La siguiente tabla muestra la distribución de frecuencias resultante.</p>

      <table class="ib-table">
        <tr>
          <th>Puntuación</th>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
          <td>$4$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$18$</td>
          <td>$x$</td>
          <td>$y$</td>
          <td>$22$</td>
        </tr>
      </table>

      <p>El dado se tira 100 veces en total.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> una ecuación que exprese, en función de $x$ e $y$, el número total de veces que se ha tirado el dado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La media de las puntuaciones es $2.71$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilizando esta media de las puntuaciones, <strong>escriba</strong> una segunda ecuación en función de $x$ e $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $x$ y el de $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
