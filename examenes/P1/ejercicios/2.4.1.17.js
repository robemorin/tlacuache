import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial de depreciación de un coche",
    tipo: 1,
    puntos: 6,
    traza: "2016NOVStudiesSL01-TZ0-15"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Gabriela se compra un coche nuevo. El valor del coche, $V$, en dólares está modelado por la función</p>
      $$V(t) = 12870 - k(1.1)^t, \\quad t \\ge 0$$
      <p>donde $t$ es el número de años que han transcurrido desde que se compró el coche y $k$ es una constante.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong>, y posteriormente <strong>simplifique</strong>, una expresión que refleje el valor del coche cuando Gabriela lo compró.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Al cabo de dos años, el valor del coche es de $\\$9143.20$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <p>Este modelo está definido para $0 \\le t \\le n$. A los $n$ años el valor del coche será cero dólares.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $n$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>

      <div class="respuesta-box">
        <div class="respuesta-label">Operaciones y respuestas:</div>
        <tlacuache-renglon n="10" color="gray" alto="28"></tlacuache-renglon>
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
