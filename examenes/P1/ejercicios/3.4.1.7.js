import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.1. Sitios, regiones, bordes y vértices",
    titulo: "Diagrama de Voronoi, mediatriz y ubicación óptima",
    tipo: 1,
    puntos: 8,
    traza: "2023NOVAISL01-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el siguiente diagrama de Voronoi, las coordenadas de tres granjas son $\\text{A}(0, 3)$, $\\text{B}(8, 3)$ y $\\text{C}(8, 13)$, donde las distancias se miden en kilómetros. Cada granja posee el terreno más cercano a ella, y sus fronteras están definidas por las líneas punteadas en el <strong>Diagrama 1</strong>.</p>
      <div class="diagramas-dobles">
        <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
          <div style="font-family:Arial;font-weight:700;font-size:0.88rem;margin-bottom:4px;">Diagrama 1</div>
          <svg width="260" height="230" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg">
            <!-- Ejes: origen (35, 200), escala x: 16px/u, y: 12px/u -->
            <line x1="35" y1="200" x2="245" y2="200" stroke="#111" stroke-width="1.2"/>
            <line x1="35" y1="200" x2="35" y2="15" stroke="#111" stroke-width="1.2"/>
            <polyline points="240,196 246,200 240,204" fill="none" stroke="#111" stroke-width="1.2"/>
            <polyline points="31,20 35,14 39,20" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="247" y="212" font-family="Georgia" font-style="italic" font-size="12">x</text>
            <text x="22" y="18" font-family="Georgia" font-style="italic" font-size="12">y</text>
            <text x="23" y="214" font-family="Arial" font-size="10">0</text>
            <!-- Marcas X: 2,4,6,8,10,12 -->
            <g font-family="Arial" font-size="10" text-anchor="middle">
              <line x1="67" y1="200" x2="67" y2="205" stroke="#111"/><text x="67" y="216">2</text>
              <line x1="99" y1="200" x2="99" y2="205" stroke="#111"/><text x="99" y="216">4</text>
              <line x1="131" y1="200" x2="131" y2="205" stroke="#111"/><text x="131" y="216">6</text>
              <line x1="163" y1="200" x2="163" y2="205" stroke="#111"/><text x="163" y="216">8</text>
              <line x1="195" y1="200" x2="195" y2="205" stroke="#111"/><text x="195" y="216">10</text>
              <line x1="227" y1="200" x2="227" y2="205" stroke="#111"/><text x="227" y="216">12</text>
            </g>
            <!-- Marcas Y: 2,4,6,8,10,12,14 -->
            <g font-family="Arial" font-size="10" text-anchor="end">
              <line x1="30" y1="176" x2="35" y2="176" stroke="#111"/><text x="27" y="180">2</text>
              <line x1="30" y1="152" x2="35" y2="152" stroke="#111"/><text x="27" y="156">4</text>
              <line x1="30" y1="128" x2="35" y2="128" stroke="#111"/><text x="27" y="132">6</text>
              <line x1="30" y1="104" x2="35" y2="104" stroke="#111"/><text x="27" y="108">8</text>
              <line x1="30" y1="80" x2="35" y2="80" stroke="#111"/><text x="27" y="84">10</text>
              <line x1="30" y1="56" x2="35" y2="56" stroke="#111"/><text x="27" y="60">12</text>
              <line x1="30" y1="32" x2="35" y2="32" stroke="#111"/><text x="27" y="36">14</text>
            </g>
            <!-- Fronteras Voronoi: vértice (4,8)->(99,104) -->
            <line x1="99" y1="200" x2="99" y2="104" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="99" y1="104" x2="235" y2="104" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Mediatriz AC: y = -0.8x + 11.2; en x=0, y=11.2 -> (35, 65.6) -->
            <line x1="99" y1="104" x2="35" y2="65.6" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Puntos A(0,3)->(35,164), B(8,3)->(163,164), C(8,13)->(163,44) -->
            <circle cx="35" cy="164" r="3" fill="#111"/><text x="41" y="160" font-family="Arial" font-size="11">A(0, 3)</text>
            <circle cx="163" cy="164" r="3" fill="#111"/><text x="169" y="160" font-family="Arial" font-size="11">B(8, 3)</text>
            <circle cx="163" cy="44" r="3" fill="#111"/><text x="169" y="42" font-family="Arial" font-size="11">C(8, 13)</text>
          </svg>
        </div>
        <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
          <div style="font-family:Arial;font-weight:700;font-size:0.88rem;margin-bottom:4px;">Diagrama 2</div>
          <svg width="260" height="230" viewBox="0 0 260 230" xmlns="http://www.w3.org/2000/svg">
            <!-- Ejes: origen (35, 200), escala x: 16px/u, y: 12px/u -->
            <line x1="35" y1="200" x2="245" y2="200" stroke="#111" stroke-width="1.2"/>
            <line x1="35" y1="200" x2="35" y2="15" stroke="#111" stroke-width="1.2"/>
            <polyline points="240,196 246,200 240,204" fill="none" stroke="#111" stroke-width="1.2"/>
            <polyline points="31,20 35,14 39,20" fill="none" stroke="#111" stroke-width="1.2"/>
            <text x="247" y="212" font-family="Georgia" font-style="italic" font-size="12">x</text>
            <text x="22" y="18" font-family="Georgia" font-style="italic" font-size="12">y</text>
            <text x="23" y="214" font-family="Arial" font-size="10">0</text>
            <!-- Vértices: V1=(9/11, 116/11)=(0.82, 10.55)->(48, 73.5); V2=(4,1)->(99, 188); V3=(11,8)->(211, 104) -->
            <line x1="35" y1="65.6" x2="48" y2="73.5" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="48" y1="73.5" x2="99" y2="188" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="99" y1="188" x2="99" y2="200" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="99" y1="188" x2="211" y2="104" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="48" y1="73.5" x2="211" y2="104" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <line x1="211" y1="104" x2="238" y2="104" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
            <!-- Vértices marcados -->
            <circle cx="48" cy="73.5" r="2.5" fill="#111"/>
            <text x="53" y="65" font-family="Arial" font-size="10">(9/11, 116/11)</text>
            <circle cx="99" cy="188" r="2.5" fill="#111"/>
            <text x="104" y="196" font-family="Arial" font-size="10">(4, 1)</text>
            <circle cx="211" cy="104" r="2.5" fill="#111"/>
            <text x="206" y="96" font-family="Arial" font-size="10">(11, 8)</text>
            <!-- Granjas -->
            <circle cx="35" cy="164" r="3" fill="#111"/><text x="40" y="164" font-family="Arial" font-size="10">A(0, 3)</text>
            <circle cx="163" cy="164" r="3" fill="#111"/><text x="169" y="164" font-family="Arial" font-size="10">B(8, 3)</text>
            <circle cx="163" cy="44" r="3" fill="#111"/><text x="169" y="42" font-family="Arial" font-size="10">C(8, 13)</text>
            <circle cx="131" cy="140" r="3" fill="#111"/><text x="115" y="132" font-family="Arial" font-size="10">D(6, 5)</text>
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
      <p>Se construirá un aerogenerador en uno de los vértices.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) El aerogenerador debe estar lo más lejos posible de las granjas más cercanas.
          <div class="subapartado">(i) Calculando las distancias apropiadas, <strong>halle</strong> la ubicación del aerogenerador.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior</strong>, <strong>escriba</strong> la distancia del aerogenerador a la granja más cercana.</div>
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
