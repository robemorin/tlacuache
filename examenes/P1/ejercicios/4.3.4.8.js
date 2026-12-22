import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Recta de ajuste óptimo: temperatura y ventas",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYStudiesSL01-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Hay un supermercado que anota diariamente la temperatura que hizo a mediodía y el número de bebidas frías que se han vendido ese día. La siguiente tabla muestra los datos que ha recogido el supermercado en los últimos $6$ días. Estos datos también se muestran en un diagrama de dispersión.</p>
      <table class="ib-table">
        <tbody>
          <tr>
            <th>Temperatura en $^\\circ\\text{C}$ a mediodía ($x$)</th>
            <td>7</td>
            <td>12</td>
            <td>14</td>
            <td>15</td>
            <td>16</td>
            <td>20</td>
          </tr>
          <tr>
            <th>Número de bebidas frías que se han vendido ($y$)</th>
            <td>280</td>
            <td>350</td>
            <td>380</td>
            <td>420</td>
            <td>400</td>
            <td>450</td>
          </tr>
        </tbody>
      </table>
      <div class="diagrama-centro">
        <tlacuache-ejes width="480" height="320" x-min="0" x-max="22" y-min="50" y-max="500"
          x-step="2" y-step="50" x-label="Temperatura en °C a mediodía" y-label="Número de bebidas frías" grid="major">
          <tlacuache-plot points="7,280; 12,350; 14,380; 15,420; 16,400; 20,450" point-style="dot" color="black" size="3"></tlacuache-plot>
        </tlacuache-ejes>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp; <strong>Escriba</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp; la media de la temperatura, $\\bar{x}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp; la media del número de bebidas frías que se han vendido, $\\bar{y}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp; En el mismo diagrama de dispersión, <strong>dibuje con precisión</strong> la recta de ajuste óptimo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Utilice</strong> la recta de ajuste óptimo para <strong>estimar</strong> el número de bebidas frías que se venden en un día en el que la temperatura a mediodía es igual a $10\\,^\\circ\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="respuesta-box respuesta-pagina-aparte">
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
