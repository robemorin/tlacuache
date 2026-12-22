import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.1. Diagramas de dispersión",
    titulo: "Diagrama de dispersión, punto medio y recta de ajuste",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama de dispersión muestra las calificaciones obtenidas por siete estudiantes en su examen de matemáticas, $m$, y en su examen de física, $p$.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="310" x-min="0" x-max="80" y-min="0" y-max="30"
          x-step="10" y-step="5" x-label="Calificaciones en examen de matemáticas (m)" y-label="Calificaciones en examen de física (p)" grid="both">
          <tlacuache-plot points="5,6; 10,8; 35,16; 40,13; 55,21; 65,22; 70,24" point-style="dot" color="black" size="2.5"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>El punto medio, $\\text{M}$, de estos datos es $(40, 16)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Represente y rotule</strong> el punto $\\text{M}(\\bar{m}, \\bar{p})$ en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Dibuje</strong> la recta de ajuste óptimo, a ojo, en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Usando su recta de ajuste óptimo, <strong>estime</strong> la calificación en el examen de física para un estudiante con una calificación de $20$ en su examen de matemáticas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Trabajo y respuesta (c):</div>
        <tlacuache-renglon n="5" color="gray" alto="28"></tlacuache-renglon>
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
