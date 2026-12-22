import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Probabilidad con dados, distribución discreta y esperanza",
    tipo: 1,
    puntos: 16,
    traza: "2019MAYMSL02-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 16]</span>
      </div>

      <p><strong>${i}.</strong> Hay tres dados equilibrados de seis caras. Cada dado tiene dos caras verdes, dos caras amarillas y dos caras rojas.</p>
      <p>Se lanzan los tres dados.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <span class="apartado-label">(i)</span> <strong>Halle</strong> la probabilidad de obtener exactamente una cara roja.</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span> <strong>Halle</strong> la probabilidad de obtener dos o más caras rojas.</div>
        <span class="puntos">[5]</span>
      </div>

      <p>Ted juega un juego utilizando estos dados. Las reglas son las siguientes:</p>
      <ul class="reglas-lista">
        <li>Jugar un turno consiste en lanzar los tres dados.</li>
        <li>Gana $\\$10$ por cada cara verde obtenida y suma esta cantidad a sus ganancias acumuladas.</li>
        <li>Después de un turno, Ted puede:
          <ul>
            <li>terminar el juego (y quedarse con sus ganancias), o</li>
            <li>jugar otro turno (e intentar aumentar sus ganancias).</li>
          </ul>
        </li>
        <li>Si en un turno salen dos o más caras rojas, pierde todas sus ganancias y el juego termina.</li>
      </ul>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Muestre que</strong>, después de un turno, la probabilidad de que Ted sume exactamente $\\$10$ a sus ganancias es $\\dfrac{1}{3}$.</div>
        <span class="puntos">[5]</span>
      </div>

      <p>La variable aleatoria $D$ ($\\$$) representa cuánto se añade a sus ganancias después de un turno.</p>
      <p>La siguiente tabla muestra la distribución de $D$, donde $\\$w$ representa sus ganancias acumuladas en el juego hasta ese momento.</p>

      <table class="datos">
        <tr>
          <th>$D$ ($\\$$)</th>
          <td>$-w$</td>
          <td>$0$</td>
          <td>$10$</td>
          <td>$20$</td>
          <td>$30$</td>
        </tr>
        <tr>
          <th>$\\text{P}(D = d)$</th>
          <td>$x$</td>
          <td>$y$</td>
          <td>$\\dfrac{1}{3}$</td>
          <td>$\\dfrac{2}{9}$</td>
          <td>$\\dfrac{1}{27}$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span> <span class="apartado-label">(i)</span> <strong>Escriba</strong> el valor de $x$.</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span> <strong>A partir de lo anterior, halle</strong> el valor de $y$.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>Ted siempre jugará otro turno si espera un aumento en sus ganancias.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span> <strong>Halle</strong> el menor valor de $w$ para el cual Ted debería terminar el juego en lugar de jugar otro turno.</div>
        <span class="puntos">[3]</span>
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
