import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, sucesos independientes y valor esperado",
    tipo: 1,
    puntos: 14,
    traza: "2020NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 14]</div>
      </div>

      <p><strong>${i}.</strong> Fiona va andando desde su casa hasta una parada de autobuses donde toma un autobús que la lleva al colegio. El tiempo, $W$ minutos, que tarda en llegar andando a la parada de autobuses sigue una distribución normal, con $W \\sim \\text{N}(12, 3^2)$.</p>
      <p>Fiona siempre sale de casa a las 07.15. El primer autobús que puede tomar sale de la parada a las 07.30.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Halle</strong> la probabilidad de que Fiona tarde entre $15$ minutos y $30$ minutos en llegar andando a la parada de autobuses.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>El tiempo, $B$ minutos, que dura el viaje en autobús hasta el colegio de Fiona sigue una distribución normal, con $B \\sim \\text{N}(50, \\sigma^2)$. La probabilidad de que el viaje en autobús dure menos de $60$ minutos es $0.941$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> $\\sigma$.</div>
        <div class="puntos">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span><strong>Halle</strong> la probabilidad de que el viaje en autobús dure menos de $45$ minutos.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>Si Fiona pierde el primer autobús, hay un segundo autobús que sale a las 07.45. Fiona tiene que estar en el colegio como mucho a las 08.30 si quiere llegar a tiempo. Si pierde los dos autobuses, ya no llega a tiempo al colegio. Las variables $W$ y $B$ son independientes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span><strong>Halle</strong> la probabilidad de que Fiona llegue a tiempo al colegio.</div>
        <div class="puntos">[5]</div>
      </div>

      <p>Este año Fiona irá al colegio un total de $183$ días.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(e)</span><strong>Calcule</strong> el número esperado de días que Fiona llegará a tiempo al colegio.</div>
        <div class="puntos">[2]</div>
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
