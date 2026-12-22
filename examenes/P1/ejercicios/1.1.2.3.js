import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.2. Cifras significativas y lugares decimales",
    titulo: "Cambio de divisas y comisión con redondeo a decimales",
    tipo: 1,
    puntos: 6,
    traza: "2019MAYStudiesSL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>En esta pregunta, dé todas las respuestas aproximadas a dos cifras decimales.</strong></p>
      <p>Velina viaja de Nueva York a Copenhague con $1200$ dólares estadounidenses (USD). Cambia su dinero a coronas danesas (DKK). El tipo de cambio es $1\\text{ USD} = 7.0208\\text{ DKK}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad que recibe Velina en DKK.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Al final de su viaje, a Velina le quedan $3450\\text{ DKK}$ que cambia a USD. El banco cobra una comisión del $5\\%$. El tipo de cambio sigue siendo $1\\text{ USD} = 7.0208\\text{ DKK}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Calcule</strong> la cantidad, en DKK, que quedará para cambiar después de la comisión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>A partir de lo anterior</strong>, <strong>calcule</strong> la cantidad de USD que recibe.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
