import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y probabilidad condicionada",
    tipo: 1,
    puntos: 7,
    traza: "2012MAYMSL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Los sucesos $A$ y $B$ son tales que $\\text{P}(A) = 0.3$, $\\text{P}(B) = 0.6$ y $\\text{P}(A \\cup B) = 0.7$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-venn ancho="340" n="2" conjuntos="'A','B'" s1="q" s2="r" s3="s" s4="t"></tlacuache-venn>
      </div>
      <p>Los valores $q$, $r$, $s$ y $t$ representan probabilidades.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> el valor de $t$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (b) (i) <strong>Muestre que</strong> $r = 0.2$.
          <div class="subapartado">(ii) <strong>Escriba</strong> el valor de $q$ y el de $s$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (c) (i) <strong>Escriba</strong> $\\text{P}(B')$.
          <div class="subapartado">(ii) <strong>Halle</strong> $\\text{P}(A|B')$.</div>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="11" color="gray" alto="28"></tlacuache-renglon>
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
