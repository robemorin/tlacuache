import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Área mínima de un recinto triangular con regla del coseno",
    tipo: 1,
    puntos: 6,
    traza: "2021NOVAIHL01-TZ0-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra una esquina de un campo que está delimitado por dos paredes, representadas por las rectas $L_1$ y $L_2$. Las paredes coinciden en el punto $\\text{A}$, formando un ángulo de $40^\\circ$.</p>
      <p>El agricultor Nate tiene $7\\text{ m}$ de valla para construir un recinto triangular donde guardar sus ovejas. Un extremo de la valla se coloca en el punto $\\text{B}$, perteneciente a $L_2$ y situado a $10\\text{ m}$ de $\\text{A}$. El otro extremo de la valla se va a colocar en algún punto $\\text{C}$ perteneciente a $L_1$, tal y como se muestra en la figura.</p>
      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="360" height="190" viewBox="0 0 360 190" xmlns="http://www.w3.org/2000/svg">
          <!-- Pared L2 (horizontal) -->
          <rect x="60" y="145" width="245" height="10" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/>
          <!-- Pared L1 (inclinada ~35° visual) -->
          <polygon points="56,147 245,25 251,33 62,155" fill="#94a3b8" stroke="#475569" stroke-width="0.8"/>
          <!-- Valla BC (discontinua) -->
          <line x1="185" y1="74" x2="258" y2="145" stroke="#111" stroke-width="1.4" stroke-dasharray="5,4"/>
          <!-- Arco de ángulo 40° -->
          <path d="M 105 145 A 45 45 0 0 0 97 120" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="108" y="138" font-family="Georgia, serif" font-size="12">40°</text>
          <!-- Puntos A, B, C -->
          <circle cx="62" cy="145" r="2.5" fill="#111"/><text x="48" y="160" font-family="Georgia, serif" font-size="13">A</text>
          <circle cx="258" cy="145" r="2.5" fill="#111"/><text x="262" y="140" font-family="Georgia, serif" font-size="13">B</text>
          <circle cx="185" cy="74" r="2.5" fill="#111"/><text x="195" y="76" font-family="Georgia, serif" font-size="13">C</text>
          <!-- Etiquetas L1, L2, Recinto, 10 -->
          <text x="256" y="34" font-family="Georgia, serif" font-style="italic" font-size="13">L<tspan dy="3" font-size="10" font-style="normal">1</tspan></text>
          <text x="312" y="148" font-family="Georgia, serif" font-style="italic" font-size="13">L<tspan dy="3" font-size="10" font-style="normal">2</tspan></text>
          <text x="175" y="122" font-family="Georgia, serif" font-size="13" text-anchor="middle">Recinto</text>
          <line x1="62" y1="162" x2="258" y2="162" stroke="#111" stroke-width="0.9"/>
          <text x="160" y="177" font-family="Georgia, serif" font-size="13" text-anchor="middle">10</text>
        </svg>
      </div>
      <p>Nate quiere que el recinto ocupe la menor parte posible del campo actual.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Halle</strong> el área mínima que puede tener el recinto triangular $\\text{ABC}$.</div>
        <div class="apartado-puntos">[6]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
