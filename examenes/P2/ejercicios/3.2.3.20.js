import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Regla del coseno en torre vertical sobre una colina",
    tipo: 1,
    puntos: 7,
    traza: "2011MAYMSL02-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Hay una torre vertical $\\text{TA}$ de $36\\text{ m}$ de altura en la base $\\text{A}$ de una colina. Un camino recto sube por la colina desde $\\text{A}$ hasta un punto $\\text{U}$. Esta información se representa en el siguiente diagrama.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="360" height="190" viewBox="0 0 360 190" aria-label="Torre vertical TA en la base de una colina">
          <!-- Torre vertical TA -->
          <rect x="246" y="25" width="7" height="140" fill="#cbd5e1" stroke="#111" stroke-width="1.4"/>
          <!-- Camino de la colina desde A hacia la izquierda y arriba -->
          <line x1="246" y1="165" x2="70" y2="112" stroke="#111" stroke-width="1.8"/>
          <!-- Punto U en el camino -->
          <circle cx="145" cy="134.5" r="2.8" fill="#111"/>
          <!-- Etiquetas -->
          <text x="249" y="18" font-family="Georgia, serif" font-size="14" text-anchor="middle" fill="#111">T</text>
          <text x="249" y="182" font-family="Georgia, serif" font-size="14" text-anchor="middle" fill="#111">A</text>
          <text x="262" y="98" font-family="Georgia, serif" font-size="14" fill="#111">36 m</text>
          <text x="140" y="152" font-family="Georgia, serif" font-size="14" text-anchor="middle" fill="#111">U</text>
          <text x="68" y="130" font-family="Georgia, serif" font-size="14" text-anchor="middle" fill="#111">colina</text>
        </svg>
      </div>
      <p>El camino forma un ángulo de $4^\\circ$ con la horizontal.<br>
      El punto $\\text{U}$ sobre el camino está a $25\\text{ m}$ de la base de la torre.<br>
      La parte superior de la torre está sujeta al punto $\\text{U}$ mediante un cable de longitud $x\\text{ m}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el diagrama, mostrando claramente toda la información anterior.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="28"></tlacuache-renglon>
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
