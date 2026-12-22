import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Parámetros de función coseno y normal en punto mínimo",
    tipo: 1,
    puntos: 6,
    traza: "2012MAYMSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra el gráfico de $f(x) = a\\cos(bx)$, para $0 \\le x \\le 4$.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="250" x-min="0" x-max="4.4" y-min="-4" y-max="4"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="3*cos(pi*x/2)" x-min="0" x-max="4" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="2,-3; 4,3" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>Hay un punto mínimo en $\\text{P}(2, -3)$ y un punto máximo en $\\text{Q}(4, 3)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) &nbsp;(i) &nbsp;<strong>Escriba</strong> el valor de $a$.<br>
          <span class="subapartado">(ii) &nbsp;<strong>Halle</strong> el valor de $b$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Escriba</strong> la pendiente de la curva en $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp;<strong>Escriba</strong> la ecuación de la recta normal a la curva en $\\text{P}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
