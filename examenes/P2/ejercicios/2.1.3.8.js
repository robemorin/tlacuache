import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.1. Conceptos básicos de funciones",
    seccion: "2.1.3. Interpretación de gráficas",
    titulo: "Asíntotas de función racional e intersección de |f(x)|",
    tipo: 1,
    puntos: 7,
    traza: "2018MAYMSL02-TZ2-07"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <div class="puntuacion-max">[Puntuación máxima: 7]</div>
      </div>
      <p><strong>${i}.</strong> Sea $f(x) = \\dfrac{8x - 5}{cx + 6}$ para $x \\ne -\\dfrac{6}{c}$, $c \\ne 0$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(a) La recta $x = 3$ es una asíntota vertical del gráfico de $f$. <strong>Halle</strong> el valor de $c$.</div>
        <div class="apartado-pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(b) <strong>Escriba</strong> la ecuación de la asíntota horizontal del gráfico de $f$.</div>
        <div class="apartado-pts">[2]</div>
      </div>
      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">(c) La recta $y = k$, donde $k \\in \\mathbb{R}$, corta al gráfico de $|f(x)|$ en exactamente un punto. <strong>Halle</strong> los posibles valores de $k$.</div>
        <div class="apartado-pts">[3]</div>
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
