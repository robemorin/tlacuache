import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "3. Geometría y Trigonometría",
    subtema: "3.2. Trigonometría",
    seccion: "3.2.3. Regla del coseno",
    titulo: "Reglas del seno y coseno y distancias en navegación",
    tipo: 1,
    puntos: 15,
    traza: "2017MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> 
        Un barco navega hacia el norte desde un punto $\\text{A}$ hacia un punto $\\text{D}$. El punto $\\text{C}$ está $175\\text{ km}$ al norte de $\\text{A}$. El punto $\\text{D}$ está $60\\text{ km}$ al norte de $\\text{C}$. Hay una isla en $\\text{E}$. El rumbo de $\\text{E}$ desde $\\text{A}$ es $055^\\circ$. El rumbo de $\\text{E}$ desde $\\text{C}$ es $134^\\circ$. Esto se muestra en la siguiente figura.
      </p>
      <div class="figura-nota">la figura no está dibujada a escala</div>
      <div class="figura-box">
        <svg width="260" height="290" viewBox="0 0 260 290" xmlns="http://www.w3.org/2000/svg">
          <!-- North arrow line A(90,265) -> C(90,120) -> D(90,65) -> N(90,25) -->
          <line x1="90" y1="265" x2="90" y2="25" stroke="#111" stroke-width="1.4" />
          <polygon points="86,33 90,22 94,33" fill="#111" />
          <!-- Triangle ACE with E(195,195) -->
          <line x1="90" y1="265" x2="195" y2="195" stroke="#111" stroke-width="1.3" />
          <line x1="90" y1="120" x2="195" y2="195" stroke="#111" stroke-width="1.3" />
          <!-- Angle arcs -->
          <path d="M 90 232 A 33 33 0 0 1 118 246" fill="none" stroke="#111" stroke-width="1.1" />
          <path d="M 90 88 A 32 32 0 0 1 116 139" fill="none" stroke="#111" stroke-width="1.1" />
          <!-- Points -->
          <circle cx="90" cy="265" r="2.5" fill="#111" />
          <circle cx="90" cy="120" r="2.5" fill="#111" />
          <circle cx="90" cy="65" r="2.5" fill="#111" />
          <circle cx="195" cy="195" r="2.5" fill="#111" />
          <!-- Labels -->
          <text x="85" y="16" font-family="Georgia, serif" font-size="14" fill="#111">N</text>
          <text x="72" y="70" font-family="Georgia, serif" font-size="14" fill="#111">D</text>
          <text x="68" y="96" font-family="Georgia, serif" font-size="13" fill="#111">60</text>
          <text x="72" y="125" font-family="Georgia, serif" font-size="14" fill="#111">C</text>
          <text x="60" y="198" font-family="Georgia, serif" font-size="13" fill="#111">175</text>
          <text x="72" y="272" font-family="Georgia, serif" font-size="14" fill="#111">A</text>
          <text x="202" y="200" font-family="Georgia, serif" font-size="14" fill="#111">E</text>
          <text x="95" y="253" font-family="Georgia, serif" font-size="12" fill="#111">55°</text>
          <text x="95" y="116" font-family="Georgia, serif" font-size="12" fill="#111">134°</text>
        </svg>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Halle</strong> el rumbo de $\\text{A}$ desde $\\text{E}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> $\\text{CE}$.</div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;<strong>Halle</strong> $\\text{DE}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">
          (d) &nbsp;Cuando el barco llega a $\\text{D}$, cambia de dirección y navega directamente hacia la isla a $50\\text{ km}$ por hora. Al mismo tiempo que el barco cambia de dirección, una lancha comienza a viajar hacia la isla desde un punto $\\text{B}$. Este punto $\\text{B}$ está sobre $(\\text{AC})$, entre $\\text{A}$ y $\\text{C}$, y es el punto más cercano a la isla. El barco y la lancha llegan a la isla al mismo tiempo. <strong>Halle</strong> la rapidez de la lancha.
        </div>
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
