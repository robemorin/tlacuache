import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Sucesión aritmética y sumas parciales en diseño de vidriera",
    tipo: 1,
    puntos: 15,
    traza: "2019NOVStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Maegan diseña una vidriera decorativa para la fachada de un nuevo Centro de Bellas Artes. La vidriera está hecha de pequeños paneles triangulares. Los tres <strong>primeros</strong> niveles de la vidriera se muestran en la siguiente figura.</p>

      <div class="diagrama-centro">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="360" height="150" viewBox="0 0 360 150" xmlns="http://www.w3.org/2000/svg">
          <!-- Geometría: triángulos equiláteros de lado s=40, altura h=34.64 -->
          <!-- Nivel 3 (arriba, y=32 a 66.6): 5 arriba-abajo (base arriba) y 4 abajo-arriba = 9 triángulos -->
          <!-- Vértices superiores (y=32): x = 80, 120, 160, 200, 240, 280 -->
          <!-- Vértices fila 2 (y=66.6): x = 100, 140, 180, 220, 260 -->
          <!-- Vértices fila 1 (y=101.3): x = 120, 160, 200, 240 -->
          <!-- Vértices base (y=136): x = 140, 180, 220 -->

          <!-- Extensiones punteadas -->
          <line x1="80" y1="32" x2="60" y2="5" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>
          <line x1="280" y1="32" x2="300" y2="5" stroke="#111" stroke-width="1.3" stroke-dasharray="5,4"/>

          <!-- Nivel 3 (9 paneles, claro) -->
          <polygon points="80,32 120,32 100,66.6" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>
          <polygon points="120,32 100,66.6 140,66.6" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
          <polygon points="120,32 160,32 140,66.6" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>
          <polygon points="160,32 140,66.6 180,66.6" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
          <polygon points="160,32 200,32 180,66.6" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>
          <polygon points="200,32 180,66.6 220,66.6" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
          <polygon points="200,32 240,32 220,66.6" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>
          <polygon points="240,32 220,66.6 260,66.6" fill="#f3f4f6" stroke="#111" stroke-width="1.1"/>
          <polygon points="240,32 280,32 260,66.6" fill="#e5e7eb" stroke="#111" stroke-width="1.1"/>

          <!-- Nivel 2 (7 paneles, oscuro) -->
          <polygon points="100,66.6 140,66.6 120,101.3" fill="#4b5563" stroke="#111" stroke-width="1.1"/>
          <polygon points="140,66.6 120,101.3 160,101.3" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
          <polygon points="140,66.6 180,66.6 160,101.3" fill="#4b5563" stroke="#111" stroke-width="1.1"/>
          <polygon points="180,66.6 160,101.3 200,101.3" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
          <polygon points="180,66.6 220,66.6 200,101.3" fill="#4b5563" stroke="#111" stroke-width="1.1"/>
          <polygon points="220,66.6 200,101.3 240,101.3" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
          <polygon points="220,66.6 260,66.6 240,101.3" fill="#4b5563" stroke="#111" stroke-width="1.1"/>

          <!-- Nivel 1 (5 paneles, medio) -->
          <polygon points="120,101.3 160,101.3 140,136" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
          <polygon points="160,101.3 140,136 180,136" fill="#d1d5db" stroke="#111" stroke-width="1.1"/>
          <polygon points="160,101.3 200,101.3 180,136" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
          <polygon points="200,101.3 180,136 220,136" fill="#d1d5db" stroke="#111" stroke-width="1.1"/>
          <polygon points="200,101.3 240,101.3 220,136" fill="#9ca3af" stroke="#111" stroke-width="1.1"/>
        </svg>
      </div>

      <p>El $1.^{\\text{er}}$ nivel —el de la parte inferior de la vidriera— consta de $5$ paneles triangulares. En el $2.^\\circ$ nivel hay $7$ paneles triangulares y en el $3.^{\\text{er}}$ nivel hay $9$ paneles triangulares. Cada nivel adicional tiene $2$ paneles triangulares más que el nivel que está debajo de él.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el número de paneles triangulares que habrá en el $12.^\\circ$ nivel.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) <strong>Muestre que</strong> el número total de paneles triangulares, $S_n$, que hay en los primeros $n$ niveles viene dado por:
          $$S_n = n^2 + 4n.$$
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior</strong>, <strong>halle</strong> el número total de paneles que habrá en una vidriera de $18$ niveles.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Maegan tiene $1000$ paneles triangulares para construir la vidriera y no quiere dejar incompleto ningún nivel.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el número máximo de niveles <strong>completos</strong> que podrá hacer Maegan.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El área de cada panel triangular es igual a $1.84\\text{ m}^2$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el área <strong>total</strong> que tendrá la vidriera si se construye con ese número máximo de niveles completos. Exprese el área que ha hallado redondeando al $\\text{m}^2$ más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
