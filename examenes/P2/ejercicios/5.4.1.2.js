import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.4. Cálculo integral",
    seccion: "5.4.1. Antiderivadas de funciones de potencia",
    titulo: "Cinemática polinómica: aceleración, velocidad y distancia",
    tipo: 1,
    puntos: 14,
    traza: "2017NOVMSL02-TZ0-09"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> <strong>Nota: En esta pregunta, las distancias están en metros y el tiempo está en segundos.</strong></p>
    <p>Una partícula $\\text{P}$ se mueve en línea recta durante cinco segundos. Su aceleración en el instante $t$ viene dada por $a = 3t^2 - 14t + 8$, para $0 \\le t \\le 5$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(a) <strong>Escriba</strong> los valores de $t$ en los que $a = 0$.</div>
      <div class="apartado-pts">[2]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(b) <strong>A partir de lo anterior o de cualquier otro modo, halle</strong> todos los posibles valores de $t$ para los cuales la velocidad de $\\text{P}$ es decreciente.</div>
      <div class="apartado-pts">[2]</div>
    </div>

    <p>Cuando $t = 0$, la velocidad de $\\text{P}$ es igual a $3\\text{ m s}^{-1}$.</p>

    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(c) <strong>Halle</strong> una expresión para la velocidad de $\\text{P}$ en el instante $t$.</div>
      <div class="apartado-pts">[6]</div>
    </div>
    <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
      <div class="apartado-texto" style="flex:1;">(d) <strong>Halle</strong> la distancia total que recorre $\\text{P}$ cuando su velocidad es creciente.</div>
      <div class="apartado-pts">[4]</div>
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
