import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del coseno, seno y área en un pentágono",
    tipo: 1,
    puntos: 21,
    traza: "2007MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura muestra el pentágono $\\text{ABCDE}$, siendo $\\text{AB} = 9.2\\text{ cm}$, $\\text{BC} = 3.2\\text{ cm}$, $\\text{BD} = 7.1\\text{ cm}$, $\\text{A}\\hat{\\text{E}}\\text{D} = 110^\\circ$, $\\text{A}\\hat{\\text{D}}\\text{E} = 52^\\circ$ y $\\text{A}\\hat{\\text{B}}\\text{D} = 60^\\circ$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <span class="nota-escala">La figura no está dibujada a escala</span>
        <svg width="380" height="230" viewBox="0 0 380 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Vértices: A(65,195), B(255,195), C(310,145), D(180,35), E(100,45) -->
          <!-- Polígono ABCDE -->
          <polygon points="65,195 255,195 310,145 180,35 100,45" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Diagonales AD y BD -->
          <line x1="65" y1="195" x2="180" y2="35" stroke="#111" stroke-width="1.4"/>
          <line x1="255" y1="195" x2="180" y2="35" stroke="#111" stroke-width="1.4"/>

          <!-- Arco en E (110°) -->
          <path d="M 94,71 A 26,26 0 0,0 126,42" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco en D (52°) -->
          <path d="M 152,39 A 28,28 0 0,0 163,58" fill="none" stroke="#111" stroke-width="1.1"/>
          <!-- Arco en B (60°) -->
          <path d="M 227,195 A 28,28 0 0,1 243,170" fill="none" stroke="#111" stroke-width="1.1"/>

          <!-- Etiquetas de vértices -->
          <text x="50" y="205" font-family="Georgia, serif" font-size="14">A</text>
          <text x="255" y="212" font-family="Georgia, serif" font-size="14">B</text>
          <text x="316" y="149" font-family="Georgia, serif" font-size="14">C</text>
          <text x="176" y="26" font-family="Georgia, serif" font-size="14">D</text>
          <text x="86" y="45" font-family="Georgia, serif" font-size="14">E</text>

          <!-- Etiquetas de ángulos -->
          <text x="103" y="62" font-family="Georgia, serif" font-size="12" font-style="italic">110°</text>
          <text x="155" y="54" font-family="Georgia, serif" font-size="12" font-style="italic">52°</text>
          <text x="231" y="189" font-family="Georgia, serif" font-size="12" font-style="italic">60°</text>

          <!-- Etiquetas de longitudes -->
          <text x="145" y="214" font-family="Georgia, serif" font-size="13">9.2 cm</text>
          <text x="172" y="128" font-family="Georgia, serif" font-size="13">7.1 cm</text>
          <text x="288" y="182" font-family="Georgia, serif" font-size="13">3.2 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $\\text{AD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $\\text{DE}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) El área del triángulo $\\text{BCD}$ es igual a $5.68\\text{ cm}^2$. <strong>Halle</strong> $\\text{D}\\hat{\\text{B}}\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el área del cuadrilátero $\\text{ABCD}$.</div>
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
