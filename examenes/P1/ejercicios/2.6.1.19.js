import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Inversa exponencial y composición de funciones logarítmicas",
    tipo: 1,
    puntos: 7,
    traza: "2010MAYMSL01-TZ1-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = \\log_3 \\sqrt{x}$, para $x > 0$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> $f^{-1}(x) = 3^{2x}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> el recorrido de $f^{-1}$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[1]</div>
      </div>
      <p>Sea $g(x) = \\log_3 x$, para $x > 0$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> el valor de $(f^{-1} \\circ g)(2)$, dando su respuesta como un número entero.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[4]</div>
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
