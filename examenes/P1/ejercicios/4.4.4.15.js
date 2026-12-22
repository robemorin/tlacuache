import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol y probabilidad de llegada de equipaje",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sara vuela regularmente de Ginebra a Londres. Toma ya sea un vuelo directo o un vuelo no directo que pasa por Ámsterdam.</p>
      <p>Si toma un vuelo directo, la probabilidad de que su equipaje no llegue a Londres es $0.01$.<br>
      Si toma un vuelo no directo, la probabilidad de que su equipaje llegue a Londres es $0.95$.</p>
      <p>La probabilidad de que tome un vuelo no directo es $0.2$.</p>

      <div class="diagrama-centro">
        <svg width="460" height="220" viewBox="0 0 460 220" xmlns="http://www.w3.org/2000/svg" style="font-family: Arial, Helvetica, sans-serif; font-size: 12.5px;">
          <rect x="5" y="5" width="450" height="210" fill="none" stroke="#94a3b8" stroke-width="1"/>
          <!-- Rama 1 -->
          <line x1="65" y1="110" x2="155" y2="62" stroke="#111" stroke-width="1.3"/>
          <line x1="65" y1="110" x2="155" y2="158" stroke="#111" stroke-width="1.3"/>
          <!-- Hueco arriba y 0.2 abajo -->
          <line x1="95" y1="74" x2="122" y2="74" stroke="#111" stroke-width="1"/>
          <text x="108" y="152" text-anchor="middle" font-family="Georgia, serif">0.2</text>

          <text x="165" y="66">directo</text>
          <text x="165" y="154">no</text>
          <text x="165" y="170">directo</text>

          <!-- Ramas desde directo -->
          <line x1="215" y1="62" x2="305" y2="28" stroke="#111" stroke-width="1.3"/>
          <line x1="215" y1="62" x2="305" y2="96" stroke="#111" stroke-width="1.3"/>
          <line x1="245" y1="36" x2="272" y2="36" stroke="#111" stroke-width="1"/>
          <line x1="245" y1="90" x2="272" y2="90" stroke="#111" stroke-width="1"/>

          <text x="315" y="26">el equipaje</text>
          <text x="315" y="40">llega</text>
          <text x="315" y="92">el equipaje</text>
          <text x="315" y="106">no llega</text>

          <!-- Ramas desde no directo -->
          <line x1="215" y1="158" x2="305" y2="128" stroke="#111" stroke-width="1.3"/>
          <line x1="215" y1="158" x2="305" y2="192" stroke="#111" stroke-width="1.3"/>
          <text x="256" y="135" text-anchor="middle" font-family="Georgia, serif">0.95</text>
          <line x1="245" y1="188" x2="272" y2="188" stroke="#111" stroke-width="1"/>

          <text x="315" y="126">el equipaje</text>
          <text x="315" y="140">llega</text>
          <text x="315" y="188">el equipaje</text>
          <text x="315" y="202">no llega</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que el equipaje de Sara llegue a Londres.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
