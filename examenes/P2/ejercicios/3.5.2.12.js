import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Regla del coseno, área de triángulo y sectores circulares",
    tipo: 1,
    puntos: 17,
    traza: "2006NOVMSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra dos semicírculos. El mayor tiene centro $\\mathrm{O}$ y radio $4\\text{ cm}$. El menor tiene centro $\\mathrm{P}$, radio $3\\text{ cm}$, y pasa por $\\mathrm{O}$. La recta $(\\mathrm{OP})$ corta al semicírculo mayor en $\\mathrm{S}$. Los semicírculos se intersecan en $\\mathrm{Q}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="175" viewBox="0 0 360 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(20)">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#111" stroke-width="1"/>
            </pattern>
          </defs>
          <!-- Shaded region: Q(230, 60.56) -> smaller arc to (330, 150) -> line to S(270, 150) -> larger arc back to Q(230, 60.56) -->
          <path d="M 230 60.56 A 90 90 0 0 1 330 150 L 270 150 A 120 120 0 0 0 230 60.56 Z" fill="url(#hatch)" stroke="none"/>
          <!-- Base line -->
          <line x1="30" y1="150" x2="330" y2="150" stroke="#111" stroke-width="1.5"/>
          <!-- Larger semicircle: centre O(150, 150), r=120 -->
          <path d="M 30 150 A 120 120 0 0 1 270 150" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Smaller semicircle: centre P(240, 150), r=90 -->
          <path d="M 150 150 A 90 90 0 0 1 330 150" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Points -->
          <circle cx="150" cy="150" r="2.2" fill="#111"/>
          <circle cx="240" cy="150" r="2.2" fill="#111"/>
          <circle cx="270" cy="150" r="2.2" fill="#111"/>
          <circle cx="230" cy="60.56" r="2.2" fill="#111"/>
          <!-- Labels -->
          <text x="150" y="168" text-anchor="middle" font-family="Georgia, serif" font-size="14">O</text>
          <text x="240" y="168" text-anchor="middle" font-family="Georgia, serif" font-size="14">P</text>
          <text x="270" y="168" text-anchor="middle" font-family="Georgia, serif" font-size="14">S</text>
          <text x="234" y="51" text-anchor="middle" font-family="Georgia, serif" font-size="14">Q</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; (i) &nbsp; <strong>Explique</strong> por qué $\\mathrm{OPQ}$ es un triángulo isósceles.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>Utilice</strong> el teorema del coseno para <strong>mostrar que</strong> $\\cos\\mathrm{O\\hat{P}Q} = \\dfrac{1}{9}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) &nbsp; <strong>A partir de lo anterior, muestre que</strong> $\\sin\\mathrm{O\\hat{P}Q} = \\dfrac{\\sqrt{80}}{9}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iv) &nbsp; <strong>Halle</strong> el área del triángulo $\\mathrm{OPQ}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; Considere el semicírculo menor, con centro $\\mathrm{P}$.<br>
          <span style="margin-left:18px;">(i) &nbsp; <strong>Escriba</strong> la medida de $\\mathrm{O\\hat{P}Q}$.</span><br>
          <span style="margin-left:18px;">(ii) &nbsp; <strong>Calcule</strong> el área del sector $\\mathrm{OPQ}$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; Considere el semicírculo mayor, con centro $\\mathrm{O}$. <strong>Calcule</strong> el área del sector $\\mathrm{QOS}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>A partir de lo anterior, calcule</strong> el área de la región sombreada.</div>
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
