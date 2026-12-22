import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Probabilidad en diagrama de Venn con dos sucesos",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL01-TZ1-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ1-02</span>
      </div>

      <p><strong>${i}.</strong> El siguiente diagrama de Venn muestra los sucesos $A$ y $B$, donde $\\text{P}(A) = 0.4$, $\\text{P}(A \\cup B) = 0.8$ y $\\text{P}(A \\cap B) = 0.1$. Los valores $p$ y $q$ son probabilidades.</p>

      <div class="figura-centrada">
        <tlacuache-venn ancho="340" n="2" conjuntos="'A','B'" s1="" s2="p" s3="q" s4=""></tlacuache-venn>
      </div>

      <div class="inciso">
        <div class="inciso-texto">(a) (i) <strong>Escriba</strong> el valor de $q$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) <strong>Halle</strong> el valor de $p$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $\\text{P}(B)$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="10" color="gray" alto="26"></tlacuache-renglon>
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
