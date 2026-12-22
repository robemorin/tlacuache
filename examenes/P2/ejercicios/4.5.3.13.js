import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribuciones normales independientes en competición",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL02-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016MAYMSL02-TZ2-06</span>
      </div>

      <p><strong>${i}.</strong> Una competición consta de dos pruebas independientes: disparar a $100$ blancos y correr durante una hora.</p>
      <p>El número de blancos a los que acierta un participante es la puntuación $S$. Las puntuaciones $S$ siguen una distribución normal con media $65$ y desviación típica $10$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) Se elige un participante al azar. <strong>Halle</strong> la probabilidad de que su puntuación $S$ sea menor que $50$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>La distancia en $\\text{km}$ que corre un participante en una hora es la puntuación $R$. Las puntuaciones $R$ siguen una distribución normal con media $12$ y desviación típica $2.5$. La puntuación $R$ es independiente de la puntuación $S$.</p>
      <p>Los participantes son descalificados si su puntuación $S$ es menor que $50$ <strong>y</strong> su puntuación $R$ es menor que $x\\,\\text{km}$.</p>

      <div class="inciso">
        <div class="inciso-texto">(b) Sabiendo que el $1\\,\\%$ de los participantes son descalificados, <strong>halle</strong> el valor de $x$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
