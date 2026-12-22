import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Recorrido, evaluación y gráfica de función inversa",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVMSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> La siguiente figura muestra el gráfico de una función $f$, cuyo dominio es $-2 \\le x \\le 4$.</p>
      <div class="figura-box">
        <svg width="390" height="340" viewBox="0 0 390 340" xmlns="http://www.w3.org/2000/svg">
          <!-- Grid: x from -5 to 9 (14 units -> 24px/unit, x=0 at 145), y from -8 to 8 (16 units -> 19px/unit, y=0 at 170) -->
          <g stroke="#cbd5e1" stroke-width="0.9" stroke-dasharray="2,2">
            <!-- Vertical lines -->
            <line x1="25" y1="18" x2="25" y2="322" />
            <line x1="49" y1="18" x2="49" y2="322" />
            <line x1="73" y1="18" x2="73" y2="322" />
            <line x1="97" y1="18" x2="97" y2="322" />
            <line x1="121" y1="18" x2="121" y2="322" />
            <line x1="169" y1="18" x2="169" y2="322" />
            <line x1="193" y1="18" x2="193" y2="322" />
            <line x1="217" y1="18" x2="217" y2="322" />
            <line x1="241" y1="18" x2="241" y2="322" />
            <line x1="265" y1="18" x2="265" y2="322" />
            <line x1="289" y1="18" x2="289" y2="322" />
            <line x1="313" y1="18" x2="313" y2="322" />
            <line x1="337" y1="18" x2="337" y2="322" />
            <line x1="361" y1="18" x2="361" y2="322" />
            <!-- Horizontal lines -->
            <line x1="25" y1="18" x2="361" y2="18" />
            <line x1="25" y1="37" x2="361" y2="37" />
            <line x1="25" y1="56" x2="361" y2="56" />
            <line x1="25" y1="75" x2="361" y2="75" />
            <line x1="25" y1="94" x2="361" y2="94" />
            <line x1="25" y1="113" x2="361" y2="113" />
            <line x1="25" y1="132" x2="361" y2="132" />
            <line x1="25" y1="151" x2="361" y2="151" />
            <line x1="25" y1="189" x2="361" y2="189" />
            <line x1="25" y1="208" x2="361" y2="208" />
            <line x1="25" y1="227" x2="361" y2="227" />
            <line x1="25" y1="246" x2="361" y2="246" />
            <line x1="25" y1="265" x2="361" y2="265" />
            <line x1="25" y1="284" x2="361" y2="284" />
            <line x1="25" y1="303" x2="361" y2="303" />
            <line x1="25" y1="322" x2="361" y2="322" />
          </g>
          <!-- Axes -->
          <line x1="20" y1="170" x2="374" y2="170" stroke="#111" stroke-width="1.3" />
          <polyline points="368,166 375,170 368,174" fill="none" stroke="#111" stroke-width="1.3" />
          <line x1="145" y1="325" x2="145" y2="12" stroke="#111" stroke-width="1.3" />
          <polyline points="141,18 145,11 149,18" fill="none" stroke="#111" stroke-width="1.3" />
          <!-- Axis labels -->
          <text x="378" y="174" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">x</text>
          <text x="132" y="15" font-family="Georgia, serif" font-style="italic" font-size="12" fill="#111">y</text>
          <!-- X ticks -->
          <text x="18" y="184" font-family="Georgia, serif" font-size="10" fill="#111">−5</text>
          <text x="42" y="184" font-family="Georgia, serif" font-size="10" fill="#111">−4</text>
          <text x="66" y="184" font-family="Georgia, serif" font-size="10" fill="#111">−3</text>
          <text x="90" y="184" font-family="Georgia, serif" font-size="10" fill="#111">−2</text>
          <text x="114" y="184" font-family="Georgia, serif" font-size="10" fill="#111">−1</text>
          <text x="136" y="182" font-family="Georgia, serif" font-size="10" fill="#111">0</text>
          <text x="166" y="184" font-family="Georgia, serif" font-size="10" fill="#111">1</text>
          <text x="190" y="184" font-family="Georgia, serif" font-size="10" fill="#111">2</text>
          <text x="214" y="184" font-family="Georgia, serif" font-size="10" fill="#111">3</text>
          <text x="238" y="184" font-family="Georgia, serif" font-size="10" fill="#111">4</text>
          <text x="262" y="184" font-family="Georgia, serif" font-size="10" fill="#111">5</text>
          <text x="286" y="184" font-family="Georgia, serif" font-size="10" fill="#111">6</text>
          <text x="310" y="184" font-family="Georgia, serif" font-size="10" fill="#111">7</text>
          <text x="334" y="184" font-family="Georgia, serif" font-size="10" fill="#111">8</text>
          <text x="358" y="184" font-family="Georgia, serif" font-size="10" fill="#111">9</text>
          <!-- Y ticks -->
          <text x="133" y="22" font-family="Georgia, serif" font-size="10" fill="#111">8</text>
          <text x="133" y="41" font-family="Georgia, serif" font-size="10" fill="#111">7</text>
          <text x="133" y="60" font-family="Georgia, serif" font-size="10" fill="#111">6</text>
          <text x="133" y="79" font-family="Georgia, serif" font-size="10" fill="#111">5</text>
          <text x="133" y="98" font-family="Georgia, serif" font-size="10" fill="#111">4</text>
          <text x="133" y="117" font-family="Georgia, serif" font-size="10" fill="#111">3</text>
          <text x="133" y="136" font-family="Georgia, serif" font-size="10" fill="#111">2</text>
          <text x="133" y="155" font-family="Georgia, serif" font-size="10" fill="#111">1</text>
          <text x="128" y="193" font-family="Georgia, serif" font-size="10" fill="#111">−1</text>
          <text x="128" y="212" font-family="Georgia, serif" font-size="10" fill="#111">−2</text>
          <text x="128" y="231" font-family="Georgia, serif" font-size="10" fill="#111">−3</text>
          <text x="128" y="250" font-family="Georgia, serif" font-size="10" fill="#111">−4</text>
          <text x="128" y="269" font-family="Georgia, serif" font-size="10" fill="#111">−5</text>
          <text x="128" y="288" font-family="Georgia, serif" font-size="10" fill="#111">−6</text>
          <text x="128" y="307" font-family="Georgia, serif" font-size="10" fill="#111">−7</text>
          <text x="128" y="326" font-family="Georgia, serif" font-size="10" fill="#111">−8</text>
          <!-- Curve f: (-2,0)->(97,170), (0,2)->(145,132), (2,3)->(193,113), (4,7)->(241,37) -->
          <path d="M 97 170 C 109 146, 125 138, 145 132 C 165 126, 178 122, 193 113 C 216 98, 232 72, 241 37" fill="none" stroke="#111" stroke-width="2" />
        </svg>
      </div>
      <p>Los puntos $(-2, 0)$ y $(4, 7)$ pertenecen al gráfico de $f$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Escriba</strong> el recorrido de $f$.</div>
        <div class="inciso-puntos">[1]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Escriba</strong></div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(i) &nbsp;$f(2)$;</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;$f^{-1}(2)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;En la cuadrícula anterior, <strong>dibuje aproximadamente</strong> el gráfico de $f^{-1}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="continuacion-label">(Continuación pregunta 3)</div>
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
