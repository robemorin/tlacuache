import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Rumbos de navegación y regla del seno (Bote)",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAISL01-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Jason navega en su bote desde el punto $\\text{A}$ una distancia de $100\\text{ km}$, con un rumbo de $112^\\circ$, hasta llegar al punto $\\text{B}$. Luego navega con un rumbo de $041^\\circ$ hasta el punto $\\text{C}$. El recorrido de Jason se muestra en el diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="360" height="175" viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg">
          <!-- Norte de referencia -->
          <line x1="320" y1="65" x2="320" y2="25" stroke="#111" stroke-width="1.2"/>
          <polyline points="316,32 320,24 324,32" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="315" y1="45" x2="325" y2="45" stroke="#111" stroke-width="1"/>
          <text x="320" y="18" font-family="Arial" font-size="11" text-anchor="middle">Norte</text>

          <!-- Puntos A(70, 75), B(205, 145), C(265, 75) -->
          <!-- Líneas Norte punteadas -->
          <line x1="70" y1="75" x2="70" y2="25" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <polygon points="70,22 66,30 74,30" fill="#111"/>
          <line x1="205" y1="145" x2="205" y2="95" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <polygon points="205,92 201,100 209,100" fill="#111"/>
          <line x1="265" y1="75" x2="265" y2="25" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <polygon points="265,22 261,30 269,30" fill="#111"/>

          <!-- Trayectoria AB y BC -->
          <line x1="70" y1="75" x2="205" y2="145" stroke="#111" stroke-width="1.5"/>
          <line x1="205" y1="145" x2="265" y2="75" stroke="#111" stroke-width="1.5"/>

          <!-- Arcos de rumbo -->
          <path d="M 70,50 A 25,25 0 0,1 92,86" fill="none" stroke="#111" stroke-width="1"/>
          <text x="77" y="68" font-family="Arial" font-size="10">112°</text>
          <path d="M 205,112 A 33,33 0 0,1 227,120" fill="none" stroke="#111" stroke-width="1"/>
          <text x="208" y="128" font-family="Arial" font-size="10">041°</text>

          <!-- Puntos y etiquetas -->
          <circle cx="70" cy="75" r="3" fill="#111"/><text x="55" y="79" font-family="Arial" font-size="12" font-weight="bold">A</text>
          <circle cx="205" cy="145" r="3" fill="#111"/><text x="201" y="162" font-family="Arial" font-size="12" font-weight="bold">B</text>
          <circle cx="265" cy="75" r="3" fill="#111"/><text x="272" y="79" font-family="Arial" font-size="12" font-weight="bold">C</text>
          <text x="112" y="126" font-family="Arial" font-size="11">100 km</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{A}\\widehat{\\text{B}}\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El punto $\\text{C}$ está directamente al este del punto $\\text{A}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la distancia que navega Jason para regresar directamente desde el punto $\\text{C}$ hasta el punto $\\text{A}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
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
