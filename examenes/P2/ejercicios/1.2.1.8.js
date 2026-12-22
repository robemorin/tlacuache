import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Sucesión aritmética y sumas parciales en pilas de latas",
    tipo: 1,
    puntos: 14,
    traza: "2006NOVMSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Clara organiza latas en pilas triangulares, donde cada fila tiene una lata menos que la fila inferior. Por ejemplo, la pila de $15$ latas que se muestra tiene $5$ latas en la fila inferior y $4$ latas en la fila inmediatamente superior.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="190" height="175" viewBox="0 0 190 175" xmlns="http://www.w3.org/2000/svg">
          <g fill="none" stroke="#111" stroke-width="1.4">
            <!-- Row 1 (top, 1 can) -->
            <rect x="81" y="10" width="28" height="30"/>
            <!-- Row 2 (2 cans) -->
            <rect x="67" y="40" width="28" height="30"/>
            <rect x="95" y="40" width="28" height="30"/>
            <!-- Row 3 (3 cans) -->
            <rect x="53" y="70" width="28" height="30"/>
            <rect x="81" y="70" width="28" height="30"/>
            <rect x="109" y="70" width="28" height="30"/>
            <!-- Row 4 (4 cans) -->
            <rect x="39" y="100" width="28" height="30"/>
            <rect x="67" y="100" width="28" height="30"/>
            <rect x="95" y="100" width="28" height="30"/>
            <rect x="123" y="100" width="28" height="30"/>
            <!-- Row 5 (bottom, 5 cans) -->
            <rect x="25" y="130" width="28" height="30"/>
            <rect x="53" y="130" width="28" height="30"/>
            <rect x="81" y="130" width="28" height="30"/>
            <rect x="109" y="130" width="28" height="30"/>
            <rect x="137" y="130" width="28" height="30"/>
          </g>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; Una pila tiene $20$ latas en la fila inferior. <strong>Muestre que</strong> la pila contiene $210$ latas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; Hay $3240$ latas en una pila. ¿Cuántas latas hay en la fila inferior?</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; (i) &nbsp; Hay $S$ latas y están organizadas en una pila triangular con $n$ latas en la fila inferior. <strong>Muestre que</strong> $n^2 + n - 2S = 0$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; Clara tiene $2100$ latas. <strong>Explique</strong> por qué no puede organizarlas en una pila triangular.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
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
