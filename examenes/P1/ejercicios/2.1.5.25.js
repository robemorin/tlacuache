import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Composición de funciones lineal y cuadrática",
    tipo: 1,
    puntos: 5,
    traza: "2023NOVAASL01-TZ2-02"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 5]</div>
    </div>

    <p><strong>${i}.</strong> Considere las funciones $f(x) = x - 3$ y $g(x) = x^2 + k^2$, donde $k$ es una constante real.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Escriba</strong> una expresión para $(g \\circ f)(x)$.</div>
      <div class="inciso-puntaje">[2]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) Sabiendo que $(g \\circ f)(2) = 10$, <strong>halle</strong> los posibles valores de $k$.</div>
      <div class="inciso-puntaje">[3]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="14" color="gray" alto="26"></tlacuache-renglon>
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
