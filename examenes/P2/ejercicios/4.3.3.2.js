import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.3. Coeficiente de correlación de rangos de Spearman",
    titulo: "Rango intercuartil, atípicos y correlación de Spearman",
    tipo: 1,
    puntos: 16,
    traza: "2022MAYAISL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las puntuaciones de los ocho países con mayor puntuación en el Festival de la Canción de Eurovisión 2019 se muestran en la siguiente tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>País</th>
            <th>Puntuación de Eurovisión</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Países Bajos</td><td>$498$</td></tr>
          <tr><td>Italia</td><td>$472$</td></tr>
          <tr><td>Rusia</td><td>$370$</td></tr>
          <tr><td>Suiza</td><td>$364$</td></tr>
          <tr><td>Suecia</td><td>$334$</td></tr>
          <tr><td>Noruega</td><td>$331$</td></tr>
          <tr><td>Macedonia del Norte</td><td>$305$</td></tr>
          <tr><td>Azerbaiyán</td><td>$302$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para estos datos, <strong>halle</strong>
          <div class="subapartado">(i) el cuartil superior.</div>
          <div class="subapartado">(ii) el rango intercuartil.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong> si la puntuación de los Países Bajos es un valor atípico para estos datos. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Chester está investigando la relación entre la puntuación de Eurovisión de los países con mayor puntuación y el tamaño de su población para determinar si el tamaño de la población puede utilizarse razonablemente para predecir la puntuación de un país.</p>
      <p>Las poblaciones de los países, redondeadas al millón más cercano, se muestran en la tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>País</th>
            <th>Población ($x$) (millones)</th>
            <th>Puntuación de Eurovisión ($y$)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Países Bajos</td><td>$17$</td><td>$498$</td></tr>
          <tr><td>Italia</td><td>$60$</td><td>$472$</td></tr>
          <tr><td>Rusia</td><td>$145$</td><td>$370$</td></tr>
          <tr><td>Suiza</td><td>$9$</td><td>$364$</td></tr>
          <tr><td>Suecia</td><td>$10$</td><td>$334$</td></tr>
          <tr><td>Noruega</td><td>$5$</td><td>$331$</td></tr>
          <tr><td>Macedonia del Norte</td><td>$2$</td><td>$305$</td></tr>
          <tr><td>Azerbaiyán</td><td>$10$</td><td>$302$</td></tr>
        </tbody>
      </table>

      <p>Chester halla que, para estos datos, el coeficiente de correlación momento-producto de Pearson es $r = 0.249$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong> si sería apropiado que Chester utilizara la ecuación de una recta de regresión de $y$ sobre $x$ para predecir la puntuación de Eurovisión de un país. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Chester decide entonces hallar el coeficiente de correlación por rangos de Spearman para estos datos y crea una tabla de rangos.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>País</th>
            <th>Rango de población<br>(al millón más cercano)</th>
            <th>Rango de puntuación<br>de Eurovisión</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Países Bajos</td><td>$3$</td><td>$1$</td></tr>
          <tr><td>Italia</td><td>$2$</td><td>$2$</td></tr>
          <tr><td>Rusia</td><td>$1$</td><td>$3$</td></tr>
          <tr><td>Suiza</td><td>$a$</td><td>$4$</td></tr>
          <tr><td>Suecia</td><td>$b$</td><td>$5$</td></tr>
          <tr><td>Noruega</td><td>$7$</td><td>$6$</td></tr>
          <tr><td>Macedonia del Norte</td><td>$8$</td><td>$7$</td></tr>
          <tr><td>Azerbaiyán</td><td>$c$</td><td>$8$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> el valor de:
          <div class="subapartado">(i) $a$,</div>
          <div class="subapartado">(ii) $b$,</div>
          <div class="subapartado">(iii) $c$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e)
          <div class="subapartado">(i) <strong>Halle</strong> el valor del coeficiente de correlación por rangos de Spearman $r_s$.</div>
          <div class="subapartado">(ii) <strong>Interprete</strong> el valor obtenido para $r_s$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) Al calcular los rangos, Chester leyó incorrectamente la puntuación de los Países Bajos como $478$. <strong>Explique</strong> por qué el valor de la correlación por rangos de Spearman $r_s$ no cambia a pesar de este error.</div>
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
