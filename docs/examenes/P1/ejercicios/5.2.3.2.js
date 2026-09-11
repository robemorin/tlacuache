/**
 * Convocatoria: Reactivo de Entrenamiento Oficial P1
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Código curricular asignado: 5.2.3 (Rectas tangentes y normales)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "Cálculo diferencial",
    seccion: "Rectas tangentes y normales",
    titulo: "Ecuación de la recta tangente y normal a una curva con potencias fraccionarias y raíces",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Considere la función $f(x) = 2x^2 - \\dfrac{16}{\\sqrt{x}} + 5$, para $x > 0$.</p>
            <p>Sea $L_1$ la recta tangente a la curva $y = f(x)$ en el punto $P(4, k)$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el valor de $k$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle $f'(x)$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la ecuación de la recta tangente $L_1$. Dé su respuesta en la forma $y = mx + c$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            
            <p>La recta $L_2$ es perpendicular a $L_1$ y pasa por el punto $P$.</p>

            <ol class="ib-lista" type="a" start="4">
                <li>
                    <span class="ib-texto">Escriba la pendiente (gradiente) de la recta $L_2$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) k = f(4) = 2(4)^2 - 16 / √4 + 5 = 2(16) - 16/2 + 5 = 32 - 8 + 5 = 29.  (b) Reescribiendo como potencias: f(x) = 2x^2 - 16x^(-1/2) + 5. Derivando respecto a x: f'(x) = 4x - 16(-1/2)x^(-3/2) = 4x + 8x^(-3/2) = 4x + 8 / (x^(3/2)) = 4x + 8 / √(x^3).  (c) Pendiente en x = 4: m = f'(4) = 4(4) + 8 / (4^(3/2)) = 16 + 8/8 = 16 + 1 = 17. Ecuación punto-pendiente en P(4, 29): y - 29 = 17(x - 4) => y - 29 = 17x - 68 => y = 17x - 39.  (d) Dado que L_2 es perpendicular a L_1, su pendiente es el recíproco negativo: m_2 = -1/m = -1/17."
    };
}
