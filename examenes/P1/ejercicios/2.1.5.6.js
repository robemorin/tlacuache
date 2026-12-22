import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Composición de funciones lineales y función inversa",
    tipo: 1,
    puntos: 5,
    traza: "2016MAYMSL01-TZ1-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">SECCIÓN A</div>
      <p class="seccion-instruccion"><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en las casillas provistas.</p>

      <span class="traza-tag">2016MAYMSL01-TZ1-01</span>
      </div>

      <p>Sean $f(x) = 8x + 3$ y $g(x) = 4x$, para $x \\in \\mathbb{R}$.</p>

      <div class="inciso">
        <div class="inciso-texto">(a) <strong>Escriba</strong> $g(2)$.</div>
        <div class="inciso-puntos">[1]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(b) <strong>Halle</strong> $(f \\circ g)(x)$.</div>
        <div class="inciso-puntos">[2]</div>
      </div>
      <div class="inciso">
        <div class="inciso-texto">(c) <strong>Halle</strong> $f^{-1}(x)$.</div>
        <div class="inciso-puntos">[2]</div>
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
