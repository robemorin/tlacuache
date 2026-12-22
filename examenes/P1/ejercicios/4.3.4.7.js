import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal, punto medio y extrapolación (TV)",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se realiza una encuesta para investigar la relación que existe entre la edad de una persona en años ($a$) y el número de horas a la semana ($h$) que ve la televisión. El siguiente diagrama de dispersión representa los resultados de la encuesta.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="440" height="320" x-min="0" x-max="85" y-min="0" y-max="47"
            x-step="10" y-step="5" x-label="Edad de la persona en años (a)" y-label="Horas viendo TV (h)" grid="major">
          <tlacuache-plot points="25,14; 28,24; 30,27; 32,19; 32,20; 33,24; 35,25; 38,22; 38,25; 41,21; 41,38; 51,19; 52,31; 53,19; 54,27; 56,30; 58,24; 60,31; 63,30; 68,33; 70,26; 71,20; 72,26; 74,38; 75,42" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>La media de las edades de las personas encuestadas fue $50$.<br>
      Para estos resultados, la ecuación de la recta de regresión de $h$ sobre $a$ es $h = 0.22a + 15$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la media del número de horas a la semana que ven la televisión las personas encuestadas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Dibuje con precisión</strong> la recta de regresión en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Determine</strong> cuál de los siguientes enunciados es verdadero y coloque un tic ($\\checkmark$) en la casilla correspondiente:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <table class="ib-table" style="width: 75%;">
        <tr><td style="text-align:left;">La correlación entre $h$ y $a$ es positiva.</td><td style="width:70px;">&nbsp;</td></tr>
        <tr><td style="text-align:left;">La correlación entre $h$ y $a$ es negativa.</td><td>&nbsp;</td></tr>
        <tr><td style="text-align:left;">No hay correlación entre $h$ y $a$.</td><td>&nbsp;</td></tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Diogo tiene $18$ años. <strong>Dé una razón</strong> que explique por qué no se debería utilizar esta recta de regresión para estimar el número de horas a la semana que Diogo ve la televisión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Operaciones y respuestas (a) y (d):</div>
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
