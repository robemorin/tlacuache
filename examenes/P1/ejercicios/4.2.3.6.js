import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.3. Medidas de tendencia central (media, mediana, moda)",
    titulo: "Tabla agrupada: clase modal, mediana y media",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> A un grupo de alumnos les preguntaron cuánto tiempo dedicaban a la semana a practicar matemáticas. Los resultados se muestran en la siguiente tabla.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th>Tiempo, $t$ (horas)</th>
            <th>Número de alumnos</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$0 \\le t < 1$</td><td>35</td></tr>
          <tr><td>$1 \\le t < 2$</td><td>30</td></tr>
          <tr><td>$2 \\le t < 3$</td><td>$a$</td></tr>
          <tr><td>$3 \\le t < 4$</td><td>52</td></tr>
          <tr><td>$4 \\le t < 5$</td><td>43</td></tr>
        </tbody>
      </table>
      <p>Se sabe que $35 < a < 52$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Escriba</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; la clase modal;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; el valor central del intervalo correspondiente a la clase modal;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) &nbsp; la clase en la que se encuentra la mediana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>Para este grupo de alumnos, la media estimada del número de horas que dedican a practicar matemáticas es igual a $2.69$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; <strong>Calcule</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
