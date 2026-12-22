import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Correlación lineal y modelo exponencial de masa",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ1-05</span>
      </div>

      <p><strong>${i}.</strong> La masa $M$ de una sustancia en desintegración se mide a intervalos de un minuto. Se representan los puntos $(t, \\ln M)$ para $0 \\le t \\le 10$, donde $t$ está medido en minutos. Se traza la recta de mejor ajuste, tal como se muestra en el siguiente diagrama.</p>

      <div class="figura">
        <svg width="420" height="220" viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrowAxis" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 0 1 L 8 5 L 0 9" fill="none" stroke="#111" stroke-width="1.4"/>
            </marker>
          </defs>
          <!-- Eje horizontal t -->
          <line x1="45" y1="185" x2="395" y2="185" stroke="#111" stroke-width="1.2" marker-end="url(#arrowAxis)"/>
          <text x="392" y="202" font-family="Georgia, serif" font-style="italic" font-size="13">t</text>
          <!-- Eje vertical ln M con quiebre -->
          <line x1="65" y1="185" x2="65" y2="174" stroke="#111" stroke-width="1.2"/>
          <polyline points="65,174 60,170 70,164 65,160" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="65" y1="160" x2="65" y2="18" stroke="#111" stroke-width="1.2" marker-end="url(#arrowAxis)"/>
          <text x="34" y="20" font-family="Georgia, serif" font-size="13">ln <tspan font-style="italic">M</tspan></text>
          <!-- Marcas eje y: 3.5 -> 148, 4 -> 104, 4.5 -> 60 -->
          <line x1="60" y1="148" x2="65" y2="148" stroke="#111" stroke-width="1.1"/>
          <text x="38" y="152" font-family="Georgia, serif" font-size="12">3.5</text>
          <line x1="60" y1="104" x2="65" y2="104" stroke="#111" stroke-width="1.1"/>
          <text x="48" y="108" font-family="Georgia, serif" font-size="12">4</text>
          <line x1="60" y1="60" x2="65" y2="60" stroke="#111" stroke-width="1.1"/>
          <text x="38" y="64" font-family="Georgia, serif" font-size="12">4.5</text>
          <!-- Marcas eje x: 0 -> 65, 2 -> 123, 4 -> 181, 6 -> 239, 8 -> 297, 10 -> 355 -->
          <text x="61" y="203" font-family="Georgia, serif" font-size="12">0</text>
          <line x1="123" y1="185" x2="123" y2="190" stroke="#111" stroke-width="1.1"/>
          <text x="119" y="203" font-family="Georgia, serif" font-size="12">2</text>
          <line x1="181" y1="185" x2="181" y2="190" stroke="#111" stroke-width="1.1"/>
          <text x="177" y="203" font-family="Georgia, serif" font-size="12">4</text>
          <line x1="239" y1="185" x2="239" y2="190" stroke="#111" stroke-width="1.1"/>
          <text x="235" y="203" font-family="Georgia, serif" font-size="12">6</text>
          <line x1="297" y1="185" x2="297" y2="190" stroke="#111" stroke-width="1.1"/>
          <text x="293" y="203" font-family="Georgia, serif" font-size="12">8</text>
          <line x1="355" y1="185" x2="355" y2="190" stroke="#111" stroke-width="1.1"/>
          <text x="348" y="203" font-family="Georgia, serif" font-size="12">10</text>
          <!-- Recta de mejor ajuste: t=0 -> 4.67 (y=45), t=10 -> 3.47 (y=151) -->
          <line x1="65" y1="45" x2="355" y2="151" stroke="#111" stroke-width="1.2"/>
          <!-- Puntos de datos aproximados -->
          <circle cx="65" cy="44" r="2.1" fill="#111"/>
          <circle cx="94" cy="54" r="2.1" fill="#111"/>
          <circle cx="123" cy="67" r="2.1" fill="#111"/>
          <circle cx="152" cy="76" r="2.1" fill="#111"/>
          <circle cx="181" cy="89" r="2.1" fill="#111"/>
          <circle cx="210" cy="97" r="2.1" fill="#111"/>
          <circle cx="239" cy="110" r="2.1" fill="#111"/>
          <circle cx="268" cy="118" r="2.1" fill="#111"/>
          <circle cx="297" cy="131" r="2.1" fill="#111"/>
          <circle cx="326" cy="139" r="2.1" fill="#111"/>
          <circle cx="355" cy="150" r="2.1" fill="#111"/>
        </svg>
      </div>

      <p>El coeficiente de correlación para este modelo lineal es $r = -0.998$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Indique</strong> dos palabras que describan la correlación lineal entre $\\ln M$ y $t$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(b) La ecuación de la recta de mejor ajuste es $\\ln M = -0.12t + 4.67$. Sabiendo que $M = a \\times b^t$, <strong>halle</strong> el valor de $b$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
