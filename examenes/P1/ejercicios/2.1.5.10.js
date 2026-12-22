import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Evaluación, composición e inversa en tabla",
    tipo: 1,
    puntos: 5,
    traza: "2018NOVMSL01-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 5]</div>
      </div>
      <p><strong>${i}.</strong> Dos funciones, $f$ y $g$, aparecen definidas en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>$x$</th>
          <td>$-2$</td>
          <td>$1$</td>
          <td>$3$</td>
          <td>$6$</td>
        </tr>
        <tr>
          <th>$f(x)$</th>
          <td>$6$</td>
          <td>$3$</td>
          <td>$1$</td>
          <td>$-2$</td>
        </tr>
        <tr>
          <th>$g(x)$</th>
          <td>$-7$</td>
          <td>$-2$</td>
          <td>$5$</td>
          <td>$9$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $f(1)$.</div>
        <div class="apartado-pts">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $(g \\circ f)(1)$.</div>
        <div class="apartado-pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $g^{-1}(-2)$.</div>
        <div class="apartado-pts">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
