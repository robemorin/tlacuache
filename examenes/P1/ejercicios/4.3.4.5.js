import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Recta de regresión lineal e interpolación (escarabajos)",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los escarabajos de la patata son una plaga que puede causar grandes daños a los cultivos de patatas. Para cierto escarabajo de la patata, la cantidad de oxígeno, en mililitros ($\\text{ml}$), consumida cada día aumenta con la temperatura, tal como se muestra en la siguiente tabla.</p>
      <table class="ib-table">
        <tr>
          <th>Temperatura, $^\\circ\\text{C}$ ($x$)</th>
          <td>$10$</td>
          <td>$15$</td>
          <td>$20$</td>
          <td>$25$</td>
          <td>$30$</td>
        </tr>
        <tr>
          <th>Oxígeno consumido, $\\text{ml}$ ($y$)</th>
          <td>$90$</td>
          <td>$133$</td>
          <td>$230$</td>
          <td>$306$</td>
          <td>$391$</td>
        </tr>
      </table>
      <p>Esta información se ha utilizado para trazar un diagrama de dispersión.</p>
      <div class="diagrama-centro">
        <tlacuache-ejes width="420" height="250" x-min="0" x-max="40" y-min="-100" y-max="400"
            x-step="10" y-step="100" x-label="Temperatura, °C" y-label="Oxígeno consumido, ml" grid="major">
          <tlacuache-plot points="10,90; 15,133; 20,230; 25,306; 30,391" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la ecuación de la recta de regresión de $y$ sobre $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El punto medio tiene coordenadas $(20, 230)$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Dibuje con precisión</strong> la recta de regresión de $y$ sobre $x$ en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Para estimar la cantidad de oxígeno consumido, esta recta de regresión se considera fiable para una temperatura $x$ tal que $a \\le x \\le b$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el valor de $a$ y el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="4" color="gray" alto="26"></tlacuache-renglon>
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
