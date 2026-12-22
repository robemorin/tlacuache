import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Variable aleatoria discreta, valor esperado y dados",
    tipo: 1,
    puntos: 16,
    traza: "2022MAYAASL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 16]</span>
      </div>

      <p><strong>${i}.</strong> 
        Se tira un dado no equilibrado de cuatro caras, rotuladas $1, 2, 3$ y $4$, y se va anotando el resultado. Sea $X$ el resultado que se obtiene al tirar el dado. En la siguiente tabla se muestra la distribución de probabilidad de $X$, donde $p$ y $q$ son constantes.
      </p>

      <table class="tabla-ib">
        <tr>
          <th>$x$</th>
          <td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td>
        </tr>
        <tr>
          <th>$P(X = x)$</th>
          <td>$p$</td><td>$0.3$</td><td>$q$</td><td>$0.1$</td>
        </tr>
      </table>

      <p>Para esta distribución de probabilidad, se sabe que $\\mathrm{E}(X) = 2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Muestre que</strong> $p = 0.4$ y $q = 0.2$.
        </div>
        <span class="puntos">[5]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Halle</strong> $P(X > 2)$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <p>
        Nicky decide jugar a un juego con este dado de cuatro caras. En este juego está permitido tirar el dado cinco veces como máximo. La puntuación se calcula sumando los resultados de todas las tiradas. Nicky gana el juego si obtiene una puntuación de al menos diez.<br>
        Después de tirar el dado tres veces, la puntuación de Nicky es igual a cuatro.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span>Suponiendo que las tiradas del dado son independientes unas de otras, <strong>halle</strong> la probabilidad de que Nicky gane el juego.
        </div>
        <span class="puntos">[5]</span>
      </div>

      <p>
        David tiene dos pares de dados equilibrados de cuatro caras: un par amarillo y un par rojo.<br>
        Los dos dados amarillos tienen las caras rotuladas así: $1, 2, 3$ y $4$. Sea $S$ la suma que se obtiene al tirar los dos dados amarillos. A continuación se muestra la distribución de probabilidad de $S$.
      </p>

      <table class="tabla-ib">
        <tr>
          <th>$s$</th>
          <td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td><td>$6$</td><td>$7$</td><td>$8$</td>
        </tr>
        <tr>
          <th>$P(S = s)$</th>
          <td>$\\dfrac{1}{16}$</td><td>$\\dfrac{2}{16}$</td><td>$\\dfrac{3}{16}$</td><td>$\\dfrac{4}{16}$</td><td>$\\dfrac{3}{16}$</td><td>$\\dfrac{2}{16}$</td><td>$\\dfrac{1}{16}$</td>
        </tr>
      </table>

      <p>
        El primer dado rojo tiene las caras rotuladas así: $1, 2, 2$ y $3$. El segundo dado rojo tiene las caras rotuladas así: $1, a, a$ y $b$, donde $a < b$ y $a, b \\in \\mathbb{Z}^+$. La distribución de probabilidad de la suma que se obtiene al tirar el par rojo es igual a la distribución de la suma que se obtiene al tirar el par amarillo.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(d)</span><strong>Determine</strong> el valor de $b$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(e)</span><strong>Halle</strong> el valor de $a$, aportando pruebas que respalden su respuesta.
        </div>
        <span class="puntos">[2]</span>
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
