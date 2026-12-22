import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno y área de triángulos en división de terreno",
    tipo: 1,
    puntos: 16,
    traza: "2016NOVStudiesSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un agricultor posee un terreno que tiene la forma del cuadrilátero $\\text{ABCD}$.<br>
      $\\text{AB} = 105\\text{ m}$, $\\text{BC} = 95\\text{ m}$, $\\text{CD} = 40\\text{ m}$, $\\text{DA} = 70\\text{ m}$ y el ángulo $\\text{DCB} = 90^\\circ$.</p>

      <div class="nota-escala">la figura no está dibujada a escala</div>
      <div class="diagrama-centro">
        <svg width="360" height="270" viewBox="0 0 360 270" xmlns="http://www.w3.org/2000/svg">
          <!-- Cuadrilátero ABCD -->
          <polygon points="55,155 245,25 310,205 205,240" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Línea punteada BP -->
          <line x1="245" y1="25" x2="155" y2="212" stroke="#111" stroke-width="1.3" stroke-dasharray="6,5"/>
          <!-- Ángulo recto en C -->
          <polyline points="296,210 291,196 305,191" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Vértices -->
          <text x="40" y="160" font-family="Georgia, serif" font-size="14">A</text>
          <text x="242" y="18" font-family="Georgia, serif" font-size="14">B</text>
          <text x="316" y="212" font-family="Georgia, serif" font-size="14">C</text>
          <text x="200" y="258" font-family="Georgia, serif" font-size="14">D</text>
          <text x="148" y="229" font-family="Georgia, serif" font-size="14">P</text>
          <!-- Etiquetas de longitudes -->
          <text x="118" y="82" font-family="Georgia, serif" font-size="13">105 m</text>
          <text x="288" y="115" font-family="Georgia, serif" font-size="13">95 m</text>
          <text x="260" y="242" font-family="Georgia, serif" font-size="13">40 m</text>
          <text x="108" y="214" font-family="Georgia, serif" font-size="13">70 m</text>
        </svg>
      </div>

      <p>El agricultor quiere dividir el terreno en dos partes que tengan el mismo área. Para ello construye una valla que va en línea recta desde el punto $\\text{B}$ al punto $\\text{P}$ que pertenece a $\\text{AD}$, de modo que el área de $\\text{PAB}$ sea igual al área de $\\text{PBCD}$.</p>

      <p><strong>Calcule</strong></p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) la longitud de $\\text{BD}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) el valor del ángulo $\\text{DAB}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) el área del triángulo $\\text{ABD}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) el área del cuadrilátero $\\text{ABCD}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) la longitud de $\\text{AP}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) la longitud de la valla, $\\text{BP}$.</div>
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
