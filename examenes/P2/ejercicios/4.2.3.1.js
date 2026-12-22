import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.3. Medidas de tendencia central (media, mediana, moda)",
    titulo: "Media estimada de datos agrupados en tabla de frecuencias",
    tipo: 1,
    puntos: 12,
    traza: "2007MAYMSL02-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En una fábrica hay $50$ cajas. Sus pesos, $w\\text{ kg}$, se dividen en $5$ clases, tal y como se muestra en la siguiente tabla.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>Clase</th>
            <th>Peso (kg)</th>
            <th>Número de cajas</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>A</td><td>$9.5 \\le w < 18.5$</td><td>$7$</td></tr>
          <tr><td>B</td><td>$18.5 \\le w < 27.5$</td><td>$12$</td></tr>
          <tr><td>C</td><td>$27.5 \\le w < 36.5$</td><td>$13$</td></tr>
          <tr><td>D</td><td>$36.5 \\le w < 45.5$</td><td>$10$</td></tr>
          <tr><td>E</td><td>$45.5 \\le w < 54.5$</td><td>$8$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Compruebe que</strong> la media estimada del peso de las cajas es igual a $32\\text{ kg}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) En la fábrica hay $x$ cajas marcadas como ‘Frágil’. Todas ellas pertenecen a la clase E. La media estimada del peso del resto de las cajas de la fábrica es igual a $30\\text{ kg}$. <strong>Calcule</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Llegan a la fábrica $y$ cajas nuevas, todas ellas con un peso perteneciente a la clase D. La media estimada del peso de <strong>todas</strong> las cajas que hay ahora en la fábrica es inferior a $33\\text{ kg}$. <strong>Halle</strong> el valor de $y$ más grande posible.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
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
