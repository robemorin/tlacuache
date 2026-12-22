import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Eje de simetría y forma canónica de función cuadrática",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVMSL01-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="traza-badge">2016NOVMSL01-TZ0-01</span>
      </div>

      <p><strong>${i}.</strong> Sea $f(x) = x^2 - 4x + 5$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> la ecuación del eje de simetría del gráfico de $f$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>La función también se puede expresar en la forma $f(x) = (x - h)^2 + k$.</p>

      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;(i) &nbsp;<strong>Escriba</strong> el valor de $h$.</div>
        <div class="inciso-puntos"></div>
      </div>
      <div class="inciso subinciso">
        <div class="inciso-texto">(ii) &nbsp;<strong>Halle</strong> el valor de $k$.</div>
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
