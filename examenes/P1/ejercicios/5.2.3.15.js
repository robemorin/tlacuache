import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Derivada, puntos críticos y recta tangente de curva cúbica",
    tipo: 1,
    puntos: 14,
    traza: "2008MAYMSL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las hojas de respuestas provistas. Por favor, comience cada pregunta en una página nueva.</p>
      <p>Considere $f(x) = \\dfrac{1}{3}x^3 + 2x^2 - 5x$. A continuación se muestra parte del gráfico de $f$. Hay un punto máximo en $\\text{M}$ y un punto de inflexión en $\\text{N}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="220" viewBox="0 0 360 220" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Eje x (y=0 en cy=180) -->
          <line x1="30" y1="180" x2="335" y2="180" stroke="#111" stroke-width="1.3"/>
          <polyline points="329,176 337,180 329,184" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="336" y="196" font-style="italic" fill="#111">x</text>
          <!-- Eje y (x=0 en cx=220) -->
          <line x1="220" y1="205" x2="220" y2="16" stroke="#111" stroke-width="1.3"/>
          <polyline points="216,22 220,14 224,22" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="206" y="20" font-style="italic" fill="#111">y</text>
          <!-- Curva f(x) = (1/3)x^3 + 2x^2 - 5x, escala: sx=24px/u, sy=4.2px/u -->
          <!-- M(-5, 33.33) -> (100, 40); N(-2, 15.33) -> (172, 115.6); (0,0) -> (220, 180); min(1, -2.67) -> (244, 191.2); (3, 12) -> (292, 129.6) -->
          <path d="M 52 137 C 68 72, 82 40, 100 40 C 122 40, 148 78, 172 115.6 C 192 146, 208 168, 220 180 C 230 190, 238 191.2, 244 191.2 C 260 191.2, 276 168, 292 129.6" fill="none" stroke="#111" stroke-width="1.7"/>
          <!-- Punto M -->
          <circle cx="100" cy="40" r="2.8" fill="#111"/>
          <text x="93" y="31" fill="#111">M</text>
          <!-- Punto N -->
          <circle cx="172" cy="115.6" r="2.8" fill="#111"/>
          <text x="179" y="114" fill="#111">N</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la coordenada $x$ de $\\text{M}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la coordenada $x$ de $\\text{N}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) La recta $L$ es tangente a la curva de $f$ en $(3, 12)$. <strong>Halle</strong> la ecuación de $L$ en la forma $y = ax + b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f'(x) = x^2 + 4x - 5$</span><span style="font-weight:700; white-space:nowrap;">A1 A1 A1 N3 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $f'(x) = 0 \\Rightarrow (x + 5)(x - 1) = 0 \\Rightarrow x = -5, \\; x = 1$. Como $\\text{M}$ es el máximo, $x = -5$.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (A1) A1 N2 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) <em>Método 1:</em> $f''(x) = 2x + 4 = 0 \\Rightarrow x = -2$.<br><em>Método 2:</em> Por simetría de la cúbica, punto medio entre máximo y mínimo: $\\dfrac{-5 + 1}{2} = -2$.</span><span style="font-weight:700; white-space:nowrap;">A1 (M1) A1 N2 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $f'(3) = 3^2 + 4(3) - 5 = 16$. Recta tangente: $y - 12 = 16(x - 3) \\Rightarrow y = 16x - 36$.</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 M1 A1 N2 [4]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
