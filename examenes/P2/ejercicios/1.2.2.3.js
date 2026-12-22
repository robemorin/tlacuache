import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica: razón y sumas parciales",
    tipo: 1,
    puntos: 7,
    traza: "2015NOVMSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2015NOVMSL02-TZ0-04</span>
      </div>

      <p><strong>${i}.</strong> Los tres primeros términos de una progresión geométrica son $u_1 = 0.64$, $u_2 = 1.6$ y $u_3 = 4$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> el valor de $r$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $S_6$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> el menor valor de $n$ para el cual $S_n &gt; 75\\,000$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
