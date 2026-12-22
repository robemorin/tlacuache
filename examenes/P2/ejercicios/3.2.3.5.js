import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Ecuación cuadrática, trigonometría y regla del coseno en base",
    tipo: 1,
    puntos: 16,
    traza: "2017MAYStudiesSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La base de una plancha eléctrica puede modelarse como un pentágono $\\text{ABCDE}$, donde:</p>
      <ul>
        <li>$\\text{BCDE}$ es un rectángulo con lados de longitud $(x + 3)\\text{ cm}$ y $(x + 5)\\text{ cm}$;</li>
        <li>$\\text{ABE}$ es un triángulo isósceles, con $\\text{AB} = \\text{AE}$ y una altura de $x\\text{ cm}$;</li>
        <li>el área de $\\text{ABCDE}$ es $222\\text{ cm}^2$.</li>
      </ul>

      <div class="diagrama-centro">
        <div class="no-escala">el diagrama no está a escala</div>
        <svg width="310" height="270" viewBox="0 0 310 270" aria-label="Pentágono ABCDE">
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Pentágono ABCDE: A(120,25), B(65,105), C(65,225), D(175,225), E(175,105) -->
          <polygon points="120,25 65,105 65,225 175,225 175,105" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Marcas de igualdad en AB y AE -->
          <line x1="88" y1="62" x2="97" y2="68" stroke="#111" stroke-width="1.4"/>
          <line x1="152" y1="62" x2="143" y2="68" stroke="#111" stroke-width="1.4"/>
          <!-- Vértices -->
          <text x="120" y="18" text-anchor="middle" font-family="Georgia, serif" font-size="14">A</text>
          <text x="53" y="109" text-anchor="end" font-family="Georgia, serif" font-size="14">B</text>
          <text x="53" y="232" text-anchor="end" font-family="Georgia, serif" font-size="14">C</text>
          <text x="184" y="232" text-anchor="start" font-family="Georgia, serif" font-size="14">D</text>
          <text x="184" y="109" text-anchor="start" font-family="Georgia, serif" font-size="14">E</text>
          <!-- Cota altura x cm -->
          <line x1="205" y1="25" x2="205" y2="103" stroke="#111" stroke-width="1.1" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
          <text x="214" y="70" font-family="Georgia, serif" font-size="13"><tspan font-style="italic">x</tspan> cm</text>
          <!-- Cota altura (x+5) cm -->
          <line x1="205" y1="107" x2="205" y2="225" stroke="#111" stroke-width="1.1" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
          <text x="214" y="171" font-family="Georgia, serif" font-size="13">(<tspan font-style="italic">x</tspan> + 5) cm</text>
          <!-- Cota base (x+3) cm -->
          <line x1="65" y1="240" x2="175" y2="240" stroke="#111" stroke-width="1.1" marker-start="url(#arrow)" marker-end="url(#arrow)"/>
          <text x="120" y="258" text-anchor="middle" font-family="Georgia, serif" font-size="13">(<tspan font-style="italic">x</tspan> + 3) cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) <strong>Escriba</strong> una ecuación para el área de $\\text{ABCDE}$ utilizando la información anterior.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Muestre que</strong> la ecuación del apartado (a)(i) se simplifica a $3x^2 + 19x - 414 = 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la longitud de $\\text{CD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Muestre que</strong> el ángulo $\\text{B}\\hat{\\text{A}}\\text{E} = 67.4^\\circ$, aproximado a una cifra decimal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Se coloca cinta aislante alrededor del perímetro de la base de la plancha, $\\text{ABCDE}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la longitud del perímetro de $\\text{ABCDE}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>$\\text{F}$ es el punto sobre $\\text{AB}$ tal que $\\text{BF} = 8\\text{ cm}$. Un elemento calefactor en la plancha va en línea recta desde $\\text{C}$ hasta $\\text{F}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Calcule</strong> la longitud de $\\text{CF}$.</div>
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
