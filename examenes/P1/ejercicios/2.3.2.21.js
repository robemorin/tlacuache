import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.2. Eje de simetría y vértice",
    titulo: "Forma canónica, factorizada y cortes de función cuadrática",
    tipo: 1,
    puntos: 6,
    traza: "2016MAYMSL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las casillas provistas.</p>

      <span class="traza-tag">2016MAYMSL01-TZ2-01</span>
      </div>

      <p>La siguiente figura muestra una parte del gráfico de una función cuadrática $f$.</p>

      <div class="figura-centrada">
        <tlacuache-ejes width="360" height="220" x-min="-1" x-max="7.5" y-min="-2" y-max="16" x-step="1" y-step="4" x-label="x" y-label="y" grid="none">
          <tlacuache-plot fn="(x - 3)*(x - 3) - 1" x-min="-1" x-max="7" color="black" stroke-width="2"></tlacuache-plot>
          <tlacuache-plot points="2,0; 3,-1; 4,0" point-style="dot" color="black" size="2"></tlacuache-plot>
        </tlacuache-ejes>
      </div>

      <p>El vértice está en $(3, -1)$ y las intersecciones con el eje $x$ están en $2$ y $4$.</p>
      <p>La función $f$ se puede escribir en la forma $f(x) = (x - h)^2 + k$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> el valor de $h$ y el de $k$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <p>La función también se puede escribir en la forma $f(x) = (x - a)(x - b)$.</p>

      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Escriba</strong> el valor de $a$ y el de $b$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> la intersección con el eje $y$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>

      <div class="respuesta-box">
        <tlacuache-renglon n="7" color="gray" alto="24"></tlacuache-renglon>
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
