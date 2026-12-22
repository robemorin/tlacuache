import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Interés compuesto mensual y modelo lineal de costo",
    tipo: 1,
    puntos: 11,
    traza: "2019MAYStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Tommaso tiene previsto competir en una carrera ciclista regional cuando acabe el instituto, pero para eso necesita comprarse una bicicleta de carreras. Encuentra una bicicleta que cuesta $1100$ euros ($\\text{EUR}$). Tommaso tiene $950\\text{ EUR}$ y decide invertir este dinero en una cuenta que paga al año un $5\\%$ de interés, <strong>compuesto mensualmente</strong>.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Determine</strong> la cantidad que tendrá en esta cuenta al cabo de $3$ años. Dé la respuesta redondeando a dos lugares decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        El costo ($C$) de la bicicleta se puede modelizar mediante la expresión $C = 20x + 1100$, donde $x$ es el número de años que han transcurrido desde que Tommaso decidió invertir su dinero.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la diferencia entre el costo de la bicicleta y la cantidad de dinero que tiene Tommaso en la cuenta al cabo de $3$ años. Dé la respuesta redondeando a dos lugares decimales.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Cuando hayan transcurrido $m$ <strong>meses</strong> completos Tommaso tendrá en la cuenta, por primera vez, suficiente dinero para comprarse la bicicleta.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $m$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
