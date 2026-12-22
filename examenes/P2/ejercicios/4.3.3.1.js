import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.3. Coeficiente de correlación de rangos de Spearman",
    titulo: "Diagrama de caja, regresión lineal y correlación de Spearman",
    tipo: 1,
    puntos: 18,
    traza: "2021MAYAISL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Como parte de su exploración matemática sobre libros clásicos, Jason investigó el tiempo que tardaron los alumnos de su colegio en leer el libro <em>El viejo y el mar</em>. Recopiló sus datos deteniendo y preguntando a los alumnos en el pasillo del colegio, hasta alcanzar su objetivo de $10$ alumnos de <strong>cada una</strong> de las clases de literatura de su colegio.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Indique</strong> cuál de los dos métodos de muestreo, sistemático o por cuotas, ha utilizado Jason.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Jason construyó el siguiente diagrama de caja y bigotes para mostrar el número de horas que los alumnos de la muestra tardaron en leer este libro.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-cuartil q="[5,7,10,15,25]" lim="0,25,5" d="5" dd="1" dim="200,460" xlabel="Número de horas"></tlacuache-cuartil>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Escriba</strong> la mediana del tiempo para leer el libro.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Calcule</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Mackenzie, integrante de la muestra, tardó $25$ horas en leer la novela. Jason cree que el tiempo de Mackenzie no es un dato atípico (<em>outlier</em>).</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Determine</strong> si Jason tiene razón. <strong>Justifique</strong> su razonamiento.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Para cada alumno entrevistado, Jason registró el tiempo tardado en leer <em>El viejo y el mar</em> ($x$), medido en horas, y lo emparejó con su puntuación porcentual en el examen final ($y$). Estos datos se representan en el diagrama de dispersión.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="270" x-min="0" x-max="32" y-min="30" y-max="105"
            x-step="10" y-step="20" x-label="tiempo (horas)" y-label="porcentaje en el examen" grid="major">
          <tlacuache-plot points="5,98; 5.1,90; 5.3,94; 5.6,89; 5.8,92; 6.1,91; 6.3,88; 6.5,91; 6.8,87; 7.2,86; 7.4,88; 7.8,85; 8.0,84; 8.5,87; 8.8,82; 9.1,84; 9.5,81; 10.0,80; 10.2,78; 10.6,76; 11.0,75; 13.0,74; 13.8,76; 14.2,74; 15.0,73; 15.8,65; 17.0,64; 18.0,66; 19.5,60; 20.0,65; 23.0,60; 24.0,73; 24.0,59; 24.8,60; 25.0,44" point-style="dot" color="black" size="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Describa</strong> la correlación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Jason calcula correctamente que la ecuación de la recta de regresión de $y$ sobre $x$ para estos alumnos es</p>
      <p style="text-align:center;">$$y = -1.54x + 98.8\\,.$$</p>
      <p>Utiliza la ecuación para estimar la puntuación porcentual en el examen final de un alumno que leyó el libro en $1.5$ horas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Halle</strong> la puntuación porcentual calculada por Jason.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) &nbsp; <strong>Indique</strong> si es válido utilizar la recta de regresión de $y$ sobre $x$ para la estimación de Jason. <strong>Dé una razón</strong> para su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Jason encontró un sitio web que clasificaba los «50 mejores» libros clásicos. Eligió al azar ocho de estos libros clásicos y registró el número de páginas. Por ejemplo, el Libro H ocupa el puesto $44$ y tiene $281$ páginas. Estos datos se muestran en la tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Libro</th>
          <td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td>
        </tr>
        <tr>
          <th>Número de páginas ($n$)</th>
          <td>$4215$</td><td>$863$</td><td>$585$</td><td>$1225$</td><td>$366$</td><td>$209$</td><td>$624$</td><td>$281$</td>
        </tr>
        <tr>
          <th>Clasificación Top 50 ($t$)</th>
          <td>$1$</td><td>$2$</td><td>$5$</td><td>$7$</td><td>$13$</td><td>$22$</td><td>$40$</td><td>$44$</td>
        </tr>
      </table>

      <p>Jason pretende analizar los datos utilizando el coeficiente de correlación por rangos de Spearman, $r_s$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) &nbsp; <strong>Copie y complete</strong> la información de la siguiente tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <table class="ib-table">
        <tr>
          <th>Libro</th>
          <td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td><td>G</td><td>H</td>
        </tr>
        <tr>
          <th>Rango – Número de páginas</th>
          <td>$1$</td><td style="width:36px;"></td><td style="width:36px;"></td><td style="width:36px;"></td><td style="width:36px;"></td><td style="width:36px;"></td><td style="width:36px;"></td><td style="width:36px;"></td>
        </tr>
        <tr>
          <th>Rango – Clasificación Top 50</th>
          <td>$1$</td><td></td><td></td><td></td><td></td><td></td><td></td><td></td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (i) &nbsp; (i) &nbsp; <strong>Calcule</strong> el valor de $r_s$.<br>
          <span class="subapartado">(ii) &nbsp; <strong>Interprete</strong> su resultado.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
