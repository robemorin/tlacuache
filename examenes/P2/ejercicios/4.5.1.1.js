import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución discreta y valor esperado de X",
    tipo: 1,
    puntos: 5,
    traza: "2015NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2015NOVMSL02-TZ0-02</span>
      </div>

      <p><strong>${i}.</strong> La siguiente tabla muestra la distribución de probabilidad de una variable aleatoria discreta $X$.</p>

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
          <td>$0.15$</td>
          <td>$k$</td>
          <td>$0.1$</td>
          <td>$2k$</td>
        </tr>
      </table>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> el valor de $k$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{E}(X)$.</div>
        <div class="inciso-puntos">[2]</div>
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
