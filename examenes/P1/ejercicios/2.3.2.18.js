import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Función cuadrática: discriminante, vértice y transformación",
    tipo: 1,
    puntos: 15,
    traza: "2014MAYMSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\dfrac{2x}{x^2 + 5}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Utilice</strong> la regla del cociente para mostrar que $f'(x) = \\dfrac{10 - 2x^2}{(x^2 + 5)^2}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Halle</strong> $\\displaystyle \\int \\frac{2x}{x^2 + 5}\\,\\text{d}x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>La siguiente figura muestra una parte del gráfico de $f$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="190" viewBox="0 0 320 190">
          <!-- Shaded region from sqrt(5) (x=162) to q (x=220) -->
          <path d="M 162 110 L 162 55 C 180 56, 200 66, 220 75 L 220 110 Z" fill="#cbd5e1" stroke="none"/>
          <!-- Axes: origin at (130, 110) -->
          <line x1="25" y1="110" x2="300" y2="110" stroke="#111" stroke-width="1.3"/>
          <polyline points="294,106 300,110 294,114" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="130" y1="180" x2="130" y2="15" stroke="#111" stroke-width="1.3"/>
          <polyline points="126,21 130,15 134,21" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="304" y="114" font-family="Georgia, serif" font-style="italic" font-size="12">x</text>
          <text x="122" y="13" font-family="Georgia, serif" font-style="italic" font-size="12">y</text>
          <!-- Curve y = 2x/(x^2+5) -->
          <path d="M 40 144 C 75 152, 95 166, 108 164 C 118 162, 124 135, 130 110 C 136 85, 145 55, 162 55 C 182 55, 202 67, 220 75 C 245 86, 270 94, 290 98" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Vertical lines at sqrt(5) and q -->
          <line x1="162" y1="55" x2="162" y2="110" stroke="#111" stroke-width="1.1"/>
          <line x1="220" y1="75" x2="220" y2="110" stroke="#111" stroke-width="1.1"/>
          <text x="152" y="127" font-family="Georgia, serif" font-size="12">√5</text>
          <text x="216" y="125" font-family="Georgia, serif" font-style="italic" font-size="12">q</text>
          <text x="262" y="84" font-family="Georgia, serif" font-style="italic" font-size="12">f</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; La región sombreada está delimitada por el gráfico de $f$, el eje $x$, y las rectas $x = \\sqrt{5}$ y $x = q$. El área de esta región es igual a $\\ln 7$. <strong>Halle</strong> el valor de $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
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
