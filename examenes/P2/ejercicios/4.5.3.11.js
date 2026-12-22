import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal y probabilidad condicionada",
    tipo: 1,
    puntos: 14,
    traza: "2015NOVMSL02-TZ0-10"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2015NOVMSL02-TZ0-10</span>
      </div>

      <p><strong>${i}.</strong> Las masas de las sandías que se cultivan en una determinada granja siguen una distribución normal, de media igual a $10\\text{ kg}$. Las sandías se catalogan como pequeñas, medianas o grandes.</p>
      <p>Una sandía se considera pequeña si su masa es inferior a $4\\text{ kg}$. Un cinco por ciento de las sandías se catalogan como pequeñas.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la desviación típica de las masas de las sandías.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <p>La siguiente tabla muestra qué porcentaje de las sandías cultivadas en esa granja son pequeñas, medianas y grandes.</p>

      <table class="datos">
        <tr>
          <th>pequeñas</th>
          <th>medianas</th>
          <th>grandes</th>
        </tr>
        <tr>
          <td>$5\\%$</td>
          <td>$57\\%$</td>
          <td>$38\\%$</td>
        </tr>
      </table>

      <p>Una sandía se considera grande si su masa es superior a $w\\text{ kg}$.</p>

      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $w$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>Todas las sandías medianas y grandes se envían a un tendero de una tienda de alimentación.</p>

      <div class="inciso">
        <div class="inciso-texto">(c) El tendero escoge al azar una sandía de <strong>este</strong> envío. <strong>Halle</strong> la probabilidad de que sea mediana.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(d) El tendero vende todas las sandías medianas a $\\$1.75$ la unidad y todas las sandías grandes a $\\$3.00$ la unidad. Los gastos que tiene que pagar por este envío son de $\\$300$ y el beneficio total que obtiene es de $\\$150$. <strong>Halle</strong> el número de sandías que había en el envío.</div>
        <div class="inciso-puntos">[5]</div>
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
