import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del coseno y seno, área y distancia mínima en parque",
    tipo: 1,
    puntos: 15,
    traza: "2017MAYStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        El cuadrilátero $\\text{ABCD}$ representa un parque, donde $\\text{AB} = 120\\text{ m}$, $\\text{AD} = 95\\text{ m}$ y $\\text{DC} = 100\\text{ m}$. El ángulo $\\text{DAB}$ mide $70^\\circ$ y el ángulo $\\text{DCB}$ mide $110^\\circ$. Toda esta información se muestra en la siguiente figura.
      </p>

      <div class="diagrama-centro">
        <svg width="440" height="230" viewBox="0 0 440 230" xmlns="http://www.w3.org/2000/svg" aria-label="Cuadrilátero ABCD representando un parque">
          <!-- Nota no a escala -->
          <text x="340" y="20" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle">la figura no está</text>
          <text x="340" y="34" font-family="Arial, sans-serif" font-size="11.5" font-weight="bold" text-anchor="middle">dibujada a escala</text>

          <!-- Vértices: A(70,195), B(360,205), C(300,60), D(115,65) -->
          <polygon points="70,195 360,205 300,60 115,65" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Diagonal BD -->
          <line x1="115" y1="65" x2="360" y2="205" stroke="#111" stroke-width="1.3"/>

          <!-- Arco ángulo DAB = 70° -->
          <path d="M 81,163 A 34,34 0 0,1 104,196" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="90" y="188" font-family="Georgia, serif" font-size="13">70°</text>

          <!-- Arco ángulo DCB = 110° -->
          <path d="M 268,61 A 32,32 0 0,0 312,90" fill="none" stroke="#111" stroke-width="1.1"/>
          <text x="275" y="84" font-family="Georgia, serif" font-size="13">110°</text>

          <!-- Etiquetas de vértices -->
          <text x="56" y="202" font-family="Georgia, serif" font-size="14">A</text>
          <text x="368" y="212" font-family="Georgia, serif" font-size="14">B</text>
          <text x="306" y="55" font-family="Georgia, serif" font-size="14">C</text>
          <text x="102" y="58" font-family="Georgia, serif" font-size="14">D</text>

          <!-- Etiquetas de longitudes -->
          <text x="64" y="128" font-family="Georgia, serif" font-size="13">95 m</text>
          <text x="200" y="53" font-family="Georgia, serif" font-size="13">100 m</text>
          <text x="200" y="220" font-family="Georgia, serif" font-size="13">120 m</text>
        </svg>
      </div>

      <p>Hay un camino recto que atraviesa el parque y que une los puntos $\\text{B}$ y $\\text{D}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> la longitud del camino $\\text{BD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Muestre que</strong> el ángulo $\\text{DBC}$ mide $48.7^\\circ$, redondeando a tres cifras significativas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Halle</strong> el área del parque.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Se va a construir un camino nuevo, $\\text{CE}$, de modo tal que $\\text{E}$ sea el punto de $\\text{BD}$ que está más próximo a $\\text{C}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Halle</strong> la longitud del camino $\\text{CE}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La zona del parque representada por el triángulo $\\text{DCE}$ se va a utilizar para una carrera solidaria. Para ello, se va a marcar un recorrido que vaya por los lados de esta zona.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Calcule</strong> la longitud total de dicho recorrido.</div>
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
