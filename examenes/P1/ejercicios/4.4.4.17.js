import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol: probabilidad de ganar en tenis",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La probabilidad de que Nikita gane un partido de tenis depende de la superficie de la pista en la que juegue. La probabilidad de que juegue en una pista de hierba es $0.4$.</p>
      <p>La probabilidad de que Nikita gane en una pista de hierba es $0.35$. La probabilidad de que Nikita gane cuando la pista no es de hierba es $0.25$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el siguiente diagrama de árbol.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama-centro">
        <svg width="460" height="210" viewBox="0 0 460 210" xmlns="http://www.w3.org/2000/svg" style="border: 1px solid #94a3b8; font-family: Arial, Helvetica, sans-serif; font-size: 13px;">
          <!-- Primer nivel -->
          <line x1="60" y1="105" x2="170" y2="55" stroke="#111" stroke-width="1.5"/>
          <line x1="60" y1="105" x2="170" y2="155" stroke="#111" stroke-width="1.5"/>
          <text x="100" y="72" text-anchor="middle">0.4</text>
          <line x1="85" y1="145" x2="120" y2="145" stroke="#111" stroke-width="1.2"/>
          <text x="176" y="59">hierba</text>
          <text x="176" y="159">no hierba</text>
          <!-- Segundo nivel (hierba) -->
          <line x1="250" y1="55" x2="360" y2="25" stroke="#111" stroke-width="1.5"/>
          <line x1="250" y1="55" x2="360" y2="85" stroke="#111" stroke-width="1.5"/>
          <text x="295" y="34" text-anchor="middle">0.35</text>
          <line x1="280" y1="84" x2="315" y2="84" stroke="#111" stroke-width="1.2"/>
          <text x="366" y="29">gana</text>
          <text x="366" y="89">pierde</text>
          <!-- Segundo nivel (no hierba) -->
          <line x1="250" y1="155" x2="360" y2="125" stroke="#111" stroke-width="1.5"/>
          <line x1="250" y1="155" x2="360" y2="185" stroke="#111" stroke-width="1.5"/>
          <text x="295" y="134" text-anchor="middle">0.25</text>
          <line x1="280" y1="184" x2="315" y2="184" stroke="#111" stroke-width="1.2"/>
          <text x="366" y="129">gana</text>
          <text x="366" y="189">pierde</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que Nikita gane un partido.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
