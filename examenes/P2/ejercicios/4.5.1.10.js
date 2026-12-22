import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.1. Variables aleatorias discretas y valor esperado",
    titulo: "Variable aleatoria discreta, valor esperado y juego justo",
    tipo: 1,
    puntos: 15,
    traza: "2021MAYAASL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 15]</span>
    </div>

    <p><strong>${i}.</strong> <strong>En esta pregunta, todas las respuestas deben darse redondeando a cuatro cifras significativas.</strong></p>

    <p>En una lotería semanal que organiza un pueblo, los billetes cuestan $2\\,\\$$ cada uno.</p>
    <p>
      En la primera semana de esta lotería, los jugadores recibirán $D\\,\\$$ por cada billete que tengan, con la distribución de probabilidad que se muestra en la siguiente tabla. Por ejemplo, la probabilidad de que un jugador reciba $10\\,\\$$ es $0.03$. El premio gordo de la lotería en esta primera semana es de $1000\\,\\$$.
    </p>

    <table class="tabla-ib">
      <tr>
        <th>$d$</th>
        <td>$0$</td>
        <td>$2$</td>
        <td>$10$</td>
        <td>$50$</td>
        <td>Premio gordo</td>
      </tr>
      <tr>
        <th>$\\text{P}(D = d)$</th>
        <td>$0.85$</td>
        <td>$c$</td>
        <td>$0.03$</td>
        <td>$0.002$</td>
        <td>$0.0001$</td>
      </tr>
    </table>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(a)</span> <strong>Halle</strong> el valor de $c$.</div>
      <span class="puntos">[2]</span>
    </div>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(b)</span> <strong>Determine</strong> si, en la primera semana, esta lotería es un juego justo. <strong>Justifique</strong> su respuesta.</div>
      <span class="puntos">[4]</span>
    </div>

    <p>
      Si en esa primera semana no hay nadie que gane el premio gordo, las probabilidades seguirán siendo las mismas, pero el valor del premio gordo será de $2000\\,\\$$ en la segunda semana, y el valor del premio gordo seguirá duplicándose cada semana hasta que alguien lo gane. Los valores del resto de los premios se mantendrán igual.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(c)</span> Sabiendo que nadie gana el premio gordo y que su valor se sigue duplicando, <strong>escriba</strong> una expresión en función de $n$ que dé el valor del premio gordo en la $n$-ésima semana de la lotería.</div>
      <span class="puntos">[2]</span>
    </div>

    <p>
      La $w$-ésima semana es la primera semana en la que se espera que los jugadores obtengan un beneficio. Ryan sabe que si compra un billete de lotería en la semana $w$-ésima, su beneficio esperado será de $p\\,\\$$.
    </p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;"><span class="apartado-letra">(d)</span> <strong>Halle</strong> el valor de $p$.</div>
      <span class="puntos">[7]</span>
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
