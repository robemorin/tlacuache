import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.1. Operaciones numéricas",
    seccion: "1.1.2. Cifras significativas y lugares decimales",
    titulo: "Cambio de divisas, comisiones porcentuales y redondeo",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Claudia viaja de Buenos Aires a Barcelona. Cambia 8000 pesos argentinos (ARS) a euros (EUR).</p>
      <p>El tipo de cambio aplicado es $1\\text{ ARS} = 0.09819\\text{ EUR}$. El banco cobra una comisión del $2\\%$ por realizar este cambio de divisa.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> cuántos euros recibe Claudia. <strong>Dé</strong> la respuesta redondeando a dos lugares decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Cuando Claudia regresa a Buenos Aires aún tiene $85\\text{ EUR}$ y decide volver a cambiar este dinero a ARS. El tipo de cambio aplicado es $1\\text{ ARS} = 0.08753\\text{ EUR}$. El banco le cobra una comisión del $r\\%$. La comisión que le han cobrado por cambiar este dinero es de $14.57\\text{ ARS}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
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
