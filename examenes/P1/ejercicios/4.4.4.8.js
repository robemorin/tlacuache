import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad condicionada (torneo tenis)",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Andre va a jugar la semifinal de un torneo de tenis. Si Andre gana la semifinal, pasará a la final. Si Andre pierde la semifinal, <strong>no</strong> pasará a la final. Si Andre gana la final, será el campeón del torneo.</p>
      <p>La probabilidad de que Andre gane la semifinal es igual a $p$. Si Andre gana la semifinal, entonces la probabilidad de que sea el campeón del torneo es igual a $0.6$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> los valores del siguiente diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="diagrama-centro">
        <svg width="420" height="170" viewBox="0 0 420 170">
          <g stroke="#111" stroke-width="1.4" fill="none" font-family="Arial, Helvetica, sans-serif" font-size="12">
            <line x1="30" y1="95" x2="140" y2="50"/>
            <line x1="30" y1="95" x2="140" y2="140"/>
            <line x1="230" y1="50" x2="320" y2="25"/>
            <line x1="230" y1="50" x2="320" y2="75"/>
            <g stroke="none" fill="#111">
              <text x="75" y="62">$p$</text>
              <text x="65" y="130">$1 - p$</text>
              <text x="145" y="47">Andre gana</text>
              <text x="145" y="61">la semifinal</text>
              <text x="145" y="137">Andre pierde</text>
              <text x="145" y="151">la semifinal</text>
              <text x="260" y="28">____</text>
              <text x="260" y="80">____</text>
              <text x="325" y="22">Andre gana</text>
              <text x="325" y="36">la final</text>
              <text x="325" y="72">Andre pierde</text>
              <text x="325" y="86">la final</text>
            </g>
          </g>
        </svg>
      </div>
      <p>La probabilidad de que Andre no sea el campeón del torneo es igual a $0.58$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sabiendo que Andre no fue el campeón del torneo, <strong>halle</strong> la probabilidad de que perdiera en la semifinal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
