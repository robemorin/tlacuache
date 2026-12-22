import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Ecuaciones de rectas perpendiculares, punto medio y distancia",
    tipo: 1,
    puntos: 13,
    traza: "2019NOVStudiesSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra la recta $L_1$. Los puntos $\\text{A}(-9, -1)$, $\\text{M}(-3, 2)$ y $\\text{C}$ pertenecen a $L_1$.</p>

      <div class="diagrama-centro">
        <svg width="460" height="190" viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arr2" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M1,1 L7,4 L1,7" fill="none" stroke="#111" stroke-width="1.3"/>
            </marker>
          </defs>
          <!-- Ejes -->
          <line x1="25" y1="130" x2="430" y2="130" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
          <line x1="255" y1="180" x2="255" y2="18" stroke="#111" stroke-width="1.2" marker-end="url(#arr2)"/>
          <!-- Etiquetas ejes -->
          <text x="433" y="138" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="242" y="20" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <text x="242" y="145" font-family="Georgia, serif" font-size="12">0</text>
          <!-- Recta L1: pendiente = 0.5; origen en (255, 130), escala 14px/u en x, 14px/u en y -->
          <!-- A(-9,-1) -> (129, 144); M(-3,2) -> (213, 102); C(3,5) -> (297, 60) -->
          <!-- Extremos: x=-14 -> (59, 179); x=11 -> (409, 4) -->
          <line x1="59" y1="179" x2="395" y2="11" stroke="#111" stroke-width="1.6"/>
          <!-- Puntos -->
          <circle cx="129" cy="144" r="3" fill="#111"/>
          <text x="125" y="160" font-family="Georgia, serif" font-size="13">A</text>
          <circle cx="213" cy="102" r="3" fill="#111"/>
          <text x="210" y="119" font-family="Georgia, serif" font-size="13">M</text>
          <circle cx="297" cy="60" r="3" fill="#111"/>
          <text x="295" y="77" font-family="Georgia, serif" font-size="13">C</text>
          <!-- Etiqueta L1 -->
          <text x="398" y="24" font-family="Georgia, serif" font-style="italic" font-size="13">L<tspan dy="3" font-size="9" font-style="normal">1</tspan></text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la pendiente de $L_1$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>$\\text{M}$ es el punto medio de $\\text{AC}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> las coordenadas del punto $\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La recta $L_2$ es perpendicular a $L_1$ y pasa por el punto $\\text{M}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la ecuación de $L_2$. Dé la respuesta en la forma $ax + by + d = 0$, donde $a, b, d \\in \\mathbb{Z}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El punto $\\text{N}(k, 4)$ pertenece a $L_2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> la distancia que hay entre los puntos $\\text{M}$ y $\\text{N}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) Sabiendo que la longitud de $\\text{AM}$ es $\\sqrt{45}$, <strong>halle</strong> el área del triángulo $\\text{ANC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
