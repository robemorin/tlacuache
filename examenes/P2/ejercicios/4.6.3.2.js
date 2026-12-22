import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.6. Pruebas de hipótesis",
    seccion: "4.6.3. Prueba Chi-cuadrado de bondad de ajuste",
    titulo: "Frecuencia acumulada y prueba chi-cuadrado en películas",
    tipo: 1,
    puntos: 18,
    traza: "2023NOVAISL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        La duración, $t$ (en minutos), de $200$ películas familiares se registra en la siguiente tabla.
      </p>

      <table class="ib-table">
        <tr>
          <th>Duración (minutos)</th>
          <th>Frecuencia</th>
        </tr>
        <tr><td>$70 \\le t < 80$</td><td>$11$</td></tr>
        <tr><td>$80 \\le t < 85$</td><td>$51$</td></tr>
        <tr><td>$85 \\le t < 90$</td><td>$68$</td></tr>
        <tr><td>$90 \\le t < 95$</td><td>$47$</td></tr>
        <tr><td>$95 \\le t < 105$</td><td>$23$</td></tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) (i) <strong>Escriba</strong> la marca de clase (valor central) del intervalo $70 \\le t < 80$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Calcule</strong> una estimación de la duración media de las $200$ películas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Esta tabla se utiliza para elaborar el siguiente gráfico de frecuencias acumuladas.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="480" height="300" x-min="68" x-max="106" y-min="0" y-max="200"
            x-step="5" y-step="25" x-label="Duración (minutos)" y-label="Frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="70,80,85,90,95,105" y="0,11,62,130,177,200" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Utilice la curva de frecuencias acumuladas para <strong>estimar</strong> el rango intercuartil.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>“Star Feud” es una película del conjunto de datos y su duración es de $100$ minutos.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Utilice su respuesta del apartado (b) para <strong>estimar</strong> si la duración de “Star Feud” es un dato atípico (valor extremo) para estos datos. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>
        Se cree que la duración de las películas familiares sigue una distribución normal con media $88$ minutos y desviación típica $6.75$ minutos.
      </p>
      <p>
        Se decide realizar una prueba $\\chi^2$ de bondad de ajuste sobre los datos para determinar si esta muestra de $200$ películas podría provenir plausiblemente de una distribución subyacente $\\text{N}(88, \\, 6.75^2)$.
      </p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> la hipótesis nula y la hipótesis alternativa para la prueba.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Como parte de la prueba, se elabora la siguiente tabla.</p>

      <table class="ib-table">
        <tr>
          <th>Duración de la película (minutos)</th>
          <th>Frecuencia observada</th>
          <th>Frecuencia esperada</th>
        </tr>
        <tr><td>$t < 80$</td><td>$11$</td><td>$23.6$</td></tr>
        <tr><td>$80 \\le t < 85$</td><td>$51$</td><td>$42.1$</td></tr>
        <tr><td>$85 \\le t < 90$</td><td>$68$</td><td>$a$</td></tr>
        <tr><td>$90 \\le t < 95$</td><td>$47$</td><td>$46.7$</td></tr>
        <tr><td>$95 \\le t$</td><td>$23$</td><td>$b$</td></tr>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) (i) <strong>Halle</strong> el valor de $a$ y el valor de $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>A partir de lo anterior</strong>, realice la prueba con un nivel de significación del $5\\%$, indicando claramente la conclusión en contexto.</div>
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
