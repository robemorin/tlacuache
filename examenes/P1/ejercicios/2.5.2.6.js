import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Modelo coseno desde máximo y mínimo: amplitud y periodo",
    tipo: 1,
    puntos: 7,
    traza: "2012MAYMSL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra parte de la gráfica de $f(x) = a\\cos(b(x - c)) - 1$, donde $a > 0$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="240" viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
          <!-- Eje x y eje y -->
          <line x1="35" y1="100" x2="295" y2="100" stroke="black" stroke-width="1.2"/>
          <polygon points="295,100 288,96 288,104" fill="black"/>
          <line x1="70" y1="225" x2="70" y2="18" stroke="black" stroke-width="1.2"/>
          <polygon points="70,18 66,25 74,25" fill="black"/>
          <text x="302" y="104" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="64" y="14" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <!-- Curva f(x) = 3 cos(2(x - pi/4)) - 1 -->
          <!-- Mapeo: x=0 -> 70, escala x: 65 px por unidad (pi/4 ≈ 0.785 -> 121, 3pi/4 ≈ 2.356 -> 223); y=0 -> 100, escala y: 25 px por unidad (y=2 -> 50, y=-4 -> 200) -->
          <path d="M 98 63 C 107 53, 114 50, 121 50 C 145 50, 162 125, 172 125 C 182 125, 199 200, 223 200 C 238 200, 250 175, 265 130"
                fill="none" stroke="black" stroke-width="1.8"/>
          <!-- Punto P(pi/4, 2) -->
          <circle cx="121" cy="50" r="3" fill="black"/>
          <text x="121" y="38" font-family="Georgia, serif" font-size="12" text-anchor="middle">P(π/4, 2)</text>
          <!-- Punto Q(3pi/4, -4) -->
          <circle cx="223" cy="200" r="3" fill="black"/>
          <text x="223" y="220" font-family="Georgia, serif" font-size="12" text-anchor="middle">Q(3π/4, −4)</text>
        </svg>
      </div>
      <p>El punto $\\text{P}\\left(\\dfrac{\\pi}{4}, 2\\right)$ es un punto máximo y el punto $\\text{Q}\\left(\\dfrac{3\\pi}{4}, -4\\right)$ es un punto mínimo.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) (i) <strong>Muestre que</strong> el período de $f$ es $\\pi$.
          <div class="subapartado">(ii) <strong>A partir de lo anterior, halle</strong> el valor de $b$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sabiendo que $0 < c < \\pi$, <strong>escriba</strong> el valor de $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
