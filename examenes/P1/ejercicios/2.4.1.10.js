import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial y asíntota en caída libre",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-12"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Jean-Pierre salta desde un avión que vuela a una altitud constante. Antes de abrir el paracaídas, pasa por un período de caída libre.</p>
      <p>Mientras está en caída libre, la velocidad vertical de Jean-Pierre, $S$, en $\\text{m s}^{-1}$, está modelizada por la siguiente función:</p>
      $$S(t) = K - 60(1.2^{-t}), \\quad t \\ge 0,$$
      <p>donde $t$ es el número de segundos que han transcurrido desde que saltó del avión y $K$ es una constante. A continuación se muestra un dibujo aproximado de la velocidad vertical de Jean-Pierre en función del tiempo.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="320" height="190" x-min="0" x-max="20" y-min="0" y-max="70"
            x-step="5" y-step="20" x-label="t" y-label="S(t)" grid="none">
          <tlacuache-plot fn="60 - 60*(1.2^(-x))" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot fn="60" color="gray" stroke-width="1" stroke-dasharray="4,4"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <p>La velocidad vertical inicial de Jean-Pierre es $0\\text{ m s}^{-1}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $K$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) En el contexto de este modelo, <strong>indique</strong> qué representa la asíntota horizontal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la velocidad vertical que tendrá Jean-Pierre al cabo de $10$ segundos. Dé la respuesta en $\\text{km h}^{-1}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="6" color="gray" alto="28"></tlacuache-renglon>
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
