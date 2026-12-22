import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Modelo cuadrático y recta de regresión lineal en contexto",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAASL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="max-mark">[Puntuación máxima: 7]</span>
    </div>

    <p><strong>${i}.</strong> 
      El número total de niños, $y$, que visitan un parque depende de la temperatura máxima, $T$, en grados Celsius ($^\\circ\\text{C}$). Un funcionario del parque predice el número total de niños que visitan su parque en un día cualquiera utilizando el modelo $y = -0.6T^2 + 23T + 110$, donde $10 \\le T \\le 35$.
    </p>

    <div class="inciso">
      <div class="inciso-texto">(a) Utilice este modelo para <strong>estimar</strong> el número de niños en el parque un día en que la temperatura máxima es $25^\\circ\\text{C}$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <p>
      Un vendedor de helados investiga la relación entre el número total de niños que visitan el parque y el número de helados vendidos, $x$. La siguiente tabla muestra los datos recopilados en cinco días diferentes.
    </p>

    <table class="datos">
      <tr>
        <th>Número total de niños ($y$)</th>
        <td>$81$</td>
        <td>$175$</td>
        <td>$202$</td>
        <td>$346$</td>
        <td>$360$</td>
      </tr>
      <tr>
        <th>Helados vendidos ($x$)</th>
        <td>$15$</td>
        <td>$27$</td>
        <td>$23$</td>
        <td>$35$</td>
        <td>$46$</td>
      </tr>
    </table>

    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> una ecuación de regresión apropiada que permita al vendedor predecir el número de helados vendidos en un día en que hay $y$ niños en el parque.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(c) <strong>A partir de lo anterior</strong>, utilice su ecuación de regresión para predecir el número de helados que el vendedor vende un día en que la temperatura máxima es $25^\\circ\\text{C}$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
