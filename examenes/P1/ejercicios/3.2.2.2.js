import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Rumbos de navegación y regla del seno en barco",
    tipo: 1,
    puntos: 6,
    traza: "2023NOVAISL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ron navega en su barco desde el punto $\\text{R}$ una distancia de $150\\text{ km}$, con un rumbo de $120^\\circ$, para llegar al punto $\\text{S}$. Luego navega con un rumbo de $038^\\circ$ hasta el punto $\\text{T}$. El recorrido de Ron se muestra en el diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="340" height="190" viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Flecha Norte a la derecha -->
          <line x1="295" y1="68" x2="295" y2="26" stroke="black" stroke-width="1.2"/>
          <polygon points="295,22 291,30 299,30" fill="black"/>
          <line x1="290" y1="45" x2="300" y2="45" stroke="black" stroke-width="1"/>
          <text x="295" y="16" font-family="Arial, sans-serif" font-size="11" text-anchor="middle">Norte</text>

          <!-- Puntos R(75, 85), S(180, 155), T(235, 85) -->
          <!-- Líneas Norte discontinuas -->
          <line x1="75" y1="85" x2="75" y2="32" stroke="black" stroke-width="1" stroke-dasharray="4,3"/>
          <polygon points="75,28 72,35 78,35" fill="black"/>
          <line x1="180" y1="155" x2="180" y2="100" stroke="black" stroke-width="1" stroke-dasharray="4,3"/>
          <polygon points="180,96 177,103 183,103" fill="black"/>
          <line x1="235" y1="85" x2="235" y2="32" stroke="black" stroke-width="1" stroke-dasharray="4,3"/>
          <polygon points="235,28 232,35 238,35" fill="black"/>

          <!-- Trayectoria R-S-T -->
          <line x1="75" y1="85" x2="180" y2="155" stroke="black" stroke-width="1.5"/>
          <line x1="180" y1="155" x2="235" y2="85" stroke="black" stroke-width="1.5"/>

          <!-- Arcos de rumbo -->
          <path d="M 75,62 A 23,23 0 0,1 94,98" fill="none" stroke="black" stroke-width="1"/>
          <text x="80" y="75" font-family="Georgia, serif" font-size="11">120°</text>
          <path d="M 180,126 A 29,29 0 0,1 198,132" fill="none" stroke="black" stroke-width="1"/>
          <text x="183" y="122" font-family="Georgia, serif" font-size="11">038°</text>

          <!-- Etiquetas -->
          <circle cx="75" cy="85" r="2.8" fill="black"/>
          <text x="64" y="90" font-family="Georgia, serif" font-size="12">R</text>
          <circle cx="180" cy="155" r="2.8" fill="black"/>
          <text x="176" y="172" font-family="Georgia, serif" font-size="12">S</text>
          <circle cx="235" cy="85" r="2.8" fill="black"/>
          <text x="242" y="90" font-family="Georgia, serif" font-size="12">T</text>
          <text x="112" y="135" font-family="Georgia, serif" font-size="11.5" text-anchor="middle">150 km</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{R}\\hat{\\text{S}}\\text{T}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El punto $\\text{T}$ está directamente al este del punto $\\text{R}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la distancia que navega Ron para regresar directamente desde el punto $\\text{T}$ hasta el punto $\\text{R}$.</div>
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
