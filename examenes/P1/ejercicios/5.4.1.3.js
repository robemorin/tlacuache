import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.1. Antiderivadas de funciones de potencia",
    titulo: "Mínimo local e integración de derivada polinómica",
    tipo: 1,
    puntos: 14,
    traza: "2014NOVMSL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra el gráfico de la función $f$. Hay un punto mínimo local en $\\text{A}$, donde $x &gt; 0$.</p>

    <div class="figura">
      <svg width="280" height="190" viewBox="0 0 280 190" xmlns="http://www.w3.org/2000/svg" style="max-width:100%;">
        <!-- Ejes -->
        <line x1="20" y1="100" x2="260" y2="100" stroke="#111" stroke-width="1.3"/>
        <polyline points="253,95 260,100 253,105" fill="none" stroke="#111" stroke-width="1.3"/>
        <line x1="95" y1="180" x2="95" y2="18" stroke="#111" stroke-width="1.3"/>
        <polyline points="90,25 95,18 100,25" fill="none" stroke="#111" stroke-width="1.3"/>
        <!-- Cúbica con máximo cerca de x<0 y mínimo local en A=(180, 148) -->
        <path d="M 38,165 C 58,90 78,62 90,68 C 115,80 148,148 180,148 C 208,148 228,90 242,30" fill="none" stroke="#111" stroke-width="1.6"/>
        <!-- Punto A -->
        <circle cx="180" cy="148" r="2.8" fill="#111"/>
        <text x="176" y="165" font-family="Georgia, serif" font-size="13">A</text>
        <text x="88" y="15" font-family="Georgia, serif" font-size="13" font-style="italic">y</text>
        <text x="262" y="112" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
      </svg>
    </div>

    <p>La derivada de $f$ viene dada por $f'(x) = 3x^2 - 8x - 3$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> la coordenada $x$ de $\\text{A}$.</div>
      <div class="inciso-puntos">[5]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) La intersección del gráfico con el eje $y$ está en $(0, 6)$. <strong>Halle</strong> una expresión para $f(x)$.</div>
      <div class="inciso-puntos">[6]</div>
    </div>
    <p>El gráfico de una función $g$ se obtiene realizando una simetría del gráfico de $f$ respecto al eje $y$, seguida de una traslación por el vector $\\begin{pmatrix} m \\\\ n \\end{pmatrix}$.</p>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>Halle</strong> la coordenada $x$ del punto mínimo local del gráfico de $g$.</div>
      <div class="inciso-puntos">[3]</div>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a) $f'(x) = 0 \\implies 3x^2 - 8x - 3 = 0 \\implies (3x + 1)(x - 3) = 0$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1) A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Como $x &gt; 0$, $x = 3$</span><span style="font-weight:700; white-space:nowrap;">A2 N3 [5]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b) $f(x) = \\int (3x^2 - 8x - 3)\\,\\text{d}x = x^3 - 4x^2 - 3x + c$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1A1A1</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$f(0) = 6 \\implies c = 6 \\implies f(x) = x^3 - 4x^2 - 3x + 6$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 N6 [6]</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Simetría respecto al eje $y$ lleva $x = 3$ a $x = -3$; traslación por $m$ da $x = -3 + m$</span><span style="font-weight:700; white-space:nowrap;">(A1)(M1) A1 N3 [3]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
