import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de la altura de una noria",
    tipo: 1,
    puntos: 8,
    traza: "2016MAYMSL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ2-04</span>
      </div>

      <p><strong>${i}.</strong> La altura, $h$ metros, de un asiento de una noria al cabo de $t$ minutos viene dada por</p>
      <p style="text-align:center;">$$h(t) = -15\\cos 1.2t + 17,\\ \\text{para } t \\ge 0.$$</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la altura del asiento cuando $t = 0$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) El asiento alcanza por primera vez una altura de $20\\,\\text{m}$ al cabo de $k$ minutos. <strong>Halle</strong> $k$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Calcule</strong> el tiempo necesario para que el asiento dé una vuelta completa, dando su respuesta aproximada a una cifra decimal.</div>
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
