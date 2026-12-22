import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.3. Redondeo y estimaciones",
    titulo: "Cambio de divisas con comisión y redondeo",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>En esta pregunta dé todas las respuestas aproximadas al número entero más cercano.</strong></p>
      <p>Loic viajó de China a Brasil. En el aeropuerto cambió $3100$ yuanes chinos (CNY) a reales brasileños (BRL), a un tipo de cambio de $1\\text{ CNY} = 0.3871\\text{ BRL}$. No se cobró comisión.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong> la cantidad de BRL que recibió.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Cuando regresó a China, Loic cambió los BRL que le quedaban en un banco. El tipo de cambio en el banco era de $1\\text{ CNY} = 0.3756\\text{ BRL}$ y se cobró una comisión del $5\\%$. Recibió $285\\text{ CNY}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Calcule</strong> la cantidad de CNY que habría recibido Loic si no se hubiera cobrado comisión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Calcule</strong> la cantidad de BRL que cambió Loic cuando regresó a China.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
