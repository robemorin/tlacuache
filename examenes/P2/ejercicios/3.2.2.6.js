import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.2. Regla del seno",
    titulo: "Reglas del seno y coseno, área y distancia mínima en terrenos",
    tipo: 1,
    puntos: 15,
    traza: "2019NOVStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Haraya posee dos terrenos que tienen forma triangular: $\\text{ABC}$ y $\\text{ACD}$. $\\text{AB}$ mide $30\\text{ m}$ de longitud, $\\text{BC}$ mide $50\\text{ m}$ y $\\text{AC}$ mide $70\\text{ m}$. El ángulo $\\text{D}\\hat{\\text{A}}\\text{C}$ mide $55^\\circ$ y $\\text{A}\\hat{\\text{D}}\\text{C}$ mide $72^\\circ$.</p>
      <p>La siguiente figura muestra toda esta información.</p>

      <div class="diagrama-centro">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="240" viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
          <!-- Vértices: A(220,215), C(185,22), D(55,140), B(280,145) -->
          <polygon points="220,215 185,22 55,140" fill="none" stroke="#111" stroke-width="1.4"/>
          <polygon points="220,215 185,22 280,145" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Arco ángulo D = 72° -->
          <path d="M 80,117 A 34,34 0 0,1 86,154" fill="none" stroke="#111" stroke-width="1"/>
          <text x="86" y="142" font-family="Georgia, serif" font-size="12">72°</text>
          <!-- Arco ángulo DAC = 55° -->
          <path d="M 192,202 A 32,32 0 0,1 214,183" fill="none" stroke="#111" stroke-width="1"/>
          <text x="193" y="198" font-family="Georgia, serif" font-size="12">55°</text>
          <!-- Etiquetas vértices -->
          <text x="220" y="232" font-family="Georgia, serif" font-size="13">A</text>
          <text x="286" y="150" font-family="Georgia, serif" font-size="13">B</text>
          <text x="180" y="16" font-family="Georgia, serif" font-size="13">C</text>
          <text x="40" y="145" font-family="Georgia, serif" font-size="13">D</text>
          <!-- Longitudes -->
          <text x="186" y="124" font-family="Georgia, serif" font-size="12">70</text>
          <text x="242" y="84" font-family="Georgia, serif" font-size="12">50</text>
          <text x="257" y="190" font-family="Georgia, serif" font-size="12">30</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la longitud de $\\text{AD}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $\\text{A}\\hat{\\text{B}}\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> el área del terreno triangular $\\text{ABC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Haraya ata una cuerda de $20\\text{ m}$ de largo a un poste vertical que se encuentra en el punto $\\text{B}$.</p>

      <div class="diagrama-centro">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="230" viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Vértices: A(200,208), C(165,20), D(40,136), B(258,140) -->
          <polygon points="200,208 165,20 40,136" fill="none" stroke="#111" stroke-width="1.4"/>
          <polygon points="200,208 165,20 258,140" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Arco de cuerda punteado centrado en B(258,140), radio 52 -->
          <path d="M 225,100 A 52,52 0 1,1 224,179" fill="none" stroke="#111" stroke-width="1.2" stroke-dasharray="6,5"/>
          <!-- Arco ángulo D = 72° -->
          <path d="M 65,113 A 34,34 0 0,1 71,150" fill="none" stroke="#111" stroke-width="1"/>
          <text x="71" y="138" font-family="Georgia, serif" font-size="12">72°</text>
          <!-- Arco ángulo DAC = 55° -->
          <path d="M 172,195 A 32,32 0 0,1 194,176" fill="none" stroke="#111" stroke-width="1"/>
          <text x="173" y="191" font-family="Georgia, serif" font-size="12">55°</text>
          <!-- Etiquetas vértices -->
          <text x="200" y="224" font-family="Georgia, serif" font-size="13">A</text>
          <text x="264" y="145" font-family="Georgia, serif" font-size="13">B</text>
          <text x="160" y="14" font-family="Georgia, serif" font-size="13">C</text>
          <text x="25" y="141" font-family="Georgia, serif" font-size="13">D</text>
          <!-- Longitudes -->
          <text x="166" y="120" font-family="Georgia, serif" font-size="12">70</text>
          <text x="218" y="80" font-family="Georgia, serif" font-size="12">50</text>
          <text x="235" y="184" font-family="Georgia, serif" font-size="12">30</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Determine</strong> si la cuerda llega hasta el interior del terreno triangular $\\text{ACD}$. <strong>Justifique</strong> su respuesta.</div>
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
