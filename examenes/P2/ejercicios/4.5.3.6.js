import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.3. Distribución Normal",
    titulo: "Distribución normal, simetría, inversa y valor esperado",
    tipo: 1,
    puntos: 17,
    traza: "2020NOVStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Emlyn juega muchos partidos de baloncesto con el equipo de su colegio. El número de minutos que juega en cada partido sigue una distribución normal de media $m$ minutos.
      </p>
      <p>En un partido cualquiera hay un $30\\%$ de probabilidades de que juegue menos de $13.6$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Dibuje aproximadamente</strong> un diagrama donde se represente esta información.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>En un partido cualquiera hay un $70\\%$ de probabilidades de que juegue menos de $17.8$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Muestre que</strong> $m = 15.7$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>La desviación típica del número de minutos que juega Emlyn en cada partido es igual a $4$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> la probabilidad de que Emlyn:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) juegue entre $13$ minutos y $18$ minutos en un partido dado;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) juegue más de $20$ minutos en un partido dado.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Hay un $60\\%$ de probabilidades de que Emlyn juegue menos de $x$ minutos en un partido dado.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> el valor de $x$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Emlyn va a jugar hoy dos partidos de baloncesto.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> la probabilidad de que juegue entre $13$ minutos y $18$ minutos en uno de los partidos y más de $20$ minutos en el otro partido.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Emlyn y su compañero de equipo Johan entrenan los tiros a canasta desde un punto $\\text{X}$. En la siguiente tabla se muestran los resultados que obtuvo cada uno durante el fin de semana.</p>

      <table class="ib-table">
        <tr>
          <th></th>
          <th>Emlyn</th>
          <th>Johan</th>
        </tr>
        <tr>
          <th>Sábado</th>
          <td>$42$ canastas de $70$ intentos</td>
          <td>$16$ canastas de $30$ intentos</td>
        </tr>
        <tr>
          <th>Domingo</th>
          <td>$27$ canastas de $32$ intentos</td>
          <td>$51$ canastas de $68$ intentos</td>
        </tr>
      </table>

      <p>El lunes, Emlyn y Johan van a volver a entrenar y cada uno tirará $200$ veces desde el punto $\\text{X}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) <strong>Halle</strong> el número esperado de canastas que meterá Emlyn el lunes, basándose en los resultados del sábado y el domingo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Emlyn afirma que los resultados del sábado y el domingo muestran que su número esperado de canastas es mayor que el de Johan.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Determine</strong> si la afirmación de Emlyn es correcta. <strong>Justifique</strong> su razonamiento.</div>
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
