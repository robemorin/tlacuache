import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.3. Área bajo la curva",
    titulo: "Tangente a parábola y área entre curva y recta",
    tipo: 1,
    puntos: 17,
    traza: "2017MAYMSL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Sea $f(x) = x^2$. La siguiente figura muestra parte del gráfico de $f$.</p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="320" height="175" viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <!-- Origen en (180, 145). Parábola y = x^2: x de -100 a 90 -->
          <!-- Ejes -->
          <line x1="25" y1="145" x2="295" y2="145" stroke="#111" stroke-width="1.2"/>
          <polyline points="288,140 295,145 288,150" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="180" y1="168" x2="180" y2="15" stroke="#111" stroke-width="1.2"/>
          <polyline points="175,22 180,15 185,22" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Parábola: vértice (180, 145), en dx=±80 -> dy=-96 (y=49) -->
          <path d="M 85 25 Q 180 265 270 50" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Tangente L en A(100, 49) [dx=-80, dy=-96]: pendiente en SVG = 2*96/80 = 2.4 -> pasa por B(140, 145) -->
          <line x1="80" y1="1" x2="150" y2="169" stroke="#111" stroke-width="1.3"/>
          <!-- Puntos A, B, C -->
          <circle cx="100" cy="49" r="2.5" fill="#111"/>
          <circle cx="140" cy="145" r="2.5" fill="#111"/>
          <circle cx="100" cy="145" r="2.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="108" y="48">A(−<tspan font-style="italic">k</tspan>, <tspan font-style="italic">k</tspan>²)</text>
          <text x="131" y="160">B</text>
          <text x="68" y="160">C(−<tspan font-style="italic">k</tspan>, 0)</text>
          <text x="72" y="22" font-style="italic">L</text>
          <text x="255" y="65" font-style="italic">f</text>
          <text x="297" y="152" font-style="italic">x</text>
          <text x="168" y="20" font-style="italic">y</text>
        </svg>
      </div>
      <p>La recta $L$ es la tangente al gráfico de $f$ en el punto $\\text{A}(-k, k^2)$, y corta al eje $x$ en el punto $\\text{B}$. El punto $\\text{C}$ es $(-k, 0)$.</p>
      <div class="inciso">
        <div class="inciso-texto">
          (a)
          <div class="subincisos">
            <div>(i) <strong>Escriba</strong> $f'(x)$.</div>
            <div>(ii) <strong>Halle</strong> la pendiente de $L$.</div>
          </div>
        </div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Muestre que</strong> la coordenada $x$ de $\\text{B}$ es $-\\dfrac{k}{2}$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> el área del triángulo $\\text{ABC}$, dando su respuesta en función de $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <p>La región $R$ está delimitada por $L$, el gráfico de $f$ y el eje $x$. Esto se muestra en la siguiente figura.</p>
      <div class="figura-box">
        <svg width="320" height="175" viewBox="0 0 320 175" xmlns="http://www.w3.org/2000/svg" style="font-family: Georgia, serif; font-size: 12px;">
          <!-- Región sombreada R entre L (de A(100,49) a B(140,145)), eje x (de B(140,145) a O(180,145)) y parábola (de O(180,145) a A(100,49)) -->
          <path d="M 100 49 L 140 145 L 180 145 Q 140 145 100 49 Z" fill="#cbd5e1" stroke="none"/>
          <!-- Ejes -->
          <line x1="25" y1="145" x2="295" y2="145" stroke="#111" stroke-width="1.2"/>
          <polyline points="288,140 295,145 288,150" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="180" y1="168" x2="180" y2="15" stroke="#111" stroke-width="1.2"/>
          <polyline points="175,22 180,15 185,22" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Parábola -->
          <path d="M 85 25 Q 180 265 270 50" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Tangente L -->
          <line x1="80" y1="1" x2="150" y2="169" stroke="#111" stroke-width="1.3"/>
          <!-- Puntos -->
          <circle cx="100" cy="49" r="2.5" fill="#111"/>
          <circle cx="140" cy="145" r="2.5" fill="#111"/>
          <circle cx="100" cy="145" r="2.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="108" y="48">A(−<tspan font-style="italic">k</tspan>, <tspan font-style="italic">k</tspan>²)</text>
          <text x="131" y="160">B</text>
          <text x="68" y="160">C(−<tspan font-style="italic">k</tspan>, 0)</text>
          <text x="142" y="138" font-style="italic">R</text>
          <text x="72" y="22" font-style="italic">L</text>
          <text x="255" y="65" font-style="italic">f</text>
          <text x="297" y="152" font-style="italic">x</text>
          <text x="168" y="20" font-style="italic">y</text>
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) Sabiendo que el área del triángulo $\\text{ABC}$ es $p$ veces el área de $R$, <strong>halle</strong> el valor de $p$.</div>
        <div class="inciso-puntos">[7]</div>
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
