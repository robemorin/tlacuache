import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética: diferencia, término y suma",
    tipo: 1,
    puntos: 7,
    traza: "2013MAYMSL02-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una progresión aritmética está dada por $5, 8, 11, \\dots$.</p>
      <div class="parte">
        <div class="parte-texto">(a) <strong>Escriba</strong> el valor de $d$.</div>
        <div class="parte-puntos">[1]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(b) <strong>Halle</strong>
          <div class="subparte">(i) $u_{100}$;</div>
          <div class="subparte">(ii) $S_{100}$.</div>
        </div>
        <div class="parte-puntos">[4]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(c) Sabiendo que $u_n = 1502$, <strong>halle</strong> el valor de $n$.</div>
        <div class="parte-puntos">[2]</div>
      </div>
      <div class="espacio-respuesta">
        <tlacuache-renglon n="12" color="#cbd5e1"></tlacuache-renglon>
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
