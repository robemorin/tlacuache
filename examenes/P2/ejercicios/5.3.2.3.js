import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización, integral definida y trapecio en un terreno",
    tipo: 1,
    puntos: 17,
    traza: "2022NOVAISL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Linda tiene un terreno, representado por la región sombreada $R$. La planta del terreno se muestra en la siguiente figura; en ambos ejes, los valores indican distancias medidas en metros.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <!-- Escala: 1 unidad = 2.4px; origen (0,0) en (50, 265); x_px = 50 + 2.4*x; y_px = 265 - 2.4*y -->
        <svg width="360" height="295" viewBox="0 0 360 295" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <defs>
            <pattern id="hatchR" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 2,2 L 6,6 M 6,2 L 2,6" stroke="#64748b" stroke-width="0.7"/>
            </pattern>
          </defs>
          <!-- Región R: A(0,0)->(50,265), B(0,30)->(50,193), curva f(x)=-x^2/50+2x+30 hasta C(70,72)->(218,92.2), D(70,0)->(218,265) -->
          <!-- Curva cuadrática exacta: B(50,193), control(134, 25), C(218, 92.2) -> verificamos punto medio t=0.5: x=134 (x=35), y=0.25*193+0.5*25+0.25*92.2=83.8 -> f(35)=75.5 -> y_px=83.8! Exacto! -->
          <path d="M 50,265 L 50,193 Q 134,25 218,92.2 L 218,265 Z" fill="url(#hatchR)" stroke="#111" stroke-width="1.3"/>
          <!-- Ejes -->
          <line x1="40" y1="265" x2="315" y2="265" stroke="#111" stroke-width="1.2"/>
          <polyline points="308,261 315,265 308,269" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="50" y1="275" x2="50" y2="22" stroke="#111" stroke-width="1.2"/>
          <polyline points="46,29 50,22 54,29" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="313" y="281" font-style="italic">x</text>
          <text x="37" y="26" font-style="italic">y</text>
          <text x="39" y="279">0</text>
          <!-- Marcas -->
          <line x1="122" y1="265" x2="122" y2="270" stroke="#111"/>
          <line x1="194" y1="265" x2="194" y2="270" stroke="#111"/>
          <line x1="266" y1="265" x2="266" y2="270" stroke="#111"/>
          <text x="122" y="283" text-anchor="middle">30</text>
          <text x="194" y="283" text-anchor="middle">60</text>
          <text x="266" y="283" text-anchor="middle">90</text>
          <line x1="45" y1="193" x2="50" y2="193" stroke="#111"/>
          <line x1="45" y1="121" x2="50" y2="121" stroke="#111"/>
          <line x1="45" y1="49" x2="50" y2="49" stroke="#111"/>
          <text x="41" y="197" text-anchor="end">30</text>
          <text x="41" y="125" text-anchor="end">60</text>
          <text x="41" y="53" text-anchor="end">90</text>
          <!-- Puntos y etiquetas -->
          <circle cx="50" cy="265" r="2.5" fill="#111"/>
          <text x="55" y="259">A</text>
          <circle cx="50" cy="193" r="2.5" fill="#111"/>
          <text x="55" y="204">B</text>
          <circle cx="218" cy="92.2" r="2.5" fill="#111"/>
          <text x="223" y="96">C</text>
          <circle cx="218" cy="265" r="2.5" fill="#111"/>
          <text x="223" y="261">D</text>
          <rect x="128" y="160" width="18" height="18" fill="#fff"/>
          <text x="137" y="174" text-anchor="middle" font-style="italic">R</text>
          <!-- Flecha norte -->
          <g transform="translate(320, 35)">
            <text x="0" y="-6" text-anchor="middle" font-family="Arial, sans-serif" font-size="11">norte</text>
            <line x1="0" y1="0" x2="0" y2="42" stroke="#111" stroke-width="1.2"/>
            <polyline points="-4,7 0,0 4,7" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="-5" y1="20" x2="5" y2="20" stroke="#111" stroke-width="1"/>
          </g>
        </svg>
      </div>

      <p>Los segmentos $[\\text{AB}]$, $[\\text{CD}]$ y $[\\text{AD}]$ representan los límites oeste, este y sur del terreno, respectivamente. La función $f(x)$ modeliza el límite norte del terreno entre los puntos $\\text{B}$ y $\\text{C}$, y viene dada por:</p>
      $$f(x) = \\frac{-x^2}{50} + 2x + 30, \\quad \\text{para } 0 \\le x \\le 70.$$

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> $f'(x)$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, halle</strong> las coordenadas del punto del terreno que está más al norte.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>El punto $\\text{A}$ tiene por coordenadas $(0, 0)$, el punto $\\text{B}$ tiene por coordenadas $(0, 30)$, el punto $\\text{C}$ tiene por coordenadas $(70, 72)$ y el punto $\\text{D}$ tiene por coordenadas $(70, 0)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Escriba</strong> la integral que se puede utilizar para hallar el área de la región sombreada $R$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el área del terreno de Linda.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Para estimar el área, Linda utilizó la regla del trapecio con diez intervalos. Con este cálculo, subestimó el área en $11.4\\text{ m}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Calcule</strong> el porcentaje de error de la estimación de Linda.</div>
          <div class="subapartado">(ii) <strong>Sugiera</strong> qué podría hacer Linda para reducir ese error sin dejar de utilizar la regla del trapecio.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>A Linda le gustaría construir un edificio en su terreno. Los cimientos <strong>cuadrados</strong> del edificio ($\\text{EFGH}$) se situarán de modo que $[\\text{EH}]$ esté sobre el límite sur y el punto $\\text{F}$ pertenezca al límite norte de la propiedad. En la siguiente figura se muestra una posible ubicación de los cimientos del edificio.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="295" viewBox="0 0 360 295" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <defs>
            <pattern id="hatchR2" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 2,2 L 6,6 M 6,2 L 2,6" stroke="#64748b" stroke-width="0.7"/>
            </pattern>
          </defs>
          <!-- Región R -->
          <path d="M 50,265 L 50,193 Q 134,25 218,92.2 L 218,265 Z" fill="url(#hatchR2)" stroke="#111" stroke-width="1.3"/>
          <!-- Cuadrado EFGH de ejemplo: x_E = 5 -> x_px = 62; f(5) = 39.5 -> lado = 39.5*2.4 = 94.8px -->
          <rect x="62" y="170.2" width="94.8" height="94.8" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <!-- Ejes -->
          <line x1="40" y1="265" x2="315" y2="265" stroke="#111" stroke-width="1.2"/>
          <polyline points="308,261 315,265 308,269" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="50" y1="275" x2="50" y2="22" stroke="#111" stroke-width="1.2"/>
          <polyline points="46,29 50,22 54,29" fill="none" stroke="#111" stroke-width="1.2"/>
          <text x="313" y="281" font-style="italic">x</text>
          <text x="37" y="26" font-style="italic">y</text>
          <text x="39" y="279">0</text>
          <!-- Marcas -->
          <line x1="122" y1="265" x2="122" y2="270" stroke="#111"/>
          <line x1="194" y1="265" x2="194" y2="270" stroke="#111"/>
          <line x1="266" y1="265" x2="266" y2="270" stroke="#111"/>
          <text x="122" y="283" text-anchor="middle">30</text>
          <text x="194" y="283" text-anchor="middle">60</text>
          <text x="266" y="283" text-anchor="middle">90</text>
          <line x1="45" y1="193" x2="50" y2="193" stroke="#111"/>
          <line x1="45" y1="121" x2="50" y2="121" stroke="#111"/>
          <line x1="45" y1="49" x2="50" y2="49" stroke="#111"/>
          <text x="41" y="197" text-anchor="end">30</text>
          <text x="41" y="125" text-anchor="end">60</text>
          <text x="41" y="53" text-anchor="end">90</text>
          <!-- Puntos y etiquetas -->
          <circle cx="62" cy="265" r="2.2" fill="#111"/>
          <text x="54" y="278">E</text>
          <circle cx="62" cy="170.2" r="2.2" fill="#111"/>
          <text x="53" y="167">F</text>
          <circle cx="156.8" cy="170.2" r="2.2" fill="#111"/>
          <text x="160" y="167">G</text>
          <circle cx="156.8" cy="265" r="2.2" fill="#111"/>
          <text x="159" y="278">H</text>
          <circle cx="218" cy="92.2" r="2.5" fill="#111"/>
          <text x="223" y="96">C</text>
          <circle cx="218" cy="265" r="2.5" fill="#111"/>
          <text x="223" y="261">D</text>
          <!-- Flecha norte -->
          <g transform="translate(320, 35)">
            <text x="0" y="-6" text-anchor="middle" font-family="Arial, sans-serif" font-size="11">norte</text>
            <line x1="0" y1="0" x2="0" y2="42" stroke="#111" stroke-width="1.2"/>
            <polyline points="-4,7 0,0 4,7" fill="none" stroke="#111" stroke-width="1.2"/>
            <line x1="-5" y1="20" x2="5" y2="20" stroke="#111" stroke-width="1"/>
          </g>
        </svg>
      </div>

      <p>El área de los cimientos cuadrados será máxima cuando $[\\text{GH}]$ esté sobre $[\\text{CD}]$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d)
          <div class="subapartado">(i) <strong>Halle</strong> la coordenada $x$ del punto $\\text{E}$ cuando el área de los cimientos cuadrados del edificio ($\\text{EFGH}$) es máxima.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el área máxima de los cimientos.</div>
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
