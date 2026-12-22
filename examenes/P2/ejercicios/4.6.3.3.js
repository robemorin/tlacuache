import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.3. Prueba Chi-cuadrado de bondad de ajuste",
    titulo: "Frecuencia acumulada y prueba chi-cuadrado en estaturas",
    tipo: 1,
    puntos: 18,
    traza: "2023NOVAISL02-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Las estaturas, $h$, de $200$ estudiantes universitarios se registran en la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Estatura (cm)</th>
          <th>Frecuencia</th>
        </tr>
        <tr>
          <td>$140 \\le h < 160$</td>
          <td>$11$</td>
        </tr>
        <tr>
          <td>$160 \\le h < 170$</td>
          <td>$51$</td>
        </tr>
        <tr>
          <td>$170 \\le h < 180$</td>
          <td>$68$</td>
        </tr>
        <tr>
          <td>$180 \\le h < 190$</td>
          <td>$47$</td>
        </tr>
        <tr>
          <td>$190 \\le h < 210$</td>
          <td>$23$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Escriba</strong> la marca de clase del intervalo $140 \\le h < 160$.</div>
          <div class="subapartado">(ii) <strong>Calcule</strong> una estimación de la estatura media de los $200$ estudiantes.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Esta tabla se utiliza para crear el siguiente gráfico de frecuencia acumulada.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="300" x-min="135" x-max="215" y-min="0" y-max="210"
            x-step="10" y-step="25" x-label="Estatura (cm)" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="140,160,170,180,190,210" y="0,11,62,130,177,200" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice la curva de frecuencia acumulada para <strong>estimar</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Laszlo es un estudiante del conjunto de datos y su estatura es de $204\\text{ cm}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Utilice su respuesta del apartado (b) para <strong>estimar</strong> si la estatura de Laszlo es un valor atípico para estos datos. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Se cree que las estaturas de los estudiantes universitarios siguen una distribución normal con media $176\\text{ cm}$ y desviación típica $13.5\\text{ cm}$.</p>
      <p>Se decide realizar una prueba $\\chi^2$ de bondad de ajuste con los datos para determinar si esta muestra de $200$ estudiantes podría haber sido extraída plausiblemente de una distribución subyacente $\\text{N}(176, 13.5^2)$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> la hipótesis nula y la hipótesis alternativa para la prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Como parte de la prueba, se crea la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Estatura del estudiante (cm)</th>
          <th>Frecuencia observada</th>
          <th>Frecuencia esperada</th>
        </tr>
        <tr>
          <td>$h < 160$</td>
          <td>$11$</td>
          <td>$23.6$</td>
        </tr>
        <tr>
          <td>$160 \\le h < 170$</td>
          <td>$51$</td>
          <td>$42.1$</td>
        </tr>
        <tr>
          <td>$170 \\le h < 180$</td>
          <td>$68$</td>
          <td>$a$</td>
        </tr>
        <tr>
          <td>$180 \\le h < 190$</td>
          <td>$47$</td>
          <td>$46.7$</td>
        </tr>
        <tr>
          <td>$190 \\le h$</td>
          <td>$23$</td>
          <td>$b$</td>
        </tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (e)
          <div class="subapartado">(i) <strong>Halle</strong> el valor de $a$ y el valor de $b$.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior</strong>, realice la prueba con un nivel de significación del $5\\%$, <strong>indicando</strong> claramente la conclusión en contexto.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[8]</div>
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
