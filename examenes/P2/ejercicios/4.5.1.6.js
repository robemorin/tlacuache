import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución discreta y extremos del valor esperado",
    tipo: 1,
    puntos: 7,
    traza: "2019NOVMSL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
      </div>

      <p><strong>${i}.</strong> La siguiente tabla muestra la distribución de probabilidad de una variable aleatoria discreta $X$, con $a \\ge 0$ y $b \\ge 0$.</p>

      <table class="datos">
        <tr>
          <th>$x$</th>
          <td>$1$</td>
          <td>$4$</td>
          <td>$a$</td>
          <td>$a + b - 0.5$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X = x)$</th>
          <td>$0.2$</td>
          <td>$0.5$</td>
          <td>$b$</td>
          <td>$a$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Muestre que</strong> $b = 0.3 - a$.</div>
        <div class="puntos">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> la diferencia entre el mayor valor posible de la esperanza matemática y el menor valor posible de la esperanza matemática.</div>
        <div class="puntos">[6]</div>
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
