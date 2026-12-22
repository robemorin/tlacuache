import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Recta normal a función potencia de grado cuatro",
    tipo: 1,
    puntos: 6,
    traza: "2010MAYMSL01-TZ2-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong></p>

      <div class="apartado" style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; margin:8px 0;">
        <div class="apartado-texto" style="flex:1;">Sea $f(x) = kx^4$. El punto $\\text{P}(1,\\,k)$ pertenece a la curva de $f$. En $\\text{P}$, la recta normal a la curva es paralela a $y = -\\dfrac{1}{8}x$. <strong>Halle</strong> el valor de $k$.</div>
        <div class="puntaje ib-mark" style="white-space:nowrap;">[6]</div>
      </div>
      <div class="respuesta-box">
        <tlacuache-renglon n="16" color="gray" alto="28"></tlacuache-renglon>
      </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>Pendiente de la tangente $= 8$; $f'(x) = 4kx^3$; igualando la derivada a $8$: $4kx^3 = 8$; sustituyendo $x = 1$: $4k = 8 \\Rightarrow k = 2$</span><span style="font-weight:700; white-space:nowrap;">(A1) A1 (M1)(A1)(M1) A1 [6]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
