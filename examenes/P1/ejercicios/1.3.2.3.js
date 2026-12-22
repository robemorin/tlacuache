import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.2. Depreciación anual",
    titulo: "Decrecimiento porcentual anual e interés compuesto",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Nick tiene $150\\,000\\text{ \\$}$ en un fideicomiso. Todos los años, dona el $8\\%$ del dinero que queda en el fideicomiso.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Determine</strong> el máximo número de años que Nick puede donar dinero, manteniendo por lo menos $50\\,000\\text{ \\$}$ en el fideicomiso.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Louise invierte $200\\,000\\text{ \\$}$ en una cuenta bancaria que paga un tipo de interés nominal del $5\\%$, <strong>compuesto trimestralmente</strong>, durante ocho años.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el valor de la inversión de Louise cuando finalice este periodo. Dé la respuesta redondeando al número de céntimos más próximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
