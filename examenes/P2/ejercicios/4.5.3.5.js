import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal y prueba chi-cuadrado en baloncesto",
    tipo: 1,
    puntos: 14,
    traza: "2018MAYStudiesSL02-TZ0-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El peso, $W$, de los jugadores de baloncesto que participan en un torneo sigue una distribución normal de media $65\\text{ kg}$ y una desviación típica de $5\\text{ kg}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Halle</strong> la probabilidad de que un jugador de baloncesto participante pese menos de $61\\text{ kg}$.</div>
          <p style="margin: 6px 0 6px 24px;">A una sesión de entrenamiento acuden $40$ jugadores de baloncesto.</p>
          <div class="subapartado">(ii) <strong>Halle</strong> el número esperado de jugadores que hay en esta sesión de entrenamiento con un peso inferior a $61\\text{ kg}$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) La probabilidad de que un jugador de baloncesto tenga un peso que esté a menos de $1.5$ desviaciones típicas de la media es igual a $q$.
          <div class="subapartado">(i) <strong>Dibuje aproximadamente</strong> la curva de una distribución normal para representar esta probabilidad.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el valor de $q$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Sabiendo que $\\text{P}(W > k) = 0.225$, <strong>halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Una entrenadora de baloncesto estuvo observando a $60$ de sus jugadores para determinar si su rendimiento y su peso eran variables independientes la una de la otra. Fue anotando sus observaciones, tal y como se muestra en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th rowspan="2" colspan="2" style="background:#fff; border-top:none; border-left:none;"></th>
          <th colspan="2">Rendimiento</th>
        </tr>
        <tr>
          <th>Satisfactorio</th>
          <th>Excelente</th>
        </tr>
        <tr>
          <th rowspan="3">Peso</th>
          <th>Por debajo de la media</th>
          <td>$6$</td>
          <td>$10$</td>
        </tr>
        <tr>
          <th>Promedio</th>
          <td>$7$</td>
          <td>$15$</td>
        </tr>
        <tr>
          <th>Por encima de la media</th>
          <td>$12$</td>
          <td>$10$</td>
        </tr>
      </table>

      <p>Ella decide realizar una prueba de independencia de $\\chi^2$ a un nivel de significación del $5\\%$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Para esta prueba,</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto subapartado">(i) <strong>indique</strong> la hipótesis nula;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto subapartado">(ii) <strong>halle</strong> el valor del parámetro $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Indique</strong> la conclusión de esta prueba. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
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
