import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba Chi-cuadrado: edad y destino turístico",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La gerente de una agencia de viajes encuestó a $1200$ viajeros. Quería averiguar si existía una relación entre la edad de un viajero y su destino preferido. Se pidió a los viajeros que completaran la siguiente encuesta.</p>
      <div class="encuesta-box">
        <h4>Encuesta para viajeros</h4>
        <p style="margin: 6px 0 4px 0;">Mi edad es:</p>
        <table class="ib-table">
          <tr>
            <th>25 o menos</th>
            <th>26–40</th>
            <th>41–60</th>
            <th>61 o más</th>
          </tr>
          <tr>
            <td class="celda-sombreada"></td>
            <td class="celda-sombreada"></td>
            <td class="celda-sombreada"></td>
            <td class="celda-sombreada"></td>
          </tr>
        </table>
        <p style="margin: 10px 0 4px 0;">Mi destino preferido es:</p>
        <table class="ib-table">
          <tr>
            <th>Nueva York</th>
            <th>Tokio</th>
            <th>Melbourne</th>
            <th>Dubái</th>
            <th>Marrakech</th>
          </tr>
          <tr>
            <td class="celda-sombreada"></td>
            <td class="celda-sombreada"></td>
            <td class="celda-sombreada"></td>
            <td class="celda-sombreada"></td>
            <td class="celda-sombreada"></td>
          </tr>
        </table>
      </div>
      <p>Se llevó a cabo una prueba $\\chi^2$, con un nivel de significación del $5\\%$, sobre los datos recopilados.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la hipótesis nula.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número de grados de libertad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El valor crítico de esta prueba $\\chi^2$ es $21.026$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Utilice esta información para <strong>escribir</strong> los valores del estadístico $\\chi^2$ para los cuales se rechaza la hipótesis nula.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>De los viajeros que participaron en la encuesta, $285$ tenían $61$ años o más y $420$ preferían Tokio.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el número esperado de viajeros que preferían Tokio y tenían $61$ años o más.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
