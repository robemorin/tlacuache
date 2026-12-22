import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.1. Antiderivadas de funciones de potencia",
    titulo: "Antiderivada de velocidad lineal y frenado de trenes",
    tipo: 1,
    puntos: 17,
    traza: "2009MAYMSL01-TZ2-11"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <em>En esta pregunta $s$ representa el desplazamiento en metros y $t$ representa el tiempo en segundos.</em></p>
      <p>La velocidad $v\\text{ m s}^{-1}$ de un cuerpo en movimiento viene dada por $v = 40 - at$, donde $a$ es una constante distinta de cero.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) Si $s = 100$ cuando $t = 0$, <strong>halle</strong> una expresión para $s$ en función de $a$ y $t$.</div>
          <div class="subapartado">(ii) Si $s = 0$ cuando $t = 0$, <strong>escriba</strong> una expresión para $s$ en función de $a$ y $t$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <p>Los trenes que se aproximan a una estación comienzan a frenar cuando pasan por un punto $\\text{P}$. A medida que un tren frena, su velocidad viene dada por $v = 40 - at$, donde $t = 0$ en $\\text{P}$. La estación se encuentra a $500\\text{ m}$ de $\\text{P}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) Un tren $\\text{M}$ frena de modo que se detiene en la estación.
          <div class="subapartado">(i) <strong>Halle</strong> el tiempo que tarda el tren $\\text{M}$ en detenerse, dando su respuesta en función de $a$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, muestre que</strong> $a = \\dfrac{8}{5}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Para un tren diferente $\\text{N}$, el valor de $a$ es $4$. <strong>Muestre que</strong> este tren se detendrá <strong>antes</strong> de llegar a la estación.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
