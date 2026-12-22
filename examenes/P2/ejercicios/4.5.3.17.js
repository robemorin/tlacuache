import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, tipificación y binomial en naranjas",
    tipo: 1,
    puntos: 17,
    traza: "2018MAYMSL02-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 17]</div>
      </div>
      <p><strong>${i}.</strong> Los pesos, en gramos, de las naranjas cultivadas en un huerto siguen una distribución normal con media de $297\\text{ g}$. Se sabe que el $79\\%$ de las naranjas pesa más de $289\\text{ g}$ y que el $9.5\\%$ de las naranjas pesa más de $310\\text{ g}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que una naranja pese entre $289\\text{ g}$ y $310\\text{ g}$.</div>
        <div class="apartado-pts">[2]</div>
      </div>

      <p>Los pesos de las naranjas tienen una desviación típica de $\\sigma$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Halle</strong> el valor tipificado correspondiente a $289\\text{ g}$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, halle</strong> el valor de $\\sigma$.</div>
        </div>
        <div class="apartado-pts">[5]</div>
      </div>

      <p>El verdulero de una tienda local comprará las naranjas cuyos pesos superen el percentil $35$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Aproximado al gramo más cercano, <strong>halle</strong> el peso mínimo de una naranja que comprará el verdulero.</div>
        <div class="apartado-pts">[3]</div>
      </div>

      <p>El huerto empaca las naranjas en cajas de $36$ unidades.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la probabilidad de que el verdulero compre más de la mitad de las naranjas de una caja seleccionada al azar.</div>
        <div class="apartado-pts">[5]</div>
      </div>

      <p>El verdulero selecciona dos cajas al azar.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> la probabilidad de que el verdulero compre más de la mitad de las naranjas en cada caja.</div>
        <div class="apartado-pts">[2]</div>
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
