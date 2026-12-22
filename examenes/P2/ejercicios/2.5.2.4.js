import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.5. Modelos sinusoidales",
    seccion: "2.5.2. Amplitud y periodo",
    titulo: "Recorrido, periodo y ecuaciones de función sinusoidal",
    tipo: 1,
    puntos: 13,
    traza: "2019MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner" style="margin-top:0;">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Comience cada pregunta en una página nueva. <strong>No</strong> escriba soluciones en esta página.</p>

      <span class="puntuacion-max">[Puntuación máxima: 13]</span>
      </div>

      <p>Sea $f(x) = 2\\sin(3x) + 4$ para $x \\in \\mathbb{R}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> El recorrido de $f$ es $k \\le f(x) \\le m$. <strong>Halle</strong> $k$ y $m$.</div>
        <span class="puntos">[3]</span>
      </div>

      <p>Sea $g(x) = 5f(2x)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <strong>Halle</strong> el recorrido de $g$.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>La función $g$ puede escribirse en la forma $g(x) = 10\\sin(bx) + c$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span> <span class="apartado-label">(i)</span> <strong>Halle</strong> el valor de $b$ y el de $c$.</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span> <strong>Halle</strong> el periodo de $g$.</div>
        <span class="puntos">[5]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span> La ecuación $g(x) = 12$ tiene dos soluciones para $\\pi \\le x \\le \\dfrac{4\\pi}{3}$. <strong>Halle</strong> ambas soluciones.</div>
        <span class="puntos">[3]</span>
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
