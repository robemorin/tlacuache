import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, probabilidad condicionada y binomial",
    tipo: 1,
    puntos: 15,
    traza: "2018NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 15]</div>
      </div>
      <p><strong>${i}.</strong> 
        Se lleva a cabo un estudio a nivel nacional sobre tiempos de reacción. Los participantes se dividen en dos grupos de edad. En el Grupo $\\text{X}$ los participantes tienen menos de $40$ años. Sus tiempos de reacción siguen una distribución normal de media $0.489$ segundos y desviación típica $0.07$ segundos.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span>Se escoge al azar a una persona del Grupo $\\text{X}$. <strong>Halle</strong> la probabilidad de que su tiempo de reacción sea mayor que $0.65$ segundos.</div>
        <div class="puntos">[2]</div>
      </div>
      <p>
        Los participantes del Grupo $\\text{Y}$ tienen $40$ años o más. Sus tiempos de reacción siguen una distribución normal de media $0.592$ segundos y desviación típica $\\sigma$ segundos.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span>La probabilidad de que el tiempo de reacción de una persona del Grupo $\\text{Y}$ sea mayor que $0.65$ segundos es igual a $0.396$. <strong>Halle</strong> el valor de $\\sigma$.</div>
        <div class="puntos">[4]</div>
      </div>
      <p>
        En este estudio, un $38\\%$ de los participantes están en el Grupo $\\text{X}$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(c)</span>Un participante escogido al azar tiene un tiempo de reacción mayor que $0.65$ segundos. <strong>Halle</strong> la probabilidad de que este participante esté en el Grupo $\\text{X}$.</div>
        <div class="puntos">[6]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(d)</span>Se escogen al azar a diez de los participantes que tienen un tiempo de reacción mayor que $0.65$ segundos. <strong>Halle</strong> la probabilidad de que al menos dos de ellos pertenezcan al Grupo $\\text{X}$.</div>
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
