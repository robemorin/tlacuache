import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Sucesión aritmética, notación científica y costos",
    tipo: 1,
    puntos: 19,
    traza: "2022MAYAISL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Eddie decide construir un camino a través de su césped rectangular utilizando pares de baldosas.</p>
      <p>Cada baldosa mide $10\\text{ cm}$ de ancho y $20\\text{ cm}$ de largo. Los siguientes diagramas muestran el camino después de que Eddie ha colocado un par y tres pares de baldosas. Este patrón continúa hasta que Eddie llega al otro lado de su césped. Cuando se colocan $n$ pares de baldosas, el camino tiene un ancho de $w_n$ centímetros y una longitud de $l_n$ centímetros.</p>
      <p>Los siguientes diagramas muestran este patrón para un par de baldosas y para tres pares de baldosas, donde el espacio blanco alrededor de cada diagrama representa el césped de Eddie.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">diagrama no dibujado a escala</div>
        <svg width="560" height="260" viewBox="0 0 560 260" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow-start" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 8 1 L 2 5 L 8 9 z" fill="#111"/>
            </marker>
            <marker id="arrow-end" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 2 1 L 8 5 L 2 9 z" fill="#111"/>
            </marker>
          </defs>

          <!-- Línea divisoria punteada -->
          <line x1="230" y1="15" x2="230" y2="250" stroke="#475569" stroke-width="1.2" stroke-dasharray="5,5"/>

          <!-- Izquierda: n = 1 -->
          <text x="120" y="25" font-family="Georgia, serif" font-size="14" font-style="italic" text-anchor="middle">n = 1</text>
          <!-- Baldosa horizontal (20x10 -> 70x35) -->
          <rect x="70" y="45" width="70" height="35" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <!-- Baldosa vertical (10x20 -> 35x70) -->
          <rect x="70" y="80" width="35" height="70" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>

          <!-- Etiqueta baldosa -->
          <text x="20" y="67" font-family="Arial, sans-serif" font-size="12">baldosa</text>
          <line x1="65" y1="63" x2="82" y2="63" stroke="#111" stroke-width="1"/>

          <!-- Cota l1 = 30 -->
          <line x1="152" y1="45" x2="152" y2="150" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <text x="160" y="102" font-family="Georgia, serif" font-size="13" font-style="italic">l₁ = 30</text>

          <!-- Cota w1 = 20 -->
          <line x1="70" y1="164" x2="140" y2="164" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <text x="105" y="182" font-family="Georgia, serif" font-size="13" font-style="italic" text-anchor="middle">w₁ = 20</text>

          <!-- Derecha: n = 3 -->
          <text x="380" y="25" font-family="Georgia, serif" font-size="14" font-style="italic" text-anchor="middle">n = 3</text>
          <!-- Par 1 -->
          <rect x="295" y="45" width="70" height="35" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <rect x="295" y="80" width="35" height="70" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <!-- Par 2 -->
          <rect x="330" y="80" width="70" height="35" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <rect x="330" y="115" width="35" height="70" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <!-- Par 3 -->
          <rect x="365" y="115" width="70" height="35" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>
          <rect x="365" y="150" width="35" height="70" fill="#cbd5e1" stroke="#111" stroke-width="1.3"/>

          <!-- Etiqueta baldosa derecha -->
          <text x="260" y="175" font-family="Arial, sans-serif" font-size="12">baldosa</text>
          <line x1="305" y1="171" x2="342" y2="171" stroke="#111" stroke-width="1"/>

          <!-- Cota l3 = 50 -->
          <line x1="450" y1="45" x2="450" y2="220" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <text x="458" y="136" font-family="Georgia, serif" font-size="13" font-style="italic">l₃ = 50</text>

          <!-- Cota w3 = 40 -->
          <line x1="295" y1="234" x2="435" y2="234" stroke="#111" stroke-width="1" marker-start="url(#arrow-start)" marker-end="url(#arrow-end)"/>
          <text x="365" y="252" font-family="Georgia, serif" font-size="13" font-style="italic" text-anchor="middle">w₃ = 40</text>
        </svg>
      </div>

      <p>La siguiente tabla muestra los valores de $w_n$ y $l_n$ para los tres primeros valores de $n$.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>Número de pares<br>de baldosas, $n$</th>
            <th>Ancho del césped cruzado<br>por el camino, $w_n$ (cm)</th>
            <th>Longitud del césped cruzado<br>por el camino, $l_n$ (cm)</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$1$</td><td>$20$</td><td>$30$</td></tr>
          <tr><td>$2$</td><td>$a$</td><td>$b$</td></tr>
          <tr><td>$3$</td><td>$40$</td><td>$50$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de
          <div class="subapartado">(i) $a$.</div>
          <div class="subapartado">(ii) $b$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> una expresión en función de $n$ para
          <div class="subapartado">(i) $w_n$.</div>
          <div class="subapartado">(ii) $l_n$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El césped de Eddie tiene una longitud de $740\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c)
          <div class="subapartado">(i) <strong>Muestre que</strong> Eddie necesita $144$ baldosas.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el valor de $w_n$ para este camino.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el área total de las baldosas en el camino de Eddie. Dé su respuesta en la forma $a \\times 10^k$, donde $1 \\le a &lt; 10$ y $k$ es un número entero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Las baldosas cuestan $\\$24.50$ por metro cuadrado y se venden en paquetes de cinco baldosas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el costo de un solo paquete de cinco baldosas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Para prever posibles roturas, Eddie quiere tener al menos un $8\\%$ más de baldosas de las que necesita.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el número mínimo de paquetes de baldosas que Eddie deberá pedir.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Hay un costo fijo de envío de $\\$35$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Halle</strong> el costo total del pedido de Eddie.</div>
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
