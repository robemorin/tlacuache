import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, conjuntos y probabilidad en descargas",
    tipo: 1,
    puntos: 18,
    traza: "2016MAYStudiesSL02-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Se encuestó a un grupo de estudiantes de la escuela secundaria Dune Canyon. Se les preguntó cuáles de los siguientes productos habían descargado de internet: libros ($B$), música ($M$) o películas ($F$).</p>
      <p>Se obtuvieron los siguientes resultados:</p>
      <ul class="lista-datos">
        <li>$100$ estudiantes descargaron música;</li>
        <li>$95$ estudiantes descargaron películas;</li>
        <li>$68$ estudiantes descargaron películas y música;</li>
        <li>$52$ estudiantes descargaron libros y música;</li>
        <li>$50$ estudiantes descargaron películas y libros;</li>
        <li>$40$ estudiantes descargaron los tres productos;</li>
        <li>$8$ estudiantes descargaron <strong>solo</strong> libros;</li>
        <li>$25$ estudiantes no descargaron ninguno de los tres productos.</li>
      </ul>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) Utilice la información anterior para completar un diagrama de Venn.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Calcule</strong> el número de estudiantes que fueron encuestados.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) (i) En su diagrama de Venn, sombree el conjunto $(F \\cup M) \\cap B'$. No sombree ninguna etiqueta ni valor en el diagrama.</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) <strong>Halle</strong> $n\\big((F \\cup M) \\cap B'\\big)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(d) Se elige al azar a un estudiante de los encuestados. <strong>Halle</strong> la probabilidad de que</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(i) el estudiante haya descargado música;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(ii) el estudiante haya descargado libros, dado que no descargó películas;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;">(iii) el estudiante haya descargado al menos dos de los productos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>

      <p>La escuela secundaria Dune Canyon tiene $850$ estudiantes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(e) <strong>Halle</strong> el número esperado de estudiantes de la escuela secundaria Dune Canyon que descargaron música.</div>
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
