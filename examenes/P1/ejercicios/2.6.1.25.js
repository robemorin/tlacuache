import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Exponencial, inversa logarítmica y progresiones",
    tipo: 1,
    puntos: 15,
    traza: "2021NOVAASL01-TZ0-08"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <span class="puntuacion-max">[Puntuación máxima: 15]</span>
      </div>

      <p><strong>${i}.</strong> Considere la función $f(x) = a^x$, donde $x, a \\in \\mathbb{R}$ y $x > 0$, $a > 1$.</p>
      <p>El punto $\\left(\\dfrac{2}{3}, 4\\right)$ pertenece al gráfico de $f$.</p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(a)</span><strong>Muestre que</strong> $a = 8$.
        </div>
        <span class="puntos">[2]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(b)</span><strong>Escriba</strong> una expresión para $f^{-1}(x)$.
        </div>
        <span class="puntos">[1]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(c)</span><strong>Halle</strong> el valor de $f^{-1}(\\sqrt{32})$.
        </div>
        <span class="puntos">[3]</span>
      </div>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">
          <span class="apartado-letra">(d)</span>Considere la progresión aritmética $\\log_8 27,\\ \\log_8 p,\\ \\log_8 q,\\ \\log_8 125$, donde $p > 1$ y $q > 1$.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(i)</span><strong>Muestre que</strong> $27, p, q$ y $125$ son cuatro términos consecutivos de una progresión geométrica.
        </div>
      </div>

      <div class="subapartado">
        <div class="apartado-texto" style="flex:1;">
          <span class="subapartado-letra">(ii)</span><strong>Halle</strong> el valor de $p$ y el valor de $q$.
        </div>
        <span class="puntos">[9]</span>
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
