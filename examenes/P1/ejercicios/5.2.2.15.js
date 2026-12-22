import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Cinemática polinómica: desplazamiento, velocidad y distancia",
    tipo: 1,
    puntos: 14,
    traza: "2021MAYAASL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p><strong>${i}.</strong> La partícula $\\text{A}$ se mueve en línea recta, de modo tal que su desplazamiento ($s$ metros) respecto a un origen fijo al cabo de $t$ segundos viene dado por $s(t) = 8t - t^2$, para $0 \\le t \\le 10$, tal y como se muestra en la siguiente figura.</p>

      <div class="figura-box">
        <svg width="340" height="220" viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg">
          <!-- Ejes -->
          <line x1="25" y1="120" x2="320" y2="120" stroke="#111" stroke-width="1.3"/>
          <polyline points="314,116 320,120 314,124" fill="none" stroke="#111" stroke-width="1.3"/>
          <line x1="75" y1="210" x2="75" y2="18" stroke="#111" stroke-width="1.3"/>
          <polyline points="71,24 75,18 79,24" fill="none" stroke="#111" stroke-width="1.3"/>
          <!-- Parábola s(t) = 8t - t^2 para 0 <= t <= 10 -->
          <!-- t=0 -> (75,120), t=4 -> (155,48), t=8 -> (235,120), t=10 -> (275,210) -->
          <path d="M 75,120 Q 155,-24 235,120 Q 255,156 275,210" fill="none" stroke="#111" stroke-width="1.6"/>
          <!-- Etiquetas -->
          <text x="71" y="13" font-family="Georgia, serif" font-style="italic" font-size="14">s</text>
          <text x="324" y="124" font-family="Georgia, serif" font-style="italic" font-size="14">t</text>
        </svg>
      </div>

      <p>La partícula $\\text{A}$ comienza en el origen y vuelve a pasar por el origen cuando $t = p$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> el valor de $p$.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>La partícula $\\text{A}$ cambia de sentido cuando $t = q$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <span class="subapartado-letra">(i)</span> <strong>Halle</strong> el valor de $q$.</div>
        <span class="puntos"></span>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span> <strong>Halle</strong> el desplazamiento de la partícula $\\text{A}$ respecto al origen cuando $t = q$.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong> a qué distancia del origen está la partícula $\\text{A}$ cuando $t = 10$.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>Sea $d$ la distancia total que ha recorrido la partícula $\\text{A}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Halle</strong> el valor de $d$.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>Una segunda partícula (la partícula $\\text{B}$) se desplaza a lo largo de la misma recta, de modo tal que su velocidad viene dada por $v(t) = 14 - 2t$, para $t \\ge 0$.</p>
      <p>Cuando $t = k$, la distancia que ha recorrido la partícula $\\text{B}$ es igual a $d$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span> <strong>Halle</strong> el valor de $k$.</div>
        <span class="puntos">[4]</span>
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
