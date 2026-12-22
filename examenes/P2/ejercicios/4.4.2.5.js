import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Sucesos independientes y probabilidad condicionada",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAASL02-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>${i}.</strong> 
      Sean $A$ y $B$ dos sucesos independientes tales que $\\text{P}(A \\cap B') = 0.16$ y $\\text{P}(A' \\cap B) = 0.36$.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span>Sabiendo que $\\text{P}(A \\cap B) = x$, <strong>halle</strong> el valor de $x$.</div>
      <div class="puntos">[4]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Halle</strong> $\\text{P}(A' \\mid B')$.</div>
      <div class="puntos">[2]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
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
