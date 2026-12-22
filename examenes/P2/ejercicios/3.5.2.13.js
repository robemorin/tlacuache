import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Regla del coseno y área de sectores circulares",
    tipo: 1,
    puntos: 14,
    traza: "2007MAYMSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra el triángulo AOP, donde $\\text{OP} = 2\\text{ cm}$, $\\text{AP} = 4\\text{ cm}$ y $\\text{AO} = 3\\text{ cm}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="220" height="145" viewBox="0 0 220 145" xmlns="http://www.w3.org/2000/svg">
          <!-- O=(90,120), P=(160,120), A=(63.75, 18.3) -->
          <polygon points="90,120 160,120 64,20" fill="none" stroke="#111" stroke-width="1.5"/>
          <text x="53" y="18" font-family="Georgia, serif" font-size="14">A</text>
          <text x="76" y="128" font-family="Georgia, serif" font-size="14">O</text>
          <text x="165" y="128" font-family="Georgia, serif" font-size="14">P</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> $\\text{A}\\widehat{\\text{O}}\\text{P}$, dando su respuesta en radianes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El siguiente diagrama muestra dos circunferencias que se intersecan en los puntos A y B. La circunferencia menor $C_1$ tiene centro O y radio $3\\text{ cm}$, la circunferencia mayor $C_2$ tiene centro P y radio $4\\text{ cm}$, y $\\text{OP} = 2\\text{ cm}$. El punto D pertenece a la circunferencia de $C_1$ y E a la circunferencia de $C_2$. El triángulo AOP es el mismo que el triángulo AOP del diagrama anterior.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="360" height="260" viewBox="0 0 360 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hatch2" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1"/>
            </pattern>
            <!-- Clip a C1 y máscara fuera de C2 para sombrear la lúnula AEBD -->
            <mask id="mask-lune">
              <rect x="0" y="0" width="360" height="260" fill="white"/>
              <circle cx="205" cy="130" r="112" fill="black"/>
            </mask>
          </defs>
          <!-- Escala: 1 cm = 28 px. O=(149,130), P=(205,130), r1=84, r2=112 -->
          <!-- Intersecciones A y B: x = 149 - 21 = 128, y = 130 +/- 81.33 -->
          <circle cx="149" cy="130" r="84" fill="url(#hatch2)" mask="url(#mask-lune)"/>
          <circle cx="149" cy="130" r="84" fill="none" stroke="#111" stroke-width="1.4"/>
          <circle cx="205" cy="130" r="112" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Cuadrilátero AOBP -->
          <polyline points="128,48.7 149,130 128,211.3 205,130 128,48.7" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Puntos O y P -->
          <circle cx="149" cy="130" r="2.2" fill="#111"/>
          <circle cx="205" cy="130" r="2.2" fill="#111"/>
          <!-- Etiquetas -->
          <text x="118" y="44" font-family="Georgia, serif" font-size="14">A</text>
          <text x="122" y="226" font-family="Georgia, serif" font-size="14">B</text>
          <text x="51" y="135" font-family="Georgia, serif" font-size="14">D</text>
          <text x="97" y="135" font-family="Georgia, serif" font-size="14">E</text>
          <text x="134" y="135" font-family="Georgia, serif" font-size="14">O</text>
          <text x="210" y="135" font-family="Georgia, serif" font-size="14">P</text>
          <text x="234" y="98" font-family="Georgia, serif" font-style="italic" font-size="13">C<tspan dy="3" font-size="10" font-style="normal">1</tspan></text>
          <text x="296" y="62" font-family="Georgia, serif" font-style="italic" font-size="13">C<tspan dy="3" font-size="10" font-style="normal">2</tspan></text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{A}\\widehat{\\text{O}}\\text{B}$, dando su respuesta en radianes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) Dado que $\\text{A}\\widehat{\\text{P}}\\text{B}$ es $1.63\\text{ radianes}$, <strong>calcule</strong> el área del:
          <div class="subapartado">(i) sector PAEB;</div>
          <div class="subapartado">(ii) sector OADB.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) El área del cuadrilátero AOBP es $5.81\\text{ cm}^2$.
          <div class="subapartado">(i) <strong>Halle</strong> el área de AOBE.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, halle</strong> el área de la región sombreada AEBD.</div>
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
