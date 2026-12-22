import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, independencia y probabilidad condicionada",
    tipo: 1,
    puntos: 7,
    traza: "2023MAYAIHL01-TZ2-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> El siguiente diagrama de Venn muestra dos sucesos independientes, $R$ y $S$. Los valores en el diagrama representan probabilidades.</p>
    <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
      <tlacuache-venn ancho="340" n="2" conjuntos="'R','S'" s1="x" s2="0.2" s3="0.6" s4="y"></tlacuache-venn>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) &nbsp;<strong>Halle</strong> el valor de $x$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) &nbsp;<strong>Halle</strong> el valor de $y$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) &nbsp;<strong>Halle</strong> $P(R' \\mid S')$.</div>
      <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
    </div>
    <div class="respuesta-box">
      <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
