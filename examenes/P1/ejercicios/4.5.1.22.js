import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Progresión aritmética y distribución discreta de probabilidad",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAASL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> Considere una progresión aritmética con $u_1 = 0.6$ y $u_4 = 0.15$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> la diferencia común, $d$.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>La siguiente tabla muestra la distribución de probabilidad de una variable aleatoria discreta $X$ tal que $\\text{P}(X = n) = \\dfrac{u_n}{k}$, donde $n \\in \\mathbb{Z}^+$, $1 \\le n \\le 4$ y $k \\in \\mathbb{R}^+$.</p>

      <table class="tabla-ib">
        <tbody>
          <tr>
            <th>$n$</th>
            <td>1</td><td>2</td><td>3</td><td>4</td>
          </tr>
          <tr>
            <th>$\\text{P}(X = n)$</th>
            <td>$\\dfrac{0.6}{k}$</td><td>$\\dfrac{u_2}{k}$</td><td>$\\dfrac{u_3}{k}$</td><td>$\\dfrac{0.15}{k}$</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> el valor de $k$.</div>
        <div class="puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
