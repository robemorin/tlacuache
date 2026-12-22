import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, independencia y probabilidad sin reposición",
    tipo: 1,
    puntos: 13,
    traza: "2011MAYMSL01-TZ1-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-titulo">Sección B</div>
      <p class="seccion-nota"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las hojas de respuestas provistas. Comience cada pregunta en una página nueva.</p>
      <p>En un grupo de $16$ estudiantes, $12$ cursan arte y $8$ cursan música. Un estudiante no cursa ni arte ni música. El siguiente diagrama de Venn muestra los sucesos arte y música. Los valores $p$, $q$, $r$ y $s$ representan números de estudiantes.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-venn ancho="360" n="2" conjuntos="'arte','música'" s1="p" s2="q" s3="r" s4="s"></tlacuache-venn>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a)
          <div class="subapartado">(i) <strong>Escriba</strong> el valor de $s$.</div>
          <div class="subapartado">(ii) <strong>Halle</strong> el valor de $q$.</div>
          <div class="subapartado">(iii) <strong>Escriba</strong> el valor de $p$ y de $r$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[5]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b)
          <div class="subapartado">(i) Se selecciona un estudiante al azar. Sabiendo que el estudiante cursa música, <strong>escriba</strong> la probabilidad de que el estudiante curse arte.</div>
          <div class="subapartado">(ii) <strong>A partir de lo anterior</strong>, <strong>muestre que</strong> cursar música y cursar arte <strong>no</strong> son sucesos independientes.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) Se seleccionan dos estudiantes al azar, uno tras otro. <strong>Halle</strong> la probabilidad de que el primer estudiante curse <strong>solo</strong> música y el segundo estudiante curse <strong>solo</strong> arte.</div>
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
