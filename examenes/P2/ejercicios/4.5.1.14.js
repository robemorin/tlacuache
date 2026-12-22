import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución discreta polinómica y valor esperado",
    tipo: 1,
    puntos: 5,
    traza: "2023NOVAASL02-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 5]</div>
    </div>

    <p><strong>${i}.</strong> La siguiente tabla muestra la distribución de probabilidad de una variable aleatoria discreta $X$, donde $a, k \\in \\mathbb{R}^+$.</p>

    <table class="datos">
      <tr>
        <th>$x$</th>
        <td>$1$</td>
        <td>$2$</td>
        <td>$3$</td>
        <td>$4$</td>
      </tr>
      <tr>
        <th>$\\mathrm{P}(X = x)$</th>
        <td>$k$</td>
        <td>$k^2$</td>
        <td>$a$</td>
        <td>$k^3$</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">Sabiendo que $\\mathrm{E}(X) = 2.3$, <strong>halle</strong> el valor de $a$.</div>
      <div class="inciso-puntaje">[5]</div>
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
