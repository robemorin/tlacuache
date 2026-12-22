import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Derivada, extremos locales y soluciones de función cuártica",
    tipo: 1,
    puntos: 16,
    traza: "2017MAYStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Considere la función $f(x) = -x^4 + ax^2 + 5$, donde $a$ es una constante. A continuación se muestra una parte del gráfico de $y = f(x)$.
      </p>

      <div class="diagrama-centro">
        <svg width="360" height="230" viewBox="0 0 360 230" xmlns="http://www.w3.org/2000/svg" aria-label="Gráfico de y = f(x)">
          <!-- Ejes -->
          <line x1="30" y1="165" x2="330" y2="165" stroke="#111" stroke-width="1.3"/>
          <polyline points="322,160 330,165 322,170" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="324" y="182" font-family="Georgia, serif" font-style="italic" font-size="14">x</text>

          <line x1="180" y1="220" x2="180" y2="16" stroke="#111" stroke-width="1.3"/>
          <polyline points="175,24 180,16 185,24" fill="none" stroke="#111" stroke-width="1.3"/>
          <text x="166" y="25" font-family="Georgia, serif" font-style="italic" font-size="14">y</text>

          <!-- Curva f(x) = -x^4 + 8x^2 + 5 escalada: x en [-3.1, 3.1] -> px = 180 + x*36; y en [-8, 22] -> py = 165 - y*6.4 -->
          <path d="M 70,220 C 78,135 90,31 108,31 C 132,31 152,133 180,133 C 208,133 228,31 252,31 C 270,31 282,135 290,220"
                fill="none" stroke="#111" stroke-width="1.6"/>
        </svg>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Escriba</strong> el punto de corte del gráfico con el eje $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Halle</strong> $f'(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se sabe que en el punto en el que $x = 2$ la tangente al gráfico de $y = f(x)$ es horizontal.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; (i) &nbsp; <strong>Muestre que</strong> $a = 8$.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; <strong>Halle</strong> $f(2)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>En el gráfico de $y = f(x)$ hay otros dos puntos en los que la tangente es horizontal.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Escriba</strong></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; la coordenada $x$ de esos dos puntos;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; los intervalos en los que la pendiente del gráfico de $y = f(x)$ es positiva.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Escriba</strong> el recorrido de $f(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) &nbsp; <strong>Escriba</strong> el número de posibles soluciones que tiene la ecuación $f(x) = 5$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) &nbsp; La ecuación $f(x) = m$, donde $m \\in \\mathbb{R}$, tiene cuatro soluciones. <strong>Halle</strong> los posibles valores de $m$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
