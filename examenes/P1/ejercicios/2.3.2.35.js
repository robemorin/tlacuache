import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Tangencia recta-parábola, formas de cuadrática y vértice",
    tipo: 1,
    puntos: 14,
    traza: "2021MAYAASL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">Sección B</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> 
        Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto (hojas aparte). Empiece una página nueva para cada respuesta.
      </p>

      <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p>Sea $f(x) = mx^2 - 2mx$, donde $x \\in \\mathbb{R}$ y $m \\in \\mathbb{R}$. La recta $y = mx - 9$ corta a la gráfica de $f$ en exactamente un punto.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Muestre que</strong> $m = 4$.</div>
        <span class="puntos">[6]</span>
      </div>

      <p>La función $f$ se puede expresar en la forma $f(x) = 4(x - p)(x - q)$, donde $p, q \\in \\mathbb{R}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Halle</strong> el valor de $p$ y el valor de $q$.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>La función $f$ también se puede expresar en la forma $f(x) = 4(x - h)^2 + k$, donde $h, k \\in \\mathbb{R}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong> el valor de $h$ y el valor de $k$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>A partir de lo anterior</strong>, <strong>halle</strong> los valores de $x$ para los cuales la gráfica de $f$ es a la vez negativa y creciente.</div>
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
