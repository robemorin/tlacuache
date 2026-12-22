import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba Chi-cuadrado: preferencia de TV y sexo",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se hizo una encuesta tomando una muestra aleatoria de personas y se les preguntó cuál era su programa de TV preferido. A estas personas se les agrupó por sexo y por el tipo de programas de TV que preferían ver (Deportes, Documentales, Informativos y programas de Telerrealidad).</p>
      <p>Los resultados se muestran en la siguiente tabla de contingencia:</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th></th>
            <th>Deportes</th>
            <th>Documentales</th>
            <th>Informativos</th>
            <th>Telerrealidad</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Hombres</th>
            <td>20</td>
            <td>24</td>
            <td>32</td>
            <td>11</td>
            <td>87</td>
          </tr>
          <tr>
            <th>Mujeres</th>
            <td>18</td>
            <td>30</td>
            <td>20</td>
            <td>25</td>
            <td>93</td>
          </tr>
          <tr>
            <th>Total</th>
            <td>38</td>
            <td>54</td>
            <td>52</td>
            <td>36</td>
            <td>180</td>
          </tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> el número esperado de mujeres que prefieren ver documentales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Se utiliza una prueba de $\\chi^2$ a un nivel de significación del $5\\%$ para determinar si el tipo de programa de TV que prefiere ver una persona es independiente del sexo.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Escriba</strong> el valor del parámetro $p$ para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Indique</strong> la conclusión de esta prueba. Dé una razón que <strong>justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
