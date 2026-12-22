import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética en peldaños de una escalera",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La empresa Snakezen's Ladders fabrica escaleras de diferentes longitudes. Todas las escaleras que fabrica la empresa tienen el mismo diseño, de modo que:</p>
      <ul style="list-style: none; padding-left: 36px;">
        <li>el primer peldaño está a $30\\text{ cm}$ de la base de la escalera,</li>
        <li>el segundo peldaño está a $57\\text{ cm}$ de la base de la escalera,</li>
        <li>la distancia entre el primer y el segundo peldaño es igual a la distancia entre todos los peldaños adyacentes de la escalera.</li>
      </ul>
      <p>La escalera del diagrama fue fabricada por esta empresa y tiene once peldaños igualmente espaciados.</p>

      <div class="nota-escala">el diagrama no está a escala</div>
      <div class="diagrama-centro">
        <svg width="260" height="270" viewBox="0 0 260 270" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <defs>
            <marker id="arrow-up" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,6 L3,0 L6,6 Z" fill="#111"/>
            </marker>
            <marker id="arrow-down" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
              <path d="M0,0 L3,6 L6,0 Z" fill="#111"/>
            </marker>
          </defs>
          <!-- Largueros -->
          <line x1="105" y1="10" x2="105" y2="260" stroke="#111" stroke-width="3"/>
          <line x1="155" y1="10" x2="155" y2="260" stroke="#111" stroke-width="3"/>
          <!-- 11 peldaños -->
          <line x1="105" y1="22" x2="155" y2="22" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="43" x2="155" y2="43" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="64" x2="155" y2="64" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="85" x2="155" y2="85" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="106" x2="155" y2="106" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="127" x2="155" y2="127" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="148" x2="155" y2="148" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="169" x2="155" y2="169" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="190" x2="155" y2="190" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="211" x2="155" y2="211" stroke="#111" stroke-width="2.5"/>
          <line x1="105" y1="232" x2="155" y2="232" stroke="#111" stroke-width="2.5"/>

          <!-- Cota 30 cm -->
          <line x1="92" y1="236" x2="92" y2="256" stroke="#111" stroke-width="1" marker-start="url(#arrow-up)" marker-end="url(#arrow-down)"/>
          <text x="84" y="250" text-anchor="end">30 cm</text>

          <!-- Cota 57 cm -->
          <line x1="168" y1="215" x2="168" y2="256" stroke="#111" stroke-width="1" marker-start="url(#arrow-up)" marker-end="url(#arrow-down)"/>
          <text x="176" y="240" text-anchor="start">57 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la distancia desde la base de esta escalera hasta el peldaño superior.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>La empresa también fabrica una escalera que tiene una longitud de $1050\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número máximo de peldaños en esta escalera de $1050\\text{ cm}$ de longitud.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
