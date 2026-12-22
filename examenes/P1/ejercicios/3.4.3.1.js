import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.3. Interpolación del vecino más cercano",
    titulo: "Distancia e interpolación del vecino más cercano",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAIHL01-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Tres pueblos tienen posiciones $\\text{A}(35, 26)$, $\\text{B}(11, 24)$ y $\\text{C}(28, 7)$ de acuerdo con el sistema de coordenadas mostrado, donde las distancias se miden en millas.</p>
    <p>La granja de Dominique está ubicada en la posición $\\text{D}(24, 19)$.</p>
    <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
      <svg width="360" height="250" viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
        <!-- Ejes -->
        <line x1="45" y1="215" x2="335" y2="215" stroke="#111" stroke-width="1.2"/>
        <polygon points="335,215 328,211 328,219" fill="#111"/>
        <text x="340" y="219" font-style="italic">x</text>
        <line x1="45" y1="215" x2="45" y2="20" stroke="#111" stroke-width="1.2"/>
        <polygon points="45,20 41,27 49,27" fill="#111"/>
        <text x="41" y="14" font-style="italic">y</text>
        <!-- Marcas eje x (0 a 35, escala 7.5 px por unidad) -->
        <g text-anchor="middle">
          <line x1="45" y1="215" x2="45" y2="220" stroke="#111"/><text x="45" y="233">0</text>
          <line x1="82.5" y1="215" x2="82.5" y2="220" stroke="#111"/><text x="82.5" y="233">5</text>
          <line x1="120" y1="215" x2="120" y2="220" stroke="#111"/><text x="120" y="233">10</text>
          <line x1="157.5" y1="215" x2="157.5" y2="220" stroke="#111"/><text x="157.5" y="233">15</text>
          <line x1="195" y1="215" x2="195" y2="220" stroke="#111"/><text x="195" y="233">20</text>
          <line x1="232.5" y1="215" x2="232.5" y2="220" stroke="#111"/><text x="232.5" y="233">25</text>
          <line x1="270" y1="215" x2="270" y2="220" stroke="#111"/><text x="270" y="233">30</text>
          <line x1="307.5" y1="215" x2="307.5" y2="220" stroke="#111"/><text x="307.5" y="233">35</text>
        </g>
        <!-- Marcas eje y (0 a 30, escala 6 px por unidad) -->
        <g text-anchor="end">
          <line x1="40" y1="215" x2="45" y2="215" stroke="#111"/><text x="36" y="219">0</text>
          <line x1="40" y1="185" x2="45" y2="185" stroke="#111"/><text x="36" y="189">5</text>
          <line x1="40" y1="155" x2="45" y2="155" stroke="#111"/><text x="36" y="159">10</text>
          <line x1="40" y1="125" x2="45" y2="125" stroke="#111"/><text x="36" y="129">15</text>
          <line x1="40" y1="95" x2="45" y2="95" stroke="#111"/><text x="36" y="99">20</text>
          <line x1="40" y1="65" x2="45" y2="65" stroke="#111"/><text x="36" y="69">25</text>
          <line x1="40" y1="35" x2="45" y2="35" stroke="#111"/><text x="36" y="39">30</text>
        </g>
        <!-- Puntos: x_svg = 45 + 7.5*x, y_svg = 215 - 6*y -->
        <!-- A(35, 26) -> (307.5, 59) -->
        <circle cx="307.5" cy="59" r="3" fill="#111"/><text x="313" y="56" font-weight="bold">A</text>
        <!-- B(11, 24) -> (127.5, 71) -->
        <circle cx="127.5" cy="71" r="3" fill="#111"/><text x="133" y="68" font-weight="bold">B</text>
        <!-- C(28, 7) -> (255, 173) -->
        <circle cx="255" cy="173" r="3" fill="#111"/><text x="261" y="170" font-weight="bold">C</text>
        <!-- D(24, 19) -> (225, 101) -->
        <circle cx="225" cy="101" r="3" fill="#111"/><text x="231" y="98" font-weight="bold">D</text>
      </svg>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Halle</strong> $\\text{AD}$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
    </div>
    <p>En un día determinado, las temperaturas medias registradas en cada uno de los pueblos $\\text{A}$, $\\text{B}$ y $\\text{C}$ son $34\\,^\\circ\\text{C}$, $29\\,^\\circ\\text{C}$ y $30\\,^\\circ\\text{C}$ respectivamente.</p>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Utilice</strong> la interpolación del vecino más cercano para <strong>estimar</strong> la temperatura en la granja de Dominique en ese día determinado.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
    </div>
    <div class="respuesta-box">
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
