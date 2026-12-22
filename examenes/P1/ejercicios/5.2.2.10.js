import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.2. La derivada como gradiente y tasa de cambio instantánea",
    titulo: "Derivada de función cúbica, pendiente e inversa",
    tipo: 1,
    puntos: 8,
    traza: "2015MAYMSL01-TZ2-06"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Sea $f(x) = ax^3 + bx$. En $x = 0$, la pendiente de la curva de $f$ es $3$. Dado que $f^{-1}(7) = 1$, <strong>halle</strong> el valor de $a$ y el de $b$.</p>

    <div class="respuesta-espacio">
      <tlacuache-renglon n="14" color="gray" alto="28"></tlacuache-renglon>
    </div>
        </div>
    `;

    const respuesta = `
        <div class="solucion-ib">
            <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$f'(x) = 3ax^2 + b$; $f'(0) = 3 \\implies b = 3$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1A1 A1 N2</span></div>
      <div style="display:flex; justify-content:space-between; gap:12px; margin:4px 0;"><span>$f^{-1}(7) = 1 \\implies f(1) = 7 \\implies a + b = 7 \\implies a + 3 = 7 \\implies a = 4$</span><span style="font-weight:700; white-space:nowrap;">(M1) A1 (M1) A1 N2 [8]</span></div>
        </div>
    `;

    return {
        html: html,
        respuesta: respuesta
    };
}
