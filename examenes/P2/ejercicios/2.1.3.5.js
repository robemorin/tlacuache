import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Interpretación de gráficas, intersecciones y dominio (Río)",
    tipo: 1,
    puntos: 15,
    traza: "2019MAYStudiesSL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la función $f(x) = x^3 - 5x^2 + 6x - 3 + \\dfrac{1}{x}, \\ x > 0$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> el valor de $f(x)$ cuando $x = \\dfrac{1}{2}$.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        La función $f(x) = x^3 - 5x^2 + 6x - 3 + \\dfrac{1}{x}, \\ x > 0$, modela el recorrido de un río, tal como se muestra en el siguiente mapa, donde ambos ejes representan distancia y se miden en kilómetros. En el mismo mapa, la ubicación de una autopista está definida por la función $g(x) = 0.5(3)^{-x} + 1$.
      </p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="520" height="300" x-min="-5" x-max="9" y-min="-4" y-max="4" x-step="1" y-step="1" x-label="x" y-label="y" grid="major">
          <tlacuache-plot fn="x^3 - 5*x^2 + 6*x - 3 + 1/x" x-min="0.2" x-max="3.85" color="#475569" stroke-width="2" stroke-dasharray="6,4"></tlacuache-plot>
          <tlacuache-plot fn="0.5*(3)^(-x) + 1" x-min="-1.7" x-max="9" color="#111111" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="0,0" point-style="dot" color="#111111" size="3"></tlacuache-plot>
        </tlacuache-ejes>
        <div class="leyenda-grafica">
          <strong>Norte ($\\uparrow$):</strong> dirección $+y$ &nbsp;|&nbsp; <strong>Orangeton:</strong> origen $\\text{O}(0,0)$ &nbsp;|&nbsp; <strong>Río (discontinua):</strong> $y = f(x)$ &nbsp;|&nbsp; <strong>Autopista (continua):</strong> $y = g(x)$
        </div>
      </div>

      <p>El origen, $\\text{O}(0, 0)$, es la ubicación del centro de una ciudad llamada Orangeton.</p>
      <p>Se construye un sendero recto, $P$, para conectar el centro de Orangeton con el río en el punto donde $x = \\dfrac{1}{2}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> la función, $P(x)$, que definiría este sendero en el mapa.</div>
          <div class="subapartado">(ii) <strong>Indique</strong> el dominio de $P$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <p>Los puentes se ubican donde la autopista cruza el río.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Halle</strong> las coordenadas de los puentes con respecto al centro de Orangeton.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Se construye una carretera recta desde el centro de Orangeton, directamente hacia el norte, para conectar la ciudad con la autopista.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Halle</strong> la distancia desde el centro de Orangeton hasta el punto donde la carretera se encuentra con la autopista.
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Esta carretera recta cruza la autopista y luego continúa directamente hacia el norte.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e) <strong>Indique</strong> si la carretera recta llegará a cruzar alguna vez el río. <strong>Justifique</strong> su respuesta.
        </div>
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
