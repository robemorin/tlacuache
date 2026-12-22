import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal y normal inversa en control de velocidad",
    tipo: 1,
    puntos: 11,
    traza: "2016MAYStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una cámara de control de velocidad situada en la calle Peterson Road va registrando la velocidad de todos los vehículos que pasan por ahí. Se observa que estas velocidades siguen una distribución normal de media $67\\text{ km h}^{-1}$ y desviación típica igual a $3.4\\text{ km h}^{-1}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Dibuje aproximadamente</strong> un diagrama de esta distribución normal y sombree la región que represente la probabilidad de que la velocidad de un vehículo que pasa por esa calle esté comprendida entre $60$ y $70\\text{ km h}^{-1}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Se escoge al azar uno de los vehículos que pasan por Peterson Road.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que la velocidad de este vehículo</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) sea mayor que $60\\text{ km h}^{-1}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) sea menor que $70\\text{ km h}^{-1}$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) esté comprendida entre $60$ y $70\\text{ km h}^{-1}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Se observa que el $19\\%$ de los vehículos sobrepasan el límite de velocidad, que es de $s\\text{ km h}^{-1}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $s$, redondeando al número entero más próximo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En Peterson Road ponen una multa de $65$ dólares estadounidenses ($\\text{USD}$) por sobrepasar el límite de velocidad. En un día concreto, el importe total de las multas que se han puesto ese día ha sido de $\\text{USD } 14\\,820$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) (i) <strong>Calcule</strong> el número de multas que se han puesto ese día.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Estime</strong> el número total de vehículos que pasaron ese día por delante de la cámara de control de velocidad que hay en Peterson Road.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
