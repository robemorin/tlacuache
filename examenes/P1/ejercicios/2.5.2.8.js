import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Amplitud, periodo y eje principal de gráfica sinusoidal",
    tipo: 1,
    puntos: 6,
    traza: "2013MAYMSL01-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La figura que aparece a continuación muestra una parte de la gráfica de una función $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="240" viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
          <!-- Origen en (70, 175). Escala: x = 35 px/u, y = 26 px/u -->
          <!-- Ejes -->
          <line x1="15" y1="175" x2="345" y2="175" stroke="#111" stroke-width="1.3"/>
          <polyline points="339,171 346,175 339,179" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="70" y1="225" x2="70" y2="15" stroke="#111" stroke-width="1.3"/>
          <polyline points="66,21 70,14 74,21" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="348" y="179" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="62" y="16" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <!-- Marcas x: -1 a 7 -->
          <g stroke="#111" stroke-width="1">
            <line x1="35" y1="175" x2="35" y2="170"/>
            <line x1="105" y1="175" x2="105" y2="170"/>
            <line x1="140" y1="175" x2="140" y2="170"/>
            <line x1="175" y1="175" x2="175" y2="170"/>
            <line x1="210" y1="175" x2="210" y2="170"/>
            <line x1="245" y1="175" x2="245" y2="170"/>
            <line x1="280" y1="175" x2="280" y2="170"/>
            <line x1="315" y1="175" x2="315" y2="170"/>
          </g>
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="middle">
            <text x="35" y="189">−1</text>
            <text x="62" y="189">0</text>
            <text x="105" y="189">1</text>
            <text x="140" y="189">2</text>
            <text x="175" y="189">3</text>
            <text x="210" y="189">4</text>
            <text x="245" y="189">5</text>
            <text x="280" y="189">6</text>
            <text x="315" y="189">7</text>
          </g>
          <!-- Marcas y: -1 a 5 -->
          <g stroke="#111" stroke-width="1">
            <line x1="70" y1="201" x2="75" y2="201"/>
            <line x1="70" y1="149" x2="75" y2="149"/>
            <line x1="70" y1="123" x2="75" y2="123"/>
            <line x1="70" y1="97" x2="75" y2="97"/>
            <line x1="70" y1="71" x2="75" y2="71"/>
            <line x1="70" y1="45" x2="75" y2="45"/>
          </g>
          <g font-family="Georgia, serif" font-size="11" fill="#111" text-anchor="end">
            <text x="65" y="205">−1</text>
            <text x="65" y="153">1</text>
            <text x="65" y="127">2</text>
            <text x="65" y="101">3</text>
            <text x="65" y="75">4</text>
            <text x="65" y="49">5</text>
          </g>
          <!-- Curva f(x) = 3 sin(pi/2 x) + 2 para x de -1.4 a 7.4 -->
          <path d="M 21,171 C 28,195 31,201 35,201 C 48,201 60,158 70,123 C 80,88 92,45 105,45 C 118,45 130,88 140,123 C 150,158 162,201 175,201 C 188,201 200,158 210,123 C 220,88 232,45 245,45 C 258,45 270,88 280,123 C 290,158 302,201 315,201 C 320,201 324,193 329,175" fill="none" stroke="#111" stroke-width="1.8"/>
          <circle cx="105" cy="45" r="2.5" fill="#111"/>
          <text x="105" y="37" font-family="Georgia, serif" font-size="12" text-anchor="middle">A</text>
          <circle cx="175" cy="201" r="2.5" fill="#111"/>
          <text x="175" y="216" font-family="Georgia, serif" font-size="12" text-anchor="middle">B</text>
          <text x="35" y="216" font-family="Georgia, serif" font-style="italic" font-size="13">f</text>
        </svg>
      </div>
      <p>La gráfica tiene un máximo en $\\text{A}(1,\\,5)$ y un mínimo en $\\text{B}(3,\\,-1)$.</p>
      <p>La función $f$ se puede escribir de la forma $f(x) = p\\sin(qx) + r$. <strong>Halle</strong> el valor de</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; $p$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; $q$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="#94a3b8" style="width:100%;"></tlacuache-renglon>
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
