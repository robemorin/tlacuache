import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Área de sectores y segmentos circulares en campo cuadrado",
    tipo: 1,
    puntos: 15,
    traza: "2022MAYAISL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En el siguiente diagrama se muestra un sector de un círculo de centro $O$ y radio $4.5\\text{ m}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="280" height="205" viewBox="0 0 280 205" xmlns="http://www.w3.org/2000/svg">
          <!-- Centro O en (140, 180), radio R = 150 -->
          <!-- A en (65, 50), B en (215, 50), arco superior -->
          <!-- Segmento sombreado -->
          <path d="M 65 50 A 150 150 0 0 1 215 50 Z" fill="#b0b8c4" stroke="#111" stroke-width="1.4"/>
          <!-- Radios OA y OB -->
          <line x1="140" y1="180" x2="65" y2="50" stroke="#111" stroke-width="1.4"/>
          <line x1="140" y1="180" x2="215" y2="50" stroke="#111" stroke-width="1.4"/>
          <!-- Altura punteada -->
          <line x1="140" y1="50" x2="140" y2="180" stroke="#111" stroke-width="1.2" stroke-dasharray="6,5"/>
          <!-- Ángulo recto -->
          <polyline points="140,62 152,62 152,50" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="53" y="48" font-family="Georgia, serif" font-size="14">A</text>
          <text x="220" y="48" font-family="Georgia, serif" font-size="14">B</text>
          <text x="135" y="197" font-family="Georgia, serif" font-size="14">O</text>
          <text x="80" y="125" font-family="Georgia, serif" font-size="13">4.5</text>
          <text x="128" y="115" font-family="Georgia, serif" font-size="13">4</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a)
          <div class="subapartado">(i) <strong>Halle</strong> el ángulo $\\mathrm{A\\hat{O}B}$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el área del segmento sombreado.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
      </div>

      <p>Un campo cuadrado de lado $8\\text{ m}$ tiene una cabra atada a un poste en el centro mediante una cuerda, de modo que la cabra puede alcanzar todas las partes del campo hasta $4.5\\text{ m}$ del poste.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="240" height="215" viewBox="0 0 240 215" xmlns="http://www.w3.org/2000/svg">
          <!-- Cuadrado de lado 160: x de 45 a 205, y de 30 a 190 -->
          <rect x="45" y="30" width="160" height="160" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Poste en el centro (125, 110) -->
          <circle cx="125" cy="110" r="3" fill="#111"/>
          <!-- Cuerda de longitud 4.5 -->
          <line x1="125" y1="110" x2="72" y2="57" stroke="#111" stroke-width="1.3"/>
          <!-- Posición de la cabra -->
          <circle cx="72" cy="57" r="4" fill="#64748b" stroke="#111" stroke-width="1"/>
          <text x="53" y="48" font-family="Arial, sans-serif" font-size="11">Cabra</text>
          <!-- Etiquetas -->
          <text x="125" y="22" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>
          <text x="33" y="114" font-family="Georgia, serif" font-size="13" text-anchor="middle">8</text>
          <text x="103" y="78" font-family="Georgia, serif" font-size="13">4.5</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b)
          <div class="subapartado">(i) <strong>Halle</strong> el área de un círculo de radio $4.5\\text{ m}$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el área del campo que puede alcanzar la cabra.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>Sea $V$ el volumen de hierba que come la cabra, en metros cúbicos, y $t$ el tiempo, en horas, que la cabra ha estado en el campo.</p>
      <p>La cabra come hierba a una tasa de $\\dfrac{\\mathrm{d}V}{\\mathrm{d}t} = 0.3\\,t\\mathrm{e}^{-t}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $t$ en el cual la cabra está comiendo hierba a la mayor tasa.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
