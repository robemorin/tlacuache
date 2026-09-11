/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 3
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 2.4.1 (Funciones de crecimiento y decaimiento exponencial)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Modelos exponenciales",
    seccion: "Funciones de crecimiento y decaimiento exponencial",
    titulo: "Modelo exponencial de crecimiento de moho",
    tipo: 1,
    puntos: 4
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 4]</p>
            <p>Natasha lleva a cabo un experimento sobre el crecimiento del moho. Ella cree que el crecimiento se puede modelizar mediante una función exponencial</p>
            <p style="text-align: center; margin: 10px 0;">$P(t) = A e^{kt}$,</p>
            <p>donde $P$ es el área que está cubierta por moho (en $\\text{mm}^2$), $t$ es el tiempo (en días) transcurrido desde el inicio del experimento, y $A$ y $k$ son constantes.</p>
            <p>El área cubierta por moho es igual a $112\\text{ mm}^2$ al inicio del experimento e igual a $360\\text{ mm}^2$ al cabo de 5 días.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba el valor de $A$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor de $k$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
            <tlacuache-renglon n="16" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) A = 112  (b) 112 · e^(5k) = 360 → e^(5k) = 360 / 112 → 5k = ln(360 / 112) → k = (1/5) · ln(45 / 14) ≈ 0.234 (0.23352...)"
    };
}
