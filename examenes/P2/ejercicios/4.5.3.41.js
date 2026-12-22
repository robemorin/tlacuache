import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal inversa, condicional y binomial",
    tipo: 1,
    puntos: 16,
    traza: "2022NOVAASL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 16]</span>
      </div>

      <p><strong>${i}.</strong> En una gran empresa, el tiempo que trabajan los empleados ($T$ horas por semana) sigue una distribución normal de media $42$ y desviación típica igual a $10.7$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span><strong>Halle</strong> la probabilidad de que un empleado elegido al azar trabaje más de $40$ horas por semana.</div>
        <div class="puntos">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span>Se escoge al azar un grupo de cuatro empleados. A estos empleados se les va preguntando, de uno en uno, si trabajan más de $40$ horas por semana. <strong>Halle</strong> la probabilidad de que el cuarto empleado sea el único del grupo que trabaja más de $40$ horas por semana.</div>
        <div class="puntos">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span>Hay un grupo grande de empleados que trabajan más de $40$ horas por semana.</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(i)</span>Se escoge al azar a un empleado de este grupo grande. <strong>Halle</strong> la probabilidad de que dicho empleado trabaje menos de $55$ horas por semana.</div>
        <div class="puntos"></div>
      </div>
      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="subapartado-letra">(ii)</span>Se escoge al azar a diez empleados de este grupo grande. <strong>Halle</strong> la probabilidad de que exactamente cinco de ellos trabajen menos de $55$ horas por semana.</div>
        <div class="puntos">[7]</div>
      </div>

      <p style="margin-top:10px;">Se sabe que $\\text{P}(a \\le T \\le b) = 0.904$ y que $\\text{P}(T > b) = 2\\text{P}(T < a)$, donde $a$ y $b$ son números de horas trabajadas por semana. A los empleados que trabajan menos de $a$ horas por semana se les considera trabajadores a tiempo parcial.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span><strong>Halle</strong> el tiempo máximo (en horas por semana) que puede trabajar un empleado para que se le pueda seguir considerando trabajador a tiempo parcial.</div>
        <div class="puntos">[4]</div>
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
