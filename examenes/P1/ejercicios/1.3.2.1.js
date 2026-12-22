import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.2. Depreciación anual",
    titulo: "Interés compuesto y tasa de depreciación anual",
    tipo: 1,
    puntos: 6,
    traza: "2023MAYAISL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Ángel tiene $\\$520$ en su cuenta de ahorros. Ángel considera invertir el dinero durante $5\\text{ años}$ en un banco. El banco ofrece una tasa de interés anual del $1.2\\%$ compuesto trimestralmente.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad de dinero que tendría Ángel al final de los $5\\text{ años}$ con el banco. Dé su respuesta aproximada a dos decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <p>En lugar de invertir el dinero, Ángel decide comprar un teléfono que cuesta $\\$520$. Al cabo de $5\\text{ años}$, el teléfono tendrá un valor de $\\$30$. Se puede suponer que la tasa de depreciación anual es constante.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la tasa anual de depreciación del teléfono.</div>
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
