import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Distribución binomial y prueba t en ensayo de remedio",
    tipo: 1,
    puntos: 17,
    traza: "2023MAYAISL02-TZ2-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se afirma que un nuevo remedio cura al $82\\%$ de los pacientes con un determinado problema médico.</p>
      <p>Este remedio se va a utilizar en $115$ pacientes, y se supone que la afirmación del $82\\%$ es cierta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> la probabilidad de que exactamente $90$ de estos pacientes se curen.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> la probabilidad de que al menos $95$ de estos pacientes se curen.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la varianza del posible número de pacientes que se curarán.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La probabilidad de que al menos $n$ pacientes se curen es menor que el $30\\%$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el menor valor de $n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Una clínica está interesada en comprobar si el tiempo medio de recuperación de sus pacientes que probaron el nuevo remedio es menor que el de sus pacientes que continuaron con un remedio anterior. La clínica selecciona aleatoriamente a algunos de sus pacientes y registra su tiempo de recuperación en días. Los resultados se muestran en las tablas siguientes.</p>

      <table class="ib-table">
        <tr>
          <th rowspan="2">Grupo N<br>(nuevo remedio)</th>
          <th colspan="9">Tiempo de recuperación (días)</th>
        </tr>
        <tr>
          <td>$12$</td><td>$13$</td><td>$9$</td><td>$13$</td><td>$14$</td><td>$15$</td><td>$17$</td>
          <td class="tachada">—</td><td class="tachada">—</td>
        </tr>
      </table>

      <table class="ib-table">
        <tr>
          <th rowspan="2">Grupo O<br>(remedio anterior)</th>
          <th colspan="9">Tiempo de recuperación (días)</th>
        </tr>
        <tr>
          <td>$17$</td><td>$11$</td><td>$10$</td><td>$18$</td><td>$20$</td><td>$22$</td><td>$14$</td><td>$15$</td><td>$18$</td>
        </tr>
      </table>

      <p>Se supone que los datos siguen una distribución normal y que la varianza poblacional es la misma para ambos grupos. Se utiliza una prueba $t$ para comparar las medias de los dos grupos a un nivel de significación del $10\\%$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Indique</strong> las hipótesis nula y alternativa apropiadas para esta prueba $t$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el valor $p$ para esta prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Indique</strong> la conclusión de esta prueba. Dé una razón para su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(h) <strong>Explique</strong> qué representa el valor $p$.</div>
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
