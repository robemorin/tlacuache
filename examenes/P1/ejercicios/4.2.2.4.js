import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Clase modal, desviación típica e histograma (mangos)",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVStudiesSL01-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Hafizah recolecta $49$ mangos de su finca. Los pesos de estos mangos, $w$, en gramos, se muestran en la siguiente tabla de frecuencias para datos agrupados.</p>
      <table class="ib-table">
        <tr>
          <th>Peso (g)</th>
          <td>$100 \\le w < 200$</td>
          <td>$200 \\le w < 300$</td>
          <td>$300 \\le w < 400$</td>
          <td>$400 \\le w < 500$</td>
          <td>$500 \\le w < 600$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$4$</td>
          <td>$7$</td>
          <td>$14$</td>
          <td>$16$</td>
          <td>$8$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> la clase modal para estos datos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Utilice</strong> la calculadora de pantalla gráfica para hallar una estimación de la desviación típica de los pesos de los mangos pertenecientes a esta recolección.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) En la siguiente cuadrícula, <strong>dibuje con precisión</strong> un histograma que represente los datos de la tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="diagrama-centro">
        <tlacuache-ejes width="480" height="260" x-min="0" x-max="700" y-min="0" y-max="16"
            x-step="100" y-step="2" x-label="peso (g)" y-label="frecuencia" grid="major">
        </tlacuache-ejes>
      </div>
      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas (apartados (a) y (b)):</div>
        <tlacuache-renglon n="4" color="gray" alto="28"></tlacuache-renglon>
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
