import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal e inversa en masas de manzanas Fuji",
    tipo: 1,
    puntos: 5,
    traza: "2022MAYAISL01-TZ2-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las masas de las manzanas Fuji siguen una distribución normal con una media de $163\\text{ g}$ y una desviación típica de $6.83\\text{ g}$.</p>
      <p>Cuando se recolectan las manzanas Fuji, se clasifican como pequeñas, medianas, grandes o extragrandes según su masa. Las manzanas grandes tienen una masa comprendida entre $172\\text{ g}$ y $183\\text{ g}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Determine</strong> la probabilidad de que una manzana Fuji seleccionada al azar sea una manzana grande.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <p>Aproximadamente el $68\\%$ de las manzanas Fuji tienen una masa dentro de la categoría mediana, que está comprendida entre $k$ y $172\\text{ g}$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
