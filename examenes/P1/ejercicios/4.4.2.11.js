import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.2. Probabilidad de sucesos combinados y mutuamente excluyentes",
    titulo: "Sucesos independientes y cotas de intersección",
    tipo: 1,
    puntos: 6,
    traza: "2022NOVAASL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
    </div>

    <p><strong>${i}.</strong> Para los sucesos $A$ y $B$, se cumple que $\\text{P}(A) = 0.3$ y $\\text{P}(B) = 0.8$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Determine</strong> el valor de $\\text{P}(A \\cap B)$ en el caso en el que los sucesos $A$ y $B$ son independientes.</div>
      <div class="puntos">[1]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span><strong>Determine</strong> el mínimo valor posible de $\\text{P}(A \\cap B)$.</div>
      <div class="puntos">[3]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><strong>Determine</strong> el máximo valor posible de $\\text{P}(A \\cap B)$. <strong>Justifique</strong> su respuesta.</div>
      <div class="puntos">[2]</div>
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
