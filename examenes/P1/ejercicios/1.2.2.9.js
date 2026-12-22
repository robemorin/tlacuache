import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica en ascenso de globo aerostático",
    tipo: 1,
    puntos: 6,
    traza: "2021MAYAIHL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un meteorólogo decide modelizar la altura a la que se encuentra un globo aerostático que se ha lanzado desde el suelo. El modelo supone que el globo se mueve verticalmente hacia arriba y que recorre $450$ metros en el primer minuto.</p>
      <p>Debido a que la temperatura va bajando a medida que el globo asciende, la velocidad del globo irá disminuyendo de manera continua. El modelo sugiere que, en un minuto dado, el globo solo recorrerá un $82\\%$ de la distancia recorrida en el minuto anterior.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> a qué altura llegará el globo en los primeros $10$ minutos después de ser lanzado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) El globo tiene que alcanzar una altura de al menos $2520$ metros.<br><strong>Determine</strong> si alcanzará esa altura.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Sugiera</strong> una limitación del modelo dado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
