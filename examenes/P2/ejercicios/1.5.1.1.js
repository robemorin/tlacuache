import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.5. Sistemas de ecuaciones",
    seccion: "1.5.1. Resolución de sistemas lineales",
    titulo: "Sistema de ecuaciones lineales desde una función cúbica",
    tipo: 1,
    puntos: 7,
    traza: "2010NOVMSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = px^3 + qx^2 + rx$. A continuación se muestra parte de la gráfica de $f$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="340" height="240" viewBox="0 0 340 240" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Ejes: origen en (150, 75), escala x: 42px/u, y: 12px/u -->
          <line x1="25" y1="75" x2="315" y2="75" stroke="#111" stroke-width="1.3" marker-end="url(#arrow5)"/>
          <line x1="150" y1="225" x2="150" y2="18" stroke="#111" stroke-width="1.3" marker-end="url(#arrow5)"/>
          <text x="318" y="80" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="142" y="16" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <text x="136" y="89" font-family="Georgia, serif" font-size="12">O</text>

          <!-- Curva f(x) = x^3 - x^2 - 2x -->
          <!-- x=-2.2 -> y=-11.09 -> (57.6, 208.1)
               x=-2 -> y=-8 -> (66, 171)
               x=-1.5 -> y=-2.625 -> (87, 106.5)
               x=-1 -> y=0 -> (108, 75)
               x=-0.5 -> y=0.625 -> (129, 67.5)
               x=0 -> y=0 -> (150, 75)
               x=0.5 -> y=-1.125 -> (171, 88.5)
               x=1 -> y=-2 -> (192, 99)
               x=1.215 -> y=-2.113 -> (201, 100.4)
               x=1.5 -> y=-1.875 -> (213, 97.5)
               x=2 -> y=0 -> (234, 75)
               x=2.3 -> y=2.277 -> (246.6, 47.7)
               x=2.5 -> y=4.375 -> (255, 22.5) -->
          <path d="M 55 218
                   C 62 185, 72 145, 87 106.5
                   C 100 74, 118 66, 129 67.5
                   C 140 69, 146 72, 150 75
                   C 162 84, 180 96, 192 99
                   C 202 101.5, 210 100, 218 93
                   C 226 86, 231 80, 234 75
                   C 242 60, 248 42, 255 22"
                fill="none" stroke="#111" stroke-width="1.8"/>

          <!-- Puntos A(-2,-8), B(1,-2), C(2,0) -->
          <circle cx="66" cy="171" r="2.6" fill="#111"/>
          <text x="72" y="176" font-family="Georgia, serif" font-size="13">A</text>

          <circle cx="192" cy="99" r="2.6" fill="#111"/>
          <text x="184" y="115" font-family="Georgia, serif" font-size="13">B</text>

          <circle cx="234" cy="75" r="2.6" fill="#111"/>
          <text x="239" y="89" font-family="Georgia, serif" font-size="13">C</text>
        </svg>
      </div>

      <p>La gráfica pasa por el origen $\\text{O}$ y por los puntos $\\text{A}(-2, -8)$, $\\text{B}(1, -2)$ y $\\text{C}(2, 0)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> tres ecuaciones lineales en $p$, $q$ y $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior</strong>, <strong>halle</strong> el valor de $p$, de $q$ y de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
