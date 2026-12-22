import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Rumbos y teoremas del coseno y del seno",
    tipo: 1,
    puntos: 7,
    traza: "2016MAYMSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ1-03</span>
      </div>

      <p><strong>${i}.</strong> El siguiente diagrama muestra tres pueblos $\\text{A}$, $\\text{B}$ y $\\text{C}$. El pueblo $\\text{B}$ está a $5\\,\\text{km}$ del pueblo $\\text{A}$, con un rumbo de $070^\\circ$. El pueblo $\\text{C}$ está a $8\\,\\text{km}$ del pueblo $\\text{B}$, con un rumbo de $115^\\circ$.</p>

      <div class="nota-escala">el diagrama no está a escala</div>
      <div class="figura">
        <svg width="460" height="190" viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrowN" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 10 L 5 0 L 10 10 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Punto A (60, 130), Punto B (190, 82), Punto C (405, 165) -->
          <!-- Flecha Norte en A -->
          <line x1="60" y1="130" x2="60" y2="75" stroke="#111" stroke-width="1.3" marker-end="url(#arrowN)"/>
          <text x="55" y="68" font-family="Arial, sans-serif" font-size="13">N</text>
          <!-- Flecha Norte en B -->
          <line x1="190" y1="82" x2="190" y2="27" stroke="#111" stroke-width="1.3" marker-end="url(#arrowN)"/>
          <text x="185" y="20" font-family="Arial, sans-serif" font-size="13">N</text>
          <!-- Segmentos AB y BC -->
          <line x1="60" y1="130" x2="190" y2="82" stroke="#111" stroke-width="1.4"/>
          <line x1="190" y1="82" x2="405" y2="165" stroke="#111" stroke-width="1.4"/>
          <!-- Puntos -->
          <circle cx="60" cy="130" r="2.8" fill="#111"/>
          <circle cx="190" cy="82" r="2.8" fill="#111"/>
          <circle cx="405" cy="165" r="2.8" fill="#111"/>
          <!-- Arcos de ángulos -->
          <path d="M 60 100 A 30 30 0 0 1 88 120" fill="none" stroke="#111" stroke-width="1"/>
          <text x="64" y="114" font-family="Georgia, serif" font-size="12">70°</text>
          <path d="M 190 50 A 32 32 0 0 1 220 93" fill="none" stroke="#111" stroke-width="1"/>
          <text x="195" y="75" font-family="Georgia, serif" font-size="12">115°</text>
          <!-- Etiquetas -->
          <text x="54" y="148" font-family="Georgia, serif" font-size="13">A</text>
          <text x="185" y="102" font-family="Georgia, serif" font-size="13">B</text>
          <text x="401" y="182" font-family="Georgia, serif" font-size="13">C</text>
          <text x="115" y="98" font-family="Georgia, serif" font-size="13">5</text>
          <text x="295" y="115" font-family="Georgia, serif" font-size="13">8</text>
        </svg>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $\\text{A}\\widehat{\\text{B}}\\text{C}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> la distancia del pueblo $\\text{A}$ al pueblo $\\text{C}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(c) Utilice el teorema del seno para <strong>hallar</strong> $\\text{A}\\widehat{\\text{C}}\\text{B}$.</div>
        <div class="inciso-puntos">[2]</div>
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
