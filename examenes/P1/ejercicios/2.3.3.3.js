import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.3. Intersecciones y raíces",
    titulo: "Función cuadrática: raíces, simetría y coeficientes",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL01-TZ1-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-tag">2016MAYMSL01-TZ1-05</span>
      </div>

      <p><strong>${i}.</strong> Considere $f(x) = x^2 + qx + r$. El gráfico de $f$ tiene un valor mínimo cuando $x = -1.5$. La distancia entre los dos ceros de $f$ es $9$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Muestre que</strong> los dos ceros son $3$ y $-6$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $q$ y el de $r$.</div>
        <div class="inciso-puntos">[4]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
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
