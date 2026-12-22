import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.2. Estadística descriptiva",
    seccion: "4.2.2. Histogramas y diagramas de caja y bigotes",
    titulo: "Frecuencia acumulada y diagrama de caja en altura de plantas",
    tipo: 1,
    puntos: 15,
    traza: "2016MAYStudiesSL02-TZ0-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La siguiente tabla muestra el número de plantas que se han cultivado para un proyecto escolar y la altura ($h$, en metros) de dichas plantas.</p>

      <table class="ib-table">
        <thead>
          <tr>
            <th>Altura ($h$, en metros)</th>
            <th>Frecuencia</th>
            <th>Frecuencia acumulada</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>$0.40 \\le h < 0.60$</td>
            <td>$12$</td>
            <td>$12$</td>
          </tr>
          <tr>
            <td>$0.60 \\le h < 0.80$</td>
            <td>$37$</td>
            <td>$49$</td>
          </tr>
          <tr>
            <td>$0.80 \\le h < 1.00$</td>
            <td>$46$</td>
            <td>$p$</td>
          </tr>
          <tr>
            <td>$1.00 \\le h < 1.20$</td>
            <td>$17$</td>
            <td>$112$</td>
          </tr>
          <tr>
            <td>$1.20 \\le h < 1.40$</td>
            <td>$8$</td>
            <td>$120$</td>
          </tr>
        </tbody>
      </table>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $p$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Esta información se muestra en la siguiente curva de frecuencias acumuladas.</p>

      <div class="diagrama-centro">
        <tlacuache-ejes width="460" height="310" x-min="0" x-max="1.45" y-min="0" y-max="125"
            x-step="0.1" y-step="10" x-label="Altura de las plantas (metros)" y-label="Frecuencia acumulada" grid="both">
          <tlacuache-poli_fa x="0.4,0.5,0.6,0.7,0.74,0.8,0.82,0.9,0.96,1.0,1.1,1.14,1.2,1.3,1.4"
              y="0,5,12,23,30,49,60,81,90,95,105,108,112,117,120" color="black" lineWidth="1.8"></tlacuache-poli_fa>
        </tlacuache-ejes>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Utilice</strong> el gráfico para <strong>hallar</strong> la mediana de la altura de las plantas.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>Al finalizar el proyecto, el colegio regalará algunas de las plantas a una ONG local llamada Greentrust y otras las replantará en el jardín del colegio.</p>
      <p>Todas las plantas que midan más de $1.14\\text{ metros}$ de altura se replantarán en el jardín del colegio.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Utilice</strong> el gráfico para <strong>hallar</strong> el número de plantas que se replantarán en el jardín del colegio.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>El colegio regalará a Greentrust todas aquellas plantas cuya altura sea mayor que el primer cuartil y menor que el tercer cuartil.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) <strong>Escriba</strong> el número de plantas que el colegio regalará a Greentrust.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>El rango de alturas de las plantas que el colegio ha regalado a Greentrust es $a \\le h \\le 0.96$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Escriba</strong> el valor de $a$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <p>La planta más baja mide $0.45\\text{ metros}$ y la planta más alta mide $1.35\\text{ metros}$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(f) En un papel milimetrado <strong>dibuje con precisión</strong> un diagrama de caja y bigotes para estos datos, utilizando una escala de $1\\text{ cm}$ para representar $0.1\\text{ metros}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <p>Greentrust ha recibido en total $180$ plantas procedentes de todos los colegios de la ciudad y decide venderlas en un mercado. Greentrust paga $12$ euros por un puesto en el mercado donde poder vender las plantas. Al finalizar la jornada Greentrust ha obtenido un beneficio de $420$ euros.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(g) <strong>Calcule</strong> el precio de venta de cada planta, en euros, sabiendo que se vendieron $\\dfrac{3}{4}$ de las plantas que había y que todas ellas tenían el mismo precio de venta.</div>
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
