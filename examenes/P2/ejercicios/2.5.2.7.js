import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Parámetros de función coseno desde máximo y mínimo",
    tipo: 1,
    puntos: 6,
    traza: "2012NOVMSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = a\\cos(b(x - c))$. El siguiente diagrama muestra parte de la gráfica de $f$, para $0 \\le x \\le 10$.</p>
      <div class="diagrama-centro">
        <svg width="280" height="200" viewBox="0 0 280 200" style="font-family: Georgia, serif;">
          <defs>
            <marker id="arr5" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Ejes -->
          <line x1="20" y1="100" x2="265" y2="100" stroke="#111" stroke-width="1.2" marker-end="url(#arr5)"/>
          <line x1="40" y1="190" x2="40" y2="15" stroke="#111" stroke-width="1.2" marker-end="url(#arr5)"/>
          <text x="262" y="114" font-style="italic" font-size="13">x</text>
          <text x="27" y="20" font-style="italic" font-size="13">y</text>
          <!-- Curva coseno -->
          <path d="M 35 160 C 65 90, 82 32, 100 32 C 118 32, 130 65, 140 100 C 150 135, 162 168, 180 168 C 198 168, 215 110, 245 45" fill="none" stroke="#111" stroke-width="1.6"/>
          <text x="95" y="25" font-size="13">P</text>
          <text x="145" y="95" font-size="13">R</text>
          <text x="175" y="185" font-size="13">Q</text>
        </svg>
      </div>
      <p>La gráfica tiene un máximo local en $\\text{P}(3, 5)$, un mínimo local en $\\text{Q}(7, -5)$, y corta al eje $x$ en $\\text{R}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de:
          <div class="subapartado">(i) $a$;</div>
          <div class="subapartado">(ii) $c$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la coordenada $x$ de $\\text{R}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <tlacuache-renglon n="9" alto="24"></tlacuache-renglon>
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
