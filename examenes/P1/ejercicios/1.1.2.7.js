import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.2. Cifras significativas y lugares decimales",
    titulo: "Cambio de divisas con comisión fija y porcentual",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Daniela va de vacaciones a Sudamérica. Vuela desde Estados Unidos a Argentina haciendo escala en Perú.</p>
      <p>En Perú cambia $85$ dólares estadounidenses (USD) a nuevos soles peruanos (PEN). El tipo de cambio es $1\\text{ USD} = 3.25\\text{ PEN}$ y se cobra una comisión fija de $5\\text{ USD}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad de PEN que recibe.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Al final de sus vacaciones, Daniela tiene $370$ pesos argentinos (ARS). Los cambia de nuevo a USD en un banco que cobra una comisión del $4\\%$ sobre el cambio. El tipo de cambio es $1\\text{ USD} = 9.60\\text{ ARS}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la cantidad de USD que recibe.</div>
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
