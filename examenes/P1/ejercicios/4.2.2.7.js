import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Diagrama de caja, frecuencias agrupadas y media estimada",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una escuela secundaria, $160$ estudiantes completaron un cuestionario en el que se les preguntó el número de personas a las que siguen en una red social. Los resultados se registraron en el siguiente diagrama de caja y bigotes.</p>

      <div class="diagrama-centro">
        <tlacuache-cuartil q="[0,100,180,200,300]" lim="0,300,50" d="50" dd="10" dim="190,460" xlabel="Número de personas que siguen"></tlacuache-cuartil>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la mediana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La siguiente tabla incompleta muestra la distribución de las respuestas de estos $160$ estudiantes.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>Número de personas que siguen ($x$)</th>
            <th>Número de estudiantes de secundaria</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$0 \\le x \\le 50$</td><td>$4$</td></tr>
          <tr><td>$50 < x \\le 100$</td><td>&nbsp;</td></tr>
          <tr><td>$100 < x \\le 150$</td><td>$34$</td></tr>
          <tr><td>$150 < x \\le 200$</td><td>$46$</td></tr>
          <tr><td>$200 < x \\le 250$</td><td>&nbsp;</td></tr>
          <tr><td>$250 < x \\le 300$</td><td>$16$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Complete</strong> la tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) <strong>Escriba</strong> la marca de clase (valor medio del intervalo) para el grupo $100 < x \\le 150$.
          <div class="subapartado">(ii) Utilizando la tabla, <strong>calcule</strong> una estimación de la media del número de personas a las que siguen en la red social estos $160$ estudiantes.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
