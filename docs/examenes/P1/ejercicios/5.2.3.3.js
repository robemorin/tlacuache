// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 9
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 5.2.1 (Derivadas de polinomios y potencias negativas) y 5.2.3 (Ecuaciones de la recta tangente y normal)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Cálculo",
    subtema: "5.2. Derivación analítica",
    seccion: "5.2.3. Tangentes y normales",
    titulo: "Derivada analítica y ecuación de la recta normal a una curva",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>La función $f$ viene dada por $f(x) = \\dfrac{2}{x} + 3x^2 - 3$, con $x \\ne 0$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle $f'(x)$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la ecuación de la recta normal a la curva $y = f(x)$ en el punto $(1, 2)$, expresándola en la forma $ax + by + d = 0$, donde $a, b, d \\in \\mathbb{Z}$.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Reescribiendo la función como $f(x) = 2x^{-1} + 3x^2 - 3$:
            <br>$$f'(x) = -2x^{-2} + 6x = -\\dfrac{2}{x^2} + 6x$$</li>
            <li>En el punto $(1, 2)$, la pendiente de la recta tangente es:
            <br>$$m_{\\text{tan}} = f'(1) = -\\dfrac{2}{1^2} + 6(1) = -2 + 6 = 4$$
            <br>La pendiente de la recta normal (perpendicular) es:
            <br>$$m_{\\text{norm}} = -\\dfrac{1}{m_{\\text{tan}}} = -\\dfrac{1}{4}$$
            <br>Ecuación de la recta normal:
            <br>$$y - 2 = -\\dfrac{1}{4}(x - 1) \\implies 4(y - 2) = -(x - 1) \\implies 4y - 8 = -x + 1$$
            <br>En la forma requerida $ax + by + d = 0$:
            <br>$$x + 4y - 9 = 0$$</li>
        </ol>
    `;

    return { html, respuesta };
}
