import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal de pesos y prob. condicionada",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVMSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Los pesos, $W$, de los bebés recién nacidos en Australia siguen una distribución normal de media $3.41\\text{ kg}$ y desviación típica igual a $0.57\\text{ kg}$. Un bebé recién nacido se considera que tiene un peso bajo si pesa menos de $w\\text{ kg}$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) Sabiendo que el $5.3\\%$ de los bebés recién nacidos tienen un peso bajo, <strong>halle</strong> $w$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) Hay un bebé recién nacido que tiene un peso bajo. <strong>Halle</strong> la probabilidad de que el bebé pese al menos $2.15\\text{ kg}$.</div>
        <div class="inciso-puntos">[3]</div>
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
