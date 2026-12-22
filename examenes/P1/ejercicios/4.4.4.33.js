import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de árbol, probabilidad condicionada y esperanza",
    tipo: 1,
    puntos: 14,
    traza: "2010MAYMSL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> José va al colegio en autobús. Cada día, la probabilidad de que José pierda el autobús es igual a $\\dfrac{1}{3}$. Si pierde el autobús, la probabilidad de que llegue tarde al colegio es igual a $\\dfrac{7}{8}$. Si no pierde el autobús, la probabilidad de que llegue tarde al colegio es igual a $\\dfrac{3}{8}$.</p>
      <p>Sea $E$ el suceso &ldquo;pierde el autobús&rdquo; y $F$ el suceso &ldquo;llega tarde al colegio&rdquo;.</p>
      <p>La información anterior se muestra en el siguiente diagrama de árbol.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="230" viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Ramas nivel 1 -->
          <line x1="30" y1="115" x2="145" y2="62" stroke="#111" stroke-width="1.4"/>
          <line x1="30" y1="115" x2="145" y2="168" stroke="#111" stroke-width="1.4"/>
          <!-- Etiquetas nivel 1 -->
          <text x="152" y="67" font-family="Georgia, serif" font-style="italic" font-size="14">E</text>
          <text x="152" y="173" font-family="Georgia, serif" font-style="italic" font-size="14">E'</text>
          <!-- Probabilidades nivel 1: 1/3 y 2/3 -->
          <text x="82" y="68" font-family="Georgia, serif" font-size="13" text-anchor="middle">1</text>
          <line x1="74" y1="73" x2="90" y2="73" stroke="#111" stroke-width="1"/>
          <text x="82" y="86" font-family="Georgia, serif" font-size="13" text-anchor="middle">3</text>

          <text x="82" y="156" font-family="Georgia, serif" font-size="13" text-anchor="middle">2</text>
          <line x1="74" y1="161" x2="90" y2="161" stroke="#111" stroke-width="1"/>
          <text x="82" y="174" font-family="Georgia, serif" font-size="13" text-anchor="middle">3</text>

          <!-- Ramas nivel 2 (desde E) -->
          <line x1="172" y1="62" x2="290" y2="26" stroke="#111" stroke-width="1.4"/>
          <line x1="172" y1="62" x2="290" y2="98" stroke="#111" stroke-width="1.4"/>
          <text x="298" y="31" font-family="Georgia, serif" font-style="italic" font-size="14">F</text>
          <text x="298" y="103" font-family="Georgia, serif" font-style="italic" font-size="14">F'</text>
          <!-- Probabilidades 7/8 y 1/8 -->
          <text x="224" y="25" font-family="Georgia, serif" font-size="13" text-anchor="middle">7</text>
          <line x1="216" y1="30" x2="232" y2="30" stroke="#111" stroke-width="1"/>
          <text x="224" y="43" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>

          <text x="224" y="92" font-family="Georgia, serif" font-size="13" text-anchor="middle">1</text>
          <line x1="216" y1="97" x2="232" y2="97" stroke="#111" stroke-width="1"/>
          <text x="224" y="110" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>

          <!-- Ramas nivel 2 (desde E') -->
          <line x1="172" y1="168" x2="290" y2="132" stroke="#111" stroke-width="1.4"/>
          <line x1="172" y1="168" x2="290" y2="204" stroke="#111" stroke-width="1.4"/>
          <text x="298" y="137" font-family="Georgia, serif" font-style="italic" font-size="14">F</text>
          <text x="298" y="209" font-family="Georgia, serif" font-style="italic" font-size="14">F'</text>
          <!-- Probabilidades 3/8 y 5/8 -->
          <text x="224" y="131" font-family="Georgia, serif" font-size="13" text-anchor="middle">3</text>
          <line x1="216" y1="136" x2="232" y2="136" stroke="#111" stroke-width="1"/>
          <text x="224" y="149" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>

          <text x="224" y="198" font-family="Georgia, serif" font-size="13" text-anchor="middle">5</text>
          <line x1="216" y1="203" x2="232" y2="203" stroke="#111" stroke-width="1"/>
          <text x="224" y="216" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong>
          <div class="subapartado">(i) $\\text{P}(E \\cap F)$;</div>
          <div class="subapartado">(ii) $\\text{P}(F)$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Halle</strong> la probabilidad de que
          <div class="subapartado">(i) José pierda el autobús y no llegue tarde al colegio;</div>
          <div class="subapartado">(ii) José haya perdido el autobús, sabiendo que ha llegado tarde al colegio.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <p>Cada día que José coge el autobús, el coste del viaje es igual a $3$ euros. José va al colegio el lunes y el martes.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Copie y complete</strong> la siguiente tabla de distribución de probabilidad.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <table class="ib-table">
        <tr>
          <th>$X$ (coste en euros)</th>
          <td>$0$</td>
          <td>$3$</td>
          <td>$6$</td>
        </tr>
        <tr>
          <th>$\\text{P}(X)$</th>
          <td>$\\dfrac{1}{9}$</td>
          <td class="shaded"></td>
          <td class="shaded"></td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el coste esperado de José, para ambos días.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(i) $\\text{P}(E \\cap F) = \\dfrac{1}{3} \\times \\dfrac{7}{8} = \\dfrac{7}{24}$</span><span style="font-weight:700; white-space:nowrap;">A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(a)(ii) $\\text{P}(F) = \\left(\\dfrac{1}{3} \\times \\dfrac{7}{8}\\right) + \\left(\\dfrac{2}{3} \\times \\dfrac{3}{8}\\right) = \\dfrac{7}{24} + \\dfrac{6}{24} = \\dfrac{13}{24}$</span><span style="font-weight:700; white-space:nowrap;">(M1)(M1) A1 [4]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(i) $\\text{P}(E \\cap F') = \\dfrac{1}{3} \\times \\dfrac{1}{8} = \\dfrac{1}{24}$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(b)(ii) $\\text{P}(E \\mid F) = \\dfrac{7/24}{13/24} = \\dfrac{7}{13}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A2 [5]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(c) Para $X = 3$: $\\text{P}(X = 3) = \\dfrac{4}{9}$; para $X = 6$: $\\text{P}(X = 6) = \\dfrac{4}{9}$</span><span style="font-weight:700; white-space:nowrap;">A2A1 [3]</span></div>
        <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>(d) $\\text{E}(X) = 0 \\times \\dfrac{1}{9} + 3 \\times \\dfrac{4}{9} + 6 \\times \\dfrac{4}{9} = \\dfrac{12}{9} + \\dfrac{24}{9} = 4\\text{ euros}$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 [2]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
