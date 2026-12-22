import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Crecimiento porcentual y regresión lineal de salarios",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAASL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> Gemma y Kaia empezaron a trabajar el 1 de enero de 2011 para empresas distintas.</p>
      <p>El salario anual inicial de Gemma era de $45\\,000$ dólares ($\\$$) y su salario anual ha aumentado un $2\\%$ el 1 de enero de cada año posterior a 2011.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> cuál fue el salario anual de Gemma en el año 2021, redondeando al número entero de dólares más próximo.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>El salario anual de Kaia depende de una evaluación anual de su rendimiento. En la siguiente tabla se muestra el salario de Kaia en los años 2011, 2013, 2014, 2018 y 2022.</p>

      <table class="tabla-ib">
        <tr>
          <th>Año ($x$)</th>
          <td>$2011$</td>
          <td>$2013$</td>
          <td>$2014$</td>
          <td>$2018$</td>
          <td>$2022$</td>
        </tr>
        <tr>
          <th>Salario anual ($S\\ \\$$)</th>
          <td>$45\\,000$</td>
          <td>$47\\,200$</td>
          <td>$48\\,500$</td>
          <td>$53\\,000$</td>
          <td>$57\\,000$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> Suponiendo que el salario anual de Kaia se puede modelizar aproximadamente mediante la ecuación $S = ax + b$, <strong>muestre que</strong>, según este modelo, en el año 2021 Kaia tuvo un salario mayor que el de Gemma.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
