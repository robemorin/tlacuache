import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Análisis gráfico: corte, asíntota vertical y mínimo",
    tipo: 1,
    puntos: 6,
    traza: "2017MAYMSL02-TZ1-03"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            </div>
      <p><strong>${i}.</strong> Considere la gráfica de $f(x) = \\dfrac{\\mathrm{e}^x}{5x - 10} + 3$, para $x \\neq 2$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) &nbsp;<strong>Halle</strong> la intersección con el eje $y$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) &nbsp;<strong>Halle</strong> la ecuación de la asíntota vertical.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) &nbsp;<strong>Halle</strong> el valor mínimo de $f(x)$ para $x > 2$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="13" color="gray" alto="28"></tlacuache-renglon>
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
