import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Raíces, vértice y forma canónica de función cuadrática",
    tipo: 1,
    puntos: 7,
    traza: "2021NOVAASL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> 
        Considere la función $f(x) = -2(x - 1)(x + 3)$, para $x \\in \\mathbb{R}$. La siguiente figura muestra una parte del gráfico de $f$.
      </p>

      <div class="figura-box">
        <svg width="260" height="200" viewBox="0 0 260 200" xmlns="http://www.w3.org/2000/svg" aria-label="Gráfico de la parábola f(x) = -2(x-1)(x+3)">
          <!-- Ejes -->
          <line x1="20" y1="115" x2="240" y2="115" stroke="#111" stroke-width="1.3"/>
          <polyline points="233,110 241,115 233,120" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="125" y1="190" x2="125" y2="15" stroke="#111" stroke-width="1.3"/>
          <polyline points="120,22 125,14 130,22" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="228" y="108" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <text x="133" y="26" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
          <!-- Parábola: vértice en (-1, 8), raíces en -3 y 1, pasa por (0, 6) -->
          <!-- Mapeo: x_svg = 125 + 25*x, y_svg = 115 - 11*y -->
          <!-- x=-3.6 -> (35, 198.2), vértice (-1, 8) -> (100, 27), (0, 6) -> (125, 49), (1, 0) -> (150, 115), (1.6, -5.52) -> (165, 175.7) -->
          <path d="M 35 198 Q 100 -144 165 198" fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span>Para este gráfico de $f$:
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span><strong>Halle</strong> la coordenada $x$ de todas las intersecciones con el eje $x$.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span><strong>Halle</strong> las coordenadas del vértice.
        </div>
        <span class="puntos">[5]</span>
      </div>

      <p>La función $f$ se puede escribir en la forma $f(x) = -2(x - h)^2 + k$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Escriba</strong> el valor de $h$ y el valor de $k$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
