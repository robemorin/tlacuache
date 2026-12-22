import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Modelo sinusoidal de una noria: amplitud y periodo",
    tipo: 1,
    puntos: 14,
    traza: "2011MAYMSL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente figura representa una gran noria (rueda de la fortuna), con un diámetro de $100$ metros.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <svg width="300" height="195" viewBox="0 0 300 195">
          <!-- Suelo -->
          <line x1="25" y1="170" x2="275" y2="170" stroke="#111" stroke-width="1.5"/>
          <!-- Círculo de la noria -->
          <circle cx="150" cy="95" r="75" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Diámetro horizontal -->
          <line x1="75" y1="95" x2="225" y2="95" stroke="#111" stroke-width="1.3"/>
          <text x="150" y="90" text-anchor="middle" font-family="Georgia, serif" font-size="13">100</text>
          <!-- Punto P -->
          <text x="150" y="186" text-anchor="middle" font-family="Georgia, serif" font-size="14">P</text>
          <!-- Flecha sentido antihorario -->
          <path d="M 240,122 A 92,92 0 0 0 240,68" fill="none" stroke="#111" stroke-width="1.4"/>
          <polygon points="240,63 236,73 244,72" fill="#111"/>
        </svg>
      </div>

      <p>Sea $P$ un punto en la rueda. La rueda comienza con $P$ en el punto más bajo, a nivel del suelo. La rueda gira a una velocidad constante, en sentido antihorario. Una vuelta completa tarda $20$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la altura de $P$ sobre el nivel del suelo después de</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $10$ minutos;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $15$ minutos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Sea $h(t)$ metros la altura de $P$ sobre el nivel del suelo después de $t$ minutos. Algunos valores de $h(t)$ se muestran en la tabla siguiente.</p>

      <table class="ib-table">
        <thead>
          <tr><th>$t$</th><th>$h(t)$</th></tr>
        </thead>
        <tbody>
          <tr><td>$0$</td><td>$0.0$</td></tr>
          <tr><td>$1$</td><td>$2.4$</td></tr>
          <tr><td>$2$</td><td>$9.5$</td></tr>
          <tr><td>$3$</td><td>$20.6$</td></tr>
          <tr><td>$4$</td><td>$34.5$</td></tr>
          <tr><td>$5$</td><td>$50.0$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Muestre que</strong> $h(8) = 90.5$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> $h(21)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Dibuje aproximadamente</strong> la gráfica de $h$, para $0 \\le t \\le 40$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Sabiendo que $h$ puede expresarse en la forma $h(t) = a\\cos bt + c$, <strong>halle</strong> $a$, $b$ y $c$.</div>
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
