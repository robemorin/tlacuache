import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Independencia, probabilidad condicionada y distribución normal",
    tipo: 1,
    puntos: 14,
    traza: "2019MAYMSL02-TZ2-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 14]</span>
      </div>

      <p><strong>${i}.</strong> En el aeropuerto de Penna, la probabilidad $\\text{P}(A)$ de que todos los pasajeros lleguen a tiempo para un vuelo es $0.70$. La probabilidad $\\text{P}(D)$ de que un vuelo salga a tiempo es $0.85$. La probabilidad de que todos los pasajeros lleguen a tiempo para un vuelo y este salga a tiempo es $0.65$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span> <strong>Muestre que</strong> el suceso $A$ y el suceso $D$ <strong>no</strong> son independientes.</div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span> <span class="apartado-label">(i)</span> <strong>Halle</strong> $\\text{P}(A \\cap D')$.</div>
        <span class="puntos"></span>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span> Sabiendo que todos los pasajeros de un vuelo llegan a tiempo, <strong>halle</strong> la probabilidad de que el vuelo <strong>no</strong> salga a tiempo.</div>
        <span class="puntos">[5]</span>
      </div>

      <p>El número de horas que vuelan los pilotos por semana sigue una distribución normal con media $25$ horas y desviación típica $\\sigma$. El $90\\%$ de los pilotos vuela menos de $28$ horas a la semana.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span> <strong>Halle</strong> el valor de $\\sigma$.</div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span> Todos los vuelos tienen dos pilotos. <strong>Halle</strong> el porcentaje de vuelos en los que <strong>ambos</strong> pilotos volaron más de $30$ horas la semana pasada.</div>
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
