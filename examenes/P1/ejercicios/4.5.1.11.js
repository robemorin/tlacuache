import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Parámetros de variable aleatoria discreta y valor esperado",
    tipo: 1,
    puntos: 6,
    traza: "2007NOVMSL01-TZ0-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una variable aleatoria discreta $X$ tiene la distribución de probabilidad que se muestra en la siguiente tabla.</p>
      <table class="ib-table">
        <tbody>
          <tr>
            <th>$x$</th>
            <td>$0$</td>
            <td>$1$</td>
            <td>$2$</td>
            <td>$3$</td>
          </tr>
          <tr>
            <th>$\\text{P}(X = x)$</th>
            <td>$0.1$</td>
            <td>$a$</td>
            <td>$0.3$</td>
            <td>$b$</td>
          </tr>
        </tbody>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $a + b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que $\\text{E}(X) = 1.5$, <strong>halle</strong> el valor de $a$ y el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
