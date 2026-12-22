import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Suma de dos progresiones geométricas en notación sigma",
    tipo: 1,
    puntos: 7,
    traza: "2019MAYMSL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> 
        Los primeros términos de una progresión geométrica infinita, $u_n$, son $2,\\, 6,\\, 18,\\, 54,\\, \\ldots$.<br>
        Los primeros términos de una segunda progresión geométrica infinita, $v_n$, son $2,\\, -6,\\, 18,\\, -54,\\, \\ldots$.
      </p>
      <p>Los términos de una tercera sucesión, $w_n$, se definen como $w_n = u_n + v_n$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <strong>Escriba</strong> los primeros tres términos <strong>no nulos</strong> de $w_n$.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>La serie finita $\\displaystyle\\sum_{k=1}^{225} w_k$ también puede escribirse en la forma $\\displaystyle\\sum_{k=0}^{m} 4r^k$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Halle</strong> el valor de</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(i)</span> $r$;</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span> $m$.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
