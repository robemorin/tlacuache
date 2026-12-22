import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución discreta de dos dados y binomial",
    tipo: 1,
    puntos: 12,
    traza: "2011MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se lanzan dos dados no trucados de $4$ caras, uno rojo y uno verde. En cada dado, las caras están numeradas $1, 2, 3, 4$. La puntuación de cada dado es el número que queda en la cara inferior.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Enumere</strong> los pares de puntuaciones que dan una suma de $6$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>La distribución de probabilidad para la suma de las puntuaciones de los dos dados se muestra a continuación.</p>
      <table class="ib-table">
        <tr>
          <th>Suma</th>
          <td>$2$</td>
          <td>$3$</td>
          <td>$4$</td>
          <td>$5$</td>
          <td>$6$</td>
          <td>$7$</td>
          <td>$8$</td>
        </tr>
        <tr>
          <th>Probabilidad</th>
          <td>$p$</td>
          <td>$q$</td>
          <td>$\\dfrac{3}{16}$</td>
          <td>$\\dfrac{4}{16}$</td>
          <td>$\\dfrac{3}{16}$</td>
          <td>$r$</td>
          <td>$\\dfrac{1}{16}$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $p$, de $q$ y de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Fred participa en un juego. Lanza los dos dados no trucados de $4$ caras cuatro veces. Gana un premio si la suma es $5$ en tres o más lanzamientos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que Fred gane un premio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
