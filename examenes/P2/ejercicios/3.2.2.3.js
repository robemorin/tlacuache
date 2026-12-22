import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno, ángulo de elevación y error (Torre de Pisa)",
    tipo: 1,
    puntos: 14,
    traza: "2018MAYStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La torre de Pisa es muy famosa en todo el mundo porque está inclinada.</p>
      <p>Giovanni va a ver la torre y quiere averiguar qué inclinación tiene. Para ello, dibuja una figura donde se incluye el triángulo no rectángulo $\\text{ABC}$.</p>
      <p>En la figura de Giovanni $\\text{AB}$ mide $56\\text{ m}$, $\\text{BC}$ mide $37\\text{ m}$, y el ángulo $\\text{ACB}$ son $60^\\circ$. $\\text{AX}$ indica la altura del triángulo y es perpendicular a $\\text{BC}$.</p>

      <div class="no-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="340" height="260" viewBox="0 0 340 260" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Silueta geométrica simple de la torre inclinada -->
          <polygon points="78,220 128,220 154,32 114,32" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="84" y1="185" x2="133" y2="185" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="90" y1="150" x2="138" y2="150" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="96" y1="115" x2="143" y2="115" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="102" y1="80" x2="148" y2="80" stroke="#cbd5e1" stroke-width="1"/>

          <!-- Triángulo ABC y altura AX -->
          <line x1="105" y1="220" x2="134" y2="32" stroke="#111" stroke-width="1.6"/>
          <line x1="134" y1="32" x2="265" y2="220" stroke="#111" stroke-width="1.6"/>
          <line x1="105" y1="220" x2="265" y2="220" stroke="#111" stroke-width="1.6"/>
          <line x1="134" y1="32" x2="134" y2="220" stroke="#111" stroke-width="1.3"/>

          <!-- Ángulo recto en X -->
          <polyline points="134,208 146,208 146,220" fill="none" stroke="#111" stroke-width="1.2"/>

          <!-- Arco de 60° en C -->
          <path d="M 240,220 A 25,25 0 0,1 251,199" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="234" y="213" font-size="12">60°</text>

          <!-- Etiquetas de vértices -->
          <text x="129" y="24" font-weight="bold">A</text>
          <text x="99" y="236" font-weight="bold">B</text>
          <text x="129" y="236" font-weight="bold">X</text>
          <text x="262" y="236" font-weight="bold">C</text>

          <!-- Medidas -->
          <text x="98" y="128">56</text>
          <!-- Flecha de medida 37 -->
          <line x1="107" y1="246" x2="263" y2="246" stroke="#111" stroke-width="1.1"/>
          <polygon points="105,246 112,243 112,249" fill="#111"/>
          <polygon points="265,246 258,243 258,249" fill="#111"/>
          <text x="178" y="242">37</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Utilice</strong> la figura de Giovanni para
          <div class="subapartado">(i) <strong>mostrar que</strong> el ángulo $\\text{ABC}$ —que es el ángulo que la torre, debido a su inclinación, forma con la horizontal— es igual a $85^\\circ$, redondeado al grado más próximo;</div>
          <div class="subapartado">(ii) <strong>calcule</strong> la longitud de $\\text{AX}$;</div>
          <div class="subapartado">(iii) <strong>halle</strong> la longitud de $\\text{BX}$, que representa el desplazamiento horizontal de la torre.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[9]</div>
      </div>

      <p>La guía turística que tiene Giovanni dice que el desplazamiento horizontal real de la torre, $\\text{BX}$, son $3.9$ metros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el porcentaje de error de la figura de Giovanni.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Giovanni añade un punto $\\text{D}$ a su figura, de modo tal que $\\text{BD} = 45\\text{ m}$. Con ello se forma otro triángulo.</p>

      <div class="no-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="360" height="250" viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="13">
          <!-- Silueta geométrica simple de la torre inclinada -->
          <polygon points="78,210 128,210 154,28 114,28" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.2"/>
          <line x1="84" y1="175" x2="133" y2="175" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="90" y1="140" x2="138" y2="140" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="96" y1="105" x2="143" y2="105" stroke="#cbd5e1" stroke-width="1"/>
          <line x1="102" y1="70" x2="148" y2="70" stroke="#cbd5e1" stroke-width="1"/>

          <!-- Triángulos ABC y ABD -->
          <line x1="105" y1="210" x2="134" y2="28" stroke="#111" stroke-width="1.6"/>
          <line x1="134" y1="28" x2="255" y2="210" stroke="#111" stroke-width="1.4"/>
          <line x1="134" y1="28" x2="310" y2="210" stroke="#111" stroke-width="1.6"/>
          <line x1="105" y1="210" x2="310" y2="210" stroke="#111" stroke-width="1.6"/>
          <line x1="134" y1="28" x2="134" y2="210" stroke="#111" stroke-width="1.3"/>

          <!-- Etiquetas de vértices -->
          <text x="129" y="21" font-weight="bold">A</text>
          <text x="99" y="226" font-weight="bold">B</text>
          <text x="129" y="226" font-weight="bold">X</text>
          <text x="250" y="226" font-weight="bold">C</text>
          <text x="305" y="226" font-weight="bold">D</text>

          <!-- Medidas -->
          <text x="98" y="122">56</text>
          <!-- Flecha de medida 45 -->
          <line x1="107" y1="238" x2="308" y2="238" stroke="#111" stroke-width="1.1"/>
          <polygon points="105,238 112,235 112,241" fill="#111"/>
          <polygon points="310,238 303,235 303,241" fill="#111"/>
          <text x="200" y="234">45</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el ángulo de elevación de $\\text{A}$ visto desde $\\text{D}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
