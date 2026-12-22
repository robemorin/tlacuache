import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Variable aleatoria discreta y juego justo con dardos",
    tipo: 1,
    puntos: 7,
    traza: "2014NOVMSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra un tablero que está dividido en tres regiones, $\\text{A}$, $\\text{B}$ y $\\text{C}$.</p>
    <div class="figura">
      <svg width="160" height="160" viewBox="0 0 160 160" xmlns="http://www.w3.org/2000/svg">
        <circle cx="80" cy="80" r="70" fill="#9ca3af" stroke="#111" stroke-width="1.3"/>
        <circle cx="80" cy="80" r="46" fill="#d1d5db" stroke="#111" stroke-width="1.3"/>
        <circle cx="80" cy="80" r="22" fill="#ffffff" stroke="#111" stroke-width="1.3"/>
        <text x="34" y="42" font-family="Georgia, serif" font-size="13">A</text>
        <text x="52" y="60" font-family="Georgia, serif" font-size="13">B</text>
        <text x="75" y="85" font-family="Georgia, serif" font-size="13">C</text>
      </svg>
    </div>
    <p>Un juego consiste en que un jugador lanza un dardo al tablero. La siguiente tabla muestra la probabilidad de que el dardo dé en cada una de las regiones.</p>
    <table class="tabla-ib">
      <tr>
        <th>Región</th>
        <td>A</td>
        <td>B</td>
        <td>C</td>
      </tr>
      <tr>
        <th>Probabilidad</th>
        <td>$\\dfrac{5}{20}$</td>
        <td>$\\dfrac{4}{20}$</td>
        <td>$\\dfrac{1}{20}$</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> la probabilidad de que el dardo <strong>no</strong> dé en el tablero.</div>
      <div class="inciso-puntos">[3]</div>
    </div>

    <p>El jugador va ganando puntos, tal y como se muestra en la siguiente tabla.</p>
    <table class="tabla-ib">
      <tr>
        <th>Región</th>
        <td>A</td>
        <td>B</td>
        <td>C</td>
        <td>No da en el tablero</td>
      </tr>
      <tr>
        <th>Puntos</th>
        <td>$0$</td>
        <td>$q$</td>
        <td>$10$</td>
        <td>$-3$</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(b) Sabiendo que el juego es justo, <strong>halle</strong> el valor de $q$.</div>
      <div class="inciso-puntos">[4]</div>
    </div>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Evidencia de sumar probabilidades igual a 1: $p = 1 - \\frac{10}{20}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\frac{10}{20} \\left(= \\frac{1}{2}\\right)$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [3]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) Sustitución en $E(X) = 0$: $\\frac{4}{20}(q) + \\frac{1}{20}(10) + \\frac{10}{20}(-3) = 0$</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1)(A1)</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$4q + 10 - 30 = 0 \\implies q = 5$</span><span style="font-weight:700; white-space:nowrap;">A1 N2 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
