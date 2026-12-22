import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.3. Optimización",
    seccion: "5.3.1. Puntos máximos y mínimos locales",
    titulo: "Función cúbica: mínimo local, gráfica y tangente",
    tipo: 1,
    puntos: 7,
    traza: "2016NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Sea $f(x) = 0.225x^3 - 2.7x$, para $-3 \\le x \\le 3$. Hay un punto mínimo local en $\\text{A}$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> las coordenadas de $\\text{A}$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">
          (b) En la siguiente cuadrícula,
          <div class="subincisos">
            <div>(i) <strong>dibuje aproximadamente</strong> el gráfico de $f$, indicando claramente la posición del punto $\\text{A}$;</div>
            <div>(ii) <strong>dibuje aproximadamente</strong> la tangente al gráfico de $f$ en $\\text{A}$.</div>
          </div>
        </div>
        <div class="inciso-puntos">[5]</div>
      </div>
      <div class="figura-box">
        <tlacuache-ejes width="360" height="320" x-min="-4" x-max="4" y-min="-4" y-max="4"
          x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
        </tlacuache-ejes>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="26"></tlacuache-renglon>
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
