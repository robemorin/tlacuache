import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de la altura en una noria",
    tipo: 1,
    puntos: 16,
    traza: "2010NOVMSL02-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama representa una noria de gran tamaño situada en un parque de atracciones. Los puntos $\\text{P}$, $\\text{Q}$ y $\\text{R}$ representan diversas posiciones de uno de los asientos de la noria.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="320" height="215" viewBox="0 0 320 215" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#111"/>
            </marker>
          </defs>
          <!-- Suelo -->
          <line x1="30" y1="196" x2="290" y2="196" stroke="#111" stroke-width="1.3"/>
          <!-- Circunferencia centro (165, 96), radio 76 -->
          <circle cx="165" cy="96" r="76" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Radio a P (abajo: 165, 172) -->
          <line x1="165" y1="96" x2="165" y2="172" stroke="#111" stroke-width="1.2"/>
          <!-- Radio a Q (72° desde P en sentido horario -> ángulo 90+72=162° desde +x: cos=-0.951, sin=0.309 -> x=92.7, y=119.5) -->
          <line x1="165" y1="96" x2="92.7" y2="119.5" stroke="#111" stroke-width="1.2"/>
          <!-- Radio a R (arriba-izq: ángulo 215° desde +x: cos=-0.819, sin=-0.574 -> x=102.7, y=52.4) -->
          <line x1="165" y1="96" x2="102.7" y2="52.4" stroke="#111" stroke-width="1.2"/>

          <!-- Flecha de sentido horario a la izquierda -->
          <path d="M 75 128 A 92 92 0 0 1 75 64" fill="none" stroke="#111" stroke-width="1.3" marker-end="url(#arrow10)"/>

          <!-- Cota altura 1 entre P(165,172) y suelo(165,196) -->
          <line x1="165" y1="174" x2="165" y2="194" stroke="#111" stroke-width="1.1" marker-start="url(#arrow10)" marker-end="url(#arrow10)"/>

          <!-- Etiquetas -->
          <text x="152" y="185" font-family="Georgia, serif" font-size="13">P</text>
          <text x="171" y="189" font-family="Georgia, serif" font-size="12">1</text>
          <text x="77" y="128" font-family="Georgia, serif" font-size="13">Q</text>
          <text x="89" y="51" font-family="Georgia, serif" font-size="13">R</text>
          <text x="118" y="82" font-family="Georgia, serif" font-size="12">50</text>
        </svg>
      </div>

      <p>La noria tiene un radio de $50$ metros, y rota en el sentido de las agujas del reloj a razón de una revolución cada $30$ minutos.</p>
      <p>Un asiento dado empieza desde el punto más bajo, $\\text{P}$, en el que se encuentra a una altura de un metro del suelo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> a qué altura del suelo estará el asiento al cabo de $15$ minutos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Al cabo de seis minutos, el asiento se encuentra en el punto $\\text{Q}$. <strong>Halle</strong> a qué altura del suelo estará cuando pase por $\\text{Q}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>La altura del asiento sobre el nivel del suelo al cabo de $t$ minutos puede ser modelizada por la función $h(t) = 50\\operatorname{sen}\\big(b(t - c)\\big) + 51$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $b$ y de $c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>A partir de lo anterior</strong>, <strong>halle</strong> para qué valor de $t$ se encontrará el asiento a $96\\text{ m}$ del suelo, por primera vez.</div>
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
