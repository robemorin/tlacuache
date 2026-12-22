import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Variable aleatoria discreta y probabilidad condicionada",
    tipo: 1,
    puntos: 8,
    traza: "2017NOVMSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una variable aleatoria discreta $X$ tiene la siguiente distribución de probabilidad.</p>

    <table class="ib-table">
      <tr>
        <th>$X$</th>
        <td>$0$</td>
        <td>$1$</td>
        <td>$2$</td>
        <td>$3$</td>
      </tr>
      <tr>
        <th>$\\text{P}(X = x)$</th>
        <td>$0.475$</td>
        <td>$2k^2$</td>
        <td>$\\dfrac{k}{10}$</td>
        <td>$6k^2$</td>
      </tr>
    </table>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $k$.</div>
      <div class="apartado-pts">[4]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> $\\text{P}(X = 2)$.</div>
      <div class="apartado-pts">[1]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> $\\text{P}(X = 2 \\mid X > 0)$.</div>
      <div class="apartado-pts">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="13" color="gray" alto="26"></tlacuache-renglon>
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
