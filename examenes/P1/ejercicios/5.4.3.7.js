import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Tangente a función cúbica y área entre curvas",
    tipo: 1,
    puntos: 16,
    traza: "2010NOVMSL01-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = x^3$. La figura que aparece a continuación muestra parte de la gráfica de $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="220" viewBox="0 0 360 220" aria-label="Gráfica de f(x)=x^3 y su recta tangente en P">
          <!-- Origin at (175, 100), scale x: 52px/unit, y: 12px/unit -->
          <!-- R(-2,-8) -> (71, 196) -->
          <!-- Q(2/3, 0) -> (209.7, 100) -->
          <!-- P(1, 1) -> (227, 88) -->
          <!-- x-axis -->
          <line x1="30" y1="100" x2="335" y2="100" stroke="#111" stroke-width="1.2"/>
          <polygon points="335,100 327,96 327,104" fill="#111"/>
          <text x="340" y="104" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">x</text>
          <!-- y-axis -->
          <line x1="175" y1="210" x2="175" y2="12" stroke="#111" stroke-width="1.2"/>
          <polygon points="175,12 171,20 179,20" fill="#111"/>
          <text x="169" y="10" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">y</text>
          <!-- Cubic curve y = x^3 from x=-2.05 to x=1.7 -->
          <path d="M 68.4 203.4 C 105 118, 145 100, 175 100 C 205 100, 232 82, 263.4 41.0" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Tangent line y = 3x - 2 from x=-2.2 to x=1.9 -->
          <line x1="60.6" y1="203.2" x2="273.8" y2="55.6" stroke="#111" stroke-width="1.3"/>
          <!-- Points -->
          <circle cx="71" cy="196" r="2.2" fill="#111"/>
          <circle cx="209.7" cy="100" r="2.2" fill="#111"/>
          <circle cx="227" cy="88" r="2.2" fill="#111"/>
          <!-- Labels -->
          <text x="79" y="200" font-family="Georgia, serif" font-size="12" fill="#111">R(−2, −8)</text>
          <text x="234" y="92" font-family="Georgia, serif" font-size="12" fill="#111">P(a, f(a))</text>
          <text x="200" y="122" font-family="Georgia, serif" font-size="12" fill="#111">Q(2/3, 0)</text>
        </svg>
      </div>
      <p>El punto $\\text{P}(a, f(a))$, donde $a > 0$, pertenece a la gráfica de $f$. La tangente en el punto $\\text{P}$ corta al eje $x$ en el punto $\\text{Q}\\left(\\dfrac{2}{3},\\, 0\\right)$. Esta tangente y la gráfica de $f$ se cortan en el punto $\\text{R}(-2, -8)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Compruebe que</strong> la pendiente de $[\\text{PQ}]$ es igual a $\\dfrac{a^3}{a - \\frac{2}{3}}$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> $f'(a)$.</div>
          <div class="subapartado">(iii) <strong>A partir de lo anterior</strong>, <strong>compruebe que</strong> $a = 1$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
      </div>
      <p>La ecuación de la tangente en $\\text{P}$ es $y = 3x - 2$. Sea $T$ la región delimitada por la gráfica de $f$, la tangente $[\\text{PR}]$ y la recta $x = k$, entre $x = -2$ y $x = k$, donde $-2 < k < 1$. Se representa en el diagrama incluido a continuación.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="220" viewBox="0 0 360 220" aria-label="Región sombreada T delimitada por f(x)=x^3, la tangente PR y x=k">
          <!-- Shaded region T between x=-2 (71) and x=-1.3 (107.4):
               at x=-1.3: f(-1.3)=-2.197 -> y=126.4; tangent: 3(-1.3)-2=-5.9 -> y=170.8 -->
          <path d="M 71 196 Q 88 148 107.4 126.4 L 107.4 170.8 L 71 196 Z" fill="#b8b8b8" stroke="none"/>
          <!-- x-axis -->
          <line x1="30" y1="100" x2="335" y2="100" stroke="#111" stroke-width="1.2"/>
          <polygon points="335,100 327,96 327,104" fill="#111"/>
          <text x="340" y="104" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">x</text>
          <!-- y-axis -->
          <line x1="175" y1="210" x2="175" y2="12" stroke="#111" stroke-width="1.2"/>
          <polygon points="175,12 171,20 179,20" fill="#111"/>
          <text x="169" y="10" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">y</text>
          <!-- Cubic curve -->
          <path d="M 68.4 203.4 C 105 118, 145 100, 175 100 C 205 100, 232 82, 263.4 41.0" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Tangent line -->
          <line x1="60.6" y1="203.2" x2="273.8" y2="55.6" stroke="#111" stroke-width="1.3"/>
          <!-- Vertical dashed line at x = k -->
          <line x1="107.4" y1="100" x2="107.4" y2="170.8" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <text x="97" y="112" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">k</text>
          <!-- Points -->
          <circle cx="71" cy="196" r="2.2" fill="#111"/>
          <circle cx="209.7" cy="100" r="2.2" fill="#111"/>
          <circle cx="227" cy="88" r="2.2" fill="#111"/>
          <!-- Labels -->
          <text x="79" y="200" font-family="Georgia, serif" font-size="12" fill="#111">R(−2, −8)</text>
          <text x="234" y="92" font-family="Georgia, serif" font-size="12" fill="#111">P(a, f(a))</text>
          <text x="200" y="122" font-family="Georgia, serif" font-size="12" fill="#111">Q(2/3, 0)</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Sabiendo que el área de $T$ es $2k + 4$, <strong>compruebe que</strong> $k$ satisface la ecuación $k^4 - 6k^2 + 8 = 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[9]</div>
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
