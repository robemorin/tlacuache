import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución discreta y valor esperado de suma de tarjetas",
    tipo: 1,
    puntos: 12,
    traza: "2009MAYMSL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">
        <h3>SECCIÓN B</h3>
        <p><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las hojas de respuesta provistas. Comience cada pregunta en una página nueva.</p>
      </div>
      <p>Dos cajas contienen tarjetas numeradas tal como se muestra a continuación.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="80" viewBox="0 0 360 80" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dos cajas con tarjetas numeradas 3, 4, 5 y 9, 10, 10">
          <!-- Caja 1 -->
          <rect x="10" y="10" width="155" height="60" fill="none" stroke="#111" stroke-width="1.5"/>
          <rect x="30" y="23" width="30" height="34" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="45" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#111">3</text>
          <rect x="72" y="23" width="30" height="34" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="87" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#111">4</text>
          <rect x="114" y="23" width="30" height="34" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="129" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#111">5</text>

          <!-- Caja 2 -->
          <rect x="195" y="10" width="155" height="60" fill="none" stroke="#111" stroke-width="1.5"/>
          <rect x="215" y="23" width="30" height="34" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="230" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#111">9</text>
          <rect x="257" y="23" width="30" height="34" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="272" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#111">10</text>
          <rect x="299" y="23" width="30" height="34" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <text x="314" y="45" text-anchor="middle" font-family="Georgia, serif" font-size="15" fill="#111">10</text>
        </svg>
      </div>
      <p>Se extraen dos tarjetas al azar, una de cada caja.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Copie y complete</strong> la siguiente tabla para mostrar los nueve resultados igualmente probables.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <table class="ib-table">
        <tr>
          <td>$3, 9$</td>
          <td style="width:90px;"></td>
          <td style="width:90px;"></td>
        </tr>
        <tr>
          <td>$3, 10$</td>
          <td></td>
          <td></td>
        </tr>
        <tr>
          <td>$3, 10$</td>
          <td></td>
          <td></td>
        </tr>
      </table>
      <p>Sea $S$ la suma de los números de las dos tarjetas.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> todos los valores posibles de $S$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de cada valor de $S$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el valor esperado de $S$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Anna participa en un juego en el que gana $\\$50$ si $S$ es par y pierde $\\$30$ si $S$ es impar. Anna juega $36$ veces. <strong>Halle</strong> la cantidad que espera tener al final de los $36$ juegos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
