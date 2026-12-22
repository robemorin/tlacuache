import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Frecuencias agrupadas, diagrama de caja y valores atípicos",
    tipo: 1,
    puntos: 17,
    traza: "2022NOVAISL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Elsie, que es bibliotecaria, quiere investigar el tiempo ($T$ minutos) que ha pasado la gente en su biblioteca un día concreto.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Indique</strong> si la variable $T$ es discreta o continua.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>En la siguiente tabla se muestran los datos que ha obtenido Elsie sobre $160$ personas que fueron a su biblioteca ese día concreto.</p>

      <table class="ib-table">
        <tr>
          <th>$T$ (minutos)</th>
          <td>$0 \\le T < 20$</td>
          <td>$20 \\le T < 40$</td>
          <td>$40 \\le T < 60$</td>
          <td>$60 \\le T < 80$</td>
          <td>$80 \\le T < 100$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$50$</td>
          <td>$62$</td>
          <td>$k$</td>
          <td>$14$</td>
          <td>$8$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c)
          <div class="subapartado">(i) <strong>Escriba</strong> la clase modal.</div>
          <div class="subapartado">(ii) <strong>Escriba</strong> el valor central del intervalo para esta clase.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Utilice</strong> los datos de Elsie para <strong>calcular</strong> una estimación del tiempo medio que la gente pasó en la biblioteca.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) Utilizando la tabla, <strong>escriba</strong> el máximo número posible de personas que pasaron $35$ minutos o menos en la biblioteca ese día concreto.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Elsie supone que sus datos son representativos de los visitantes que recibirá la biblioteca en un futuro.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> la probabilidad de que un visitante pase al menos $60$ minutos en la biblioteca.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>El siguiente diagrama de caja y bigotes muestra el tiempo (en minutos) que pasaron en la biblioteca esos $160$ visitantes.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-cuartil q="[5,16,26,50,92]" lim="0,100,10" d="10" dd="2" dim="200,460" xlabel="T (minutos)"></tlacuache-cuartil>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Escriba</strong> la mediana del tiempo que pasaron en la biblioteca.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>Halle</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(i) <strong>A partir de lo anterior, muestre que</strong> el mayor tiempo que una persona pasó en la biblioteca no es un valor atípico.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Elsie cree que el diagrama de caja y bigotes indica que el tiempo que la gente pasó en la biblioteca no sigue una distribución normal.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(j) <strong>Identifique</strong> una característica del diagrama de caja y bigotes que pudiera respaldar la creencia de Elsie.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
