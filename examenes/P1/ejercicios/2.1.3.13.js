import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Traslación de gráfica y ecuación de asíntota horizontal",
    tipo: 1,
    puntos: 6,
    traza: "2007MAYMSL01-TZ2-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama muestra la gráfica de una función $f$. El punto $\\text{A}(-1, 1)$ pertenece a la gráfica, e $y = -1$ es una asíntota horizontal.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="420" height="340" x-min="-5" x-max="5" y-min="-3" y-max="6"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
          <tlacuache-plot fn="3.5 / (1 + 0.75 * x^2) - 1" domain="-4,4" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="-1,1" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Sea $g(x) = f(x - 1) + 2$. <strong>Dibuje aproximadamente</strong> la gráfica de $g$ en el diagrama anterior.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la ecuación de la asíntota horizontal de $g$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sea $\\text{A}'$ el punto en la gráfica de $g$ que se corresponde con el punto $\\text{A}$. <strong>Escriba</strong> las coordenadas de $\\text{A}'$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="6" color="gray" alto="26"></tlacuache-renglon>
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
