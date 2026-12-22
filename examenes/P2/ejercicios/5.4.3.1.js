import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Altura máxima, regla del trapecio e integral en un túnel",
    tipo: 1,
    puntos: 13,
    traza: "2021MAYAISL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En los siguientes ejes se muestra la vista de la sección transversal de un túnel. El segmento $[\\text{AB}]$ representa una pared vertical situada en el lado izquierdo del túnel. La altura, en metros, del túnel sobre el suelo horizontal se modela mediante $y = -0.1x^3 + 0.8x^2$, para $2 \\le x \\le 8$, respecto a un origen $\\text{O}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="390" height="270" viewBox="0 0 390 270" aria-label="Sección transversal del túnel">
          <!-- Ejes: origen en (45, 235), escala x: 30px/unidad, escala y: 25px/unidad -->
          <line x1="45" y1="242" x2="45" y2="18" stroke="#111" stroke-width="1.4"/>
          <polyline points="41,24 45,16 49,24" fill="none" stroke="#111" stroke-width="1.4"/>
          <line x1="38" y1="235" x2="365" y2="235" stroke="#111" stroke-width="1.4"/>
          <polyline points="359,231 367,235 359,239" fill="none" stroke="#111" stroke-width="1.4"/>

          <!-- Marcas eje x -->
          <g stroke="#111" stroke-width="1.2">
            <line x1="105" y1="235" x2="105" y2="241"/>
            <line x1="165" y1="235" x2="165" y2="241"/>
            <line x1="225" y1="235" x2="225" y2="241"/>
            <line x1="285" y1="235" x2="285" y2="241"/>
            <line x1="345" y1="235" x2="345" y2="241"/>
          </g>
          <g font-family="Georgia, serif" font-size="12" fill="#111" text-anchor="middle">
            <text x="105" y="255">2</text>
            <text x="165" y="255">4</text>
            <text x="225" y="255">6</text>
            <text x="285" y="255">8</text>
            <text x="345" y="255">10</text>
            <text x="373" y="242" font-style="italic">x</text>
          </g>

          <!-- Marcas eje y -->
          <g stroke="#111" stroke-width="1.2">
            <line x1="39" y1="185" x2="45" y2="185"/>
            <line x1="39" y1="135" x2="45" y2="135"/>
            <line x1="39" y1="85" x2="45" y2="85"/>
            <line x1="39" y1="35" x2="45" y2="35"/>
          </g>
          <g font-family="Georgia, serif" font-size="12" fill="#111" text-anchor="end">
            <text x="35" y="189">2</text>
            <text x="35" y="139">4</text>
            <text x="35" y="89">6</text>
            <text x="35" y="39">8</text>
            <text x="40" y="18" font-style="italic">y</text>
            <text x="38" y="248">O</text>
          </g>

          <!-- Pared vertical AB: (2,0) -> (105,235) a (2,2.4) -> (105,175) -->
          <line x1="105" y1="235" x2="105" y2="175" stroke="#111" stroke-width="1.8"/>

          <!-- Curva y = -0.1x^3 + 0.8x^2 para x en [2, 8] -->
          <!-- x=2: y=2.4 -> (105,175); x=3: y=4.5 -> (135,122.5); x=4: y=6.4 -> (165,75);
               x=5: y=7.5 -> (195,47.5); x=5.333: y=7.585 -> (205,45.4);
               x=6: y=7.2 -> (225,55); x=7: y=4.9 -> (255,112.5); x=8: y=0 -> (285,235) -->
          <path d="M 105 175 C 125 140, 145 100, 165 75 C 185 50, 198 45, 205 45.4 C 213 45.8, 220 50, 225 55 C 245 78, 265 140, 285 235"
                fill="none" stroke="#111" stroke-width="1.8"/>

          <!-- Puntos A, B, D, E, C -->
          <circle cx="105" cy="235" r="3" fill="#111"/>
          <circle cx="105" cy="175" r="3" fill="#111"/>
          <circle cx="165" cy="75" r="3" fill="#111"/>
          <circle cx="225" cy="55" r="3" fill="#111"/>
          <circle cx="285" cy="235" r="3" fill="#111"/>

          <!-- Etiquetas -->
          <g font-family="Georgia, serif" font-size="12" font-weight="bold" fill="#111">
            <text x="93" y="229">A</text>
            <text x="93" y="172">B</text>
            <text x="151" y="72">D</text>
            <text x="232" y="52">E</text>
            <text x="291" y="229">C</text>
          </g>
        </svg>
      </div>

      <p>El punto $\\text{A}$ tiene coordenadas $(2,\\, 0)$, el punto $\\text{B}$ tiene coordenadas $(2,\\, 2.4)$ y el punto $\\text{C}$ tiene coordenadas $(8,\\, 0)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) &nbsp; (i) &nbsp; <strong>Halle</strong> $\\dfrac{\\mathrm{d}y}{\\mathrm{d}x}$.<br>
          <span class="subapartado">(ii) &nbsp; <strong>A partir de lo anterior, halle</strong> la altura máxima del túnel.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>Cuando $x = 4$, la altura del túnel es $6.4\\text{ m}$ y cuando $x = 6$, la altura del túnel es $7.2\\text{ m}$. Estos puntos se muestran como $\\text{D}$ y $\\text{E}$ en el diagrama, respectivamente.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Utilice</strong> la regla del trapecio, con tres intervalos, para estimar el área de la sección transversal del túnel.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) &nbsp; (i) &nbsp; <strong>Escriba</strong> la integral que se puede utilizar para hallar el área de la sección transversal del túnel.<br>
          <span class="subapartado">(ii) &nbsp; <strong>A partir de lo anterior, halle</strong> el área de la sección transversal del túnel.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
