import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Probabilidad de sucesos independientes y unión",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVMSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016NOVMSL01-TZ0-05</span>
      </div>

      <p><strong>${i}.</strong> Los sucesos $A$ y $B$ son independientes, siendo $\\text{P}(A \\cap B) = 0.2$ y $\\text{P}(A' \\cap B) = 0.6$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{P}(B)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{P}(A \\cup B)$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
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
