import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.4. Medidas de dispersión (rango, rango intercuartil, desviación estándar)",
    titulo: "Estadística descriptiva, probabilidad y distribución normal",
    tipo: 1,
    puntos: 15,
    traza: "2017MAYStudiesSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra la distribución de las calificaciones de un examen para $50$ alumnos del IB en el colegio Greendale.</p>

      <table class="ib-table">
        <tbody>
          <tr>
            <th>Calificación del examen</th>
            <td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td>
          </tr>
          <tr>
            <th>Frecuencia</th>
            <td>$1$</td><td>$3$</td><td>$7$</td><td>$13$</td><td>$11$</td><td>$10$</td><td>$5$</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong>:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) la calificación media de los alumnos en el examen;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) la desviación típica.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la mediana de las calificaciones de los alumnos en el examen.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se elige un alumno al azar entre estos $50$ alumnos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la probabilidad de que este alumno haya obtenido una calificación de $5$ o superior.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se elige un segundo alumno al azar entre estos $50$ alumnos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Sabiendo que el primer alumno elegido al azar obtuvo una calificación de $5$ o superior, <strong>halle</strong> la probabilidad de que ambos alumnos hayan obtenido una calificación de $6$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El número de minutos que los $50$ alumnos dedicaron a prepararse para el examen siguió una distribución normal con media de $105$ minutos y desviación típica de $20$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) (i) <strong>Calcule</strong> la probabilidad de que un alumno elegido al azar haya dedicado al menos $90$ minutos a prepararse para el examen.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Calcule</strong> el número esperado de alumnos que dedicaron al menos $90$ minutos a prepararse para el examen.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
