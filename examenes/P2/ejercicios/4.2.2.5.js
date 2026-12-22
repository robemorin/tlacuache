import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Histograma, frecuencias agrupadas, media y normal",
    tipo: 1,
    puntos: 13,
    traza: "2012MAYMSL02-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">Sección B</div>
      <p class="seccion-nota"><strong>${i}.</strong> Conteste todas las preguntas en las hojas de respuestas aparte. Comience cada pregunta en una página nueva.</p>
      <p>El siguiente histograma muestra el tiempo $T$, en segundos, que tardaron $93$ niños en resolver un rompecabezas.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="270" x-min="35" x-max="125" y-min="0" y-max="22"
            x-step="10" y-step="2" x-label="Tiempo (T)" y-label="Frecuencia" grid="major">
          <tlacuache-histograma inicio="45" paso="10" frecuencias="7, 14, 17, 20, 18, 11, 6"
              fill="LightGray" stroke="black" lineWidth="1.2"></tlacuache-histograma>
        </tlacuache-ejes>
      </div>

      <p>La siguiente tabla muestra la distribución de frecuencias para $T$.</p>

      <table class="ib-table">
        <tr>
          <th>Tiempo</th>
          <td>$45 \\le T < 55$</td>
          <td>$55 \\le T < 65$</td>
          <td>$65 \\le T < 75$</td>
          <td>$75 \\le T < 85$</td>
          <td>$85 \\le T < 95$</td>
          <td>$95 \\le T < 105$</td>
          <td>$105 \\le T < 115$</td>
        </tr>
        <tr>
          <th>Frecuencia</th>
          <td>$7$</td>
          <td>$14$</td>
          <td>$p$</td>
          <td>$20$</td>
          <td>$18$</td>
          <td>$q$</td>
          <td>$6$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) &nbsp;(i) &nbsp;<strong>Escriba</strong> el valor de $p$ y el valor de $q$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp;<strong>Escriba</strong> la clase mediana.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) &nbsp;Se selecciona un niño al azar. <strong>Halle</strong> la probabilidad de que el niño tarde menos de $95$ segundos en resolver el rompecabezas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Considere el intervalo de clase $45 \\le T < 55$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) &nbsp;(i) &nbsp;<strong>Escriba</strong> la amplitud del intervalo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp;<strong>Escriba</strong> el punto medio del intervalo.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) &nbsp;<strong>A partir de lo anterior, halle</strong> una estimación para:</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) &nbsp;la media;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) &nbsp;la desviación típica.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Juan supone que $T$ sigue una distribución normal y utiliza esto para estimar la probabilidad de que un niño tarde menos de $95$ segundos en resolver el rompecabezas.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) &nbsp;<strong>Halle</strong> la estimación de Juan.</div>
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
