import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Variable aleatoria discreta, valor esperado y juego justo",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAISL01-TZ2-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En un juego, se lanzan pelotas para acertar en un blanco. La variable aleatoria $X$ es el número de veces que se acierta en el blanco en cinco intentos. La distribución de probabilidad para $X$ se muestra en la siguiente tabla.</p>
      <table class="ib-table">
        <tr>
          <th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X = x)$</th><td>$0.15$</td><td>$0.2$</td><td>$k$</td><td>$0.16$</td><td>$2k$</td><td>$0.25$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El jugador tiene la oportunidad de ganar dinero según cuántas veces acierte en el blanco. La ganancia para el jugador, en $\\$$, se muestra en la siguiente tabla, donde una ganancia negativa significa que el jugador pierde dinero.</p>
      <table class="ib-table">
        <tr>
          <th>$x$</th><td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td>
        </tr>
        <tr>
          <th>Ganancia del jugador ($\\$$)</th><td>$-4$</td><td>$-3$</td><td>$-1$</td><td>$0$</td><td>$1$</td><td>$4$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong> si este juego es justo. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
