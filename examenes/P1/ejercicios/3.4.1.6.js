import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.1. Sitios, regiones, bordes y vértices",
    titulo: "Diagrama de Voronoi, mediatriz y ubicación de aerogenerador",
    tipo: 1,
    puntos: 8,
    traza: "2023NOVAISL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el siguiente diagrama de Voronoi, las coordenadas de tres granjas son $\\text{A}(0, 3)$, $\\text{B}(8, 3)$ y $\\text{C}(8, 13)$, donde las distancias se miden en kilómetros. Cada granja es propietaria del terreno que está más cerca de ella, y sus fronteras están definidas por las líneas discontinuas en el <strong>Diagrama 1</strong>.</p>
      <div class="diagrama-row">
        <!-- Diagrama 1 -->
        <div style="text-align:center;">
          <div style="font-family:Arial,sans-serif; font-weight:700; font-size:0.9rem; margin-bottom:4px;">Diagrama 1</div>
          <svg width="260" height="240" viewBox="0 0 260 240" xmlns="http://www.w3.org/2000/svg">
            <!-- Ejes: origen en (35, 210), escala x: 15px/u, y: 13px/u -->
            <line x1="35" y1="210" x2="238" y2="210" stroke="black" stroke-width="1.2"/>
            <polygon points="238,210 231,206 231,214" fill="black"/>
            <line x1="35" y1="210" x2="35" y2="16" stroke="black" stroke-width="1.2"/>
            <polygon points="35,16 31,23 39,23" fill="black"/>
            <text x="242" y="214" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="24" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <!-- Marcas X (0..12) -->
            <text x="26" y="224" font-family="Georgia, serif" font-size="10">0</text>
            <line x1="65" y1="207" x2="65" y2="213" stroke="black"/><text x="65" y="225" font-size="10" text-anchor="middle">2</text>
            <line x1="95" y1="207" x2="95" y2="213" stroke="black"/><text x="95" y="225" font-size="10" text-anchor="middle">4</text>
            <line x1="125" y1="207" x2="125" y2="213" stroke="black"/><text x="125" y="225" font-size="10" text-anchor="middle">6</text>
            <line x1="155" y1="207" x2="155" y2="213" stroke="black"/><text x="155" y="225" font-size="10" text-anchor="middle">8</text>
            <line x1="185" y1="207" x2="185" y2="213" stroke="black"/><text x="185" y="225" font-size="10" text-anchor="middle">10</text>
            <line x1="215" y1="207" x2="215" y2="213" stroke="black"/><text x="215" y="225" font-size="10" text-anchor="middle">12</text>
            <!-- Marcas Y (2..14) -->
            <line x1="32" y1="184" x2="38" y2="184" stroke="black"/><text x="28" y="188" font-size="10" text-anchor="end">2</text>
            <line x1="32" y1="158" x2="38" y2="158" stroke="black"/><text x="28" y="162" font-size="10" text-anchor="end">4</text>
            <line x1="32" y1="132" x2="38" y2="132" stroke="black"/><text x="28" y="136" font-size="10" text-anchor="end">6</text>
            <line x1="32" y1="106" x2="38" y2="106" stroke="black"/><text x="28" y="110" font-size="10" text-anchor="end">8</text>
            <line x1="32" y1="80" x2="38" y2="80" stroke="black"/><text x="28" y="84" font-size="10" text-anchor="end">10</text>
            <line x1="32" y1="54" x2="38" y2="54" stroke="black"/><text x="28" y="58" font-size="10" text-anchor="end">12</text>
            <line x1="32" y1="28" x2="38" y2="28" stroke="black"/><text x="28" y="32" font-size="10" text-anchor="end">14</text>
            <!-- Fronteras Voronoi: vértice (4,8) -> (95, 106) -->
            <line x1="95" y1="210" x2="95" y2="106" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="95" y1="106" x2="225" y2="106" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="95" y1="106" x2="35" y2="64.4" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Puntos A(0,3), B(8,3), C(8,13) -->
            <circle cx="35" cy="171" r="3" fill="black"/>
            <text x="41" y="168" font-family="Georgia, serif" font-size="11">A(0, 3)</text>
            <circle cx="155" cy="171" r="3" fill="black"/>
            <text x="161" y="168" font-family="Georgia, serif" font-size="11">B(8, 3)</text>
            <circle cx="155" cy="41" r="3" fill="black"/>
            <text x="161" y="39" font-family="Georgia, serif" font-size="11">C(8, 13)</text>
          </svg>
        </div>
        <!-- Diagrama 2 -->
        <div style="text-align:center;">
          <div style="font-family:Arial,sans-serif; font-weight:700; font-size:0.9rem; margin-bottom:4px;">Diagrama 2</div>
          <svg width="260" height="240" viewBox="0 0 260 240" xmlns="http://www.w3.org/2000/svg">
            <line x1="35" y1="210" x2="238" y2="210" stroke="black" stroke-width="1.2"/>
            <polygon points="238,210 231,206 231,214" fill="black"/>
            <line x1="35" y1="210" x2="35" y2="16" stroke="black" stroke-width="1.2"/>
            <polygon points="35,16 31,23 39,23" fill="black"/>
            <text x="242" y="214" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
            <text x="24" y="18" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
            <text x="26" y="224" font-family="Georgia, serif" font-size="10">0</text>
            <!-- Vértices: (4,1)->(95,197), (11,8)->(200,106), (9/11, 116/11)->(47.3, 72.9) -->
            <line x1="95" y1="210" x2="95" y2="197" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="95" y1="197" x2="200" y2="106" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="200" y1="106" x2="230" y2="106" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="95" y1="197" x2="47.3" y2="72.9" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="47.3" y1="72.9" x2="200" y2="106" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="47.3" y1="72.9" x2="35" y2="64.4" stroke="black" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Puntos A, B, C, D -->
            <circle cx="35" cy="171" r="2.8" fill="black"/>
            <text x="40" y="174" font-family="Georgia, serif" font-size="10.5">A(0, 3)</text>
            <circle cx="155" cy="171" r="2.8" fill="black"/>
            <text x="160" y="174" font-family="Georgia, serif" font-size="10.5">B(8, 3)</text>
            <circle cx="155" cy="41" r="2.8" fill="black"/>
            <text x="160" y="39" font-family="Georgia, serif" font-size="10.5">C(8, 13)</text>
            <circle cx="125" cy="145" r="2.8" fill="black"/>
            <text x="125" y="138" font-family="Georgia, serif" font-size="10.5" text-anchor="middle">D(6, 5)</text>
            <!-- Etiquetas de vértices -->
            <circle cx="95" cy="197" r="2.2" fill="black"/>
            <text x="100" y="203" font-family="Georgia, serif" font-size="10">(4, 1)</text>
            <circle cx="200" cy="106" r="2.2" fill="black"/>
            <text x="200" y="99" font-family="Georgia, serif" font-size="10" text-anchor="middle">(11, 8)</text>
            <circle cx="47.3" cy="72.9" r="2.2" fill="black"/>
            <text x="52" y="66" font-family="Georgia, serif" font-size="10">(9/11, 116/11)</text>
          </svg>
        </div>
      </div>
      <p>Para suministrar agua a las granjas se decide construir un pozo en el punto donde se intersecan las fronteras en el <strong>Diagrama 1</strong>.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> las coordenadas de este punto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación de la mediatriz de $[\\text{AC}]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Se construye una granja adicional $\\text{D}(6, 5)$ en el terreno. El diagrama de Voronoi se ha vuelto a dibujar para mostrar las nuevas fronteras. Las coordenadas de los vértices de estas fronteras se indican en el <strong>Diagrama 2</strong>.</p>
      <p>Se va a construir un aerogenerador en uno de los vértices.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) El aerogenerador debe estar lo más lejos posible de las granjas más cercanas.
          <div class="subapartado">(i) Calculando las distancias apropiadas, <strong>halle</strong> la ubicación del aerogenerador.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, escriba</strong> la distancia del aerogenerador a la granja más cercana.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
