import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Lectura de curva de frecuencias acumuladas de tiempos",
    tipo: 1,
    puntos: 7,
    traza: "2013NOVMSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama es una curva de frecuencias acumuladas que representa el tiempo $t$, en minutos, que tardan 80 alumnos en acabar una tarea dada.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="460" height="400" viewBox="0 0 460 400" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="minorGrid" width="12" height="8" patternUnits="userSpaceOnUse">
              <path d="M 12 0 L 0 0 0 8" fill="none" stroke="#cbd5e1" stroke-width="0.6"/>
            </pattern>
            <pattern id="majorGrid" width="60" height="40" patternUnits="userSpaceOnUse">
              <rect width="60" height="40" fill="url(#minorGrid)"/>
              <path d="M 60 0 L 0 0 0 40" fill="none" stroke="#94a3b8" stroke-width="1"/>
            </pattern>
          </defs>
          <rect x="60" y="20" width="360" height="320" fill="url(#majorGrid)" stroke="#94a3b8" stroke-width="1"/>
          <!-- Axes -->
          <line x1="60" y1="340" x2="432" y2="340" stroke="#111" stroke-width="1.4"/>
          <polyline points="426,336 432,340 426,344" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="60" y1="340" x2="60" y2="10" stroke="#111" stroke-width="1.4"/>
          <polyline points="56,16 60,10 64,16" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- X ticks & labels (0 to 60, 6px per min) -->
          <g font-family="Georgia, serif" font-size="11" text-anchor="middle">
            <line x1="60" y1="340" x2="60" y2="345" stroke="#111"/><text x="50" y="352">0</text>
            <line x1="120" y1="340" x2="120" y2="345" stroke="#111"/><text x="120" y="358">10</text>
            <line x1="180" y1="340" x2="180" y2="345" stroke="#111"/><text x="180" y="358">20</text>
            <line x1="240" y1="340" x2="240" y2="345" stroke="#111"/><text x="240" y="358">30</text>
            <line x1="300" y1="340" x2="300" y2="345" stroke="#111"/><text x="300" y="358">40</text>
            <line x1="360" y1="340" x2="360" y2="345" stroke="#111"/><text x="360" y="358">50</text>
            <line x1="420" y1="340" x2="420" y2="345" stroke="#111"/><text x="420" y="358">60</text>
          </g>
          <text x="240" y="382" font-family="Georgia, serif" font-size="12" text-anchor="middle">Tiempo <em>t</em> (minutos)</text>
          <!-- Y ticks & labels (0 to 80, 4px per student) -->
          <g font-family="Georgia, serif" font-size="11" text-anchor="end">
            <line x1="55" y1="300" x2="60" y2="300" stroke="#111"/><text x="52" y="304">10</text>
            <line x1="55" y1="260" x2="60" y2="260" stroke="#111"/><text x="52" y="264">20</text>
            <line x1="55" y1="220" x2="60" y2="220" stroke="#111"/><text x="52" y="224">30</text>
            <line x1="55" y1="180" x2="60" y2="180" stroke="#111"/><text x="52" y="184">40</text>
            <line x1="55" y1="140" x2="60" y2="140" stroke="#111"/><text x="52" y="144">50</text>
            <line x1="55" y1="100" x2="60" y2="100" stroke="#111"/><text x="52" y="104">60</text>
            <line x1="55" y1="60" x2="60" y2="60" stroke="#111"/><text x="52" y="64">70</text>
            <line x1="55" y1="20" x2="60" y2="20" stroke="#111"/><text x="52" y="24">80</text>
          </g>
          <text x="18" y="180" font-family="Georgia, serif" font-size="12" text-anchor="middle" transform="rotate(-90 18 180)">Número de alumnos</text>
          <!-- Ogive curve: (0,0)->(60,340), (10,5)->(120,320), (20,16)->(180,276), (30,40)->(240,180), (35,55)->(270,120), (40,65)->(300,80), (45,70)->(330,60), (50,75)->(360,40), (60,80)->(420,20) -->
          <path d="M 60,340 C 90,334 105,326 120,320 C 145,310 165,296 180,276 C 205,245 225,215 240,180 C 252,152 260,136 270,120 C 282,102 290,92 300,80 C 312,68 320,64 330,60 C 342,52 350,46 360,40 C 380,30 400,24 420,20" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el número de alumnos que completaron la tarea en menos de 45 minutos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número de alumnos que tardaron entre 35 y 45 minutos en completar la tarea.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sabiendo que hubo 50 alumnos que tardaron menos de $k$ minutos en completar la tarea, <strong>halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" style="width:100%;"></tlacuache-renglon>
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
