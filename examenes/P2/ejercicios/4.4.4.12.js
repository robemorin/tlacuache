import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y probabilidad de clases de arte y música",
    tipo: 1,
    puntos: 6,
    traza: "2018NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 6]</div>
      </div>
      <p><strong>${i}.</strong> 
        En un grupo de $35$ alumnos, hay algunos que van a clase de arte ($A$) y algunos que van a clase de música ($M$). De todos estos alumnos, hay $5$ que no van a ninguna de las dos clases. Esta información se muestra en el siguiente diagrama de Venn.
      </p>
      <div class="diagrama-box">
        <tlacuache-venn ancho="340" n="2" conjuntos="'A','M'" s1="11" s2="6" s3="13" s4="5"></tlacuache-venn>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(a)</span><strong>Escriba</strong> el número de alumnos de este grupo que van a clase de arte.</div>
        <div class="puntos">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(b)</span>Se escoge al azar a un alumno de este grupo. <strong>Halle</strong> la probabilidad de que</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(i)</span>el alumno no vaya a clase de arte;</div>
      </div>
      <div class="apartado subapartado">
        <div class="apartado-texto" style="flex:1;"><span class="apartado-label">(ii)</span>el alumno vaya a clase de arte o a clase de música, pero no a ambas.</div>
        <div class="puntos">[4]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="8" color="gray" alto="28"></tlacuache-renglon>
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
