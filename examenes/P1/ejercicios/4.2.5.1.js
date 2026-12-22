import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.5. Valores atípicos",
    titulo: "Valores atípicos y comparación en diagramas de caja",
    tipo: 1,
    puntos: 5,
    traza: "2022MAYAISL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una universidad imparte un curso de matemáticas por la mañana. A continuación se muestran los puntajes de una prueba de esta clase.</p>
      <div class="datos-lista">$25 \\quad 33 \\quad 51 \\quad 62 \\quad 63 \\quad 63 \\quad 70 \\quad 74 \\quad 79 \\quad 79 \\quad 81 \\quad 88 \\quad 90 \\quad 90 \\quad 98$</div>
      <p>Para estos datos, el cuartil inferior es $62$ y el cuartil superior es $88$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> el puntaje de $25$ no se consideraría un valor atípico.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>A continuación se muestra el diagrama de caja y bigotes correspondiente a estos puntajes.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-cuartil q="[25,62,74,88,98]" lim="0,100,10" d="10" dd="2" dim="160,460" xlabel="Puntajes de la prueba"></tlacuache-cuartil>
      </div>
      <p>La universidad imparte otra clase de matemáticas por la tarde. A continuación se muestra el diagrama de caja y bigotes de los puntajes de esta clase para la misma prueba.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-cuartil q="[18,54,82,88,98]" lim="0,100,10" d="10" dd="2" dim="160,460" xlabel="Puntajes de la prueba"></tlacuache-cuartil>
      </div>
      <p>Un investigador revisa los diagramas de caja y bigotes y cree que la clase de la tarde obtuvo mejores resultados que la clase de la mañana.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Con referencia a los diagramas de caja y bigotes, <strong>indique</strong> un aspecto que pueda respaldar la opinión del investigador y un aspecto que pueda contradecirla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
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
