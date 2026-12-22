import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución discreta y maximización del valor esperado",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>

      <p><strong>${i}.</strong> Una variable aleatoria discreta $X$ tiene la siguiente distribución de probabilidad.</p>

      <table class="datos">
        <tr>
          <th>$x$</th>
          <td>$0$</td>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X = x)$</th>
          <td>$q$</td>
          <td>$4p^2$</td>
          <td>$p$</td>
          <td>$0.7 - 4p^2$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Halle</strong> una expresión para $q$ en función de $p$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><span class="apartado-label">(i)</span><strong>Halle</strong> el valor de $p$ que produce el mayor valor posible de $\\text{E}(X)$.</div>
        <div class="puntos"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span><strong>A partir de lo anterior</strong>, <strong>halle</strong> el mayor valor posible de $\\text{E}(X)$.</div>
        <div class="puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
