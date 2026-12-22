import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.4. Aproximación y error",
    seccion: "1.4.2. Porcentaje de error",
    titulo: "Error porcentual, cifras significativas y notación científica",
    tipo: 1,
    puntos: 5,
    traza: "2023MAYAISL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Zaha está diseñando un puente para cruzar un río. Ella cree que el peso del acero necesario para este puente es aproximadamente $53\\,632\\,000\\text{ kg}$.</p>
      <p>El peso exacto del acero necesario para el puente es $55\\,625\\,000\\text{ kg}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> el error porcentual en la aproximación de Zaha.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>El diseño de Zaha se utiliza para construir cinco puentes idénticos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> el peso del acero necesario para estos cinco puentes, con <strong>tres cifras significativas</strong>.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> su respuesta del apartado (b)(i) en la forma $a \\times 10^k$, donde $1 \\le a < 10$, $k \\in \\mathbb{Z}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
