import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Probabilidad de unión y complemento de sucesos",
    tipo: 1,
    puntos: 4,
    traza: "2023NOVAASL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 4]</div>
    </div>

    <p><strong>${i}.</strong> Los sucesos $A$ y $B$ son tales que $\\text{P}(A) = 0.65$, $\\text{P}(B) = 0.75$ y $\\text{P}(A \\cap B) = 0.6$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{P}(A \\cup B)$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) A partir de lo anterior, o de otro modo, <strong>halle</strong> $\\text{P}(A' \\cap B')$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="14" color="gray" alto="26"></tlacuache-renglon>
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
