import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de una noria y alturas en el tiempo",
    tipo: 1,
    puntos: 8,
    traza: "2018MAYMSL02-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 8]</div>
      </div>
      <p><strong>${i}.</strong> En un parque de diversiones, una rueda de la fortuna de $111$ metros de diámetro gira a rapidez constante. La parte inferior de la rueda está a $k$ metros sobre el suelo. Un asiento comienza en la parte inferior de la rueda.</p>

      <div class="no-escala">diagrama no dibujado a escala</div>
      <div class="figura-box">
        <svg width="280" height="205" viewBox="0 0 280 205" xmlns="http://www.w3.org/2000/svg">
          <!-- Soporte A-frame -->
          <line x1="140" y1="88" x2="88" y2="188" stroke="#94a3b8" stroke-width="6"/>
          <line x1="140" y1="88" x2="192" y2="188" stroke="#94a3b8" stroke-width="6"/>
          <!-- Círculo rueda -->
          <circle cx="140" cy="88" r="68" fill="none" stroke="#111" stroke-width="1.5"/>
          <circle cx="140" cy="88" r="4" fill="#64748b"/>
          <!-- Diámetro 111 -->
          <line x1="74" y1="88" x2="206" y2="88" stroke="#111" stroke-width="1.2"/>
          <polygon points="72,88 80,84 80,92" fill="#111"/>
          <polygon points="208,88 200,84 200,92" fill="#111"/>
          <text x="140" y="81" text-anchor="middle" font-family="Georgia, serif" font-size="13">111</text>
          <!-- Suelo -->
          <line x1="35" y1="188" x2="245" y2="188" stroke="#111" stroke-width="1.4"/>
          <text x="42" y="182" font-family="Georgia, serif" font-size="13">suelo</text>
          <!-- Altura k -->
          <line x1="140" y1="158" x2="140" y2="186" stroke="#111" stroke-width="1.2" stroke-dasharray="3,2"/>
          <polygon points="140,156 136,163 144,163" fill="#111"/>
          <polygon points="140,188 136,181 144,181" fill="#111"/>
          <text x="150" y="176" font-family="Georgia, serif" font-style="italic" font-size="14">k</text>
          <!-- Flecha de rotación -->
          <path d="M 52 128 A 92 92 0 0 1 56 46" fill="none" stroke="#111" stroke-width="1.2"/>
          <polygon points="57,41 51,49 60,51" fill="#111"/>
        </svg>
      </div>

      <p>La rueda completa una revolución en $16$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Después de $8$ minutos, el asiento está a $117\\text{ m}$ sobre el suelo. <strong>Halle</strong> $k$.</div>
        <div class="apartado-pts">[2]</div>
      </div>

      <p>Después de $t$ minutos, la altura del asiento sobre el suelo está dada por $h(t) = 61.5 + a\\cos\\left(\\dfrac{\\pi}{8}t\\right)$, para $0 \\le t \\le 32$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $a$.</div>
        <div class="apartado-pts">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> cuándo el asiento está a $30\\text{ m}$ sobre el suelo por tercera vez.</div>
        <div class="apartado-pts">[3]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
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
