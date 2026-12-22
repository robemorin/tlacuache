import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.1. Sitios, regiones, bordes y vértices",
    titulo: "Diagrama de Voronoi, mediatrices y área de celda",
    tipo: 1,
    puntos: 18,
    traza: "2022MAYAISL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        El siguiente diagrama de Voronoi muestra cuatro supermercados representados por puntos con coordenadas $A(0, 0)$, $B(6, 0)$, $C(0, 6)$ y $D(2, 2)$. También se muestran los vértices $X$, $Y$, $Z$. Todas las distancias están medidas en kilómetros.
      </p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="340" height="250" viewBox="0 0 340 250" xmlns="http://www.w3.org/2000/svg">
          <!-- Coordenadas escaladas: ox=100, oy=200, s=24 -->
          <!-- A(0,0)->(100,200), B(6,0)->(244,200), C(0,6)->(100,56), D(2,2)->(148,152) -->
          <!-- X(3,-1)->(172,224), Y(-1,3)->(76,128), Z(7,7)->(268,32) -->
          <!-- Aristas de Voronoi -->
          <line x1="172" y1="224" x2="76" y2="128" stroke="#111" stroke-width="1.5"/>
          <line x1="76" y1="128" x2="268" y2="32" stroke="#111" stroke-width="1.5"/>
          <line x1="172" y1="224" x2="268" y2="32" stroke="#111" stroke-width="1.5"/>
          <!-- Rayos exteriores -->
          <line x1="76" y1="128" x2="34" y2="128" stroke="#111" stroke-width="1.5"/>
          <line x1="172" y1="224" x2="172" y2="246" stroke="#111" stroke-width="1.5"/>
          <line x1="268" y1="32" x2="294" y2="6" stroke="#111" stroke-width="1.5"/>
          <!-- Vértices X, Y, Z -->
          <circle cx="172" cy="224" r="3" fill="#111"/>
          <circle cx="76" cy="128" r="3" fill="#111"/>
          <circle cx="268" cy="32" r="3" fill="#111"/>
          <!-- Sitios A, B, C, D -->
          <rect x="97" y="197" width="6" height="6" fill="#111"/>
          <rect x="241" y="197" width="6" height="6" fill="#111"/>
          <rect x="97" y="53" width="6" height="6" fill="#111"/>
          <rect x="145" y="149" width="6" height="6" fill="#111"/>
          <!-- Etiquetas -->
          <text x="84" y="206" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="252" y="205" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="108" y="56" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="156" y="154" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <text x="180" y="232" font-family="Georgia, serif" font-size="14" fill="#111">X</text>
          <text x="64" y="122" font-family="Georgia, serif" font-size="14" fill="#111">Y</text>
          <text x="254" y="26" font-family="Georgia, serif" font-size="14" fill="#111">Z</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el punto medio de $[BD]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación de $(XZ)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>La ecuación de $(XY)$ es $y = 2 - x$ y la ecuación de $(YZ)$ es $y = 0.5x + 3.5$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> las coordenadas de $X$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Las coordenadas de $Y$ son $(-1, 3)$ y las coordenadas de $Z$ son $(7, 7)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Determine</strong> la longitud exacta de $[YZ]$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Dado que la longitud exacta de $[XY]$ es $\\sqrt{32}$, <strong>halle</strong> la medida de $X\\widehat{Y}Z$ en grados.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>A partir de lo anterior, halle</strong> el área del triángulo $XYZ$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Un urbanista cree que cuanto mayor sea el área de la celda de Voronoi $XYZ$, más personas comprarán en el supermercado $D$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Indique</strong> una crítica a esta interpretación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
