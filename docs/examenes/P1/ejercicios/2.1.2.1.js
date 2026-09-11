/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 7
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 2.1.2 (Dominio y rango/recorrido)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Conceptos básicos de funciones",
    seccion: "Dominio y rango (recorrido)",
    titulo: "Recorrido e inversa de función racional",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Una función viene dada por $f(x) = 2 - \\dfrac{12}{x + 5}$, para $-7 \\leq x \\leq 7$, $x \\neq -5$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el recorrido de $f$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor de $f^{-1}(0)$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
                    <tlacuache-renglon n="20" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Analizando las dos ramas divididas por la asíntota vertical x = -5: Para x ∈ [-7, -5): f(-7) = 2 - 12/(-2) = 2 + 6 = 8; cuando x -> -5^-, f(x) -> +∞. Rango rama izquierda: [8, +∞). Para x ∈ (-5, 7]: cuando x -> -5^+, f(x) -> -∞; f(7) = 2 - 12/12 = 1. Rango rama derecha: (-∞, 1]. Recorrido completo: y ≤ 1 o y ≥ 8 (o (-∞, 1] ∪ [8, ∞)).  (b) f(x) = 0 => 2 - 12/(x+5) = 0 => 2 = 12/(x+5) => 2(x+5) = 12 => x+5 = 6 => x = 1. Por tanto, f^{-1}(0) = 1."
    };
}
