import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.1. Funciones seno y coseno",
    titulo: "Modelo sinusoidal de una noria: periodo y altura",
    tipo: 1,
    puntos: 16,
    traza: "2013MAYMSL02-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una noria de $122$ metros de diámetro gira en el sentido de las agujas del reloj a velocidad constante. La noria completa $2.4$ vueltas cada hora. La parte inferior de la noria está a $13$ metros por encima del suelo.</p>
      <div class="figura">
        <svg width="320" height="200" viewBox="0 0 320 200">
          <!-- Círculo noria -->
          <circle cx="155" cy="85" r="68" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Diámetro -->
          <line x1="87" y1="85" x2="223" y2="85" stroke="#111" stroke-width="1"/>
          <text x="144" y="79" font-family="Georgia, serif" font-size="12">122</text>
          <!-- Flecha sentido horario -->
          <path d="M 75,98 A 80,80 0 0 1 78,62" fill="none" stroke="#111" stroke-width="1.3"/>
          <polygon points="78,62 73,69 81,70" fill="#111"/>
          <!-- Suelo -->
          <line x1="30" y1="185" x2="280" y2="185" stroke="#111" stroke-width="1.3"/>
          <text x="35" y="180" font-family="Georgia, serif" font-size="12">suelo</text>
          <!-- Altura 13 -->
          <line x1="155" y1="153" x2="155" y2="185" stroke="#111" stroke-width="1" stroke-dasharray="4,3"/>
          <text x="160" y="173" font-family="Georgia, serif" font-size="12">13</text>
          <text x="225" y="115" font-family="Georgia, serif" font-style="italic" font-size="11">diagrama no a escala</text>
        </svg>
      </div>
      <p>Un asiento comienza en la parte inferior de la noria.</p>
      <div class="parte">
        <div class="parte-texto">(a) <strong>Halle</strong> la altura máxima del asiento por encima del suelo.</div>
        <div class="parte-puntos">[2]</div>
      </div>
      <p>Después de $t$ minutos, la altura $h$ en metros del asiento por encima del suelo está dada por</p>
      $$h = 74 + a \\cos bt.$$
      <div class="parte">
        <div class="parte-texto">(b)
          <div class="subparte">(i) <strong>Muestre que</strong> el período de $h$ es $25$ minutos.</div>
          <div class="subparte">(ii) <strong>Escriba</strong> el valor <strong>exacto</strong> de $b$.</div>
        </div>
        <div class="parte-puntos">[2]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(c) <strong>Halle</strong> el valor de $a$.</div>
        <div class="parte-puntos">[3]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(d) <strong>Dibuje aproximadamente</strong> el gráfico de $h$, para $0 \\le t \\le 50$.</div>
        <div class="parte-puntos">[4]</div>
      </div>
      <div class="parte">
        <div class="parte-texto">(e) En una vuelta de la noria, <strong>halle</strong> la probabilidad de que un asiento elegido al azar esté al menos a $105$ metros por encima del suelo.</div>
        <div class="parte-puntos">[5]</div>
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
