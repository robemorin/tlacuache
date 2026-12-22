import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba chi-cuadrado de independencia y probabilidad en tabla",
    tipo: 1,
    puntos: 15,
    traza: "2019MAYStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        En el Instituto Sila hay $110$ alumnos. Cada uno de ellos estudia exactamente un idioma; pueden elegir entre inglés, español o chino. La siguiente tabla muestra el número de alumnas y de alumnos que han elegido cada uno de estos idiomas.
      </p>

      <table class="ib-table">
        <thead>
          <tr>
            <th class="empty-cell" colspan="2"></th>
            <th colspan="3">Idioma elegido</th>
            <th class="empty-cell"></th>
          </tr>
          <tr>
            <th class="empty-cell" colspan="2"></th>
            <th>Inglés</th>
            <th>Español</th>
            <th>Chino</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th rowspan="2">Sexo del<br>alumno</th>
            <th>Mujer</th>
            <td>$25$</td>
            <td>$8$</td>
            <td>$10$</td>
            <td>$43$</td>
          </tr>
          <tr>
            <th>Hombre</th>
            <td>$21$</td>
            <td>$14$</td>
            <td>$32$</td>
            <td>$67$</td>
          </tr>
          <tr>
            <th class="empty-cell"></th>
            <th>Total</th>
            <td>$46$</td>
            <td>$22$</td>
            <td>$42$</td>
            <td>$110$</td>
          </tr>
        </tbody>
      </table>

      <p>
        Se llevó a cabo una prueba de $\\chi^2$ a un nivel de significación del $5\\%$ para analizar la relación que existe entre el sexo del alumno y el idioma que decide estudiar.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la hipótesis nula ($\\text{H}_0$), para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Indique</strong> el número de grados de libertad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) Utilizando la calculadora de pantalla gráfica, <strong>escriba</strong>
          <div class="subapartado">(i) la frecuencia esperada de alumnas (mujeres) que deciden estudiar chino;</div>
          <div class="subapartado">(ii) el estadístico $\\chi^2$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El valor crítico para esta prueba, a un nivel de significación del $5\\%$, es igual a $5.99$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> si $\\text{H}_0$ se debería (o no) rechazar. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) Se elige al azar a un alumno (hombre o mujer) de este instituto.
          <div class="subapartado">(i) <strong>Halle</strong> la probabilidad de que el alumno o la alumna no esté estudiando español.</div>
          <p style="margin: 8px 0 6px 24px;">Se elige al azar a otro alumno (hombre o mujer) de este instituto.</p>
          <div class="subapartado">(ii) <strong>Halle</strong> la probabilidad de que ninguno de los dos alumnos (o alumnas) estén estudiando español.</div>
          <div class="subapartado">(iii) <strong>Halle</strong> la probabilidad de que al menos uno de los dos alumnos sea mujer.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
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
