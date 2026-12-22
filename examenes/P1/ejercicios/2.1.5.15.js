import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.5. Composición de funciones",
    titulo: "Función inversa lineal y composición de funciones",
    tipo: 1,
    puntos: 5,
    traza: "2009MAYMSL01-TZ2-01"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="seccion-banner">
        <h3>SECCIÓN A</h3>
        <p><strong>${i}.</strong> Conteste <strong>todas</strong> las preguntas en los espacios provistos.</p>
      </div>
      <p>Sean $f(x) = x^2$ y $g(x) = 2x - 3$.</p>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) <strong>Halle</strong> $g^{-1}(x)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Halle</strong> $(f \\circ g)(4)$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[3]</div>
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
