import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagrama de caja y bigotes y rango intercuartil de datos",
    tipo: 1,
    puntos: 6,
    traza: "2007MAYMSL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se tiene el siguiente conjunto de datos:</p>
      <p style="text-align:center;">$18;\\; 18;\\; 19;\\; 19;\\; 20;\\; 22;\\; 22;\\; 23;\\; 27;\\; 28;\\; 28;\\; 31;\\; 34;\\; 34;\\; 36.$</p>
      <p>A continuación se muestra el diagrama de caja y bigote para estos datos.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="400" height="90" viewBox="0 0 400 90" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="14">
          <!-- Bigote izquierdo -->
          <line x1="40" y1="35" x2="100" y2="35" stroke="#111" stroke-width="1.6"/>
          <!-- Caja -->
          <rect x="100" y="15" width="180" height="40" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Mediana -->
          <line x1="150" y1="15" x2="150" y2="55" stroke="#111" stroke-width="1.6"/>
          <!-- Bigote derecho -->
          <line x1="280" y1="35" x2="360" y2="35" stroke="#111" stroke-width="1.6"/>
          <!-- Etiquetas -->
          <text x="40" y="76" text-anchor="middle">A</text>
          <text x="100" y="76" text-anchor="middle">B</text>
          <text x="150" y="76" text-anchor="middle">C</text>
          <text x="280" y="76" text-anchor="middle">D</text>
          <text x="360" y="76" text-anchor="middle">E</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> los valores de A, B, C, D y E.
          <div style="margin-top:8px;">A = $\\ldots\\ldots\\quad$ B = $\\ldots\\ldots\\quad$ C = $\\ldots\\ldots\\quad$ D = $\\ldots\\ldots\\quad$ E = $\\ldots\\ldots$</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
