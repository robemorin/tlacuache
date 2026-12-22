import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución normal, binomial y probabilidad condicionada",
    tipo: 1,
    puntos: 15,
    traza: "2019NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 15]</div>
      </div>

      <p><strong>${i}.</strong> La aerolínea SpeedWay vuela de la ciudad $\\text{A}$ a la ciudad $\\text{B}$. El tiempo de vuelo sigue una distribución normal de media $260$ minutos y desviación típica $15$ minutos.</p>
      <p>Se considera que un vuelo llega con retraso si dura más de $275$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Calcule</strong> la probabilidad de que un vuelo <strong>no</strong> llegue con retraso.</div>
        <div class="puntos">[2]</div>
      </div>

      <p>Se considera que el vuelo llega <strong>puntual</strong> si dura entre $m$ y $275$ minutos. La probabilidad de que un vuelo llegue puntual es igual a $0.830$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span><strong>Halle</strong> el valor de $m$.</div>
        <div class="puntos">[3]</div>
      </div>

      <p>Cada semana hay $12$ vuelos de SpeedWay que van de la ciudad $\\text{A}$ a la ciudad $\\text{B}$. La duración de cada vuelo es independiente de la duración de cualquier otro vuelo.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span><span class="apartado-label">(i)</span><strong>Calcule</strong> la probabilidad de que al menos $7$ de estos vuelos lleguen <strong>puntuales</strong>.</div>
        <div class="puntos"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span>Sabiendo que al menos $7$ de estos vuelos han llegado puntuales, <strong>calcule</strong> la probabilidad de que haya exactamente $10$ vuelos que han llegado puntuales.</div>
        <div class="puntos">[7]</div>
      </div>

      <p>SpeedWay aumenta el número de vuelos que van de la ciudad $\\text{A}$ a la ciudad $\\text{B}$ hasta los $20$ vuelos por semana; además, mejora su eficiencia para que haya más vuelos que lleguen puntuales. La probabilidad de que al menos $19$ vuelos lleguen puntuales es igual a $0.788$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span>Se escoge un vuelo al azar. <strong>Calcule</strong> la probabilidad de que llegue puntual.</div>
        <div class="puntos">[3]</div>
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
