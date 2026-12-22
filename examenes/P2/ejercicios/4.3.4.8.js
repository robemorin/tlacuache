import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal, correlación de Pearson y causalidad (Robot)",
    tipo: 1,
    puntos: 19,
    traza: "2020NOVStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Don ha participado en un proyecto donde se midieron la velocidad del viento, $x\\text{ km h}^{-1}$, y el tiempo, $y$ minutos, que tardaba en cargarse completamente un robot que funciona con energía solar.
      </p>
      <p>Estas medidas se realizaron seis veces. Los resultados se recogen en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Velocidad del viento, $x$, ($\\text{km h}^{-1}$)</th>
          <td>$6$</td>
          <td>$10$</td>
          <td>$16$</td>
          <td>$24$</td>
          <td>$28$</td>
          <td>$30$</td>
        </tr>
        <tr>
          <th>Tiempo, $y$, (minutos)</th>
          <td>$28$</td>
          <td>$26$</td>
          <td>$30$</td>
          <td>$33$</td>
          <td>$38$</td>
          <td>$37$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>En un papel milimetrado, dibuje con precisión</strong> un diagrama de dispersión que ilustre los resultados del proyecto de Don. Utilice la siguiente escala: $1\\text{ cm}$ para representar $2$ unidades en el eje $x$, y $1\\text{ cm}$ para representar $5$ unidades en el eje $y$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong>:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $\\bar{x}$, la velocidad media del viento;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $\\bar{y}$, el tiempo medio que tardó el robot en cargarse completamente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>$\\text{M}$ es el punto que tiene por coordenadas $(\\bar{x}, \\bar{y})$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Sitúe y rotule</strong> el punto $\\text{M}$ en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) (i) <strong>Calcule</strong> el coeficiente de correlación momento-producto de Pearson, $r$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Describa</strong> la correlación entre la velocidad del viento y el tiempo que tarda el robot en cargarse completamente.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) (i) <strong>Escriba</strong> la ecuación de la recta de regresión de $y$ sobre $x$ en la forma $y = mx + c$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Dibuje con precisión</strong> esta recta de regresión en el diagrama de dispersión.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) <strong>A partir de lo anterior, o de cualquier otro modo, estime</strong> cuál será el tiempo de carga cuando la velocidad del viento sea igual a $27\\text{ km h}^{-1}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>Basándose en su investigación, Don concluyó lo siguiente: «No existe causalidad entre la velocidad del viento y el tiempo que tarda el robot en cargarse completamente».</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) En el contexto de la pregunta, <strong>explique brevemente</strong> el significado de «no existe causalidad».</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
