import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal y correlación entre mano y altura",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVMSL02-TZ0-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>
      <p><strong>${i}.</strong> 
        La siguiente tabla muestra la longitud de la mano y la altura que tienen cinco deportistas de un equipo deportivo.
      </p>
      <table class="datos">
        <tr>
          <th>Longitud de la mano ($x\\text{ cm}$)</th>
          <td>$21.0$</td>
          <td>$21.9$</td>
          <td>$21.0$</td>
          <td>$20.3$</td>
          <td>$20.8$</td>
        </tr>
        <tr>
          <th>Altura ($y\\text{ cm}$)</th>
          <td>$178.3$</td>
          <td>$185.0$</td>
          <td>$177.1$</td>
          <td>$169.0$</td>
          <td>$174.6$</td>
        </tr>
      </table>
      <p>
        La relación que existe entre $x$ e $y$ se puede modelizar mediante una recta de regresión cuya ecuación es $y = ax + b$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><span class="apartado-label">(i)</span><strong>Halle</strong> el valor de $a$ y el de $b$.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span><strong>Escriba</strong> el coeficiente de correlación.</div>
        <div class="puntos">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span>La longitud de la mano de otro deportista de este mismo equipo es de $21.5\\text{ cm}$. <strong>Utilice</strong> la ecuación de regresión para <strong>estimar</strong> la altura de este deportista.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
