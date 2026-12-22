import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Ecuación de la recta, mediatriz, punto medio y área de rombo",
    tipo: 1,
    puntos: 17,
    traza: "2016NOVStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La recta $L_1$ tiene por ecuación $2y - x - 7 = 0$ y se muestra en la siguiente figura.</p>

      <div class="diagrama-centro">
        <svg width="300" height="200" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
          <!-- Eje y -->
          <line x1="45" y1="185" x2="45" y2="18" stroke="#111" stroke-width="1.5"/>
          <polyline points="40,26 45,18 50,26" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="30" y="24" font-family="Georgia, serif" font-style="italic" font-size="15">y</text>
          <!-- Eje x -->
          <line x1="25" y1="170" x2="275" y2="170" stroke="#111" stroke-width="1.5"/>
          <polyline points="267,165 275,170 267,175" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="272" y="186" font-family="Georgia, serif" font-style="italic" font-size="15">x</text>
          <!-- Recta L1 -->
          <line x1="25" y1="130" x2="265" y2="25" stroke="#111" stroke-width="1.6"/>
          <text x="142" y="66" font-family="Georgia, serif" font-style="italic" font-size="15">L<tspan dy="4" font-size="10" font-style="normal">1</tspan></text>
        </svg>
      </div>

      <p>El punto $\\text{A}$ tiene coordenadas $(1, 4)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> $\\text{A}$ pertenece a $L_1$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El punto $\\text{C}$ tiene coordenadas $(5, 12)$. $\\text{M}$ es el punto medio de $\\text{AC}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> las coordenadas de $\\text{M}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la longitud de $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La línea recta $L_2$ es perpendicular a $\\text{AC}$ y pasa por $\\text{M}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Muestre que</strong> la ecuación de $L_2$ es $2y + x - 19 = 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>El punto $\\text{D}$ es la intersección de $L_1$ y $L_2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> las coordenadas de $\\text{D}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La longitud de $\\text{MD}$ es $\\dfrac{\\sqrt{45}}{2}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Escriba</strong> la longitud de $\\text{MD}$ redondeando a cinco cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>El punto $\\text{B}$ es tal que $\\text{ABCD}$ es un rombo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Halle</strong> el área de $\\text{ABCD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
