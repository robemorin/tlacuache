import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Variable aleatoria discreta y valor esperado",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAASL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>${i}.</strong> Una variable aleatoria discreta, $X$, tiene la siguiente distribución de probabilidad:</p>

    <table class="tabla-ib">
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
          <td>$0.41$</td>
          <td>$k - 0.28$</td>
          <td>$0.46$</td>
          <td>$0.29 - 2k^2$</td>
        </tr>
      </tbody>
    </table>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Muestre que</strong> $2k^2 - k + 0.12 = 0$.</div>
      <div class="puntos">[1]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> el valor de $k$, justificando su respuesta.</div>
      <div class="puntos">[3]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>A partir de lo anterior, halle</strong> $\\text{E}(X)$.</div>
      <div class="puntos">[2]</div>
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
