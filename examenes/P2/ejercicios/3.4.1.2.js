import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.1. Sitios, regiones, bordes y vértices",
    titulo: "Diagrama de Voronoi, mediatrices y vértice equidistante",
    tipo: 1,
    puntos: 13,
    traza: "2022NOVAISL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En la siguiente figura se muestra la ubicación de seis restaurantes (rotulados como $\\text{A}, \\text{B}, \\text{C}, \\text{D}, \\text{E}$ y $\\text{F}$), junto con el correspondiente diagrama de Voronoi. Todas las distancias se miden en kilómetros.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <!-- Escala: 1 unidad = 36px; origen (0,0) en (50, 325); x_px = 50 + 36*x; y_px = 325 - 36*y -->
        <svg width="490" height="365" viewBox="0 0 490 365" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <!-- Ejes -->
          <line x1="40" y1="325" x2="472" y2="325" stroke="#111" stroke-width="1.2"/>
          <polyline points="465,321 472,325 465,329" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="50" y1="335" x2="50" y2="18" stroke="#111" stroke-width="1.2"/>
          <polyline points="46,25 50,18 54,25" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="468" y="342" font-style="italic">x</text>
          <text x="36" y="20" font-style="italic">y</text>
          <text x="38" y="339">0</text>

          <!-- Marcas eje X (1..11) -->
          <g stroke="#111" stroke-width="1">
            <line x1="86" y1="325" x2="86" y2="330"/>
            <line x1="122" y1="325" x2="122" y2="330"/>
            <line x1="158" y1="325" x2="158" y2="330"/>
            <line x1="194" y1="325" x2="194" y2="330"/>
            <line x1="230" y1="325" x2="230" y2="330"/>
            <line x1="266" y1="325" x2="266" y2="330"/>
            <line x1="302" y1="325" x2="302" y2="330"/>
            <line x1="338" y1="325" x2="338" y2="330"/>
            <line x1="374" y1="325" x2="374" y2="330"/>
            <line x1="410" y1="325" x2="410" y2="330"/>
            <line x1="446" y1="325" x2="446" y2="330"/>
          </g>
          <g text-anchor="middle">
            <text x="86" y="344">1</text>
            <text x="122" y="344">2</text>
            <text x="158" y="344">3</text>
            <text x="194" y="344">4</text>
            <text x="230" y="344">5</text>
            <text x="266" y="344">6</text>
            <text x="302" y="344">7</text>
            <text x="338" y="344">8</text>
            <text x="374" y="344">9</text>
            <text x="410" y="344">10</text>
            <text x="446" y="344">11</text>
          </g>

          <!-- Marcas eje Y (1..8) -->
          <g stroke="#111" stroke-width="1">
            <line x1="45" y1="289" x2="50" y2="289"/>
            <line x1="45" y1="253" x2="50" y2="253"/>
            <line x1="45" y1="217" x2="50" y2="217"/>
            <line x1="45" y1="181" x2="50" y2="181"/>
            <line x1="45" y1="145" x2="50" y2="145"/>
            <line x1="45" y1="109" x2="50" y2="109"/>
            <line x1="45" y1="73" x2="50" y2="73"/>
            <line x1="45" y1="37" x2="50" y2="37"/>
          </g>
          <g text-anchor="end">
            <text x="41" y="293">1</text>
            <text x="41" y="257">2</text>
            <text x="41" y="221">3</text>
            <text x="41" y="185">4</text>
            <text x="41" y="149">5</text>
            <text x="41" y="113">6</text>
            <text x="41" y="77">7</text>
            <text x="41" y="41">8</text>
          </g>

          <!-- Aristas exactas de Voronoi -->
          <!-- V_BCD = (5.25, 6.5) -> (239, 91) -->
          <!-- V_BDF = (4.556, 3.722) -> (214, 191) -->
          <!-- V_ABF = (3.444, 3.278) -> (174, 207) -->
          <!-- V_CDE = (10.5, 6.5) -> (428, 91) -->
          <!-- V_DEF = (6.667, 2.667) -> (290, 229) -->
          <g stroke="#111" stroke-width="1.3">
            <!-- Mediatriz BC: desde (4.25, 8.5)->(203,19) hasta V_BCD(239,91) -->
            <line x1="203" y1="19" x2="239" y2="91"/>
            <!-- Mediatriz CD: V_BCD(239,91) hasta V_CDE(428,91) -->
            <line x1="239" y1="91" x2="428" y2="91"/>
            <!-- Mediatriz CE: V_CDE(428,91) hasta (11.5, 6.9)->(464,76.6) -->
            <line x1="428" y1="91" x2="464" y2="76.6"/>
            <!-- Mediatriz BD: V_BCD(239,91) hasta V_BDF(214,191) -->
            <line x1="239" y1="91" x2="214" y2="191"/>
            <!-- Mediatriz BF: V_BDF(214,191) hasta V_ABF(174,207) -->
            <line x1="214" y1="191" x2="174" y2="207"/>
            <!-- Mediatriz AB: desde (-0.5, 5.25)->(32,136) hasta V_ABF(174,207) -->
            <line x1="32" y1="136" x2="174" y2="207"/>
            <!-- Mediatriz AF: V_ABF(174,207) hasta (2.5, -0.5)->(140,343) -->
            <line x1="174" y1="207" x2="140" y2="343"/>
            <!-- Mediatriz DF: V_BDF(214,191) hasta V_DEF(290,229) -->
            <line x1="214" y1="191" x2="290" y2="229"/>
            <!-- Mediatriz DE: V_DEF(290,229) hasta V_CDE(428,91) -->
            <line x1="290" y1="229" x2="428" y2="91"/>
            <!-- Mediatriz EF: V_DEF(290,229) hasta (8.25, -0.5)->(347,343) -->
            <line x1="290" y1="229" x2="347" y2="343"/>
          </g>

          <!-- Restaurantes (sitios) -->
          <circle cx="86" cy="253" r="3.5" fill="#111"/>
          <text x="92" y="248">A</text>
          <circle cx="158" cy="109" r="3.5" fill="#111"/>
          <text x="164" y="104">B</text>
          <circle cx="302" cy="37" r="3.5" fill="#111"/>
          <text x="308" y="33">C</text>
          <circle cx="302" cy="145" r="3.5" fill="#111"/>
          <text x="308" y="140">D</text>
          <circle cx="374" cy="217" r="3.5" fill="#111"/>
          <text x="380" y="212">E</text>
          <circle cx="230" cy="289" r="3.5" fill="#111"/>
          <text x="236" y="284">F</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) Elena quiere comer en el restaurante que le quede más cerca. <strong>Escriba</strong> el restaurante al que Elena debería ir cuando esté en:
          <div class="subapartado">(i) $(2, 7)$</div>
          <div class="subapartado">(ii) $(0, 1)$, si el restaurante $\\text{A}$ está cerrado.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El restaurante $\\text{C}$ está situado en $(7, 8)$ y el restaurante $\\text{D}$ está situado en $(7, 5)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación de la mediatriz de $\\text{CD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El restaurante $\\text{B}$ está situado en $(3, 6)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la ecuación de la mediatriz de $\\text{BC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>A partir de lo anterior, halle</strong>:
          <div class="subapartado">(i) Las coordenadas del punto que es equidistante de $\\text{B}$, $\\text{C}$ y $\\text{D}$.</div>
          <div class="subapartado">(ii) La distancia que hay entre este punto y $\\text{D}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
