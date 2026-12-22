import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Identificación de progresiones aritmética y geométrica",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra los cinco primeros términos de tres progresiones: $u_n$, $v_n$ y $w_n$.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th rowspan="2" style="background: none; border-top: none; border-left: none;"></th>
            <th colspan="5">$n$</th>
          </tr>
          <tr>
            <th>$1$</th>
            <th>$2$</th>
            <th>$3$</th>
            <th>$4$</th>
            <th>$5$</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th>$u_n$</th>
            <td>$10$</td>
            <td>$20$</td>
            <td>$40$</td>
            <td>$80$</td>
            <td>$160$</td>
          </tr>
          <tr>
            <th>$v_n$</th>
            <td>$10$</td>
            <td>$20$</td>
            <td>$30$</td>
            <td>$60$</td>
            <td>$100$</td>
          </tr>
          <tr>
            <th>$w_n$</th>
            <td>$10$</td>
            <td>$20$</td>
            <td>$30$</td>
            <td>$40$</td>
            <td>$50$</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> cuál de estas progresiones es
          <div class="subapartado">(i) aritmética;</div>
          <div class="subapartado">(ii) geométrica.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor exacto del $11.^\\circ$ término de la progresión geométrica.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la suma de los $20$ primeros términos de la progresión aritmética.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="10" color="gray" alto="27"></tlacuache-renglon>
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
