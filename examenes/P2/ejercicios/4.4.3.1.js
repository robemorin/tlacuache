import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Sucesos independientes y probabilidad condicionada",
    tipo: 1,
    puntos: 7,
    traza: "2015NOVMSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2015NOVMSL02-TZ0-05</span>
      </div>

      <p><strong>${i}.</strong> Sean $C$ y $D$ sucesos independientes, con $\\text{P}(C) = 2k$ y $\\text{P}(D) = 3k^2$, donde $0 &lt; k &lt; 0.5$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> una expresión para $\\text{P}(C \\cap D)$ en función de $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) Sabiendo que $\\text{P}(C \\cap D) = 0.162$, <strong>halle</strong> $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> $\\text{P}(C' \\mid D)$.</div>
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
