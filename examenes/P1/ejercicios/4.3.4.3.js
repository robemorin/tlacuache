import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y correlación (Caminata cuesta arriba)",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAISL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Billy es un entusiasta caminante que lleva un registro de su rendimiento. La siguiente tabla muestra el tiempo, en minutos, que tarda en caminar un kilómetro cuesta arriba en colinas con distintas pendientes. La pendiente de cada colina es constante.</p>
      <table class="ib-table">
        <tr>
          <th>Pendiente $G$ ($\\%$)</th>
          <td>$0$</td>
          <td>$4$</td>
          <td>$10$</td>
          <td>$15$</td>
          <td>$20$</td>
        </tr>
        <tr>
          <th>Tiempo $T$ (min)</th>
          <td>$6.85$</td>
          <td>$8.42$</td>
          <td>$11.20$</td>
          <td>$14.49$</td>
          <td>$17.88$</td>
        </tr>
      </table>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> la ecuación de la recta de regresión de $T$ sobre $G$.</div>
          <div class="subapartado">(ii) <strong>Describa</strong> la correlación entre $T$ y $G$ haciendo referencia al valor de $r$, el coeficiente de correlación momento-producto de Pearson.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>El domingo, Billy tiene intención de subir caminando una colina con una pendiente del $13\\%$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Estime</strong> el tiempo que tardará Billy en caminar un kilómetro cuesta arriba por la colina.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Esta mañana, Billy caminó un kilómetro cuesta arriba por una colina y tardó $22$ minutos.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Explique</strong> por qué sería inapropiado utilizar la ecuación hallada en el apartado (a) para estimar la pendiente de esta colina.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
