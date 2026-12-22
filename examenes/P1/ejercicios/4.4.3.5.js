import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.3. Probabilidad condicionada",
    titulo: "Probabilidad en tabla de contingencia (idiomas)",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una competencia internacional, los participantes pueden responder preguntas en <strong>solo uno</strong> de los tres idiomas siguientes: portugués, mandarín o hindi. En la competencia participaron $80$ personas. El número de participantes que respondieron en portugués, mandarín o hindi se muestra en la tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th colspan="2" rowspan="2" style="background:#fff; border:none;"></th>
            <th colspan="3">Idiomas</th>
            <th rowspan="2">Total</th>
          </tr>
          <tr>
            <th>Portugués</th>
            <th>Mandarín</th>
            <th>Hindi</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th rowspan="2">Participantes</th>
            <th>Chicos</th>
            <td>20</td>
            <td>18</td>
            <td>5</td>
            <td><strong>43</strong></td>
          </tr>
          <tr>
            <th>Chicas</th>
            <td>18</td>
            <td>7</td>
            <td>12</td>
            <td><strong>37</strong></td>
          </tr>
          <tr>
            <th colspan="2">Total</th>
            <td><strong>38</strong></td>
            <td><strong>25</strong></td>
            <td><strong>17</strong></td>
            <td><strong>80</strong></td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> el número de chicos que respondieron preguntas en portugués.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Se elige un chico al azar.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que el chico haya respondido preguntas en hindi.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se seleccionan dos chicas al azar.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> la probabilidad de que una chica haya respondido preguntas en mandarín y la otra haya respondido preguntas en hindi.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Trabajo y respuestas:</div>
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
