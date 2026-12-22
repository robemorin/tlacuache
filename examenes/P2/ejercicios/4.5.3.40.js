import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, binomial y Bayes en magdalenas",
    tipo: 1,
    puntos: 16,
    traza: "2022MAYAASL02-TZ1-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 16]</div>
    </div>

    <p><strong>${i}.</strong> Una panadería elabora dos tipos de magdalenas: magdalenas de chocolate y magdalenas de plátano.</p>

    <p>Los pesos, $C$ gramos, de las magdalenas de chocolate siguen una distribución normal con media $62\\,\\text{g}$ y desviación estándar $2.9\\,\\text{g}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> la probabilidad de que una magdalena de chocolate elegida al azar pese menos de $61\\,\\text{g}$.</div>
      <div class="puntos">[2]</div>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>En una selección aleatoria de $12$ magdalenas de chocolate, <strong>halle</strong> la probabilidad de que exactamente $5$ pesen menos de $61\\,\\text{g}$.</div>
      <div class="puntos">[2]</div>
    </div>

    <p>Los pesos, $B$ gramos, de las magdalenas de plátano siguen una distribución normal con media $68\\,\\text{g}$ y desviación estándar $3.4\\,\\text{g}$.</p>

    <p>Cada día, el $60\\%$ de las magdalenas elaboradas son de chocolate.</p>

    <p>Un día determinado, se elige una magdalena al azar entre todas las elaboradas en la panadería.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span><span class="subapartado-letra">(i)</span><strong>Halle</strong> la probabilidad de que la magdalena elegida al azar pese menos de $61\\,\\text{g}$.</div>
      <div class="puntos"></div>
    </div>
    <div class="subapartado">
      <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span>Sabiendo que una magdalena elegida al azar pesa menos de $61\\,\\text{g}$, <strong>halle</strong> la probabilidad de que sea de chocolate.</div>
      <div class="puntos">[7]</div>
    </div>

    <p>
      La máquina que elabora las magdalenas de chocolate se ajusta de modo que el peso medio de las magdalenas de chocolate sigue siendo el mismo, pero su desviación estándar cambia a $\\sigma\\,\\text{g}$. La máquina que elabora las magdalenas de plátano no se ajusta. La probabilidad de que el peso de una magdalena elegida al azar de estas máquinas sea menor que $61\\,\\text{g}$ es ahora $0.157$.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span><strong>Halle</strong> el valor de $\\sigma$.</div>
      <div class="puntos">[5]</div>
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
