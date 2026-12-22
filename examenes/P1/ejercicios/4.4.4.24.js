import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Probabilidad",
    seccion: "4.4.4. Diagramas de Venn y diagramas de árbol",
    titulo: "Diagrama de Venn y probabilidad de sucesos",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las casillas provistas. De ser necesario, se puede continuar desarrollando la respuesta en el espacio que queda debajo de las líneas.</p>

      </div>
      <p>En un grupo de $20$ chicas, $13$ estudian historia y $8$ estudian economía. Tres chicas estudian tanto historia como economía, tal como se muestra en el siguiente diagrama de Venn. Los valores $p$ y $q$ representan números de chicas.</p>
      <div class="figura-box">
        <tlacuache-venn ancho="340" n="2" conjuntos="'Historia','Economía'" s1="p" s2="3" s3="" s4="q"></tlacuache-venn>
      </div>
      <div class="inciso">
        <div class="inciso-texto">
          (a) <strong>Halle</strong> el valor de
          <div class="subincisos">
            <div>(i) $p$;</div>
            <div>(ii) $q$.</div>
          </div>
        </div>
        <div class="inciso-puntos">[4]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) Se selecciona una chica al azar. <strong>Halle</strong> la probabilidad de que estudie economía pero no historia.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="9" color="gray" alto="26"></tlacuache-renglon>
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
