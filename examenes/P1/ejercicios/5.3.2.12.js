import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del volumen de una caja rectangular",
    tipo: 1,
    puntos: 14,
    traza: "2019NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta. <strong>No</strong> escriba soluciones en esta página.</p>

      <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p>Sea una pequeña caja con forma de ortoedro cuya base rectangular tiene una longitud de $3x\\text{ cm}$ y una anchura de $x\\text{ cm}$, donde $x > 0$. De altura mide $y\\text{ cm}$, donde $y > 0$.</p>
      <div class="nota-escala">la figura no está dibujada a escala</div>

      <div class="diagrama-box">
        <svg width="280" height="150" viewBox="0 0 280 150" aria-label="Ortoedro de dimensiones 3x, x, y">
          <!-- Cara frontal -->
          <polygon points="35,45 205,45 205,125 35,125" fill="#9ca3af" stroke="#111" stroke-width="1.5"/>
          <!-- Cara superior -->
          <polygon points="35,45 62,16 232,16 205,45" fill="#374151" stroke="#111" stroke-width="1.5"/>
          <!-- Cara lateral derecha -->
          <polygon points="205,45 232,16 232,96 205,125" fill="#4b5563" stroke="#111" stroke-width="1.5"/>
          <!-- Etiquetas -->
          <text x="120" y="143" text-anchor="middle" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">3x</text>
          <text x="226" y="121" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">x</text>
          <text x="242" y="60" font-family="Georgia, serif" font-style="italic" font-size="14" fill="#111">y</text>
        </svg>
      </div>

      <p>La suma de la longitud, la anchura y la altura es igual a $12\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <strong>Escriba</strong> una expresión para $y$ en función de $x$.</div>
        <span class="puntos">[1]</span>
      </div>

      <p>El volumen de la caja es igual a $V\\text{ cm}^3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Halle</strong> una expresión para $V$ en función de $x$.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span> <strong>Halle</strong> $\\dfrac{\\text{d}V}{\\text{d}x}$.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span> <span class="apartado-label">(i)</span> <strong>Halle</strong> el valor de $x$ para el cual $V$ es máximo.</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span> <strong>Justifique</strong> su respuesta.</div>
        <span class="puntos">[7]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(e)</span> <strong>Halle</strong> el volumen máximo.</div>
        <span class="puntos">[2]</span>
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
