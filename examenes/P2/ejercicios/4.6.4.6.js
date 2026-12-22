import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Estadística descriptiva y prueba chi-cuadrado (Mascotas)",
    tipo: 1,
    puntos: 15,
    traza: "2019MAYStudiesSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Se realizó una encuesta a un grupo de personas. La primera pregunta indagaba cuántas mascotas tiene cada una. Los resultados se resumen en la siguiente tabla.
      </p>
      <table class="ib-table">
        <tr>
          <th>Número de mascotas</th>
          <td>$0$</td>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
          <td>$4$</td>
          <td>$5$</td>
        </tr>
        <tr>
          <th>Número de personas</th>
          <td>$20$</td>
          <td>$45$</td>
          <td>$40$</td>
          <td>$30$</td>
          <td>$20$</td>
          <td>$5$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong> el número total de personas de este grupo que son <strong>dueñas de mascotas</strong>.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Escriba</strong> el número modal de mascotas.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) Para estos datos, <strong>escriba</strong>:
          <div class="subapartado">(i) la mediana del número de mascotas;</div>
          <div class="subapartado">(ii) el cuartil inferior;</div>
          <div class="subapartado">(iii) el cuartil superior.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        La segunda pregunta pedía a cada miembro del grupo que indicara su edad y su mascota preferida. Los datos obtenidos se organizan en la siguiente tabla.
      </p>
      <table class="ib-table">
        <tr>
          <th rowspan="2">Mascota preferida</th>
          <th colspan="2">Edad</th>
        </tr>
        <tr>
          <th>Adolescente</th>
          <th>No adolescente</th>
        </tr>
        <tr>
          <td>gato</td>
          <td>$23$</td>
          <td>$32$</td>
        </tr>
        <tr>
          <td>perro</td>
          <td>$35$</td>
          <td>$23$</td>
        </tr>
        <tr>
          <td>ave</td>
          <td>$16$</td>
          <td>$13$</td>
        </tr>
        <tr>
          <td>otra</td>
          <td>$11$</td>
          <td>$7$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Escriba</strong> la razón de adolescentes a no adolescentes en su forma más simple.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Se realiza una prueba de $\\chi^2$ con un nivel de significación del $10\\%$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) <strong>Indique</strong>:
          <div class="subapartado">(i) la hipótesis nula;</div>
          <div class="subapartado">(ii) la hipótesis alternativa.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (f) <strong>Escriba</strong> el número de grados de libertad para esta prueba.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (g) <strong>Calcule</strong> el número esperado de adolescentes que prefieren los gatos.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (h) Utilice su calculadora de pantalla gráfica para <strong>hallar</strong> el valor $p$ de esta prueba.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (i) <strong>Indique</strong> la conclusión de esta prueba. <strong>Dé una razón</strong> para su respuesta.
        </div>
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
