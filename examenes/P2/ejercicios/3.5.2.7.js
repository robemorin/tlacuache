import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Longitud de arco, perímetro y área de sector circular",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas. Las respuestas deben escribirse dentro de las casillas provistas. Se puede continuar trabajando debajo de la línea, si es necesario.</p>

      </div>
      <p>La siguiente figura muestra una circunferencia de centro $\\text{O}$ y radio $40\\text{ cm}$.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="260" height="220" viewBox="0 0 260 220" xmlns="http://www.w3.org/2000/svg">
          <circle cx="130" cy="110" r="82" fill="none" stroke="#111" stroke-width="1.5" />
          <!-- Radii OC (angle 0) and OA (angle 1.9 rad = 108.9 deg CCW) -->
          <line x1="130" y1="110" x2="212" y2="110" stroke="#111" stroke-width="1.3" />
          <line x1="130" y1="110" x2="103" y2="32" stroke="#111" stroke-width="1.3" />
          <!-- Angle arc -->
          <path d="M 158 110 A 28 28 0 0 0 121 83" fill="none" stroke="#111" stroke-width="1.1" />
          <!-- Points -->
          <circle cx="130" cy="110" r="2.2" fill="#111" />
          <circle cx="212" cy="110" r="2.2" fill="#111" />
          <circle cx="103" cy="32" r="2.2" fill="#111" />
          <circle cx="176" cy="42" r="2.2" fill="#111" />
          <!-- Labels -->
          <text x="116" y="126" font-family="Georgia, serif" font-size="14" fill="#111">O</text>
          <text x="89" y="30" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="181" y="42" font-family="Georgia, serif" font-size="14" fill="#111">B</text>
          <text x="217" y="115" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="164" y="126" font-family="Georgia, serif" font-size="13" fill="#111">40</text>
          <text x="132" y="102" font-family="Georgia, serif" font-size="13" fill="#111">1.9</text>
        </svg>
      </div>
      <p>Los puntos $\\text{A}$, $\\text{B}$ y $\\text{C}$ están sobre la circunferencia y $\\text{A}\\widehat{\\text{O}}\\text{C} = 1.9\\text{ radianes}$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Halle</strong> la longitud del arco $\\text{ABC}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> el perímetro del sector $\\text{OABC}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;<strong>Halle</strong> el área del sector $\\text{OABC}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 1)</div>
        <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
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
