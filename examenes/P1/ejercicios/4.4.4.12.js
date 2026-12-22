import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, probabilidad condicionada e independencia",
    tipo: 1,
    puntos: 6,
    traza: "2017NOVStudiesSL01-TZ0-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> La Escuela Rosewood tiene $120$ alumnos. Los alumnos pueden apuntarse al club de deportes ($S$) y al club de música ($M$).</p>
      <p>Para un alumno elegido al azar de entre estos $120$, la probabilidad de que se haya apuntado a los dos clubes es igual a $\\dfrac{1}{4}$ y la probabilidad de que se haya apuntado al club de música es igual a $\\dfrac{1}{3}$.</p>
      <p>Hay $20$ alumnos que no se han apuntado a ninguno de los dos clubes.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Complete</strong> el diagrama de Venn para estos alumnos.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="diagrama-centro">
        <tlacuache-venn ancho="340" n="2" conjuntos="'S','M'" s1="" s2="" s3="" s4="20"></tlacuache-venn>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) Se elige al azar a uno de los alumnos que está apuntado al club de deportes. <strong>Halle</strong> la probabilidad de que este alumno se haya apuntado a los dos clubes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Determine</strong> si los sucesos $S$ y $M$ son independientes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="8" color="gray" alto="26"></tlacuache-renglon>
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
