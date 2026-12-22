import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Cuadrilátero con reglas del coseno, seno y área",
    tipo: 1,
    puntos: 14,
    traza: "2010MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">
        <h3>SECCIÓN B</h3>
        <p><strong>${i}.</strong> Conteste todas las preguntas en las hojas de respuesta aparte. Comience cada pregunta en una página nueva.</p>
      </div>
      <p>El diagrama siguiente muestra un cuadrilátero $\\text{ABCD}$ con ángulos obtusos $\\widehat{\\text{ABC}}$ y $\\widehat{\\text{ADC}}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">El diagrama no está dibujado a escala</div>
        <svg viewBox="0 0 420 220" width="390" height="205" xmlns="http://www.w3.org/2000/svg">
          <!-- Vértices: A(50,135), B(180,35), C(365,95), D(200,195) -->
          <polygon points="50,135 180,35 365,95 200,195" fill="none" stroke="#111" stroke-width="1.8" stroke-linejoin="round"/>
          <!-- Diagonal AC -->
          <line x1="50" y1="135" x2="365" y2="95" stroke="#111" stroke-width="1.5"/>
          <!-- Arco en A (30°) -->
          <path d="M 88,106 A 48,48 0 0,1 98,129" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco en B (x°) -->
          <path d="M 162,49 A 24,24 0 0,0 202,42" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Arco en D (y°) -->
          <path d="M 178,186 A 24,24 0 0,1 221,182" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas de vértices -->
          <text x="34" y="140" font-family="Georgia, serif" font-size="15">A</text>
          <text x="175" y="25" font-family="Georgia, serif" font-size="15">B</text>
          <text x="372" y="100" font-family="Georgia, serif" font-size="15">C</text>
          <text x="195" y="213" font-family="Georgia, serif" font-size="15">D</text>
          <!-- Etiquetas de lados -->
          <text x="103" y="78" font-family="Georgia, serif" font-size="14">5</text>
          <text x="275" y="58" font-family="Georgia, serif" font-size="14">4</text>
          <text x="288" y="158" font-family="Georgia, serif" font-size="14">4</text>
          <text x="115" y="178" font-family="Georgia, serif" font-size="14">4</text>
          <!-- Etiquetas de ángulos -->
          <text x="72" y="124" font-family="Georgia, serif" font-size="13">30°</text>
          <text x="174" y="57" font-family="Georgia, serif" font-size="13" font-style="italic">x°</text>
          <text x="195" y="180" font-family="Georgia, serif" font-size="13" font-style="italic">y°</text>
        </svg>
      </div>
      <p>$\\text{AB} = 5\\text{ cm}$, $\\text{BC} = 4\\text{ cm}$, $\\text{CD} = 4\\text{ cm}$, $\\text{AD} = 4\\text{ cm}$, $\\widehat{\\text{BAC}} = 30^\\circ$, $\\widehat{\\text{ABC}} = x^\\circ$, $\\widehat{\\text{ADC}} = y^\\circ$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice el teorema del coseno para <strong>mostrar que</strong> $\\text{AC} = \\sqrt{41 - 40\\cos x}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice el teorema del seno en el triángulo $\\text{ABC}$ para <strong>hallar</strong> otra expresión para $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>A partir de lo anterior, halle</strong> $x$, dando su respuesta con dos cifras decimales.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> $\\text{AC}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) <strong>Halle</strong> $y$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, o de cualquier otro modo, halle</strong> el área del triángulo $\\text{ACD}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
