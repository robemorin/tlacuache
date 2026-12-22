import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn, probabilidad condicionada e independencia",
    tipo: 1,
    puntos: 6,
    traza: "2010MAYMSL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere los sucesos $A$ y $B$, donde $\\mathrm{P}(A) = 0.5$, $\\mathrm{P}(B) = 0.7$ y $\\mathrm{P}(A \\cap B) = 0.3$.</p>
      <p>El siguiente diagrama de Venn muestra los sucesos $A$ y $B$, y las probabilidades $p$, $q$ y $r$.</p>
      <div class="diagrama" style="display:flex; justify-content:center; margin:12px 0;">
        <tlacuache-venn ancho="340" n="2" conjuntos="'A','B'" s1="p" s2="" s3="q" s4="r"></tlacuache-venn>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          (a) <strong>Escriba</strong> el valor de<br>
          <span class="subapartado">(i) $p$;</span><br>
          <span class="subapartado">(ii) $q$;</span><br>
          <span class="subapartado">(iii) $r$.</span>
        </div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $\\mathrm{P}(A \\mid B')$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>A partir de lo anterior, o de cualquier otro modo, muestre que</strong> los sucesos $A$ y $B$ <strong>no</strong> son independientes.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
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
