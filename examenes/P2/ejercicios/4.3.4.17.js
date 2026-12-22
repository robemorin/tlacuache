import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y coeficiente r entre edad y peso",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>
      <p><strong>${i}.</strong> La siguiente tabla muestra el peso medio, $y\\text{ kg}$, de niños que tienen $x$ años de edad.</p>

      <table class="ib-table">
        <tr>
          <th>Edad ($x$ años)</th>
          <td>$1.25$</td>
          <td>$2.25$</td>
          <td>$3.5$</td>
          <td>$4.4$</td>
          <td>$5.85$</td>
        </tr>
        <tr>
          <th>Peso ($y\\text{ kg}$)</th>
          <td>$10$</td>
          <td>$13$</td>
          <td>$14$</td>
          <td>$17$</td>
          <td>$19$</td>
        </tr>
      </table>

      <p>La relación entre las variables se modeliza mediante la recta de regresión de ecuación $y = ax + b$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> el valor de $a$ y el de $b$.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> el coeficiente de correlación.</div>
        </div>
        <div class="apartado-pts">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice su ecuación para <strong>estimar</strong> el peso medio de un niño que tiene $1.95$ años de edad.</div>
        <div class="apartado-pts">[2]</div>
      </div>

      <div class="respuesta-box">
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
