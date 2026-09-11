/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 5
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 2.1.2 (Dominio y rango (recorrido))
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Conceptos básicos de funciones",
    seccion: "Dominio y rango (recorrido)",
    titulo: "Altura de una lata cilíndrica: recorrido y función inversa",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Sea $h(x)$ la función que representa la altura (en centímetros) de una lata cilíndrica de $x\\text{ cm}$ de diámetro.</p>
            <p style="text-align: center; margin: 10px 0;">$h(x) = \\dfrac{640}{x^2} + 0{,}5$ para $4 \\leq x \\leq 14$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el recorrido de $h$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <p>La función $h^{-1}$ es la función inversa de $h$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">Halle $h^{-1}(10)$.</span>
                        </li>
                        <li>
                            <span class="ib-texto">En el contexto de esta pregunta, interprete la respuesta que ha dado en el apartado (b)(i).</span>
                        </li>
                        <li>
                            <span class="ib-texto">Escriba el recorrido de $h^{-1}$.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Como h(x) es estrictamente decreciente en [4, 14]: h(4) = 640/16 + 0.5 = 40.5; h(14) = 640/196 + 0.5 = 185/49 ≈ 3.77 (3.7653...). Recorrido: [3.77, 40.5] (o 3.77 ≤ h(x) ≤ 40.5)  (b)(i) 640/x^2 + 0.5 = 10 → 640/x^2 = 9.5 → x = sqrt(640/9.5) ≈ 8.21 cm (8.2078...)  (ii) El diámetro de una lata que tiene una altura de 10 cm es de 8.21 cm.  (iii) El recorrido de h^(-1) es el dominio de h: [4, 14] (o 4 ≤ y ≤ 14)."
    };
}
