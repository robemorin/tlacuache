import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Función seno: periodo, amplitud y trazo de gráfica",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAASL01-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 6]</span>
      </div>

      <p><strong>${i}.</strong> La función $f$ está definida por $f(x) = \\operatorname{sen} qx$, donde $q > 0$. La siguiente figura muestra parte del gráfico de $f$ para $0 \\le x \\le 4m$, donde $x$ está en radianes. Hay puntos de corte con el eje $x$ en $x = 0$, $2m$ y $4m$.</p>

      <div class="figura-box" style="border: 1px solid #444; padding: 10px;">
        <svg width="500" height="230" viewBox="0 0 500 230" xmlns="http://www.w3.org/2000/svg" aria-label="Gráfico de f(x) = sen(qx) en cuadrícula">
          <!-- Cuadrícula: x de 60 a 456 (cada unidad m = 60px, subdivisión 10px => 6.5m = 390px)
               y de 25 a 205 (y=0 en 115, 1 unidad = 20px, rango -4 a 4 => 35 a 195) -->
          <defs>
            <pattern id="grid10" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 0 0 0 10" fill="none" stroke="#cbd5e1" stroke-width="0.7"/>
            </pattern>
          </defs>
          <rect x="60" y="35" width="390" height="160" fill="url(#grid10)" stroke="#94a3b8" stroke-width="0.8"/>
          <!-- Ejes -->
          <line x1="60" y1="208" x2="60" y2="20" stroke="#111" stroke-width="1.3"/>
          <polyline points="56,26 60,18 64,26" fill="none" stroke="#111" stroke-width="1.2"/>
          <line x1="56" y1="115" x2="465" y2="115" stroke="#111" stroke-width="1.3"/>
          <polyline points="459,111 467,115 459,119" fill="none" stroke="#111" stroke-width="1.2"/>
          <!-- Etiquetas ejes -->
          <text x="56" y="14" font-family="Georgia, serif" font-size="13" font-style="italic">y</text>
          <text x="472" y="119" font-family="Georgia, serif" font-size="13" font-style="italic">x</text>
          <!-- Ticks eje y -->
          <text x="45" y="39" font-family="Georgia, serif" font-size="11">4</text>
          <text x="45" y="59" font-family="Georgia, serif" font-size="11">3</text>
          <text x="45" y="79" font-family="Georgia, serif" font-size="11">2</text>
          <text x="45" y="99" font-family="Georgia, serif" font-size="11">1</text>
          <text x="45" y="119" font-family="Georgia, serif" font-size="11">0</text>
          <text x="39" y="139" font-family="Georgia, serif" font-size="11">−1</text>
          <text x="39" y="159" font-family="Georgia, serif" font-size="11">−2</text>
          <text x="39" y="179" font-family="Georgia, serif" font-size="11">−3</text>
          <text x="39" y="199" font-family="Georgia, serif" font-size="11">−4</text>
          <!-- Ticks eje x -->
          <line x1="120" y1="112" x2="120" y2="118" stroke="#111" stroke-width="1"/>
          <text x="114" y="130" font-family="Georgia, serif" font-size="11" font-style="italic">m</text>
          <line x1="180" y1="112" x2="180" y2="118" stroke="#111" stroke-width="1"/>
          <text x="170" y="130" font-family="Georgia, serif" font-size="11" font-style="italic">2m</text>
          <line x1="240" y1="112" x2="240" y2="118" stroke="#111" stroke-width="1"/>
          <text x="230" y="130" font-family="Georgia, serif" font-size="11" font-style="italic">3m</text>
          <line x1="300" y1="112" x2="300" y2="118" stroke="#111" stroke-width="1"/>
          <text x="290" y="130" font-family="Georgia, serif" font-size="11" font-style="italic">4m</text>
          <line x1="360" y1="112" x2="360" y2="118" stroke="#111" stroke-width="1"/>
          <text x="350" y="130" font-family="Georgia, serif" font-size="11" font-style="italic">5m</text>
          <line x1="420" y1="112" x2="420" y2="118" stroke="#111" stroke-width="1"/>
          <text x="410" y="130" font-family="Georgia, serif" font-size="11" font-style="italic">6m</text>
          <!-- Curva f(x) = sen(pi*x/(2m)) para x de 0 a 4m (60 a 300), amplitud 20px -->
          <path d="M 60,115 C 82,95 100,95 120,95 C 140,95 158,95 180,115 C 202,135 220,135 240,135 C 260,135 278,135 300,115"
                fill="none" stroke="#111" stroke-width="1.8"/>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> una expresión para $m$ en función de $q$.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>La función $g$ está definida por $g(x) = 3\\operatorname{sen}\\dfrac{2qx}{3}$, para $0 \\le x \\le 6m$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>En los ejes anteriores, <strong>dibuje aproximadamente</strong> el gráfico de $g$.</div>
        <div class="puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
