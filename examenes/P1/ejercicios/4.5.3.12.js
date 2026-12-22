import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, tipificación y prob. condicionada",
    tipo: 1,
    puntos: 13,
    traza: "2019MAYMSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 13]</div>
      </div>
      <p><strong>${i}.</strong> 
        Una variable aleatoria $Z$ sigue una distribución normal de media $0$ y desviación típica $1$. Se sabe que $\\text{P}(z &lt; -1.6) = a$ y $\\text{P}(z &gt; 2.4) = b$. Esto se muestra en la siguiente figura.
      </p>
      <div class="diagrama-box">
        <svg width="360" height="140" viewBox="0 0 360 140" xmlns="http://www.w3.org/2000/svg">
          <!-- Cola izquierda sombreada (z < -1.6) -->
          <path d="M 35 110 C 65 110, 88 106, 110 88 L 110 110 Z" fill="#94a3b8"/>
          <!-- Cola derecha sombreada (z > 2.4) -->
          <path d="M 278 104 C 292 108, 308 110, 325 110 L 278 110 Z" fill="#94a3b8"/>
          <!-- Curva normal -->
          <path d="M 35 110 C 75 110, 100 102, 128 62 C 150 30, 165 20, 180 20 C 195 20, 210 30, 232 62 C 260 102, 285 110, 325 110" fill="none" stroke="#111" stroke-width="1.5"/>
          <!-- Eje horizontal -->
          <line x1="25" y1="110" x2="335" y2="110" stroke="#111" stroke-width="1.3"/>
          <!-- Líneas verticales en -1.6 y 2.4 -->
          <line x1="110" y1="88" x2="110" y2="110" stroke="#111" stroke-width="1.2"/>
          <line x1="278" y1="104" x2="278" y2="110" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas -->
          <text x="95" y="128" font-family="Georgia, serif" font-size="13">−1.6</text>
          <text x="268" y="128" font-family="Georgia, serif" font-size="13">2.4</text>
          <text x="92" y="106" font-family="Georgia, serif" font-style="italic" font-size="13">a</text>
          <text x="292" y="100" font-family="Georgia, serif" font-style="italic" font-size="13">b</text>
        </svg>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Halle</strong> $\\text{P}(-1.6 &lt; z &lt; 2.4)$. <strong>Escriba</strong> su respuesta en función de $a$ y $b$.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span>Sabiendo que $z &gt; -1.6$, <strong>halle</strong> la probabilidad de que $z &lt; 2.4$. <strong>Escriba</strong> su respuesta en función de $a$ y $b$.</div>
        <div class="puntos">[4]</div>
      </div>
      <p>
        Una segunda variable aleatoria $X$ sigue una distribución normal de media $m$ y desviación típica $s$. Se sabe que $\\text{P}(x &lt; 1) = a$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span><strong>Escriba</strong> el valor tipificado (estandarizado) para $x = 1$.</div>
        <div class="puntos">[1]</div>
      </div>
      <p>
        También se sabe que $\\text{P}(x &gt; 2) = b$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span><strong>Halle</strong> $s$.</div>
        <div class="puntos">[6]</div>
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
