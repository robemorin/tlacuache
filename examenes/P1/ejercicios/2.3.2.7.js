import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Eje de simetría y altura en arco parabólico de salón",
    tipo: 1,
    puntos: 5,
    traza: "2022MAYAISL01-TZ2-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El corte transversal de una entrada en forma de arco hacia el salón de baile de un hotel tiene forma de parábola. Este corte transversal puede modelarse mediante parte de la gráfica $y = -1.6x^2 + 4.48x$, donde $y$ es la altura del arco, en metros, a una distancia horizontal, $x$ metros, desde el punto $\\text{O}$, en la esquina inferior del arco.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="260" height="150" viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="25" y1="130" x2="245" y2="130" stroke="#111" stroke-width="1.2"/>
          <polyline points="239,126 245,130 239,134" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="40" y1="142" x2="40" y2="15" stroke="#111" stroke-width="1.2"/>
          <polyline points="36,21 40,15 44,21" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Parábola desde (40,130) hasta (220,130) con vértice en (130,28) -->
          <path d="M 40 130 Q 130 -74 220 130" fill="none" stroke="#111" stroke-width="1.4"/>
          <!-- Etiquetas -->
          <text x="31" y="20" font-family="Georgia, serif" font-style="italic" font-size="13">y</text>
          <text x="247" y="139" font-family="Georgia, serif" font-style="italic" font-size="13">x</text>
          <text x="32" y="142" font-family="Georgia, serif" font-size="12" text-anchor="end">O</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Determine</strong> una ecuación para el eje de simetría de la parábola que modela el arco.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Para preparar un evento, se debe trasladar una caja de base cuadrada de $1.6\\text{ m}$ de ancho y $2.0\\text{ m}$ de alto a través del arco hacia el salón de baile. La caja debe permanecer vertical mientras se traslada.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Determine</strong> si la caja cabrá a través del arco. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
