import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal: tiempos de llegada a la escuela",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-13"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La escuela Malthouse abre a las 08:00 todas las mañanas.</p>
      <p>Los tiempos diarios de llegada de los $500$ estudiantes de la escuela Malthouse siguen una distribución normal. El tiempo medio de llegada es de $52$ minutos después de que abre la escuela y la desviación típica es de $5$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que un estudiante, elegido al azar,
          <div class="subapartado">(i) llegue al menos $60$ minutos después de que abre la escuela;</div>
          <div class="subapartado">(ii) llegue entre $45$ minutos y $55$ minutos después de que abre la escuela.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Una segunda escuela, Mulberry Park, también abre a las 08:00 todas las mañanas. Los tiempos de llegada de los estudiantes de esta escuela siguen exactamente la misma distribución que los de la escuela Malthouse.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Dado que, una mañana, $15$ estudiantes llegan al menos $60$ minutos después de que abre la escuela, <strong>estime</strong> el número de estudiantes en la escuela Mulberry Park.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
