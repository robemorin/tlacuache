import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Correlación y regresión",
    seccion: "4.3.4. Línea de regresión lineal",
    titulo: "Regresión lineal, frecuencia acumulada y binomial en miel",
    tipo: 1,
    puntos: 14,
    traza: "2017NOVMSL02-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Adam es un apicultor que fue recopilando los datos de producción mensual de miel de sus colmenas. En la siguiente tabla se muestran los datos correspondientes a seis de sus colmenas.</p>

    <table class="ib-table">
      <tr>
        <th>Número de abejas ($N$)</th>
        <td>$190$</td>
        <td>$220$</td>
        <td>$250$</td>
        <td>$285$</td>
        <td>$305$</td>
        <td>$320$</td>
      </tr>
      <tr>
        <th>Producción mensual de miel en gramos ($P$)</th>
        <td>$900$</td>
        <td>$1100$</td>
        <td>$1200$</td>
        <td>$1500$</td>
        <td>$1700$</td>
        <td>$1800$</td>
      </tr>
    </table>

    <p>La relación entre las variables está modelizada por una recta de regresión cuya ecuación es $P = aN + b$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
      <div class="apartado-pts">[3]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>Utilice</strong> esta recta de regresión para <strong>estimar</strong> cuál será la producción mensual de miel de una colmena que tenga $270$ abejas.</div>
      <div class="apartado-pts">[2]</div>
    </div>

    <p>Adam tiene $200$ colmenas en total. Recoge datos sobre la producción mensual de miel de todas las colmenas. Dichos datos se muestran en el siguiente gráfico de frecuencias acumuladas.</p>

    <div class="figura-box">
      <tlacuache-ejes width="460" height="320" x-min="400" x-max="2100" y-min="0" y-max="210"
          x-step="200" y-step="20" x-label="Producción mensual de miel (g)" y-label="Número de colmenas" grid="major">
        <tlacuache-poli_fa x="600,800,1000,1080,1200,1400,1600,1640,1800,2000" y="0,10,30,40,60,120,160,168,185,200" color="black" lineWidth="1.8"></tlacuache-poli_fa>
      </tlacuache-ejes>
    </div>

    <p>Las colmenas de Adam se definen como colmenas de producción baja, normal o alta, según los criterios que aparecen en la siguiente tabla.</p>

    <table class="ib-table">
      <tr>
        <th>Tipo de colmena</th>
        <td>baja</td>
        <td>normal</td>
        <td>alta</td>
      </tr>
      <tr>
        <th>Producción mensual de miel en gramos ($P$)</th>
        <td>$P \\le 1080$</td>
        <td>$1080 &lt; P \\le k$</td>
        <td>$P &gt; k$</td>
      </tr>
    </table>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) <strong>Escriba</strong> el número de colmenas de producción baja.</div>
      <div class="apartado-pts">[1]</div>
    </div>

    <p>Adam sabe que $128$ de sus colmenas son de producción normal.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">
        (d) <strong>Halle</strong>
        <div class="subapartado">(i) el valor de $k$;</div>
        <div class="subapartado">(ii) el número de colmenas que son de producción alta.</div>
      </div>
      <div class="apartado-pts">[5]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(e) Adam decide aumentar el número de abejas que hay en cada una de las colmenas de producción baja. Las investigaciones realizadas sugieren que existe una probabilidad igual a $0.75$ de que una colmena de producción baja pase a ser una colmena de producción normal. <strong>Calcule</strong> la probabilidad de que $30$ colmenas de producción baja se conviertan en colmenas de producción normal.</div>
      <div class="apartado-pts">[3]</div>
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
