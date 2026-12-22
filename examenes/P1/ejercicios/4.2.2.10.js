import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Interpretación de histograma de longitudes de truchas",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYStudiesSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las longitudes de las truchas capturadas por un pescador se registraron durante un mes y se representan en el siguiente histograma.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="420" height="270" x-min="20" x-max="80" y-min="0" y-max="10"
            x-step="10" y-step="1" x-label="Longitud de la trucha (cm)" y-label="Frecuencia" grid="major">
          <tlacuache-histograma inicio="20" paso="10" frecuencias="0, 4, 2, 7, 8, 1" fill="#9ca3af" stroke="black" lineWidth="1.2"></tlacuache-histograma>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> la siguiente tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <table class="ib-table" style="width: 70%;">
        <thead>
          <tr>
            <th>Longitud de la trucha</th>
            <th style="width: 32%;">Frecuencia</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$20\\text{ cm} < \\text{longitud} \\le 30\\text{ cm}$</td><td>$0$</td></tr>
          <tr><td>$30\\text{ cm} < \\text{longitud} \\le 40\\text{ cm}$</td><td>&nbsp;</td></tr>
          <tr><td>$40\\text{ cm} < \\text{longitud} \\le 50\\text{ cm}$</td><td>&nbsp;</td></tr>
          <tr><td>$50\\text{ cm} < \\text{longitud} \\le 60\\text{ cm}$</td><td>&nbsp;</td></tr>
          <tr><td>$60\\text{ cm} < \\text{longitud} \\le 70\\text{ cm}$</td><td>&nbsp;</td></tr>
          <tr><td>$70\\text{ cm} < \\text{longitud} \\le 80\\text{ cm}$</td><td>$1$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Indique</strong> si la <strong>longitud de la trucha</strong> es una variable continua o discreta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> la clase modal.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Cualquier trucha con una longitud de $40\\text{ cm}$ o menos se devuelve al lago.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el porcentaje de la captura del pescador que se devuelve al lago.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box respuesta-pagina-aparte">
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
