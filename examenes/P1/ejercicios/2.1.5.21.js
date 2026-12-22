import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Composición de funciones, inversa y gráfica con asíntotas",
    tipo: 1,
    puntos: 14,
    traza: "2013NOVMSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sean $f(x) = 3x - 2$ y $g(x) = \\dfrac{5}{3x}$, para $x \\neq 0$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $f^{-1}(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Compruebe</strong> que $(g \\circ f^{-1})(x) = \\dfrac{5}{x + 2}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Sea $h(x) = \\dfrac{5}{x + 2}$, para $x \\ge 0$. La gráfica de $h$ tiene una asíntota horizontal en $y = 0$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) (i) <strong>Halle</strong> la intersección de la gráfica de $h$ con el eje $y$.<br>
          <span class="subapartado">(ii) A partir de lo anterior, <strong>dibuje aproximadamente</strong> la gráfica de $h$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) Para la gráfica de $h^{-1}$,<br>
          <span class="subapartado">(i) <strong>escriba</strong> la intersección con el eje $x$;</span><br>
          <span class="subapartado">(ii) <strong>escriba</strong> la ecuación de la asíntota vertical.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Sabiendo que $h^{-1}(a) = 3$, <strong>halle</strong> el valor de $a$.</div>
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
