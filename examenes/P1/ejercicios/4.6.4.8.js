import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba Chi-cuadrado: sexo y bebida preferida",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En la cafetería de un colegio anotan el sexo y la bebida preferida (té, café o chocolate caliente) de unos estudiantes. Los resultados se muestran en la siguiente tabla.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th></th>
            <th>Té</th>
            <th>Café</th>
            <th>Chocolate caliente</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Chicos</th>
            <td>$15$</td>
            <td>$15$</td>
            <td>$10$</td>
          </tr>
          <tr>
            <th>Chicas</th>
            <td>$10$</td>
            <td>$10$</td>
            <td>$30$</td>
          </tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el número total de estudiantes que participaron en la encuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>Se llevó a cabo una prueba de $\\chi^2$ a un nivel de significación del $5\\%$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la hipótesis nula para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Utilice la calculadora de pantalla gráfica para <strong>hallar</strong> el estadístico $\\chi^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El valor crítico, a un nivel de significación del $5\\%$, es igual a $5.99$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> la conclusión de esta prueba. Dé una respuesta razonada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
