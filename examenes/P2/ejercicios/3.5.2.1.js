import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.5. Geometría del círculo",
    seccion: "3.5.2. Área de sectores circulares",
    titulo: "Arcos, sectores y modelo sinusoidal en esfera de reloj",
    tipo: 1,
    puntos: 17,
    traza: "2021MAYAISL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra la esfera circular de un reloj con centro $\\text{O}$. La manecilla de los minutos del reloj tiene una longitud de $10\\text{ cm}$. La manecilla de las horas tiene una longitud de $6\\text{ cm}$.</p>
      <p>A las 4:00 pm, el extremo de la manecilla de los minutos está en el punto $\\text{A}$ y el extremo de la manecilla de las horas está en el punto $\\text{B}$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está dibujado a escala</div>
        <svg width="260" height="220" viewBox="0 0 260 220" aria-label="Reloj a las 4:00 pm">
          <!-- Marco base del reloj -->
          <path d="M 35 198 L 225 198 L 225 210 L 35 210 Z" fill="#64748b" stroke="#334155" stroke-width="1"/>
          <path d="M 45 198 Q 65 182 70 155 A 78 78 0 1 1 190 155 Q 195 182 215 198 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <!-- Esfera blanca -->
          <circle cx="130" cy="105" r="70" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
          <!-- Números -->
          <g font-family="Georgia, serif" font-size="11" fill="#334155" text-anchor="middle" dominant-baseline="central">
            <text x="130" y="45">12</text>
            <text x="160" y="53">1</text>
            <text x="182" y="75">2</text>
            <text x="190" y="105">3</text>
            <text x="182" y="135">4</text>
            <text x="160" y="157">5</text>
            <text x="130" y="165">6</text>
            <text x="100" y="157">7</text>
            <text x="78" y="135">8</text>
            <text x="70" y="105">9</text>
            <text x="78" y="75">10</text>
            <text x="100" y="53">11</text>
          </g>
          <!-- Manecilla de minutos OA -->
          <line x1="130" y1="105" x2="130" y2="38" stroke="#111" stroke-width="2.2"/>
          <polygon points="130,35 126,43 134,43" fill="#111"/>
          <!-- Manecilla de horas OB (a las 4: 120° desde 12 => +30° bajo horizontal derecha) -->
          <line x1="130" y1="105" x2="165" y2="125" stroke="#111" stroke-width="2.6"/>
          <polygon points="168,127 160,126 164,120" fill="#111"/>
          <!-- Centro O -->
          <circle cx="130" cy="105" r="3.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="130" y="30" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle">A</text>
          <text x="174" y="134" font-family="Georgia, serif" font-size="12" font-weight="bold">B</text>
          <text x="118" y="114" font-family="Georgia, serif" font-size="12" font-weight="bold">O</text>
          <text x="122" y="74" font-family="Georgia, serif" font-size="11" text-anchor="end">10 cm</text>
          <text x="142" y="128" font-family="Georgia, serif" font-size="11" transform="rotate(30 142 128)">6 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Halle</strong> la medida del ángulo $\\text{A}\\widehat{\\text{O}}\\text{B}$ en grados.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Halle</strong> la distancia entre los puntos $\\text{A}$ y $\\text{B}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Entre las 4:00 pm y las 4:13 pm, el extremo de la manecilla de los minutos gira un ángulo $\\theta$, desde el punto $\\text{A}$ hasta el punto $\\text{C}$. Esto se ilustra en el diagrama.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está dibujado a escala</div>
        <svg width="260" height="220" viewBox="0 0 260 220" aria-label="Reloj sector AOC">
          <!-- Marco base del reloj -->
          <path d="M 35 198 L 225 198 L 225 210 L 35 210 Z" fill="#64748b" stroke="#334155" stroke-width="1"/>
          <path d="M 45 198 Q 65 182 70 155 A 78 78 0 1 1 190 155 Q 195 182 215 198 Z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>
          <!-- Esfera blanca -->
          <circle cx="130" cy="105" r="70" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
          <!-- Sector sombreado AOC (78° desde 12 => x=130+70*sin(78°)=198.5, y=105-70*cos(78°)=90.4) -->
          <path d="M 130 105 L 130 35 A 70 70 0 0 1 198.5 90.4 Z" fill="#cbd5e1" stroke="none"/>
          <!-- Números -->
          <g font-family="Georgia, serif" font-size="11" fill="#334155" text-anchor="middle" dominant-baseline="central">
            <text x="130" y="45">12</text>
            <text x="160" y="53">1</text>
            <text x="182" y="75">2</text>
            <text x="190" y="105">3</text>
            <text x="182" y="135">4</text>
            <text x="160" y="157">5</text>
            <text x="130" y="165">6</text>
            <text x="100" y="157">7</text>
            <text x="78" y="135">8</text>
            <text x="70" y="105">9</text>
            <text x="78" y="75">10</text>
            <text x="100" y="53">11</text>
          </g>
          <!-- Línea punteada OA -->
          <line x1="130" y1="105" x2="130" y2="35" stroke="#111" stroke-width="1.2" stroke-dasharray="4,3"/>
          <!-- Manecilla OC -->
          <line x1="130" y1="105" x2="196" y2="91" stroke="#111" stroke-width="2.2"/>
          <polygon points="198.5,90.4 190,89 192,95" fill="#111"/>
          <!-- Arco ángulo theta -->
          <path d="M 130 85 A 20 20 0 0 1 149.5 100.8" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Centro O -->
          <circle cx="130" cy="105" r="3.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="130" y="30" font-family="Georgia, serif" font-size="12" font-weight="bold" text-anchor="middle">A</text>
          <text x="205" y="92" font-family="Georgia, serif" font-size="12" font-weight="bold">C</text>
          <text x="118" y="114" font-family="Georgia, serif" font-size="12" font-weight="bold">O</text>
          <text x="142" y="94" font-family="Georgia, serif" font-size="12" font-style="italic">θ</text>
          <text x="165" y="110" font-family="Georgia, serif" font-size="11" transform="rotate(-12 165 110)">10 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Halle</strong> la medida del ángulo $\\theta$ en grados.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Calcule</strong> la longitud del arco $\\text{AC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Calcule</strong> el área del sector sombreado, $\\text{AOC}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En el siguiente diagrama se ilustra un <strong>segundo</strong> reloj. La esfera del reloj tiene un radio de $10\\text{ cm}$, y tanto la manecilla de los minutos como la de las horas tienen una longitud de $10\\text{ cm}$. La hora mostrada es las 6:00 am. La parte inferior de la esfera del reloj está situada a $3\\text{ cm}$ por encima de una estantería horizontal.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está dibujado a escala</div>
        <svg width="300" height="210" viewBox="0 0 300 210" aria-label="Segundo reloj sobre una estantería a las 6:00 am">
          <!-- Caja del reloj -->
          <rect x="75" y="15" width="150" height="175" rx="22" ry="22" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2"/>
          <!-- Esfera blanca -->
          <circle cx="150" cy="95" r="68" fill="#ffffff" stroke="#111" stroke-width="1.5"/>
          <!-- Números -->
          <g font-family="Georgia, serif" font-size="11" fill="#334155" text-anchor="middle" dominant-baseline="central">
            <text x="150" y="37">12</text>
            <text x="179" y="45">1</text>
            <text x="200" y="66">2</text>
            <text x="208" y="95">3</text>
            <text x="200" y="124">4</text>
            <text x="179" y="145">5</text>
            <text x="150" y="153">6</text>
            <text x="121" y="145">7</text>
            <text x="100" y="124">8</text>
            <text x="92" y="95">9</text>
            <text x="100" y="66">10</text>
            <text x="121" y="45">11</text>
          </g>
          <!-- Manecillas 6:00 am -->
          <line x1="150" y1="95" x2="150" y2="27" stroke="#111" stroke-width="2.2"/>
          <line x1="150" y1="95" x2="150" y2="163" stroke="#111" stroke-width="2.2"/>
          <circle cx="150" cy="95" r="3.5" fill="#111"/>
          <!-- Etiquetas manecillas -->
          <text x="155" y="62" font-family="Georgia, serif" font-size="10">manecilla</text>
          <text x="155" y="74" font-family="Georgia, serif" font-size="10">de minutos</text>
          <text x="144" y="122" font-family="Georgia, serif" font-size="10" text-anchor="end">manecilla</text>
          <text x="144" y="134" font-family="Georgia, serif" font-size="10" text-anchor="end">de horas</text>
          <!-- Estantería -->
          <line x1="15" y1="190" x2="285" y2="190" stroke="#111" stroke-width="3"/>
          <text x="20" y="184" font-family="Georgia, serif" font-size="11">Estantería</text>
          <!-- Cota 3 cm -->
          <line x1="150" y1="165" x2="150" y2="188" stroke="#111" stroke-width="1"/>
          <polygon points="150,164 147,169 153,169" fill="#111"/>
          <polygon points="150,189 147,184 153,184" fill="#111"/>
          <text x="156" y="180" font-family="Georgia, serif" font-size="11">3 cm</text>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Escriba</strong> la altura del extremo de la manecilla de los minutos sobre la estantería a las 6:00 am.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La altura, $h$ centímetros, del extremo de la manecilla de los minutos sobre la estantería se modela mediante la función</p>
      <p style="text-align:center;">$$h(\\theta) = 10\\cos\\theta + 13\\,, \\quad \\theta \\ge 0\\,,$$</p>
      <p>donde $\\theta$ es el ángulo girado por la manecilla de los minutos desde las 6:00 am.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) &nbsp; <strong>Halle</strong> el valor de $h$ cuando $\\theta = 160^\\circ$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La altura, $g$ centímetros, del extremo de la <strong>manecilla de las horas</strong> sobre la estantería se modela mediante la función</p>
      <p style="text-align:center;">$$g(\\theta) = -10\\cos\\left(\\frac{\\theta}{12}\\right) + 13\\,, \\quad \\theta \\ge 0\\,,$$</p>
      <p>donde $\\theta$ es el ángulo en grados girado por la manecilla de los minutos desde las 6:00 am.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) &nbsp; <strong>Escriba</strong> la amplitud de $g(\\theta)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Los extremos de la manecilla de los minutos y de la manecilla de las horas coinciden cuando $\\theta = k$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; <strong>Halle</strong> el menor valor posible de $k$.</div>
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
