import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Inversión, inflación y ahorro anual (valor real)",
    tipo: 1,
    puntos: 6,
    traza: "2022MAYAISL01-TZ2-13"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Juliana planea invertir dinero durante $10$ años en una cuenta que paga un interés del $3.5\\%$, compuesto anualmente. Espera que la tasa de inflación anual sea del $2\\%$ por año durante todo el período de $10$ años.</p>
      <p>Juliana desea que su inversión tenga un valor real de $\\$4000$, en comparación con los valores actuales, al final del período de $10$ años. Está considerando dos opciones.</p>
      <p><strong>Opción 1:</strong> Realizar una única inversión al inicio del período de $10$ años.</p>
      <p><strong>Opción 2:</strong> Invertir $\\$1000$ al inicio del período de $10$ años y luego invertir $\\$x$ en la cuenta al final de cada año (incluyendo el primer y el último año).</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para la opción 1, <strong>determine</strong> la cantidad mínima que Juliana necesitaría invertir. Dé su respuesta aproximada al dólar más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Para la opción 2, <strong>halle</strong> el valor mínimo de $x$ que Juliana necesitaría invertir cada año. Dé su respuesta aproximada al dólar más cercano.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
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
