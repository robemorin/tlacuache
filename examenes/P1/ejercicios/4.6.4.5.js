import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.4. Prueba Chi-cuadrado de independencia",
    titulo: "Prueba Chi-cuadrado de independencia en hospital",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un hospital han recogido datos de $1000$ pacientes ingresados en cuatro plantas distintas para analizar la calidad de la atención sanitaria que reciben. Estos datos se reúnen en la siguiente tabla, donde se muestra el número de pacientes que contrajeron una infección durante su estancia en el hospital.</p>

      <table class="ib-table" style="width: 88%;">
        <thead>
          <tr>
            <th rowspan="2"></th>
            <th colspan="4">Planta</th>
            <th rowspan="2">Total</th>
          </tr>
          <tr>
            <th>Pasteur</th>
            <th>Nightingale</th>
            <th>Jenner</th>
            <th>Fleming</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>Pacientes infectados</th>
            <td>$44$</td><td>$27$</td><td>$13$</td><td>$16$</td><td>$100$</td>
          </tr>
          <tr>
            <th>Pacientes no infectados</th>
            <td>$281$</td><td>$303$</td><td>$182$</td><td>$134$</td><td>$900$</td>
          </tr>
          <tr>
            <th>Total</th>
            <td>$325$</td><td>$330$</td><td>$195$</td><td>$150$</td><td>$1000$</td>
          </tr>
        </tbody>
      </table>

      <p>Para ello, se llevó a cabo una prueba $\\chi^2$ a un nivel de significación del $5\\%$. El valor crítico correspondiente a esta prueba es $7.815$.</p>
      <p>La hipótesis nula correspondiente a esta prueba es:</p>
      <p style="margin-left: 24px;">$H_0$: El contraer una infección durante una estancia en el hospital es independiente de la planta en la que te ingresen.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la frecuencia esperada de pacientes que contrajeron una infección estando en la planta Nightingale.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Para esta prueba, <strong>escriba</strong> el estadístico $\\chi^2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Indique</strong>, dando una respuesta razonada, si se debería rechazar o no la hipótesis nula.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="7" color="gray" alto="26"></tlacuache-renglon>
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
