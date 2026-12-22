import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.5. Sistemas de ecuaciones",
    seccion: "1.5.2. Resolución de sistemas polinómicos simples",
    titulo: "Sistema de ecuaciones: dimensiones de una pantalla",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El tamaño de la pantalla de un ordenador indica la longitud de la diagonal. Zuzana compra una pantalla rectangular de ordenador de un tamaño de $68\\text{ cm}$, una altura de $y\\text{ cm}$ y un ancho de $x\\text{ cm}$, tal y como se muestra en la figura.</p>

      <div class="diagrama-centro">
        <svg width="360" height="220" viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg">
          <text x="350" y="16" font-family="Arial, sans-serif" font-size="11" font-weight="bold" text-anchor="end">la figura no está dibujada a escala</text>
          <!-- Monitor screen -->
          <rect x="60" y="45" width="220" height="135" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Diagonal -->
          <line x1="60" y1="180" x2="280" y2="45" stroke="#111" stroke-width="1.3"/>
          <!-- Right angle mark -->
          <polyline points="266,180 266,166 280,166" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Base stand -->
          <path d="M 145 180 L 135 205 L 205 205 L 195 180" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
          <rect x="120" y="205" width="100" height="8" rx="3" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <!-- Dimension arrows -->
          <line x1="60" y1="32" x2="280" y2="32" stroke="#111" stroke-width="1"/>
          <line x1="60" y1="28" x2="60" y2="36" stroke="#111" stroke-width="1"/>
          <line x1="280" y1="28" x2="280" y2="36" stroke="#111" stroke-width="1"/>
          <text x="170" y="26" font-family="Georgia, serif" font-size="13" text-anchor="middle" font-style="italic">x <tspan font-style="normal">cm</tspan></text>

          <line x1="295" y1="45" x2="295" y2="180" stroke="#111" stroke-width="1"/>
          <line x1="291" y1="45" x2="299" y2="45" stroke="#111" stroke-width="1"/>
          <line x1="291" y1="180" x2="299" y2="180" stroke="#111" stroke-width="1"/>
          <text x="304" y="116" font-family="Georgia, serif" font-size="13" font-style="italic">y <tspan font-style="normal">cm</tspan></text>

          <text x="148" y="108" font-family="Georgia, serif" font-size="13" text-anchor="middle">68 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Utilice</strong> esta información para escribir una ecuación que relacione $x$ e $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La razón entre la altura y el ancho de la pantalla es $3:4$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Utilice</strong> esta razón para escribir $y$ en función de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $x$ y el de $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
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
