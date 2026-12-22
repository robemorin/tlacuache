import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de turbina eólica y probabilidad",
    tipo: 1,
    puntos: 20,
    traza: "2021NOVAISL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una turbina eólica se ha diseñado de modo que genere energía eléctrica con la rotación de las palas. La turbina está instalada en un terreno horizontal y está compuesta por una torre vertical y tres palas.</p>
      <p>El punto $\\text{A}$ se encuentra en la base de la torre y justo debajo del punto $\\text{B}$, que está en la parte superior de la torre. La altura de la torre ($\\text{AB}$) es igual a $90\\text{ m}$. Las palas de la turbina coinciden en $\\text{B}$ y cada una de ellas tiene una longitud de $40\\text{ m}$. Toda esta información se representa en la siguiente figura.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">la figura no está dibujada a escala</div>
        <svg width="320" height="240" viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Suelo -->
          <line x1="65" y1="215" x2="255" y2="215" stroke="#111" stroke-width="1.4"/>
          <text x="72" y="210" font-family="Arial, sans-serif" font-size="12" fill="#111">suelo</text>
          <!-- Torre -->
          <polygon points="154,215 166,215 163,80 157,80" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Palas (3 palas de longitud 72 px desde B=(160,80)) -->
          <!-- Pala izquierda -->
          <path d="M 160,77 C 135,75 100,74 82,78 C 95,84 128,87 160,83 Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <!-- Pala superior derecha -->
          <path d="M 162,78 C 175,52 192,28 206,16 C 204,32 186,58 164,82 Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <!-- Pala inferior derecha (extremo C) -->
          <path d="M 163,82 C 178,104 196,128 202,148 C 190,136 174,110 160,84 Z" fill="#fff" stroke="#111" stroke-width="1.2"/>
          <!-- Centro B -->
          <circle cx="160" cy="80" r="6" fill="#fff" stroke="#111" stroke-width="1.3"/>
          <circle cx="160" cy="80" r="2.2" fill="#111"/>
          <!-- Punto A y Punto C -->
          <circle cx="160" cy="215" r="2.5" fill="#111"/>
          <circle cx="202" cy="148" r="2.5" fill="#111"/>
          <!-- Etiquetas -->
          <text x="155" y="232" font-family="Georgia, serif" font-size="13" fill="#111">A</text>
          <text x="148" y="70" font-family="Georgia, serif" font-size="13" fill="#111">B</text>
          <text x="208" y="152" font-family="Georgia, serif" font-size="13" fill="#111">C</text>
          <text x="72" y="70" font-family="Arial, sans-serif" font-size="12" fill="#111">pala</text>
          <!-- Cota 90 -->
          <line x1="138" y1="80" x2="138" y2="215" stroke="#111" stroke-width="0.9" marker-start="url(#arrow3)" marker-end="url(#arrow3)"/>
          <text x="120" y="152" font-family="Georgia, serif" font-size="12" fill="#111">90</text>
          <!-- Cota 40 -->
          <line x1="175" y1="84" x2="220" y2="22" stroke="#111" stroke-width="0.9" marker-start="url(#arrow3)" marker-end="url(#arrow3)"/>
          <text x="205" y="56" font-family="Georgia, serif" font-size="12" fill="#111">40</text>
          <!-- Cota h -->
          <line x1="202" y1="150" x2="202" y2="215" stroke="#111" stroke-width="0.9" marker-start="url(#arrow3)" marker-end="url(#arrow3)"/>
          <text x="208" y="188" font-family="Georgia, serif" font-style="italic" font-size="13" fill="#111">h</text>
        </svg>
      </div>

      <p>El extremo de una de las palas de la turbina se representa mediante el punto $\\text{C}$ en la figura. Sea $h$ la altura (medida en metros) de $\\text{C}$ con respecto al suelo, donde $h$ varía a medida que la pala va rotando.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong>:
          <div class="subapartado">(i) el valor máximo de $h$;</div>
          <div class="subapartado">(ii) el valor mínimo de $h$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En condiciones normales, las palas de la turbina realizan $12$ rotaciones completas por minuto, moviéndose a velocidad constante.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> el tiempo (en segundos) que tarda la pala $[\\text{BC}]$ en realizar una rotación completa en estas condiciones.</div>
          <div class="subapartado">(ii) <strong>Calcule</strong> el ángulo (en grados) que rota la pala $[\\text{BC}]$ en un segundo.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>La altura ($h$) del punto $\\text{C}$ se puede modelizar mediante la siguiente función. El tiempo $t$ (dado en segundos) se mide desde el instante en el que la pala $[\\text{BC}]$ pasa por primera vez por $[\\text{AB}]$.</p>
      $$h(t) = 90 - 40\\cos(72t^\\circ), \\quad t \\ge 0.$$

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Escriba</strong> la amplitud de la función.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el período de la función.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Dibuje aproximadamente</strong> la función $h(t)$ para $0 \\le t \\le 5$, rotulando claramente las coordenadas de los máximos y de los mínimos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e)
          <div class="subapartado">(i) <strong>Halle</strong> la altura de $\\text{C}$ con respecto al suelo cuando $t = 2$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el tiempo (en segundos) que pasa el punto $\\text{C}$ a una altura de más de $100\\text{ m}$ en cada rotación completa.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>Cuando mira por su ventana, Tim tiene una visión parcial de la turbina eólica giratoria. La posición de la ventana es tal que Tim no puede ver ninguna zona de la turbina eólica que esté a <strong>más de $100\\text{ m}$</strong> del suelo. Esta información se representa en la siguiente figura.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="280" height="175" viewBox="0 0 280 175" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <clipPath id="ventanaClip">
              <rect x="14" y="14" width="252" height="147" rx="4"/>
            </clipPath>
          </defs>
          <!-- Marco de la ventana -->
          <rect x="8" y="8" width="264" height="159" rx="6" fill="none" stroke="#64748b" stroke-width="5"/>
          <g clip-path="url(#ventanaClip)">
            <!-- Suelo -->
            <line x1="55" y1="142" x2="225" y2="142" stroke="#111" stroke-width="1.2"/>
            <text x="60" y="138" font-family="Arial, sans-serif" font-size="11" fill="#111">suelo</text>
            <!-- Torre -->
            <polygon points="135,142 145,142 142,32 138,32" fill="none" stroke="#111" stroke-width="1.2"/>
            <!-- Pala izquierda -->
            <path d="M 140,30 C 115,28 82,27 66,31 C 78,36 110,39 140,35 Z" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <!-- Pala superior derecha (recortada por la ventana) -->
            <path d="M 142,30 C 152,14 164,0 176,-12 C 174,4 160,20 144,34 Z" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <!-- Pala inferior derecha -->
            <path d="M 143,34 C 156,54 172,76 178,94 C 167,82 152,58 140,36 Z" fill="#fff" stroke="#111" stroke-width="1.1"/>
            <!-- Centro B -->
            <circle cx="140" cy="32" r="5" fill="#fff" stroke="#111" stroke-width="1.2"/>
            <circle cx="140" cy="32" r="2" fill="#111"/>
            <!-- A y C -->
            <circle cx="140" cy="142" r="2.2" fill="#111"/>
            <circle cx="178" cy="94" r="2.2" fill="#111"/>
            <text x="136" y="156" font-family="Georgia, serif" font-size="12" fill="#111">A</text>
            <text x="130" y="25" font-family="Georgia, serif" font-size="12" fill="#111">B</text>
            <text x="183" y="99" font-family="Georgia, serif" font-size="12" fill="#111">C</text>
            <text x="60" y="25" font-family="Arial, sans-serif" font-size="11" fill="#111">pala</text>
          </g>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (f)
          <div class="subapartado">(i) En un instante cualquiera, <strong>halle</strong> la probabilidad de que el punto $\\text{C}$ sea visible desde la ventana de Tim.</div>
          <p style="margin: 8px 0 4px 24px;">La velocidad del viento aumenta. Las palas rotan al doble de velocidad, pero siguen yendo a un ritmo constante.</p>
          <div class="subapartado">(ii) En un instante cualquiera, <strong>halle</strong> la probabilidad de que Tim pueda ver el punto $\\text{C}$ desde su ventana. <strong>Justifique</strong> su respuesta.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
