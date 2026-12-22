import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Patrón geométrico de cuadrados y término general",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL01-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Las siguientes figuras consisten en filas y columnas de cuadrados. Las figuras forman un patrón continuo. La Figura $1$ tiene dos filas y una columna. La Figura $2$ tiene tres filas y dos columnas.</p>
      <div class="figura-box">
        <svg width="460" height="145" viewBox="0 0 460 145" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, Helvetica, sans-serif; font-size: 11px;">
          <!-- Figura 1: 2x1 (x=25, y=28, cell=22) -->
          <text x="36" y="18" text-anchor="middle">Figura 1</text>
          <g stroke="#111" stroke-width="1.1" fill="none">
            <rect x="25" y="28" width="22" height="22"/><rect x="25" y="50" width="22" height="22"/>
          </g>
          <!-- Figura 2: 3x2 (x=85, y=28) -->
          <text x="107" y="18" text-anchor="middle">Figura 2</text>
          <g stroke="#111" stroke-width="1.1" fill="none">
            <rect x="85" y="28" width="44" height="66"/>
            <line x1="107" y1="28" x2="107" y2="94"/>
            <line x1="85" y1="50" x2="129" y2="50"/><line x1="85" y1="72" x2="129" y2="72"/>
          </g>
          <!-- Figura 3: 4x3 (x=175, y=28) -->
          <text x="208" y="18" text-anchor="middle">Figura 3</text>
          <g stroke="#111" stroke-width="1.1" fill="none">
            <rect x="175" y="28" width="66" height="88"/>
            <line x1="197" y1="28" x2="197" y2="116"/><line x1="219" y1="28" x2="219" y2="116"/>
            <line x1="175" y1="50" x2="241" y2="50"/><line x1="175" y1="72" x2="241" y2="72"/><line x1="175" y1="94" x2="241" y2="94"/>
          </g>
          <!-- Figura 4: 5x4 (x=290, y=28) -->
          <text x="334" y="18" text-anchor="middle">Figura 4</text>
          <g stroke="#111" stroke-width="1.1" fill="none">
            <rect x="290" y="28" width="88" height="110"/>
            <line x1="312" y1="28" x2="312" y2="138"/><line x1="334" y1="28" x2="334" y2="138"/><line x1="356" y1="28" x2="356" y2="138"/>
            <line x1="290" y1="50" x2="378" y2="50"/><line x1="290" y1="72" x2="378" y2="72"/>
            <line x1="290" y1="94" x2="378" y2="94"/><line x1="290" y1="116" x2="378" y2="116"/>
          </g>
        </svg>
      </div>
      <p>La Figura $5$ tiene $p$ filas y $q$ columnas.</p>
      <div class="inciso">
        <div class="inciso-texto">
          (a) <strong>Escriba</strong> el valor de
          <div class="subincisos">
            <div>(i) $p$;</div>
            <div>(ii) $q$.</div>
          </div>
        </div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <p>Cada cuadrado pequeño tiene un área de $1\\text{ cm}^2$. Sea $A_n$ el área total de la Figura $n$. La siguiente tabla muestra los cinco primeros valores de $A_n$.</p>
      <table class="datos">
        <tr>
          <th>$n$</th><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td>
        </tr>
        <tr>
          <th>$A_n$ ($\\text{cm}^2$)</th><td>$2$</td><td>$6$</td><td>$12$</td><td>$20$</td><td>$k$</td>
        </tr>
      </table>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> una expresión para $A_n$ en función de $n$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="6" color="gray" alto="25"></tlacuache-renglon>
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
