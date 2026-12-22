import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.2. Problemas de optimización en contexto",
    titulo: "Optimización del área superficial y costo de un ortoedro",
    tipo: 1,
    puntos: 16,
    traza: "2016MAYMSL01-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ2-09</span>
      </div>

      <p><strong>${i}.</strong> Fred fabrica un contenedor metálico abierto en forma de ortoedro, como se muestra en la siguiente figura.</p>

      <div class="figura-centrada">
        <svg width="310" height="175" viewBox="0 0 310 175" aria-label="Contenedor en forma de ortoedro">
          <!-- Cara frontal: (80, 45) a (270, 145) -> ancho 190 (y), alto 100 (x) -->
          <!-- Profundidad hacia arriba-izquierda: dx=-45, dy=-30 -->
          <!-- Caras laterales visibles sombreadas -->
          <polygon points="35,15 80,45 80,145 35,115" fill="#d1d5db" stroke="#111" stroke-width="1.2"/>
          <polygon points="80,45 270,45 270,145 80,145" fill="#e5e7eb" stroke="#111" stroke-width="1.2"/>
          <!-- Borde superior abierto -->
          <polygon points="35,15 225,15 270,45 80,45" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Aristas ocultas -->
          <line x1="225" y1="15" x2="225" y2="115" stroke="#111" stroke-width="1" stroke-dasharray="5,4"/>
          <line x1="35" y1="115" x2="225" y2="115" stroke="#111" stroke-width="1" stroke-dasharray="5,4"/>
          <line x1="225" y1="115" x2="270" y2="145" stroke="#111" stroke-width="1" stroke-dasharray="5,4"/>
          <!-- Etiquetas -->
          <text x="20" y="70" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <text x="48" y="138" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>
          <text x="172" y="164" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>
        </svg>
      </div>

      <p>El contenedor tiene altura $x\\text{ m}$, anchura $x\\text{ m}$ y longitud $y\\text{ m}$. El volumen es $36\\text{ m}^3$.</p>
      <p>Sea $A(x)$ el área de la superficie exterior del contenedor.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Muestre que</strong> $A(x) = \\dfrac{108}{x} + 2x^2$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $A'(x)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) Sabiendo que el área de la superficie exterior es mínima, <strong>halle</strong> la altura del contenedor.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) Fred pinta el exterior del contenedor. Una lata de pintura cubre una superficie de $10\\text{ m}^2$ y cuesta $\\$20$. <strong>Halle</strong> el coste total de las latas necesarias para pintar el contenedor.</div>
        <div class="inciso-puntos">[5]</div>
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
