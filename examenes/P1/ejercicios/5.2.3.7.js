import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Recta normal a curva cúbica y longitud de puente",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAISL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El diagrama muestra un mapa que contiene una carretera larga y sinuosa que pasa junto a un lago. La forma de la carretera puede modelarse mediante la función $r(x) = (x + 1)^3 + 2x^2 - 4x$. Todas las distancias en el mapa están en kilómetros.</p>
      <p>La estación de bomberos local está ubicada en el punto $\\text{A}$, cuyas coordenadas son $(-1, 6)$.</p>
      <p>Para ahorrar tiempo durante emergencias, la comunidad local planea construir un puente sobre el lago. El puente se construirá de modo que sea normal a la carretera en el punto $\\text{A}$ y conectará la estación de bomberos con el punto $\\text{B}$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="280" height="220" viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="10" width="240" height="200" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>
          <!-- Lago estilizado -->
          <path d="M 105,210 C 95,160 98,100 112,55 C 122,45 130,65 136,110 C 142,155 138,185 132,210 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <text x="118" y="128" font-family="Arial" font-size="11" fill="#111" text-anchor="middle">lago</text>
          <!-- Carretera r(x) = (x+1)^3 + 2x^2 - 4x (esquemática) -->
          <path d="M 85,210 C 90,140 96,25 112,25 C 132,25 148,195 168,195 C 185,195 192,100 198,10" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Puente normal AB -->
          <line x1="89" y1="168" x2="152" y2="159" stroke="#111" stroke-width="1.6"/>
          <!-- Símbolo ángulo recto en A -->
          <polyline points="145,160 144,153 151,152" fill="none" stroke="#111" stroke-width="1"/>
          <!-- Puntos A y B -->
          <circle cx="152" cy="159" r="3.5" fill="#111"/>
          <text x="160" y="164" font-family="Arial" font-size="11" font-weight="bold">A(-1, 6)</text>
          <circle cx="89" cy="168" r="3.5" fill="#111"/>
          <text x="74" y="172" font-family="Arial" font-size="11" font-weight="bold">B</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilizando su calculadora de pantalla gráfica, <strong>halle</strong> el valor de $r'(-1)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la ecuación de la recta normal a $r(x)$ en el punto $\\text{A}$, que puede usarse para modelar el nuevo puente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, <strong>determine</strong> la longitud del nuevo puente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
