import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Gráfica de la función derivada y comparación de valores",
    tipo: 1,
    puntos: 6,
    traza: "2014MAYMSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra una parte del gráfico de $y = f(x)$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="340" height="210" viewBox="0 0 340 210">
          <!-- Axes: origin at (120, 85), scale 16px per unit -->
          <line x1="15" y1="85" x2="320" y2="85" stroke="#111" stroke-width="1.3"/>
          <polyline points="314,81 320,85 314,89" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="120" y1="195" x2="120" y2="12" stroke="#111" stroke-width="1.3"/>
          <polyline points="116,18 120,12 124,18" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="325" y="89" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
          <text x="112" y="12" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
          <!-- Ticks: -6,-4,-2,0,2,4,6,8,10 -->
          <line x1="24" y1="85" x2="24" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="56" y1="85" x2="56" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="88" y1="85" x2="88" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="152" y1="85" x2="152" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="184" y1="85" x2="184" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="216" y1="85" x2="216" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="248" y1="85" x2="248" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="280" y1="85" x2="280" y2="89" stroke="#111" stroke-width="1"/>
          <text x="17" y="101" font-family="Georgia, serif" font-size="10">−6</text>
          <text x="49" y="101" font-family="Georgia, serif" font-size="10">−4</text>
          <text x="81" y="101" font-family="Georgia, serif" font-size="10">−2</text>
          <text x="112" y="101" font-family="Georgia, serif" font-size="10">0</text>
          <text x="149" y="101" font-family="Georgia, serif" font-size="10">2</text>
          <text x="181" y="101" font-family="Georgia, serif" font-size="10">4</text>
          <text x="213" y="101" font-family="Georgia, serif" font-size="10">6</text>
          <text x="245" y="101" font-family="Georgia, serif" font-size="10">8</text>
          <text x="274" y="101" font-family="Georgia, serif" font-size="10">10</text>
          <!-- Cubic with local max at A(-2, y>0) -> (88, 38) and local min at B(6, y<0) -> (216, 158) -->
          <path d="M 32 135 C 52 75, 70 38, 88 38 C 115 38, 175 158, 216 158 C 245 158, 272 95, 292 20" fill="none" stroke="#111" stroke-width="1.6"/>
          <circle cx="88" cy="38" r="2.2" fill="#111"/>
          <text x="84" y="30" font-family="Georgia, serif" font-size="12">A</text>
          <circle cx="216" cy="158" r="2.2" fill="#111"/>
          <text x="212" y="172" font-family="Georgia, serif" font-size="12">B</text>
        </svg>
      </div>
      <p>El gráfico tiene un máximo local en A, donde $x = -2$, y un mínimo local en B, donde $x = 6$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; En los siguientes ejes de coordenadas, <strong>dibuje aproximadamente</strong> el gráfico de $y = f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="340" height="175" viewBox="0 0 340 175" style="border: 1px solid #cbd5e1;">
          <line x1="15" y1="85" x2="320" y2="85" stroke="#111" stroke-width="1.3"/>
          <polyline points="314,81 320,85 314,89" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="120" y1="162" x2="120" y2="12" stroke="#111" stroke-width="1.3"/>
          <polyline points="116,18 120,12 124,18" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="325" y="89" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
          <text x="112" y="12" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
          <line x1="24" y1="85" x2="24" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="56" y1="85" x2="56" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="88" y1="85" x2="88" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="152" y1="85" x2="152" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="184" y1="85" x2="184" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="216" y1="85" x2="216" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="248" y1="85" x2="248" y2="89" stroke="#111" stroke-width="1"/>
          <line x1="280" y1="85" x2="280" y2="89" stroke="#111" stroke-width="1"/>
          <text x="17" y="101" font-family="Georgia, serif" font-size="10">−6</text>
          <text x="49" y="101" font-family="Georgia, serif" font-size="10">−4</text>
          <text x="81" y="101" font-family="Georgia, serif" font-size="10">−2</text>
          <text x="112" y="101" font-family="Georgia, serif" font-size="10">0</text>
          <text x="149" y="101" font-family="Georgia, serif" font-size="10">2</text>
          <text x="181" y="101" font-family="Georgia, serif" font-size="10">4</text>
          <text x="213" y="101" font-family="Georgia, serif" font-size="10">6</text>
          <text x="245" y="101" font-family="Georgia, serif" font-size="10">8</text>
          <text x="274" y="101" font-family="Georgia, serif" font-size="10">10</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Escriba</strong> las siguientes expresiones ordenándolas de menor a mayor: $f(0)$, $f'(6)$, $f''(-2)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="4" alto="24"></tlacuache-renglon>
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
