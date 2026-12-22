import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Rectas: pendiente, intersección y recta paralela",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere las rectas $L_1$ y $L_2$. $R$ es el punto de intersección de estas rectas.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="420" height="320" x-min="-8" x-max="12" y-min="-2" y-max="8"
          x-step="2" y-step="1" x-label="x" y-label="y" grid="major">
          <tlacuache-plot fn="-0.5*x + 5" color="black" stroke-width="1.8"></tlacuache-plot>
          <tlacuache-plot fn="-2*x + 3" color="black" stroke-width="1.8"></tlacuache-plot>
          <tlacuache-plot points="-1.333,5.667" point-style="dot" color="black" size="2.2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>La ecuación de la recta $L_1$ es $y = ax + 5$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La ecuación de la recta $L_2$ es $y = -2x + 3$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> las coordenadas de $R$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La recta $L_3$ es paralela a la recta $L_2$ y pasa por el punto $(2, 3)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la ecuación de la recta $L_3$. Dé su respuesta en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Trabajo y respuestas:</div>
        <tlacuache-renglon n="18" color="gray" alto="28"></tlacuache-renglon>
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
