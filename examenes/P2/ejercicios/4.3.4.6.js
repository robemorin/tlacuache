import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Correlación de Pearson, regresión lineal y porcentaje de error",
    tipo: 1,
    puntos: 14,
    traza: "2018NOVStudiesSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Se recopilaron las notas obtenidas por nueve alumnos de Estudios Matemáticos NM en el proyecto ($x$) y en el examen final del IB ($y$). Estos datos se utilizaron para determinar si la nota del proyecto es un buen indicador de la nota del examen. Los resultados se muestran en la siguiente tabla.
      </p>

      <table class="ib-table">
        <tr>
          <th>Nota del proyecto ($x$)</th>
          <td>10</td><td>18</td><td>14</td><td>18</td><td>10</td><td>18</td><td>6</td><td>18</td><td>14</td>
        </tr>
        <tr>
          <th>Nota del examen ($y$)</th>
          <td>47</td><td>61</td><td>61</td><td>47</td><td>54</td><td>68</td><td>47</td><td>54</td><td>47</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Utilice</strong> la calculadora de pantalla gráfica para <strong>escribir</strong>
          <div class="subapartado">(i) $\\bar{x}$, la media de las notas obtenidas en el proyecto;</div>
          <div class="subapartado">(ii) $\\bar{y}$, la media de las notas obtenidas en el examen;</div>
          <div class="subapartado">(iii) $r$, el coeficiente de correlación momento-producto de Pearson.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>La ecuación de la recta de regresión de $y$ sobre $x$ es $y = mx + c$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> el valor exacto de $m$ y de $c$ para estos datos.</div>
          <div class="subapartado">(ii) <strong>Muestre que</strong> el punto $M(\\bar{x}, \\bar{y})$ pertenece a la recta de regresión de $y$ sobre $x$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Un décimo estudiante, Jerome, obtuvo en el proyecto una nota de 17.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Utilice</strong> la recta de regresión de $y$ sobre $x$ para <strong>estimar</strong> la nota que obtendrá Jerome en el examen.</div>
          <div class="subapartado">(ii) <strong>Justifique</strong> si es válido utilizar la recta de regresión de $y$ sobre $x$ para estimar la nota que obtendrá Jerome en el examen.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>En el examen final del IB Jerome sacó un 65.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Calcule</strong> el porcentaje de error de la nota estimada del examen de Jerome.
        </div>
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
