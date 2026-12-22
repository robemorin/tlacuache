import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y coeficiente r entre temperatura y visitas",
    tipo: 1,
    puntos: 7,
    traza: "2017MAYMSL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> 
        La temperatura máxima $T$, en grados Celsius, en un parque durante seis días seleccionados al azar se muestra en la siguiente tabla. La tabla también muestra el número de visitantes, $N$, al parque en cada uno de esos seis días.
      </p>
      <table class="ib-table">
        <tbody>
          <tr>
            <th>Temperatura máxima ($T$)</th>
            <td>$4$</td><td>$5$</td><td>$17$</td><td>$31$</td><td>$29$</td><td>$11$</td>
          </tr>
          <tr>
            <th>Número de visitantes ($N$)</th>
            <td>$24$</td><td>$26$</td><td>$36$</td><td>$38$</td><td>$46$</td><td>$28$</td>
          </tr>
        </tbody>
      </table>
      <p>La relación entre las variables se puede modelar mediante la ecuación de regresión $N = aT + b$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;(i) &nbsp;<strong>Halle</strong> el valor de $a$ y de $b$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subincisos">
        <div class="inciso-texto">(ii) &nbsp;<strong>Escriba</strong> el valor de $r$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;Utilice la ecuación de regresión para <strong>estimar</strong> el número de visitantes en un día en que la temperatura máxima es $15^\\circ\\text{C}$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="26"></tlacuache-renglon>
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
