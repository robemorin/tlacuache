import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba Chi-cuadrado de independencia (género y profesión)",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Abhinav lleva a cabo una prueba de $\\chi^2$ a un nivel de significación del $1\\%$ para determinar si el sexo de las personas influye en el campo profesional que escogen: ingeniería, medicina o derecho.</p>
      <p>Hizo una encuesta en la que participaron $220$ personas. Los resultados se muestran en la siguiente tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th style="background: none; border-top: none; border-left: none;"></th>
            <th>Ingeniería</th>
            <th>Medicina</th>
            <th>Derecho</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Hombres</th>
            <td>$55$</td>
            <td>$30$</td>
            <td>$25$</td>
          </tr>
          <tr>
            <th>Mujeres</th>
            <td>$35$</td>
            <td>$45$</td>
            <td>$30$</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> la hipótesis nula, $\\text{H}_0$, para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el número esperado de ingenieros hombres.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor del parámetro $p$ para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Abhinav rechaza $\\text{H}_0$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Indique</strong> una razón que explique por qué Abhinav se está equivocando al hacer eso.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="10" color="gray" alto="27"></tlacuache-renglon>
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
