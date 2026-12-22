import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Recta tangente a hipérbola k/x y área de triángulo",
    tipo: 1,
    puntos: 15,
    traza: "2020NOVMSL01-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 15]</div>
      </div>

      <p><strong>${i}.</strong> La siguiente figura muestra una parte del gráfico de $f(x) = \\dfrac{k}{x}$, para $x > 0$, $k > 0$.</p>
      <p>Sea $\\text{P}\\!\\left(p, \\dfrac{k}{p}\\right)$ un punto cualquiera del gráfico de $f$. La recta $L_1$ es la tangente al gráfico de $f$ en $\\text{P}$.</p>

      <div class="diagrama-box">
        <svg width="320" height="175" viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Ejes -->
          <line x1="25" y1="145" x2="300" y2="145" stroke="#111" stroke-width="1.2"/>
          <polyline points="293,141 300,145 293,149" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="60" y1="165" x2="60" y2="14" stroke="#111" stroke-width="1.2"/>
          <polyline points="56,21 60,14 64,21" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Curva f(x) = k/x -->
          <path d="M 73,20 C 78,86 92,115 110,122 C 145,134 210,137 292,139" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Tangente L1 en P=(105,120), corta eje y en B=(60,96), eje x en A=(150,145) -->
          <line x1="40" y1="85" x2="188" y2="165" stroke="#111" stroke-width="1.2"/>
          <circle cx="105" cy="120" r="2.8" fill="#111"/>
          <text x="48" y="158">O</text>
          <text x="52" y="13" font-style="italic">y</text>
          <text x="302" y="156" font-style="italic">x</text>
          <text x="48" y="102">B</text>
          <text x="109" y="114">P</text>
          <text x="145" y="159">A</text>
          <text x="190" y="162" font-style="italic">L<tspan dy="3" font-size="10">1</tspan></text>
          <text x="266" y="134" font-style="italic">f</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><span class="apartado-label">(i)</span><strong>Halle</strong> $f'(p)$ en función de $k$ y $p$.</div>
        <div class="puntos"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span><strong>Muestre que</strong> la ecuación de $L_1$ es $kx + p^2 y - 2pk = 0$.</div>
        <div class="puntos">[4]</div>
      </div>

      <p>La recta $L_1$ corta al eje $x$ en el punto $\\text{A}(2p, 0)$ y al eje $y$ en el punto $\\text{B}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> el área del triángulo $\\text{AOB}$ en función de $k$.</div>
        <div class="puntos">[5]</div>
      </div>

      <p>El gráfico de $f$ se traslada mediante $\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$ para dar lugar al gráfico de $g$.</p>
      <p>En la siguiente figura:</p>
      <ul style="margin: 4px 0 8px 0;">
        <li>El punto $\\text{Q}$ pertenece al gráfico de $g$.</li>
        <li>Los puntos $\\text{C}$, $\\text{D}$ y $\\text{E}$ pertenecen a la asíntota vertical de $g$.</li>
        <li>Los puntos $\\text{D}$ y $\\text{F}$ pertenecen a la asíntota horizontal de $g$.</li>
        <li>El punto $\\text{G}$ pertenece al eje $x$, de modo tal que $\\text{FG}$ es paralelo a $\\text{DC}$.</li>
      </ul>
      <p>La recta $L_2$ es la tangente al gráfico de $g$ en $\\text{Q}$, y pasa por $\\text{E}$ y por $\\text{F}$.</p>

      <div class="diagrama-box">
        <svg width="320" height="195" viewBox="0 0 320 195" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 13px;">
          <!-- Sombreado: triángulo EDF + rectángulo CDFG -->
          <polygon points="105,62 105,155 178,155 178,125" fill="#b8bcc2" stroke="none"/>
          <!-- Ejes -->
          <line x1="25" y1="155" x2="300" y2="155" stroke="#111" stroke-width="1.2"/>
          <polyline points="293,151 300,155 293,159" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="58" y1="178" x2="58" y2="14" stroke="#111" stroke-width="1.2"/>
          <polyline points="54,21 58,14 62,21" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Asíntotas -->
          <line x1="105" y1="155" x2="105" y2="16" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <line x1="58" y1="125" x2="292" y2="125" stroke="#111" stroke-width="1.1" stroke-dasharray="5,4"/>
          <!-- Curva g -->
          <path d="M 118,18 C 124,72 134,92 141.5,93.5 C 165,112 215,115 292,117" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Tangente L2 por E(105,62), Q(141.5,93.5), F(178,125) -->
          <line x1="60" y1="23" x2="232" y2="171.5" stroke="#111" stroke-width="1.2"/>
          <!-- Segmento FG -->
          <line x1="178" y1="125" x2="178" y2="155" stroke="#111" stroke-width="1.1"/>
          <!-- Puntos -->
          <circle cx="105" cy="62" r="2.6" fill="#111"/>
          <circle cx="105" cy="125" r="2.6" fill="#111"/>
          <circle cx="105" cy="155" r="2.6" fill="#111"/>
          <circle cx="141.5" cy="93.5" r="2.6" fill="#111"/>
          <circle cx="178" cy="125" r="2.6" fill="#111"/>
          <circle cx="178" cy="155" r="2.6" fill="#111"/>
          <!-- Etiquetas -->
          <text x="45" y="168">O</text>
          <text x="48" y="14" font-style="italic">y</text>
          <text x="302" y="166" font-style="italic">x</text>
          <text x="92" y="65">E</text>
          <text x="91" y="122">D</text>
          <text x="92" y="169">C</text>
          <text x="147" y="92">Q</text>
          <text x="182" y="121">F</text>
          <text x="181" y="169">G</text>
          <text x="218" y="177" font-style="italic">L<tspan dy="3" font-size="10">2</tspan></text>
          <text x="255" y="110" font-style="italic">g</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span>Sabiendo que el triángulo $\\text{EDF}$ y el rectángulo $\\text{CDFG}$ tienen la misma área, <strong>halle</strong> la pendiente de $L_2$ en función de $p$.</div>
        <div class="puntos">[6]</div>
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
