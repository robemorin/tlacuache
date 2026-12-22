import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.3. Desplazamientos geométricos",
    titulo: "Traslaciones y valor mínimo en modelo sinusoidal",
    tipo: 1,
    puntos: 7,
    traza: "2022MAYAASL01-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 7]</span>
      </div>

      <p><strong>${i}.</strong> Considere $f(x) = 4\\sin x + 2.5$ y $g(x) = 4\\sin\\left(x - \\dfrac{3\\pi}{2}\\right) + 2.5 + q$, donde $x \\in \\mathbb{R}$ y $q > 0$.</p>
      <p>El gráfico de $g$ se obtiene mediante dos transformaciones del gráfico de $f$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Describa</strong> estas dos transformaciones.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>La intersección con el eje $y$ del gráfico de $g$ está en $(0,\\, r)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> Sabiendo que $g(x) \\ge 7$, <strong>halle</strong> el menor valor de $r$.</div>
        <span class="puntos">[5]</span>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
