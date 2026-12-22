import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.1. Frecuencias simples y acumuladas",
    titulo: "Frecuencia acumulada, percentiles y media estimada",
    tipo: 1,
    puntos: 17,
    traza: "2022MAYAISL02-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> 
        Mackenzie llevó a cabo un experimento sobre los tiempos de reacción de un grupo de adolescentes. Los resultados del experimento se muestran en el siguiente gráfico de frecuencia acumulada.
      </p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-ejes width="460" height="310" x-min="0" x-max="1.1" y-min="0" y-max="40"
            x-step="0.1" y-step="5" x-label="Tiempo de reacción (segundos)" y-label="Frecuencia acumulada" grid="major">
          <tlacuache-poli_fa x="0,0.1,0.2,0.3,0.4,0.42,0.5,0.58,0.6,0.7,0.8,0.9,1.0" y="0,1,3,5.5,9,10,14.5,20,22,30,36,38.8,40" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice el gráfico para <strong>estimar</strong></div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) la mediana del tiempo de reacción;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) el rango intercuartil de los tiempos de reacción.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el número estimado de adolescentes que tienen un tiempo de reacción mayor que $0.4$ segundos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Determine</strong> el percentil $90$ de los tiempos de reacción a partir del gráfico de frecuencia acumulada.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Mackenzie creó el gráfico de frecuencia acumulada utilizando la siguiente tabla de frecuencias agrupadas.</p>
      <table class="ib-table">
        <thead>
          <tr>
            <th>Tiempo de reacción, $t$ (s)</th>
            <th>Frecuencia</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>$0 < t \\le 0.2$</td><td>$3$</td></tr>
          <tr><td>$0.2 < t \\le 0.4$</td><td>$a$</td></tr>
          <tr><td>$0.4 < t \\le 0.6$</td><td>$13$</td></tr>
          <tr><td>$0.6 < t \\le 0.8$</td><td>$14$</td></tr>
          <tr><td>$0.8 < t \\le 1.0$</td><td>$b$</td></tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> el valor de</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) $a$;</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;"></div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) $b$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Escriba</strong> la clase modal a partir de la tabla.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) Utilice su calculadora de pantalla gráfica para <strong>hallar</strong> una estimación de la media del tiempo de reacción.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>
        Al finalizar el experimento, Mackenzie se dio cuenta de que algunos valores se habían agrupado incorrectamente en la tabla de frecuencias. Algunos tiempos de reacción registrados en el intervalo $0 < t \\le 0.2$ deberían haberse registrado en el intervalo $0.2 < t \\le 0.4$.
      </p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Sugiera</strong> cómo cambiarán, si es que cambian, la media estimada y la mediana estimada de los tiempos de reacción si se corrigen los errores. <strong>Justifique</strong> su respuesta.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
