import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Ecuación logarítmica simple en base dos",
    tipo: 1,
    puntos: 7,
    traza: "2010MAYMSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;"><strong>Resuelva</strong> $\\log_2 x + \\log_2(x - 2) = 3$, para $x > 2$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[7]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$\\log_2(x(x - 2)) = 3 \\Rightarrow x(x - 2) = 2^3 = 8 \\Rightarrow x^2 - 2x - 8 = 0 \\Rightarrow (x - 4)(x + 2) = 0$; como $x > 2$, $x = 4$</span><span style="font-weight:700; white-space:nowrap;">(A1)(A1) A1 (M1) A1 A2 [7]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
