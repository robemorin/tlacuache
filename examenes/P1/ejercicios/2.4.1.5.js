/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 1
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 2.4.1 (Funciones de crecimiento y decaimiento exponencial)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Funciones",
    subtema: "Modelos exponenciales",
    seccion: "Funciones de crecimiento y decaimiento exponencial",
    titulo: "Decaimiento exponencial de medicamento",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>La cantidad de un medicamento (en miligramos) presente en el organismo $t$ horas después de haberlo inyectado viene dada por $D(t) = 23 (0{,}85)^t$, $t \\geq 0$. Antes de esta inyección, la cantidad de medicamento presente en el organismo era cero.</p>
            
            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">La dosis inicial del medicamento.</span></li>
                        <li><span class="ib-texto">El porcentaje de medicamento que abandona el organismo cada hora.</span></li>
                    </ol>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Calcule la cantidad de medicamento que queda en el organismo $10$ horas después de la inyección.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>
            <tlacuache-renglon n="20" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a)(i) 23 mg  (ii) 15%  (b) D(10) = 23*(0.85)^10 ≈ 4.53 mg (4.5281... mg)"
    };
}
