import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Regla del seno, área, regla del coseno y ángulo de elevación",
    tipo: 1,
    puntos: 15,
    traza: "2018NOVStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        La superficie plana y horizontal $ABC$ es tal que $AB = 100\\text{ m}$, $BC = 50\\text{ m}$ y el ángulo $\\widehat{ACB} = 43.7^\\circ$ tal y como se muestra en la figura.
      </p>

      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="390" height="150" viewBox="0 0 390 150" xmlns="http://www.w3.org/2000/svg">
          <!-- Triángulo ABC -->
          <polygon points="40,78 265,24 340,122" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Arco ángulo ACB -->
          <path d="M 310,118 A 32,32 0 0 1 321,97" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas vértices -->
          <text x="26" y="83" font-family="Georgia, serif" font-size="15" fill="#111">A</text>
          <text x="265" y="16" font-family="Georgia, serif" font-size="15" fill="#111">B</text>
          <text x="346" y="132" font-family="Georgia, serif" font-size="15" fill="#111">C</text>
          <!-- Etiquetas lados y ángulo -->
          <text x="142" y="44" font-family="Georgia, serif" font-size="14" fill="#111">100</text>
          <text x="308" y="66" font-family="Georgia, serif" font-size="14" fill="#111">50</text>
          <text x="294" y="110" font-family="Georgia, serif" font-size="13" fill="#111">43.7°</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Muestre que</strong> el valor del ángulo $\\widehat{BAC}$ es $20.2^\\circ$, redondeado a 3 cifras significativas.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Calcule</strong> el área del triángulo $ABC$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Halle</strong> la longitud de $AC$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El poste vertical $TB$ se coloca en el punto $B$ y tiene una altura de $25\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Calcule</strong> el ángulo de elevación de $T$ visto desde $M$, el punto medio del lado $AC$.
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
