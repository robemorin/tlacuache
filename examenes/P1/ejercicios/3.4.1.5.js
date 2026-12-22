import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.4. Diagramas de Voronoi",
    seccion: "3.4.1. Sitios, regiones, bordes y vértices",
    titulo: "Diagrama de Voronoi y mediatrices para cafeterías",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ani es propietaria de cuatro cafeterías representadas por los puntos $\\text{A}$, $\\text{B}$, $\\text{C}$ y $\\text{D}$. Ani desea dividir la zona en regiones de entrega. Este proceso se ha iniciado en el siguiente diagrama de Voronoi incompleto, donde $1\\text{ unidad}$ representa $1\\text{ kilómetro}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="420" height="300" viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg">
          <!-- Cuadrícula 0..8 en x (x0=50, dx=40), 0..6 en y (y0=260, dy=38) -->
          <g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3">
            <!-- Verticales -->
            <line x1="90" y1="32" x2="90" y2="260"/>
            <line x1="130" y1="32" x2="130" y2="260"/>
            <line x1="170" y1="32" x2="170" y2="260"/>
            <line x1="210" y1="32" x2="210" y2="260"/>
            <line x1="250" y1="32" x2="250" y2="260"/>
            <line x1="290" y1="32" x2="290" y2="260"/>
            <line x1="330" y1="32" x2="330" y2="260"/>
            <line x1="370" y1="32" x2="370" y2="260"/>
            <!-- Horizontales -->
            <line x1="50" y1="222" x2="370" y2="222"/>
            <line x1="50" y1="184" x2="370" y2="184"/>
            <line x1="50" y1="146" x2="370" y2="146"/>
            <line x1="50" y1="108" x2="370" y2="108"/>
            <line x1="50" y1="70" x2="370" y2="70"/>
            <line x1="50" y1="32" x2="370" y2="32"/>
          </g>
          <!-- Ejes -->
          <line x1="50" y1="260" x2="392" y2="260" stroke="black" stroke-width="1.3"/>
          <polygon points="392,260 384,256 384,264" fill="black"/>
          <line x1="50" y1="260" x2="50" y2="16" stroke="black" stroke-width="1.3"/>
          <polygon points="50,16 46,24 54,24" fill="black"/>
          <text x="398" y="264" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="46" y="12" font-family="Georgia, serif" font-style="italic" font-size="13" text-anchor="middle">y</text>
          <!-- Marcas y etiquetas eje x -->
          <g font-family="Georgia, serif" font-size="11" text-anchor="middle">
            <text x="50" y="276">0</text>
            <text x="90" y="276">1</text>
            <text x="130" y="276">2</text>
            <text x="170" y="276">3</text>
            <text x="210" y="276">4</text>
            <text x="250" y="276">5</text>
            <text x="290" y="276">6</text>
            <text x="330" y="276">7</text>
            <text x="370" y="276">8</text>
          </g>
          <!-- Marcas y etiquetas eje y -->
          <g font-family="Georgia, serif" font-size="11" text-anchor="end">
            <text x="42" y="264">0</text>
            <text x="42" y="226">1</text>
            <text x="42" y="188">2</text>
            <text x="42" y="150">3</text>
            <text x="42" y="112">4</text>
            <text x="42" y="74">5</text>
            <text x="42" y="36">6</text>
          </g>
          <!-- Aristas de Voronoi existentes -->
          <!-- AB: (0,6) -> (2.5, 3.5) => (50, 32) -> (150, 127) -->
          <line x1="50" y1="32" x2="150" y2="127" stroke="black" stroke-width="1.6"/>
          <!-- BD: (2.5, 3.5) -> (5.045, 2.864) => (150, 127) -> (251.8, 151.2) -->
          <line x1="150" y1="127" x2="251.8" y2="151.2" stroke="black" stroke-width="1.6"/>
          <!-- BC: (5.045, 2.864) -> (8, 4.833) => (251.8, 151.2) -> (370, 76.3) -->
          <line x1="251.8" y1="151.2" x2="370" y2="76.3" stroke="black" stroke-width="1.6"/>
          <!-- CD: (5.045, 2.864) -> (6, 0) => (251.8, 151.2) -> (290, 260) -->
          <line x1="251.8" y1="151.2" x2="290" y2="260" stroke="black" stroke-width="1.6"/>
          <!-- Sitios A(1,1), B(5,5), C(7,2), D(4,1) -->
          <circle cx="90" cy="222" r="3" fill="black"/>
          <text x="95" y="218" font-family="Georgia, serif" font-size="13">A</text>
          <circle cx="250" cy="70" r="3" fill="black"/>
          <text x="255" y="66" font-family="Georgia, serif" font-size="13">B</text>
          <circle cx="330" cy="184" r="3" fill="black"/>
          <text x="335" y="180" font-family="Georgia, serif" font-size="13">C</text>
          <circle cx="210" cy="222" r="3" fill="black"/>
          <text x="215" y="218" font-family="Georgia, serif" font-size="13">D</text>
        </svg>
      </div>
      <p>El punto medio de $\\text{CD}$ es $(5.5, 1.5)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> la ecuación de la mediatriz de $[\\text{CD}]$ es $y = -3x + 18$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Complete</strong> el diagrama de Voronoi mostrado arriba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>Ani abre una oficina equidistante de tres de las cafeterías: $\\text{B}$, $\\text{C}$ y $\\text{D}$. La ecuación de la mediatriz de $[\\text{BC}]$ es $3y = 2x - 1.5$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> las coordenadas de la oficina.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
