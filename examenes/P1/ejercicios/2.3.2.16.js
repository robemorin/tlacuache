import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Eje de simetría, vértice y parámetros cuadráticos",
    tipo: 1,
    puntos: 6,
    traza: "2015NOVStudiesSL01-TZ0-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El gráfico muestra la curva de una función cuadrática de la forma $f(x) = ax^2 + bx + 48$.</p>
      <div class="diagrama-centro">
        <svg width="360" height="225" viewBox="0 0 360 225" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Ejes -->
          <line x1="30" y1="185" x2="335" y2="185" stroke="#111" stroke-width="1.4"/>
          <polyline points="328,181 335,185 328,189" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="150" y1="215" x2="150" y2="15" stroke="#111" stroke-width="1.4"/>
          <polyline points="146,22 150,15 154,22" fill="none" stroke="#111" stroke-width="1.4"/>
          <text x="332" y="202" font-style="italic">x</text>
          <text x="138" y="22" font-style="italic">y</text>
          <!-- Parábola y = -2x^2 + 4x + 48 mapeada: x_px = 150 + 22*x, y_px = 185 - 2.8*y -->
          <!-- x=-4.5 -> x_px=51, y=-10.5 -> y_px=214.4; vértice x=1 -> x_px=172, y=50 -> y_px=45; x=6.5 -> x_px=293, y=-10.5 -> y_px=214.4 -->
          <!-- Curva cuadrática Bezier exacta: P0=(51, 214.4), P2=(293, 214.4), vértice en t=0.5 es (172, 45) => P1=(172, 2*45 - 214.4) = (172, -124.4) -->
          <path d="M 51 214.4 Q 172 -124.4 293 214.4" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Puntos notables: (-4,0) -> (62,185); (0,48) -> (150,50.6); (6,0) -> (282,185) -->
          <circle cx="62" cy="185" r="2.8" fill="#111"/>
          <circle cx="150" cy="50.6" r="2.8" fill="#111"/>
          <circle cx="282" cy="185" r="2.8" fill="#111"/>
          <text x="48" y="202" text-anchor="middle">−4</text>
          <text x="142" y="54" text-anchor="end">48</text>
          <text x="292" y="202" text-anchor="middle">6</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la ecuación del eje de simetría de la curva.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior o de cualquier otro modo, halle</strong> el valor de $a$ y el de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la coordenada $y$ del vértice de la curva.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
