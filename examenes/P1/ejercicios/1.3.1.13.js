import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Interés compuesto mensual y trimestral (lancha rápida)",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-14"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Arthur y Jacob sueñan con tener una lancha rápida que cuesta $35\\,300$ euros (EUR).</p>
      <p>Arthur invirtió $x\\text{ EUR}$ en una cuenta que paga una tasa de interés anual nominal del $3.6\\%$, con capitalización <strong>mensual</strong>. Después de $18$ años tendrá $35\\,300\\text{ EUR}$ en la cuenta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> el valor de la inversión inicial de Arthur, $x$. Dé su respuesta con dos cifras decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Jacob invirtió $9000\\text{ EUR}$ durante $n$ años. La inversión tiene una tasa de interés anual nominal del $3.2\\%$ y se capitaliza <strong>trimestralmente</strong>. Después de $n$ años, la inversión valdrá $35\\,300\\text{ EUR}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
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
