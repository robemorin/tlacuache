import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.2. Modelos lineales",
    seccion: "2.2.1. Ecuaciones de la recta",
    titulo: "Pendiente y ecuación de rectas perpendiculares",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La recta $L$ tiene una intersección con el eje $y$ en $(0, 3)$ y una intersección con el eje $x$ en $(4, 0)$, tal como se muestra en el siguiente diagrama.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="380" height="230" x-min="-5" x-max="5" y-min="-1" y-max="5"
            x-step="1" y-step="1" x-label="x" y-label="y" grid="major" aspect-ratio="equal">
          <tlacuache-plot fn="-0.75*x + 3" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="0,3; 4,0" point-style="dot" color="black" size="2.5"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) <strong>Halle</strong> la pendiente de $L$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Escriba</strong> la ecuación de $L$ en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>La recta $N$ es perpendicular a $L$ y pasa por el punto $P(2, 1)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Escriba</strong> la pendiente de $N$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> la ecuación de $N$ en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="5" color="gray" alto="26"></tlacuache-renglon>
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
