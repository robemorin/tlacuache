import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.3. Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritmética y geométrica en planes salariales",
    tipo: 1,
    puntos: 16,
    traza: "2016MAYStudiesSL02-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Antonio y Bárbara comienzan a trabajar en la misma empresa el mismo día. Cada uno gana un salario anual de $8000$ euros durante el primer año de empleo. La empresa les concede un aumento salarial al finalizar cada año de empleo. A Antonio se le paga según el plan A y a Bárbara según el plan B.</p>
      <p style="margin-left: 36px;">
        <strong>Plan A:</strong> El salario anual aumenta en $450$ euros cada año.<br>
        <strong>Plan B:</strong> El salario anual aumenta en un $5\\%$ cada año.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Calcule</strong></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) el salario anual de Antonio durante su segundo año de empleo;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) el salario anual de Bárbara durante su segundo año de empleo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> una expresión para</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) el salario anual de Antonio durante su $n$-ésimo año de empleo;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) el salario anual de Bárbara durante su $n$-ésimo año de empleo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Determine</strong> el número de años durante los cuales el salario anual de Antonio es mayor o igual que el salario anual de Bárbara.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Tanto Antonio como Bárbara planean trabajar en la empresa durante un total de $15$ años.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) (i) <strong>Calcule</strong> la <strong>cantidad total</strong> que se le pagará a Bárbara durante estos $15$ años.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Determine</strong> si Antonio gana más que Bárbara durante estos $15$ años.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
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
