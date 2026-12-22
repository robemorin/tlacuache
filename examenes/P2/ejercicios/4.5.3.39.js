import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, binomial y probabilidad condicionada",
    tipo: 1,
    puntos: 18,
    traza: "2022MAYAASL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 18]</span>
      </div>

      <p><strong>${i}.</strong> El tiempo que tarda Suzi en ir al trabajo en coche desde su casa cada mañana sigue una distribución normal de media $35$ minutos y desviación típica igual a $\\sigma$ minutos.</p>
      <p>El $25\\%$ de los días Suzi tarda más de $40$ minutos en ir al trabajo en coche.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> el valor de $\\sigma$.</div>
        <span class="puntos">[4]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> Para un día elegido al azar, <strong>halle</strong> la probabilidad de que ese día Suzi tarde más de $45$ minutos en ir al trabajo en coche.</div>
        <span class="puntos">[2]</span>
      </div>

      <p>Suzi llega con retraso al trabajo si tarda más de $45$ minutos en ir al trabajo en coche. El tiempo que tarda en ir al trabajo en coche cada día es independiente del tiempo que tarda el resto de los días.</p>
      <p>La semana próxima Suzi trabajará cinco días.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> <strong>Halle</strong> la probabilidad de que llegue con retraso al trabajo al menos un día de la semana próxima.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> Sabiendo que la semana próxima Suzi llegará con retraso al trabajo al menos un día, <strong>halle</strong> la probabilidad de que llegue con retraso menos de tres veces.</div>
        <span class="puntos">[5]</span>
      </div>

      <p>Este mes Suzi trabajará $22$ días. Recibirá una bonificación si llega puntual al trabajo al menos $20$ de esos días.</p>
      <p>En lo que va de mes, ha trabajado $16$ días y ha llegado puntual al trabajo $15$ de esos días.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(e)</span> <strong>Halle</strong> la probabilidad de que Suzi reciba esa bonificación.</div>
        <span class="puntos">[4]</span>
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
