import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.5. Ángulos de elevación y depresión",
    titulo: "Ángulo de elevación y regla del seno (cometa en árbol)",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Emily tiene una cometa $ABCD$ que está colgada de un árbol. El plano $ABCDE$ es vertical.</p>
      <p>Emily se encuentra en el punto $E$ situado a una cierta distancia del árbol, de modo tal que $EAD$ es una línea recta y el ángulo $BED = 7^\\circ$. Emily sabe que $BD = 1.2\\text{ metros}$ y que el ángulo $BDA = 53^\\circ$, tal y como se muestra en la figura.</p>

      <div class="diagrama-centro">
        <svg width="420" height="230" viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
          <!-- Ground line -->
          <line x1="40" y1="200" x2="380" y2="200" stroke="#111" stroke-width="1.4"/>
          <!-- Stylized tree -->
          <path d="M 290 200 L 298 150 L 312 150 L 320 200 Z" fill="#6b7280"/>
          <circle cx="305" cy="95" r="55" fill="#d1d5db"/>
          <circle cx="275" cy="115" r="35" fill="#d1d5db"/>
          <circle cx="335" cy="115" r="35" fill="#d1d5db"/>
          <circle cx="305" cy="55" r="32" fill="#d1d5db"/>
          <!-- Kite ABCD -->
          <polygon points="275,65 300,50 328,60 315,120" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Diagonal BD -->
          <line x1="300" y1="50" x2="315" y2="120" stroke="#111" stroke-width="1.3"/>
          <!-- Lines from E -->
          <line x1="60" y1="200" x2="300" y2="50" stroke="#111" stroke-width="1.3"/>
          <line x1="60" y1="200" x2="315" y2="120" stroke="#111" stroke-width="1.3"/>
          <!-- Angles -->
          <path d="M 110 169 A 58 58 0 0 1 116 182" fill="none" stroke="#111" stroke-width="1"/>
          <text x="103" y="182" font-family="Georgia, serif" font-size="12">7°</text>
          <path d="M 285 59 A 18 18 0 0 0 304 68" fill="none" stroke="#111" stroke-width="1"/>
          <text x="292" y="79" font-family="Georgia, serif" font-size="12" text-anchor="middle">53°</text>
          <!-- Labels -->
          <text x="58" y="216" font-family="Georgia, serif" font-size="13" text-anchor="middle">E</text>
          <text x="305" y="216" font-family="Georgia, serif" font-size="13" text-anchor="middle">T</text>
          <text x="266" y="77" font-family="Georgia, serif" font-size="13">A</text>
          <text x="300" y="42" font-family="Georgia, serif" font-size="13" text-anchor="middle">D</text>
          <text x="334" y="63" font-family="Georgia, serif" font-size="13">C</text>
          <text x="320" y="132" font-family="Georgia, serif" font-size="13">B</text>
          <text x="315" y="92" font-family="Georgia, serif" font-size="12" transform="rotate(78 315 92)">1.2 m</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la longitud de $EB$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>$T$ es un punto situado en la base del árbol. $ET$ es una recta horizontal. El ángulo de elevación de $A$ visto desde $E$ es igual a $41^\\circ$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el ángulo de elevación de $B$ visto desde $E$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> a qué altura vertical sobre el nivel del suelo se encuentra $B$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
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
