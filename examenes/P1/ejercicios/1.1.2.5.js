import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.2. Cifras significativas y lugares decimales",
    titulo: "Cambio de divisas con comisión y redondeo a céntimos",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVStudiesSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Harry viajó desde EE. UU. a México y cambió $700$ dólares ($\\text{USD}$) a pesos ($\\text{MXN}$).</p>
      <p>El tipo de cambio aplicado fue $1\\text{ USD} = 18.86\\text{ MXN}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> cuántos $\\text{MXN}$ recibió Harry.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>A la vuelta, Harry tenía aún $2400\\text{ MXN}$ y los quiso volver a cambiar a $\\text{USD}$. Había que pagar una comisión del $3.5\\%$ por el cambio de divisas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> en $\\text{MXN}$, el valor de la comisión que pagó Harry.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El tipo de cambio que se aplicó a este cambio de divisas fue $1\\text{ USD} = 17.24\\text{ MXN}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> cuántos $\\text{USD}$ recibió Harry. Dé la respuesta redondeando al número de céntimos más próximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuesta:</div>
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
