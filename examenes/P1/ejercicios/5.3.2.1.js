/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 12
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 5.3.2 (Problemas de optimización en contexto)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Análisis (Cálculo)",
    subtema: "5.3 Optimización",
    seccion: "5.3.2 Problemas de optimización en contexto",
    titulo: "Optimización del área superficial de una caja abierta",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>El área de la superficie de una caja abierta —de $32\\text{ cm}^3$ de volumen y con una base cuadrada cuyos lados miden $x\\text{ cm}$ de largo— viene dada por</p>
            <p style="text-align: center; margin: 10px 0;">$S(x) = x^2 + \\dfrac{128}{x}$, donde $x > 0$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle $S'(x)$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">Resuelva $S'(x) = 0$.</span>
                        </li>
                        <li>
                            <span class="ib-texto">Interprete la respuesta que ha dado en (b)(i) en el contexto de la pregunta.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
            <tlacuache-renglon n="18" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) S'(x) = 2x - 128 / x^2 (o 2x - 128x^(-2))  (b)(i) 2x - 128/x^2 = 0 → 2x^3 = 128 → x^3 = 64 → x = 4  (ii) La longitud del lado de la base que hace mínima el área superficial de la caja abierta es de 4 cm (o bien: el área de la superficie se minimiza cuando x = 4 cm)."
    };
}
