import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Parámetros de función cuadrática desde vértice e interceptos",
    tipo: 1,
    puntos: 6,
    traza: "2006NOVMSL01-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el siguiente diagrama se muestra parte de la gráfica de la función $y = d(x - m)^2 + p$. Los puntos de intersección con el eje $x$ son $(1, 0)$ y $(5, 0)$. El vértice es $\\text{V}(m, 2)$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="170" viewBox="0 0 320 170" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="30" y1="125" x2="295" y2="125" stroke="black" stroke-width="1.2"/>
          <polygon points="295,125 287,121 287,129" fill="black"/>
          <line x1="45" y1="160" x2="45" y2="15" stroke="black" stroke-width="1.2"/>
          <polygon points="45,15 41,23 49,23" fill="black"/>
          <text x="300" y="129" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="35" y="20" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <text x="34" y="139" font-family="Georgia, serif" font-size="12">0</text>
          <!-- Parábola y = -0.5(x-3)^2 + 2; escala: x=0->45, 1 unidad=40px; y=0->125, 1 unidad=40px -->
          <!-- Vértice (3,2) -> (165, 45); raíces (1,0)->(85,125) y (5,0)->(245,125) -->
          <!-- x=0.5 -> (65, 160), x=5.5 -> (265, 160); punto control cuadrática para pasar por (165,45) desde (65,160) y (265,160) es (165, -70) -->
          <path d="M 65 160 Q 165 -70 265 160" fill="none" stroke="black" stroke-width="1.8"/>
          <!-- Línea punteada y = 2 hasta V -->
          <line x1="45" y1="45" x2="165" y2="45" stroke="black" stroke-width="1" stroke-dasharray="5,5"/>
          <text x="33" y="49" font-family="Georgia, serif" font-size="12">2</text>
          <text x="165" y="38" font-family="Georgia, serif" font-size="12" text-anchor="middle">V</text>
          <text x="85" y="140" font-family="Georgia, serif" font-size="12" text-anchor="middle">1</text>
          <text x="245" y="140" font-family="Georgia, serif" font-size="12" text-anchor="middle">5</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong> el valor de:
          <div class="subapartado">(i) $m$;</div>
          <div class="subapartado">(ii) $p$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $d$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
