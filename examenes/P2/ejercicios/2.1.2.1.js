import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.2. Dominio y rango (recorrido)",
    titulo: "Dominio, recorrido y traslación horizontal de gráfica",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> 
        La siguiente figura muestra la gráfica de una función $y = f(x)$, para $-6 \\le x \\le -2$. Los puntos $(-6, 6)$ y $(-2, 6)$ pertenecen a la gráfica de $f$. Hay un punto mínimo en $(-4, 0)$.
      </p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Escriba</strong> el recorrido de $f$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="figura-box">
        <svg width="430" height="270" viewBox="0 0 430 270" xmlns="http://www.w3.org/2000/svg">
          <!-- Grid: x from -13 to 5 (18 units -> 20px/unit, x=0 at 290), y from -7 to 7 (14 units -> 17px/unit, y=0 at 135) -->
          <g stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="2,2">
            <!-- Vertical lines -->
            <line x1="30" y1="16" x2="30" y2="254" />
            <line x1="50" y1="16" x2="50" y2="254" />
            <line x1="70" y1="16" x2="70" y2="254" />
            <line x1="90" y1="16" x2="90" y2="254" />
            <line x1="110" y1="16" x2="110" y2="254" />
            <line x1="130" y1="16" x2="130" y2="254" />
            <line x1="150" y1="16" x2="150" y2="254" />
            <line x1="170" y1="16" x2="170" y2="254" />
            <line x1="190" y1="16" x2="190" y2="254" />
            <line x1="210" y1="16" x2="210" y2="254" />
            <line x1="230" y1="16" x2="230" y2="254" />
            <line x1="250" y1="16" x2="250" y2="254" />
            <line x1="270" y1="16" x2="270" y2="254" />
            <line x1="310" y1="16" x2="310" y2="254" />
            <line x1="330" y1="16" x2="330" y2="254" />
            <line x1="350" y1="16" x2="350" y2="254" />
            <line x1="370" y1="16" x2="370" y2="254" />
            <line x1="390" y1="16" x2="390" y2="254" />
            <!-- Horizontal lines -->
            <line x1="30" y1="16" x2="390" y2="16" />
            <line x1="30" y1="33" x2="390" y2="33" />
            <line x1="30" y1="50" x2="390" y2="50" />
            <line x1="30" y1="67" x2="390" y2="67" />
            <line x1="30" y1="84" x2="390" y2="84" />
            <line x1="30" y1="101" x2="390" y2="101" />
            <line x1="30" y1="118" x2="390" y2="118" />
            <line x1="30" y1="152" x2="390" y2="152" />
            <line x1="30" y1="169" x2="390" y2="169" />
            <line x1="30" y1="186" x2="390" y2="186" />
            <line x1="30" y1="203" x2="390" y2="203" />
            <line x1="30" y1="220" x2="390" y2="220" />
            <line x1="30" y1="237" x2="390" y2="237" />
            <line x1="30" y1="254" x2="390" y2="254" />
          </g>
          <!-- Axes -->
          <line x1="25" y1="135" x2="405" y2="135" stroke="#111" stroke-width="1.4" />
          <polyline points="399,130 406,135 399,140" fill="none" stroke="#111" stroke-width="1.4" />
          <line x1="290" y1="256" x2="290" y2="10" stroke="#111" stroke-width="1.4" />
          <polyline points="285,17 290,10 295,17" fill="none" stroke="#111" stroke-width="1.4" />
          <!-- Axis labels -->
          <text x="410" y="140" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">x</text>
          <text x="276" y="16" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">y</text>
          <!-- X ticks -->
          <text x="41" y="152" font-family="Georgia, serif" font-size="11" fill="#111">−12</text>
          <text x="81" y="152" font-family="Georgia, serif" font-size="11" fill="#111">−10</text>
          <text x="123" y="152" font-family="Georgia, serif" font-size="11" fill="#111">−8</text>
          <text x="163" y="152" font-family="Georgia, serif" font-size="11" fill="#111">−6</text>
          <text x="203" y="152" font-family="Georgia, serif" font-size="11" fill="#111">−4</text>
          <text x="243" y="152" font-family="Georgia, serif" font-size="11" fill="#111">−2</text>
          <text x="280" y="148" font-family="Georgia, serif" font-size="11" fill="#111">0</text>
          <text x="326" y="152" font-family="Georgia, serif" font-size="11" fill="#111">2</text>
          <text x="366" y="152" font-family="Georgia, serif" font-size="11" fill="#111">4</text>
          <!-- Y ticks -->
          <text x="275" y="37" font-family="Georgia, serif" font-size="11" fill="#111">6</text>
          <text x="275" y="71" font-family="Georgia, serif" font-size="11" fill="#111">4</text>
          <text x="275" y="105" font-family="Georgia, serif" font-size="11" fill="#111">2</text>
          <text x="271" y="173" font-family="Georgia, serif" font-size="11" fill="#111">−2</text>
          <text x="271" y="207" font-family="Georgia, serif" font-size="11" fill="#111">−4</text>
          <text x="271" y="241" font-family="Georgia, serif" font-size="11" fill="#111">−6</text>
          <!-- Graph of f: (-6,6) -> (170,33), (-4,0) -> (210,135), (-2,6) -> (250,33) -->
          <polyline points="170,33 210,135 250,33" fill="none" stroke="#111" stroke-width="2" />
        </svg>
      </div>
      <p>Sea $g(x) = f(x - 5)$.</p>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;En la cuadrícula anterior, <strong>dibuje aproximadamente</strong> la gráfica de $g$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;<strong>Escriba</strong> el dominio de $g$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="26"></tlacuache-renglon>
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
