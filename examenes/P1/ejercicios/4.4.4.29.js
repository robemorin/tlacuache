import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y probabilidad de deportes",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>

      <p><strong>${i}.</strong> En una clase de $30$ alumnos hay $19$ que juegan al tenis, $3$ que juegan al tenis y al voleibol, y $6$ que no practican ninguno de los dos deportes.</p>
      <p>El siguiente diagrama de Venn muestra los sucesos «juega al tenis» y «juega al voleibol». Los valores $t$ y $v$ representan números de alumnos.</p>

      <div class="diagrama-box">
        <tlacuache-venn ancho="340" n="2" conjuntos="'juega al tenis','juega al voleibol'" s1="t" s2="3" s3="v" s4="6"></tlacuache-venn>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><span class="apartado-label">(i)</span><strong>Halle</strong> el valor de $t$.</div>
        <div class="puntos"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span><strong>Halle</strong> el valor de $v$.</div>
        <div class="puntos">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> la probabilidad de que un alumno de esta clase elegido al azar juegue al tenis o al voleibol, pero no a ambos.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
