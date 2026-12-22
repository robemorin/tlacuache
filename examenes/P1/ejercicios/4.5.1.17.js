import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Probabilidades y valor esperado de variable aleatoria discreta",
    tipo: 1,
    puntos: 8,
    traza: "2012MAYMSL01-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La variable aleatoria $X$ tiene la siguiente distribución de probabilidad, con $\\text{P}(X > 1) = 0.5$.</p>

      <table class="ib-table">
        <tr>
          <th>$x$</th>
          <td>$0$</td>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X = x)$</th>
          <td>$p$</td>
          <td>$q$</td>
          <td>$r$</td>
          <td>$0.2$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Halle</strong> el valor de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp;Dado que $\\text{E}(X) = 1.4$, <strong>halle</strong> el valor de $p$ y el de $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
