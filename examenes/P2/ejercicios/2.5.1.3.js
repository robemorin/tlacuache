import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de una noria, dominio y desplazamientos",
    tipo: 1,
    puntos: 17,
    traza: "2022MAYAISL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        La <em>Texas Star</em> es una noria (rueda de la fortuna) en la feria estatal de Dallas. La noria tiene un diámetro de $61.8\\text{ m}$. Para comenzar el paseo, un pasajero sube a una cabina en el punto más bajo de la rueda, que está a $2.7\\text{ m}$ sobre el suelo, como se muestra en el siguiente diagrama. Un paseo consta de varias revoluciones, y la noria da $1.5$ revoluciones por minuto.
      </p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <div class="nota-escala">el diagrama no está a escala</div>
        <svg width="420" height="235" viewBox="0 0 420 235" xmlns="http://www.w3.org/2000/svg">
          <!-- Suelo -->
          <line x1="20" y1="215" x2="395" y2="215" stroke="#111" stroke-width="1.5"/>
          <text x="24" y="211" font-family="Arial, sans-serif" font-size="11" fill="#111">suelo</text>
          <!-- Plataforma -->
          <rect x="85" y="197" width="210" height="18" fill="#f8fafc" stroke="#111" stroke-width="1.2"/>
          <text x="90" y="193" font-family="Arial, sans-serif" font-size="11" fill="#111">plataforma</text>
          <!-- Rueda: centro (190, 108), radio 84 -->
          <circle cx="190" cy="108" r="84" fill="none" stroke="#111" stroke-width="1.8"/>
          <!-- Radios -->
          <line x1="190" y1="24" x2="190" y2="192" stroke="#555" stroke-width="0.9"/>
          <line x1="106" y1="108" x2="274" y2="108" stroke="#555" stroke-width="0.9"/>
          <line x1="130.6" y1="48.6" x2="249.4" y2="167.4" stroke="#555" stroke-width="0.9"/>
          <line x1="249.4" y1="48.6" x2="130.6" y2="167.4" stroke="#555" stroke-width="0.9"/>
          <line x1="148" y1="35.3" x2="232" y2="180.7" stroke="#555" stroke-width="0.9"/>
          <line x1="232" y1="35.3" x2="148" y2="180.7" stroke="#555" stroke-width="0.9"/>
          <line x1="117.3" y1="66" x2="262.7" y2="150" stroke="#555" stroke-width="0.9"/>
          <line x1="262.7" y1="66" x2="117.3" y2="150" stroke="#555" stroke-width="0.9"/>
          <!-- Soportes -->
          <polygon points="186,108 190,108 158,197 140,197" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <polygon points="190,108 194,108 240,197 222,197" fill="#cbd5e1" stroke="#111" stroke-width="1.2"/>
          <circle cx="190" cy="108" r="6" fill="#94a3b8" stroke="#111" stroke-width="1.2"/>
          <!-- Flecha de rotación -->
          <path d="M 96 142 A 98 98 0 0 1 96 74" fill="none" stroke="#111" stroke-width="1.3"/>
          <polygon points="96,74 91,82 100,81" fill="#111"/>
          <!-- Cotas 61.8 y 2.7 -->
          <line x1="190" y1="24" x2="325" y2="24" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
          <line x1="190" y1="192" x2="325" y2="192" stroke="#111" stroke-width="0.9" stroke-dasharray="4,3"/>
          <line x1="315" y1="26" x2="315" y2="190" stroke="#111" stroke-width="1.2"/>
          <polygon points="315,24 312,31 318,31" fill="#111"/>
          <polygon points="315,192 312,185 318,185" fill="#111"/>
          <text x="322" y="112" font-family="Georgia, serif" font-size="13" fill="#111">61.8</text>
          <line x1="315" y1="194" x2="315" y2="213" stroke="#111" stroke-width="1.2"/>
          <polygon points="315,192 312,197 318,197" fill="#111"/>
          <polygon points="315,215 312,210 318,210" fill="#111"/>
          <text x="322" y="209" font-family="Georgia, serif" font-size="13" fill="#111">2.7</text>
        </svg>
      </div>

      <p>
        La altura de una cabina sobre el suelo, $h$, medida en metros, durante un paseo en la noria puede modelarse mediante la función $h(t) = -a\\cos(bt) + d$, donde $t$ es el tiempo, en segundos, desde que un pasajero comenzó su paseo.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el valor de</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $a$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $b$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) $d$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>Un paseo en la noria dura $12$ minutos en total.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el número de revoluciones de la noria por paseo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Para exactamente un paseo en la noria, <strong>sugiera</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) un dominio apropiado para $h(t)$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) un recorrido apropiado para $h(t)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        <em>Big Tex</em> es una estatua de un vaquero de $16.7$ metros de altura que se encuentra sobre el suelo horizontal junto a la noria.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Considerando el gráfico de $h(t)$, <strong>determine</strong> la duración del tiempo durante una revolución de la noria en el cual la cabina está más alta que la estatua del vaquero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Existe un plan para reubicar la noria <em>Texas Star</em> sobre una plataforma más alta que aumentará la altura máxima de la noria a $65.2\\text{ m}$. Esto cambiará el valor de uno de los parámetros, $a$, $b$ o $d$, hallados en el apartado (a).
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) (i) <strong>Identifique</strong> qué parámetro cambiará.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> el nuevo valor del parámetro identificado en el apartado (e)(i).</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
