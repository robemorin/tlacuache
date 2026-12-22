import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización de área bajo parábola e intersección",
    tipo: 1,
    puntos: 16,
    traza: "2019MAYMSL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 16]</div>
      </div>
      <p><strong>${i}.</strong> 
        Sea $f(x) = 9 - x^2$, $x \\in \\mathbb{R}$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Halle</strong> los puntos de intersección del gráfico de $f$ con el eje $x$.</div>
        <div class="puntos">[2]</div>
      </div>
      <p>
        La siguiente figura muestra parte del gráfico de $f$.
      </p>
      <div class="diagrama-box">
        <svg width="340" height="230" viewBox="0 0 340 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Rectángulo PQRS -->
          <rect x="82" y="136" width="176" height="54" fill="#94a3b8" stroke="#111" stroke-width="1.3"/>
          <!-- Parábola y = 9 - x^2 -->
          <path d="M 62 212 Q 170 -124 278 212" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Eje x -->
          <line x1="30" y1="190" x2="310" y2="190" stroke="#111" stroke-width="1.3"/>
          <polyline points="302,185 310,190 302,195" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Eje y -->
          <line x1="170" y1="220" x2="170" y2="18" stroke="#111" stroke-width="1.3"/>
          <polyline points="165,26 170,18 175,26" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Flecha b -->
          <line x1="172" y1="198" x2="256" y2="198" stroke="#111" stroke-width="1.1"/>
          <polyline points="178,195 172,198 178,201" fill="none" stroke="#111" stroke-width="1.1"/>
          <polyline points="250,195 256,198 250,201" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Etiquetas -->
          <text x="155" y="22" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
          <text x="312" y="195" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <text x="68" y="136" font-family="Georgia, serif" font-size="13" font-weight="bold">R</text>
          <text x="262" y="136" font-family="Georgia, serif" font-size="13" font-weight="bold">S</text>
          <text x="72" y="206" font-family="Georgia, serif" font-size="13" font-weight="bold">Q</text>
          <text x="156" y="206" font-family="Georgia, serif" font-size="13" font-weight="bold">O</text>
          <text x="260" y="206" font-family="Georgia, serif" font-size="13" font-weight="bold">P</text>
          <text x="210" y="213" font-family="Georgia, serif" font-style="italic" font-size="13">b</text>
        </svg>
      </div>
      <p>
        Se dibuja el rectángulo $\\text{PQRS}$ con $\\text{P}$ y $\\text{Q}$ sobre el eje $x$, y $\\text{R}$ y $\\text{S}$ sobre el gráfico de $f$. Sea $\\text{OP} = b$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Muestre que</strong> el área de $\\text{PQRS}$ es $18b - 2b^3$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span><strong>A partir de lo anterior</strong>, <strong>halle</strong> el valor de $b$ para el cual el área de $\\text{PQRS}$ es máxima.</div>
        <div class="puntos">[5]</div>
      </div>
      <p>
        Considere otra función $g(x) = (x - 3)^2 + k$, $x \\in \\mathbb{R}$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span><strong>Muestre que</strong> cuando los gráficos de $f$ y $g$ se intersecan, $2x^2 - 6x + k = 0$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(e)</span>Sabiendo que los gráficos de $f$ y $g$ se intersecan una sola vez, <strong>halle</strong> el valor de $k$.</div>
        <div class="puntos">[5]</div>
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
