import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, tipificación y prob. condicionada",
    tipo: 1,
    puntos: 15,
    traza: "2010MAYMSL02-TZ1-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los pesos de los jugadores de una liga deportiva siguen una distribución normal con media de $76.6\\text{ kg}$ (aproximada con tres cifras significativas). Se sabe que el $80\\,\\%$ de los jugadores tienen pesos comprendidos entre $68\\text{ kg}$ y $82\\text{ kg}$. La probabilidad de que un jugador pese menos de $68\\text{ kg}$ es $0.05$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que un jugador pese más de $82\\text{ kg}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor tipificado, $z$, correspondiente a $68\\text{ kg}$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior, halle</strong> la desviación típica de los pesos.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <p>Para participar en un torneo, el peso de un jugador debe estar a menos de $1.5$ desviaciones típicas de la media.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Halle</strong> el conjunto de todos los posibles pesos de los jugadores que participan en el torneo.</div>
          <div class="subapartado">(ii) Se selecciona un jugador al azar. <strong>Halle</strong> la probabilidad de que el jugador participe en el torneo.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <p>De los jugadores de la liga, el $25\\,\\%$ son mujeres. De las mujeres, el $70\\,\\%$ participan en el torneo.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Sabiendo que un jugador seleccionado al azar participa en el torneo, <strong>halle</strong> la probabilidad de que la persona seleccionada sea mujer.</div>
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
