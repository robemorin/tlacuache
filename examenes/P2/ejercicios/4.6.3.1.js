import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.3. Prueba Chi-cuadrado de bondad de ajuste",
    titulo: "Distribución normal y prueba chi-cuadrado de frenado",
    tipo: 1,
    puntos: 13,
    traza: "2021MAYAISL02-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se supone que las distancias de frenado de bicicletas que circulan a $20\\text{ km}\\,\\text{h}^{-1}$ siguen una distribución normal con media $6.76\\text{ m}$ y desviación típica $0.12\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) &nbsp; Bajo esta suposición, <strong>halle</strong>, con cuatro cifras decimales, la probabilidad de que una bicicleta elegida al azar que circula a $20\\text{ km}\\,\\text{h}^{-1}$ logre detenerse<br>
          <span class="subapartado">(i) &nbsp; en menos de $6.5\\text{ m}$.</span><br>
          <span class="subapartado">(ii) &nbsp; en más de $7\\text{ m}$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Se prueban $1000$ bicicletas seleccionadas al azar y se miden sus distancias de frenado cuando circulan a $20\\text{ km}\\,\\text{h}^{-1}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) &nbsp; <strong>Halle</strong>, con cuatro cifras significativas, el número esperado de bicicletas probadas que se detienen entre<br>
          <span class="subapartado">(i) &nbsp; $6.5\\text{ m}$ y $6.75\\text{ m}$.</span><br>
          <span class="subapartado">(ii) &nbsp; $6.75\\text{ m}$ y $7\\text{ m}$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Las distancias de frenado medidas de las $1000$ bicicletas se muestran en la tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Distancia de frenado medida</th>
          <th>Número de bicicletas</th>
        </tr>
        <tr>
          <td>Menos de $6.5\\text{ m}$</td>
          <td>$12$</td>
        </tr>
        <tr>
          <td>Entre $6.5\\text{ m}$ y $6.75\\text{ m}$</td>
          <td>$428$</td>
        </tr>
        <tr>
          <td>Entre $6.75\\text{ m}$ y $7\\text{ m}$</td>
          <td>$527$</td>
        </tr>
        <tr>
          <td>Más de $7\\text{ m}$</td>
          <td>$33$</td>
        </tr>
      </table>

      <p>Se decide realizar una prueba de bondad de ajuste $\\chi^2$ con un nivel de significación del $5\\%$ para decidir si las distancias de frenado de las bicicletas que circulan a $20\\text{ km}\\,\\text{h}^{-1}$ pueden modelarse mediante una distribución normal con media $6.76\\text{ m}$ y desviación típica $0.12\\text{ m}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp; <strong>Indique</strong> la hipótesis nula y la hipótesis alternativa.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp; <strong>Halle</strong> el valor $p$ de la prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp; <strong>Indique</strong> la conclusión de la prueba. <strong>Dé una razón</strong> para su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
