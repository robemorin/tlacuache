import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética: suma parcial cuadrática y término",
    tipo: 1,
    puntos: 7,
    traza: "2023NOVAASL01-TZ1-04"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="max-mark">[Puntuación máxima: 7]</div>
    </div>

    <p><strong>${i}.</strong> La suma de los $n$ primeros términos de una progresión aritmética viene dada por $S_n = pn^2 - qn$, donde $p$ y $q$ son constantes positivas.</p>
    <p>Se sabe que $S_5 = 65$ y $S_6 = 96$.</p>

    <div class="inciso">
      <div class="inciso-texto">(a) <strong>Halle</strong> el valor de $p$ y el valor de $q$.</div>
      <div class="inciso-puntaje">[5]</div>
    </div>
    <div class="inciso">
      <div class="inciso-texto">(b) <strong>Halle</strong> el valor de $u_6$.</div>
      <div class="inciso-puntaje">[2]</div>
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
