import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Distribución binomial y variable discreta con esperanza",
    tipo: 1,
    puntos: 17,
    traza: "2010NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un examen consta de cinco preguntas. Para aprobar el examen, hay que responder correctamente al menos tres de las preguntas.</p>
      <p>La probabilidad de que Mark responda una pregunta correctamente es igual a $\\dfrac{1}{5}$. Sea $X$ el número de preguntas que Mark responde correctamente.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) <strong>Halle</strong> $\\text{E}(X)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> la probabilidad de que Mark apruebe el examen.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>Bill también hace el examen. Sea $Y$ el número de preguntas que Bill responde correctamente. La siguiente tabla muestra la distribución de probabilidad correspondiente a $Y$.</p>

      <table class="ib-table">
        <tr>
          <th>$y$</th>
          <td>$0$</td><td>$1$</td><td>$2$</td><td>$3$</td><td>$4$</td><td>$5$</td>
        </tr>
        <tr>
          <th>$\\text{P}(Y = y)$</th>
          <td>$0.67$</td><td>$0.05$</td><td>$a + 2b$</td><td>$a - b$</td><td>$2a + b$</td><td>$0.04$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Compruebe</strong> que $4a + 2b = 0.24$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) Sabiendo que $\\text{E}(Y) = 1$, <strong>halle</strong> $a$ y $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> cuál de los alumnos es más probable que apruebe el examen.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
