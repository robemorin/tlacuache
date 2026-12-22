import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.1. Sitios, regiones, bordes y vértices",
    titulo: "Mediatrices, vértice y trazado de diagrama de Voronoi",
    tipo: 1,
    puntos: 6,
    traza: "2024MAYAISL01-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los puntos $\\text{A}(3, 4)$, $\\text{B}(9, 6)$ y $\\text{C}(11, 2)$ se muestran en el siguiente diagrama, junto con las mediatrices de $[\\text{AB}]$, $[\\text{AC}]$ y $[\\text{BC}]$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="480" height="310" viewBox="0 0 480 310" xmlns="http://www.w3.org/2000/svg">
          <!-- Escala: x en [-0.5, 12.5] -> px = 55 + x*30; y en [-1.5, 7.5] -> py = 250 - y*30 -->
          <!-- Cuadrícula punteada -->
          <g stroke="#cbd5e1" stroke-width="0.7" stroke-dasharray="2,3">
            <line x1="55" y1="40" x2="430" y2="40"/>
            <line x1="55" y1="70" x2="430" y2="70"/>
            <line x1="55" y1="100" x2="430" y2="100"/>
            <line x1="55" y1="130" x2="430" y2="130"/>
            <line x1="55" y1="160" x2="430" y2="160"/>
            <line x1="55" y1="190" x2="430" y2="190"/>
            <line x1="55" y1="220" x2="430" y2="220"/>
            <line x1="55" y1="280" x2="430" y2="280"/>
            <line x1="85" y1="40" x2="85" y2="285"/>
            <line x1="115" y1="40" x2="115" y2="285"/>
            <line x1="145" y1="40" x2="145" y2="285"/>
            <line x1="175" y1="40" x2="175" y2="285"/>
            <line x1="205" y1="40" x2="205" y2="285"/>
            <line x1="235" y1="40" x2="235" y2="285"/>
            <line x1="265" y1="40" x2="265" y2="285"/>
            <line x1="295" y1="40" x2="295" y2="285"/>
            <line x1="325" y1="40" x2="325" y2="285"/>
            <line x1="355" y1="40" x2="355" y2="285"/>
            <line x1="385" y1="40" x2="385" y2="285"/>
            <line x1="415" y1="40" x2="415" y2="285"/>
          </g>
          <!-- Ejes -->
          <line x1="40" y1="250" x2="438" y2="250" stroke="#111" stroke-width="1.2"/>
          <polygon points="438,250 431,246 431,254" fill="#111"/>
          <line x1="55" y1="292" x2="55" y2="25" stroke="#111" stroke-width="1.2"/>
          <polygon points="55,25 51,32 59,32" fill="#111"/>
          <text x="444" y="254" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="45" y="24" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>

          <!-- Marcas y números eje x -->
          <g font-family="Georgia, serif" font-size="11" text-anchor="middle">
            <text x="85" y="266">1</text>
            <text x="115" y="266">2</text>
            <text x="145" y="266">3</text>
            <text x="175" y="266">4</text>
            <text x="205" y="266">5</text>
            <text x="235" y="266">6</text>
            <text x="265" y="266">7</text>
            <text x="295" y="266">8</text>
            <text x="325" y="266">9</text>
            <text x="355" y="266">10</text>
            <text x="385" y="266">11</text>
            <text x="415" y="266">12</text>
          </g>
          <!-- Marcas y números eje y -->
          <g font-family="Georgia, serif" font-size="11" text-anchor="end">
            <text x="48" y="284">-1</text>
            <text x="48" y="254">0</text>
            <text x="48" y="224">1</text>
            <text x="48" y="194">2</text>
            <text x="48" y="164">3</text>
            <text x="48" y="134">4</text>
            <text x="48" y="104">5</text>
            <text x="48" y="74">6</text>
            <text x="48" y="44">7</text>
          </g>

          <!-- Mediatrices (líneas discontinuas) -->
          <!-- PB de BC: y = 0.5x - 1; x=-0.6 -> y=-1.3 (37, 289); x=12.5 -> y=5.25 (430, 92.5) -->
          <line x1="37" y1="289" x2="430" y2="92.5" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- PB de AB: y = -3x + 23; x=5.2 -> y=7.4 (211, 28); x=8.2 -> y=-1.6 (301, 298) -->
          <line x1="211" y1="28" x2="301" y2="298" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- PB de AC: y = 4x - 25; x=5.9 -> y=-1.4 (232, 292); x=8.1 -> y=7.4 (298, 28) -->
          <line x1="232" y1="292" x2="298" y2="28" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>

          <!-- Puntos A(3,4), B(9,6), C(11,2) y V(6.857, 2.429) -->
          <circle cx="145" cy="130" r="2.8" fill="#111"/>
          <text x="150" y="125" font-family="Georgia, serif" font-size="12">A</text>
          <circle cx="325" cy="70" r="2.8" fill="#111"/>
          <text x="330" y="66" font-family="Georgia, serif" font-size="12">B</text>
          <circle cx="385" cy="190" r="2.8" fill="#111"/>
          <text x="390" y="186" font-family="Georgia, serif" font-size="12">C</text>
          <circle cx="260.7" cy="177.1" r="2.5" fill="#111"/>
          <text x="267" y="183" font-family="Georgia, serif" font-size="12">V</text>
        </svg>
      </div>
      <p>La mediatriz de $[\\text{BC}]$ corta a los ejes en las coordenadas $(0, -1)$ y $(2, 0)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la ecuación de la mediatriz de $[\\text{BC}]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>La ecuación de la mediatriz de $[\\text{AB}]$ es $y = -3x + 23$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> las coordenadas del punto $\\text{V}$ donde se intersecan las mediatrices. Exprese su respuesta con cuatro cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Se construye un diagrama de Voronoi con los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ como los tres sitios.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Dibuje con precisión</strong> y claridad las aristas del diagrama de Voronoi en el diagrama dado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) Pendiente $m = \\dfrac{0 - (-1)}{2 - 0} = \\dfrac{1}{2}$, ordenada al origen $-1 \\Rightarrow y = 0.5x - 1$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $0.5x - 1 = -3x + 23 \\Rightarrow 3.5x = 24 \\Rightarrow x = \\dfrac{48}{7} = 6.857$, $y = \\dfrac{17}{7} = 2.429 \\Rightarrow \\text{V}(6.857, 2.429)$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Tres semirrectas con origen en $\\text{V}$: sobre la mediatriz de $[\\text{AB}]$ hacia arriba-izquierda (separando $\\text{A}$ y $\\text{B}$), sobre la mediatriz de $[\\text{BC}]$ hacia arriba-derecha (separando $\\text{B}$ y $\\text{C}$), y sobre la mediatriz de $[\\text{AC}]$ hacia abajo-izquierda (separando $\\text{A}$ y $\\text{C}$).</span><span style="font-weight:700; white-space:nowrap;">A1 A1 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
