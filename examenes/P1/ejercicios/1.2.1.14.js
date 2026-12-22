import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Patrón de palos con progresión aritmética y suma",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Tomás está jugando con unos palos y con ellos forma los tres primeros diagramas de un patrón. Estos diagramas se muestran a continuación.</p>

      <div class="diagrama-centro">
        <svg width="520" height="105" viewBox="0 0 520 105" xmlns="http://www.w3.org/2000/svg">
          <!-- Diagrama 1 -->
          <g stroke="#111" stroke-width="2.5" stroke-linecap="round">
            <line x1="25" y1="15" x2="75" y2="15"/>
            <line x1="25" y1="70" x2="75" y2="70"/>
            <line x1="20" y1="20" x2="20" y2="65"/>
            <line x1="80" y1="20" x2="80" y2="65"/>
          </g>
          <text x="50" y="95" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Diagrama 1</text>

          <!-- Diagrama 2 -->
          <g stroke="#111" stroke-width="2.5" stroke-linecap="round">
            <line x1="130" y1="15" x2="180" y2="15"/>
            <line x1="130" y1="70" x2="180" y2="70"/>
            <line x1="190" y1="15" x2="240" y2="15"/>
            <line x1="190" y1="70" x2="240" y2="70"/>
            <line x1="125" y1="20" x2="125" y2="65"/>
            <line x1="185" y1="20" x2="185" y2="65"/>
            <line x1="245" y1="20" x2="245" y2="65"/>
          </g>
          <text x="185" y="95" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Diagrama 2</text>

          <!-- Diagrama 3 -->
          <g stroke="#111" stroke-width="2.5" stroke-linecap="round">
            <line x1="295" y1="15" x2="345" y2="15"/>
            <line x1="295" y1="70" x2="345" y2="70"/>
            <line x1="355" y1="15" x2="405" y2="15"/>
            <line x1="355" y1="70" x2="405" y2="70"/>
            <line x1="415" y1="15" x2="465" y2="15"/>
            <line x1="415" y1="70" x2="465" y2="70"/>
            <line x1="290" y1="20" x2="290" y2="65"/>
            <line x1="350" y1="20" x2="350" y2="65"/>
            <line x1="410" y1="20" x2="410" y2="65"/>
            <line x1="470" y1="20" x2="470" y2="65"/>
          </g>
          <text x="380" y="95" text-anchor="middle" font-family="Arial, sans-serif" font-size="12">Diagrama 3</text>
        </svg>
      </div>

      <p>Tomás continúa formando diagramas siguiendo este mismo patrón.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para formar el diagrama $n$ utiliza 52 palos. <strong>Halle</strong> el valor de $n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Tomás forma, en total, 24 diagramas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número total de palos que ha utilizado Tomás para formar estos 24 diagramas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
