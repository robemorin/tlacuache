import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Desviación típica e intervalo en distribución normal",
    tipo: 1,
    puntos: 7,
    traza: "2017NOVMSL02-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las estaturas de los hombres adultos de un país dado siguen una distribución normal, de media $180\\text{ cm}$ y desviación típica igual a $\\sigma\\text{ cm}$. Un $17\\%$ de esos hombres miden menos de $168\\text{ cm}$. Un $80\\%$ de esos hombres miden entre $(192 - h)\\text{ cm}$ y $192\\text{ cm}$.</p>
    <p><strong>Halle</strong> el valor de $h$.</p>

    <div class="respuesta-box">
      <tlacuache-renglon n="16" color="gray" alto="26"></tlacuache-renglon>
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
