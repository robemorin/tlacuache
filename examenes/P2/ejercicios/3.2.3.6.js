import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno, área de cuadrilátero y porcentaje de error",
    tipo: 1,
    puntos: 13,
    traza: "2017NOVStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Abdallah es el propietario de un terreno que está cerca del río Nilo y que tiene forma de cuadrilátero $\\text{ABCD}$. La longitud de los lados es $\\text{AB} = 40\\text{ m}$, $\\text{BC} = 115\\text{ m}$, $\\text{CD} = 60\\text{ m}$, $\\text{AD} = 84\\text{ m}$ y el ángulo $\\text{B}\\hat{\\text{A}}\\text{D} = 90^\\circ$.
      </p>
      <p>
        Esta información se muestra en el diagrama.
      </p>

      <div class="diagrama-centro">
        <div class="no-escala">la figura no está dibujada a escala</div>
        <svg width="460" height="230" viewBox="0 0 460 230" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif" font-size="14">
          <!-- Cuadrilátero ABCD -->
          <polygon points="80,195 80,85 385,25 325,195" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Ángulo recto en A -->
          <polyline points="80,181 94,181 94,195" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Vértices -->
          <text x="64" y="205">A</text>
          <text x="64" y="88">B</text>
          <text x="392" y="26">C</text>
          <text x="331" y="206">D</text>
          <!-- Longitudes -->
          <text x="35" y="145">40 m</text>
          <text x="210" y="47">115 m</text>
          <text x="364" y="118">60 m</text>
          <text x="192" y="216">84 m</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Muestre que</strong> $\\text{BD} = 93\\text{ m}$ redondeando al número entero de metros más próximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Calcule</strong> el ángulo $\\text{B}\\hat{\\text{C}}\\text{D}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Halle</strong> el área de $\\text{ABCD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>
        La fórmula que utilizaban los antiguos egipcios para estimar el área de un cuadrilátero $\\text{ABCD}$ era
      </p>
      <p>
        $$\\text{área} = \\frac{(\\text{AB} + \\text{CD})(\\text{AD} + \\text{BC})}{4}.$$
      </p>
      <p>
        Abdallah utiliza esta fórmula para estimar el área de su terreno.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; (i) &nbsp; <strong>Calcule</strong> la estimación del área que obtiene Abdallah.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>Halle</strong> el porcentaje de error en la estimación de Abdallah.</div>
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
