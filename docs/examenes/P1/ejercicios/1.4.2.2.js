/**
 * Convocatoria: May 2021 (TZ1)
 * Examen: Mathematics Applications and Interpretation SL - Paper 1
 * Pregunta original: 1
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
 * Código curricular asignado: 1.4.2 (Porcentaje de error)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Número y Álgebra",
    subtema: "Aproximación y error",
    seccion: "Porcentaje de error",
    titulo: "Aproximación de pi y cálculo del porcentaje de error",
    tipo: 1,
    puntos: 4
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 4]</p>
            <p>Katya aproxima el valor de $\\pi$, con una precisión de cuatro lugares decimales, utilizando la siguiente expresión:</p>
            <p style="text-align: center; margin: 15px 0;">
                $$3 + \\frac{1}{6 + \\frac{13}{16}}$$
            </p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Calcule la aproximación de $\\pi$ que obtiene Katya, redondeando a cuatro cifras decimales.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Calcule el porcentaje de error al utilizar la aproximación de $\\pi$ a cuatro cifras decimales de Katya, comparada con el valor exacto de $\\pi$ proporcionado por su calculadora.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="18" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) 3 + 1 / (6 + 13/16) = 3 + 16/109 ≈ 3.1467889... => 3.1468 (a 4 lugares decimales).  (b) Error porcentual: |(v_aprox - v_exacto) / v_exacto| * 100% = |(3.1468 - π) / π| * 100% ≈ 0.166% (0.16575...%)."
    };
}
