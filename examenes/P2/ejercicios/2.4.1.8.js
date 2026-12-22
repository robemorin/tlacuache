import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial de población de aves",
    tipo: 1,
    puntos: 8,
    traza: "2016MAYMSL02-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ1-07</span>
      </div>

      <p><strong>${i}.</strong> <strong>Nota: Una década equivale a $10$ años.</strong></p>

      <p>Una población de aves poco comunes, $P_t$, puede modelizarse mediante la ecuación $P_t = P_0 \\mathrm{e}^{kt}$, donde $P_0$ es la población inicial y $t$ se mide en décadas. Al cabo de una década, se estima que $\\dfrac{P_1}{P_0} = 0.9$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;(i) &nbsp;<strong>Halle</strong> el valor de $k$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) &nbsp;<strong>Interprete</strong> el significado del valor de $k$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el menor número entero de años para el cual $\\dfrac{P_t}{P_0} &lt; 0.75$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
