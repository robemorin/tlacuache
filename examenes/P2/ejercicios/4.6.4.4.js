import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba chi-cuadrado de independencia y probabilidad en vuelos",
    tipo: 1,
    puntos: 16,
    traza: "2018MAYStudiesSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un día llegaron $180$ vuelos a un determinado aeropuerto. Se registró la distancia recorrida y el estado de llegada de cada vuelo entrante. El vuelo se clasificó como a tiempo, ligeramente retrasado o muy retrasado.</p>
      <p>Los resultados se muestran en la siguiente tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th colspan="2" rowspan="2" style="background: #fff; border-top: none; border-left: none;"></th>
            <th colspan="3">Distancia recorrida</th>
            <th rowspan="2">TOTAL</th>
          </tr>
          <tr>
            <th>A lo sumo<br>$500\\text{ km}$</th>
            <th>Entre $500\\text{ km}$<br>y $5000\\text{ km}$</th>
            <th>Al menos<br>$5000\\text{ km}$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th rowspan="3" style="writing-mode: vertical-rl; transform: rotate(180deg); padding: 8px 6px;">Estado de llegada</th>
            <th>A tiempo</th>
            <td>$19$</td>
            <td>$17$</td>
            <td>$16$</td>
            <td>$52$</td>
          </tr>
          <tr>
            <th>Ligeramente<br>retrasado</th>
            <td>$13$</td>
            <td>$18$</td>
            <td>$14$</td>
            <td>$45$</td>
          </tr>
          <tr>
            <th>Muy<br>retrasado</th>
            <td>$28$</td>
            <td>$15$</td>
            <td>$40$</td>
            <td>$83$</td>
          </tr>
          <tr>
            <th colspan="2">TOTAL</th>
            <td>$60$</td>
            <td>$50$</td>
            <td>$70$</td>
            <td>$180$</td>
          </tr>
        </tbody>
      </table>

      <p>Se lleva a cabo una prueba de $\\chi^2$ con un nivel de significación del $10\\%$ para determinar si el estado de llegada de los vuelos entrantes es independiente de la distancia recorrida.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> la hipótesis alternativa.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la frecuencia esperada de vuelos que recorren a lo sumo $500\\text{ km}$ y llegan ligeramente retrasados.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el número de grados de libertad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong>
          <div class="subapartado">(i) el estadístico $\\chi^2$;</div>
          <div class="subapartado">(ii) el valor $p$ asociado.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El valor crítico para esta prueba es $7.779$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Indique</strong>, dando una razón, si rechazaría la hipótesis nula.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se elige un vuelo al azar entre los $180$ vuelos registrados.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Escriba</strong> la probabilidad de que este vuelo haya llegado a tiempo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) Sabiendo que este vuelo no llegó muy retrasado, <strong>halle</strong> la probabilidad de que haya recorrido entre $500\\text{ km}$ y $5000\\text{ km}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se eligen dos vuelos al azar entre aquellos que llegaron ligeramente retrasados.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>Halle</strong> la probabilidad de que cada uno de estos vuelos haya recorrido al menos $5000\\text{ km}$.</div>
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
