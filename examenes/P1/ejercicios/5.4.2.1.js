import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.2. Integral definida",
    titulo: "Gráfico velocidad-tiempo, integral definida y distancia",
    tipo: 1,
    puntos: 7,
    traza: "2019MAYMSL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
      </div>
      <p><strong>${i}.</strong> 
        Una partícula $\\text{P}$ parte del punto $\\text{O}$ y se mueve a lo largo de una línea recta. El gráfico de su velocidad, $v\\text{ m s}^{-1}$, después de $t$ segundos, para $0 \\le t \\le 6$, se muestra en la siguiente figura.
      </p>
      <div class="diagrama-box">
        <svg width="360" height="250" viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg">
          <!-- Eje t -->
          <line x1="40" y1="135" x2="325" y2="135" stroke="#111" stroke-width="1.3"/>
          <polyline points="317,130 325,135 317,140" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Eje v -->
          <line x1="60" y1="235" x2="60" y2="20" stroke="#111" stroke-width="1.3"/>
          <polyline points="55,28 60,20 65,28" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Curva v(t) -->
          <path d="M 60 135 C 72 35, 92 35, 110 85 C 122 120, 132 135, 140 135 C 155 135, 175 75, 195 85 C 208 92, 215 120, 220 135 C 232 175, 245 225, 260 220 C 275 215, 285 152, 293 158 C 297 162, 299 180, 300 192" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Marcas en eje t -->
          <line x1="140" y1="131" x2="140" y2="139" stroke="#111" stroke-width="1.2"/>
          <line x1="220" y1="131" x2="220" y2="139" stroke="#111" stroke-width="1.2"/>
          <line x1="300" y1="131" x2="300" y2="139" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="48" y="150" font-family="Georgia, serif" font-size="13">0</text>
          <text x="136" y="153" font-family="Georgia, serif" font-size="13">2</text>
          <text x="216" y="153" font-family="Georgia, serif" font-size="13">4</text>
          <text x="296" y="153" font-family="Georgia, serif" font-size="13">6</text>
          <text x="328" y="140" font-family="Georgia, serif" font-style="italic" font-size="14">t</text>
          <text x="45" y="24" font-family="Georgia, serif" font-style="italic" font-size="14">v</text>
        </svg>
      </div>
      <p>
        El gráfico de $v$ corta al eje $t$ en $t = 0$, $2$ y $4$.
      </p>
      <p>
        La función $s(t)$ representa el desplazamiento de $\\text{P}$ desde $\\text{O}$ después de $t$ segundos.
      </p>
      <p>
        Se sabe que $\\text{P}$ recorre una distancia de $15$ metros en los primeros $2$ segundos. También se sabe que $s(2) = s(5)$ y $\\displaystyle\\int_2^4 v\\,\\text{d}t = 9$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Halle</strong> el valor de $s(4) - s(2)$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> la distancia total recorrida en los primeros $5$ segundos.</div>
        <div class="puntos">[5]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
