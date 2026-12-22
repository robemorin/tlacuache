import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Función cúbica: raíz, pendiente y recta normal",
    tipo: 1,
    puntos: 6,
    traza: "2012NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = x^3 - 2x - 4$. El siguiente diagrama muestra parte de la curva de $f$.</p>
      <div class="diagrama-centro">
        <svg width="280" height="210" viewBox="0 0 280 210" style="font-family: Georgia, serif;">
          <defs>
            <marker id="arr3" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Ejes -->
          <line x1="20" y1="60" x2="265" y2="60" stroke="#111" stroke-width="1.2" marker-end="url(#arr3)"/>
          <line x1="110" y1="200" x2="110" y2="15" stroke="#111" stroke-width="1.2" marker-end="url(#arr3)"/>
          <text x="262" y="75" font-style="italic" font-size="13">x</text>
          <text x="97" y="20" font-style="italic" font-size="13">y</text>
          <!-- Curva f(x) = x^3 - 2x - 4 -->
          <path d="M 35 190 Q 65 95 95 118 Q 130 148 165 100 L 185 18" fill="none" stroke="#111" stroke-width="1.6"/>
          <circle cx="176" cy="60" r="2.8" fill="#111"/>
          <text x="182" y="75" font-size="13">P</text>
        </svg>
      </div>
      <p>La curva corta al eje $x$ en el punto $\\text{P}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la coordenada $x$ de $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la pendiente de la curva en $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la ecuación de la recta normal a la curva en $\\text{P}$, dando su respuesta en la forma $y = ax + b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <tlacuache-renglon n="10" alto="24"></tlacuache-renglon>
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
