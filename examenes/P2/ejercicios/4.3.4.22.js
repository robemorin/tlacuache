import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y correlación de ventas de chocolate",
    tipo: 1,
    puntos: 6,
    traza: "2020NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>

      <p><strong>${i}.</strong> Lucy tiene una cafetería donde vende bebidas de chocolate caliente. Se ha dado cuenta de que en los días más fríos vende más chocolates calientes. A lo largo de seis días distintos, Lucy va anotando la temperatura máxima de ese día, $T$, en grados centígrados, y el número de chocolates calientes que ha vendido, $H$. Los resultados se muestran en la siguiente tabla.</p>

      <table class="datos">
        <tr>
          <th>Temperatura máxima ($T$)</th>
          <td>14</td>
          <td>8</td>
          <td>4</td>
          <td>18</td>
          <td>13</td>
          <td>11</td>
        </tr>
        <tr>
          <th>Número de chocolates calientes ($H$)</th>
          <td>79</td>
          <td>143</td>
          <td>191</td>
          <td>58</td>
          <td>84</td>
          <td>105</td>
        </tr>
      </table>

      <p>La relación entre $H$ y $T$ se puede modelizar mediante una recta de regresión cuya ecuación es $H = aT + b$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><span class="apartado-label">(i)</span><strong>Halle</strong> el valor de $a$ y el de $b$.</div>
        <div class="puntos"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span><strong>Escriba</strong> el coeficiente de correlación.</div>
        <div class="puntos">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span>Utilizando la ecuación de la recta de regresión, <strong>estime</strong> el número de chocolates calientes que venderá Lucy un día en el que la temperatura máxima sea de $12\\text{ }^\\circ\\text{C}$.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
