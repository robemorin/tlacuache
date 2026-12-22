import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Progresión aritmética con términos logarítmicos",
    tipo: 1,
    puntos: 8,
    traza: "2018MAYMSL01-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Una progresión aritmética tiene $u_1 = \\log_c(p)$ y $u_2 = \\log_c(pq)$, donde $c > 1$ y $p, q > 0$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Muestre que</strong> $d = \\log_c(q)$.</div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) Sean $p = c^2$ y $q = c^3$. <strong>Halle</strong> el valor de $\\displaystyle\\sum_{n=1}^{20} u_n$.</div>
      <div class="apartado-pts">[6]</div>
    </div>

    <div class="respuesta-box">
      <tlacuache-renglon n="15" color="gray" alto="26"></tlacuache-renglon>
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
