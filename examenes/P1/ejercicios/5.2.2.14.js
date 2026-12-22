import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Derivada de función cúbica y pendiente en un punto",
    tipo: 1,
    puntos: 6,
    traza: "2012NOVMSL01-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> A continuación se muestra parte del gráfico de $f(x) = ax^3 - 6x^2$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="280" height="200" viewBox="0 0 280 200" aria-label="Gráfico de f(x) = ax^3 - 6x^2">
          <!-- Ejes: origen en (110, 45) -->
          <line x1="20" y1="45" x2="260" y2="45" stroke="#111" stroke-width="1.2"/>
          <polygon points="260,45 253,42 253,48" fill="#111"/>
          <line x1="110" y1="190" x2="110" y2="15" stroke="#111" stroke-width="1.2"/>
          <polygon points="110,15 107,22 113,22" fill="#111"/>
          <text x="256" y="59" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="97" y="22" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <!-- Curva cúbica: máximo en (110, 45), mínimo alrededor de x=174 (x=0.8), P en x=190 (x=1) -->
          <path d="M 65 180 C 85 90, 98 45, 110 45 C 125 45, 152 155, 174 155 C 188 155, 198 115, 222 20" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Línea punteada en x = 1 -->
          <line x1="190" y1="45" x2="190" y2="132" stroke="#111" stroke-width="1" stroke-dasharray="4,4"/>
          <text x="187" y="38" font-family="Georgia, serif" font-size="12">1</text>
          <circle cx="190" cy="132" r="2.8" fill="#111"/>
          <text x="196" y="136" font-family="Georgia, serif" font-size="13">P</text>
        </svg>
      </div>
      <p>El punto P pertenece al gráfico de $f$. En P, $x = 1$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; El gráfico de $f$ tiene pendiente $3$ en el punto P. <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f'(x) = 3ax^2 - 12x$</span><span style="font-weight:700; white-space:nowrap;">A1A1 [2]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $f'(1) = 3 \\implies 3a(1)^2 - 12(1) = 3 \\implies 3a - 12 = 3 \\implies 3a = 15 \\implies a = 5$</span><span style="font-weight:700; white-space:nowrap;">A1 (M1) (A1) A1 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
