import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Cuadrática: forma vértice, recorrido y discriminante",
    tipo: 1,
    puntos: 16,
    traza: "2022NOVAASL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN B</div>
    <p class="seccion-instruccion"><strong>${i}.</strong> 
      Conteste <strong>todas</strong> las preguntas en el cuadernillo de respuestas provisto. Empiece una página nueva para cada respuesta. <strong>No</strong> escriba soluciones en esta página.
    </p>

    <div class="puntuacion-max">[Puntuación máxima: 16]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span>El gráfico de una función cuadrática $f$ tiene el vértice en el punto $(3, 2)$ y corta al eje $x$ en $x = 5$. <strong>Halle</strong> $f$, expresándola en la forma $f(x) = a(x - h)^2 + k$.</div>
      <div class="puntos">[3]</div>
    </div>

    <p>La función cuadrática $g$ se define así: $g(x) = px^2 + (t - 1)x - p$, donde $x \\in \\mathbb{R}$ y $p, t \\in \\mathbb{R},\\; p \\neq 0$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>Para el caso en el que $g(-3) = g(1) = 4$:</div>
      <div class="puntos"></div>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span><strong>halle</strong> el valor de $p$ y el valor de $t$;</div>
      <div class="puntos"></div>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span><strong>halle</strong> el recorrido de $g$.</div>
      <div class="puntos">[7]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">
        <span class="apartado-letra">(c)</span>La función lineal $j$ se define así: $j(x) = -x + 3p$, donde $x \\in \\mathbb{R}$ y $p \\in \\mathbb{R},\\; p \\neq 0$.<br>
        <strong>Muestre que</strong> los gráficos de $j(x) = -x + 3p$ y de $g(x) = px^2 + (t - 1)x - p$ tienen dos puntos de intersección distintos para todos los posibles valores de $p$ y $t$.
      </div>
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
