import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Evaluación y composición de funciones en tabla",
    tipo: 1,
    puntos: 5,
    traza: "2022MAYAASL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 5]</span>
      </div>

      <p><strong>${i}.</strong> 
        La siguiente tabla muestra el valor de $f(x)$ y el de $g(x)$ para distintos valores de $x$.<br>
        Tanto $f$ como $g$ son funciones inyectivas.
      </p>

      <table class="tabla-ib">
        <tr>
          <th>$x$</th>
          <td>$-2$</td><td>$0$</td><td>$3$</td><td>$4$</td>
        </tr>
        <tr>
          <th>$f(x)$</th>
          <td>$8$</td><td>$4$</td><td>$0$</td><td>$-3$</td>
        </tr>
        <tr>
          <th>$g(x)$</th>
          <td>$-5$</td><td>$-2$</td><td>$4$</td><td>$0$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Halle</strong> $g(0)$.
        </div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Halle</strong> $(f \\circ g)(0)$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span><strong>Halle</strong> el valor de $x$ para el cual $f(x) = 0$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="27"></tlacuache-renglon>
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
