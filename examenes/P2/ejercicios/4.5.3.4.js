import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, valor esperado e inversa en cereales",
    tipo: 1,
    puntos: 11,
    traza: "2016NOVStudiesSL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Un fabricante produce al día $1500$ cajas de cereales para el desayuno.</p>
      <p>Los pesos de estas cajas siguen una distribución normal de media $502\\text{ gramos}$ y una desviación típica igual a $2\\text{ gramos}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Dibuje con precisión</strong> un diagrama que represente esta información.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Todas las cajas de cereales que tienen un peso comprendido entre $497.5\\text{ gramos}$ y $505\\text{ gramos}$ se venden. El ingreso del fabricante por cada caja de cereales que se vende es $\\$2.00$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) (i) <strong>Halle</strong> la probabilidad de que una caja de cereales, elegida al azar, se venda.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Calcule</strong> el ingreso diario esperado que recibirá el fabricante por estas ventas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>El fabricante recicla todas las cajas de cereales que tienen un peso que <strong>no está</strong> entre $497.5\\text{ gramos}$ y $505\\text{ gramos}$. El costo del reciclaje para el fabricante es de $\\$0.16$ por caja.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Calcule</strong> el costo diario esperado del reciclaje para el fabricante.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Otro fabricante <strong>distinto</strong> produce cajas de cereales cuyo peso sigue una distribución normal de media $350\\text{ gramos}$ y una desviación típica igual a $1.8\\text{ gramos}$.</p>
      <p>Este fabricante vende todas las cajas de cereales cuyo peso está por encima de un peso mínimo, $w$.</p>
      <p>Vende el $97\\%$ de todas las cajas de cereales que producen.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Calcule</strong> el valor de $w$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
