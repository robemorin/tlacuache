import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Composición de funciones y ecuación cuadrática",
    tipo: 1,
    puntos: 7,
    traza: "2016NOVMSL02-TZ0-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las casillas provistas. De ser necesario, se puede continuar desarrollando la respuesta en el espacio que queda debajo de las líneas.</p>

      </div>
      <p>Sean $f(x) = x^2 + 2x + 1$ y $g(x) = x - 5$, para $x \\in \\mathbb{R}$.</p>
      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Halle</strong> $f(8)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $(g \\circ f)(x)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Resuelva</strong> $(g \\circ f)(x) = 0$.</div>
        <div class="inciso-puntos">[3]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="12" color="gray" alto="28"></tlacuache-renglon>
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
