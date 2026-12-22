import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Probabilidad sin reposición y juego justo (E(M))",
    tipo: 1,
    puntos: 15,
    traza: "2018NOVMSL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 15]</div>
      </div>
      <p><strong>${i}.</strong> Una bolsa contiene $n$ canicas, de las cuales dos son azules. Hayley decide jugar a un juego en el que va extrayendo canicas de la bolsa al azar, una tras otra y sin reposición. El juego termina cuando Hayley extrae una canica azul.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong>, en función de $n$, la probabilidad de que el juego termine en la
          <div class="subapartado">(i) primera extracción;</div>
          <div class="subapartado">(ii) segunda extracción.</div>
        </div>
        <div class="apartado-pts">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Sea $n = 5$. <strong>Halle</strong> la probabilidad de que el juego termine en la
          <div class="subapartado">(i) tercera extracción;</div>
          <div class="subapartado">(ii) cuarta extracción.</div>
        </div>
        <div class="apartado-pts">[4]</div>
      </div>

      <p>Hayley juega a este juego con $n = 5$. Paga $\\$20$ por jugar, pero con el juego puede ganar dinero, dependiendo del número de extracciones que tarde en sacar una canica azul. No gana nada de dinero si saca una canica azul en la primera extracción. Sea $M$ la cantidad de dinero que gana jugando a este juego. Esta información se muestra en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Número de extracciones</th>
          <td>$1$</td>
          <td>$2$</td>
          <td>$3$</td>
          <td>$4$</td>
        </tr>
        <tr>
          <th>Dinero que gana ($\\$M$)</th>
          <td>$0$</td>
          <td>$20$</td>
          <td>$8k$</td>
          <td>$12k$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $k$ que hace que este sea un juego justo.</div>
        <div class="apartado-pts">[7]</div>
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
