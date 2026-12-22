import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.2. Cifras significativas y lugares decimales",
    titulo: "Cambio de divisas y precio unitario con redondeo",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Joe se fue de viaje a España y cambió $3400$ dólares estadounidenses (USD) a euros (EUR); el tipo de cambio aplicado fue $1\\text{ USD} = 0.8550\\text{ EUR}$. No le cobraron ninguna comisión.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad exacta de EUR que recibió Joe.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Durante el viaje Joe se gastó en total $1473$ euros, y luego cambió los euros que le quedaban a dólares estadounidenses. No se le cobró ninguna comisión. El tipo de cambio aplicado fue $1\\text{ USD} = 0.8494\\text{ EUR}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> la cantidad de USD que recibió Joe. Dé la respuesta redondeando a dos lugares decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Mientras estaba en España, Joe se gastó $1077$ euros en una moneda de oro que pesaba $31.104$ gramos. En el momento de la compra, el precio de un gramo de oro era $x\\text{ EUR}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="9" color="gray" alto="28"></tlacuache-renglon>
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
