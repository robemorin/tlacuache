import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.5. Distribuciones de probabilidad",
    seccion: "4.5.2. Distribución Binomial",
    titulo: "Diagrama de Venn, probabilidad condicional y binomial",
    tipo: 1,
    puntos: 16,
    traza: "2022NOVAISL02-TZ0-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> En la Escuela Primaria Mirabooka hicieron una encuesta y hallaron que el $68\\%$ de los alumnos tienen un perro y el $36\\%$ de los alumnos tienen un gato. Un $14\\%$ de los alumnos tienen ambos, un perro y un gato.</p>
      <p>Esta información se puede representar en el siguiente diagrama de Venn, donde $m, n, p$ y $q$ representan el porcentaje de alumnos en cada zona.</p>

      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-venn ancho="340" n="2" conjuntos="'Perro','Gato'" s1="m" s2="n" s3="p" s4="q"></tlacuache-venn>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Halle</strong> el valor de:
          <div class="subapartado">(i) $m$</div>
          <div class="subapartado">(ii) $n$</div>
          <div class="subapartado">(iii) $p$</div>
          <div class="subapartado">(iv) $q$</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el porcentaje de alumnos que tienen un perro, un gato o ambos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) <strong>Halle</strong> la probabilidad de que un alumno elegido al azar:
          <div class="subapartado">(i) Tenga un perro, pero no tenga un gato.</div>
          <div class="subapartado">(ii) Tenga un perro, sabiendo que no tiene un gato.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <p>Cada año se escoge al azar a un alumno para que sea el capitán escolar de la Escuela Primaria Mirabooka.</p>
      <p>Tim utiliza una distribución binomial para predecir cuántos de los próximos $10$ capitanes escolares tendrán un perro. Supone que los porcentajes obtenidos en la encuesta se mantendrán constantes en los años venideros y que los sucesos “ser el capitán escolar” y “tener un perro” son independientes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (d) <strong>Utilice</strong> el modelo de Tim para <strong>hallar</strong> la probabilidad de que, en los próximos $10$ años:
          <div class="subapartado">(i) Haya $5$ capitanes escolares que tengan un perro.</div>
          <div class="subapartado">(ii) Haya más de $3$ capitanes escolares que tengan un perro.</div>
          <div class="subapartado">(iii) Haya exactamente $9$ capitanes escolares seguidos que tengan un perro.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
      </div>

      <p>John elige al azar $10$ alumnos de entre los que participaron en la encuesta.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Indique</strong> por qué John no debería utilizar la distribución binomial para hallar la probabilidad de que $5$ de estos alumnos tengan un perro.</div>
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
