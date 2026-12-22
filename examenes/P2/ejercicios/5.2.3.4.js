import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Análisis (Cálculo)",
    subtema: "5.2. Cálculo diferencial",
    seccion: "5.2.3. Rectas tangentes y normales",
    titulo: "Parámetros de cuadrática usando punto y pendiente tangente",
    tipo: 1,
    puntos: 7,
    traza: "2009NOVMSL02-TZ0-05"
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> Considere la curva cuya ecuación es $f(x) = px^2 + qx$, donde $p$ y $q$ son constantes. El punto $\\text{A}(1, 3)$ pertenece a la curva. La tangente a la curva en $\\text{A}$ tiene pendiente igual a $8$. <strong>Halle</strong> el valor de $p$ y el de $q$.</p>

      <div class="respuesta-box">
        <tlacuache-renglon n="15" color="gray" alto="28"></tlacuache-renglon>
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
