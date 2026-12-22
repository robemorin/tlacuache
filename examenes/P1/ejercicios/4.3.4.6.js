import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación de Pearson y regresión: oxígeno en río",
    tipo: 1,
    puntos: 6,
    traza: "2018MAYStudiesSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una científica mide la concentración de oxígeno disuelto, en miligramos por litro ($y$), en un río. Toma $10$ lecturas a diferentes temperaturas, medidas en grados Celsius ($x$). Los resultados se muestran en la tabla.</p>

      <table class="ib-table">
        <tbody>
          <tr>
            <th>Temperatura, $^\\circ\\text{C}$ ($x$)</th>
            <td>20</td><td>24</td><td>25</td><td>28</td><td>29</td><td>32</td><td>27</td><td>25</td><td>23</td><td>21</td>
          </tr>
          <tr>
            <th>Oxígeno disuelto, $\\text{mg l}^{-1}$ ($y$)</th>
            <td>10.9</td><td>9.7</td><td>9.2</td><td>7.6</td><td>7.3</td><td>6.4</td><td>7.9</td><td>8.4</td><td>9.4</td><td>9.9</td>
          </tr>
        </tbody>
      </table>

      <p>Se cree que la concentración de oxígeno disuelto en el río varía linealmente con la temperatura.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Para estos datos, <strong>halle</strong>
          <div class="subapartado">(i) el coeficiente de correlación momento-producto de Pearson, $r$;</div>
          <div class="subapartado">(ii) la ecuación de la recta de regresión de $y$ sobre $x$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilizando la ecuación de la recta de regresión, <strong>estime</strong> la concentración de oxígeno disuelto en el río cuando la temperatura es de $18\\,^\\circ\\text{C}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Procedimiento y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
