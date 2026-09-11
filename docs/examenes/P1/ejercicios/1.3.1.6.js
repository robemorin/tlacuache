/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 10
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021.pdf
 * Código curricular asignado: 1.3.1 (Interés compuesto)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Número y Álgebra",
    subtema: "Matemáticas financieras",
    seccion: "Interés compuesto",
    titulo: "Interés compuesto semestral y trimestral (Inversiones de Pietro y Tommaso)",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>A Tommaso y a Pietro les han dado $1500$ euros a cada uno para que los ahorren para la universidad.</p>
            <p>Pietro invierte su dinero en una cuenta que paga un tipo de interés nominal anual del $2{,}75\\%$, compuesto semestralmente.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Calcule la cantidad que tendrá Pietro en la cuenta al cabo de $5$ años. Dé la respuesta redondeando a $2$ cifras decimales.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
            
            <p>Tommaso quiere invertir su dinero en una cuenta, de modo tal que su inversión aumente hasta alcanzar $1{,}5$ veces la cantidad inicial en un plazo de $5$ años. Suponga que esa cuenta paga un interés nominal anual del $r\\%$, compuesto trimestralmente.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Determine el valor de $r$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>
                    <tlacuache-renglon n="20" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Valor futuro: FV = PV * (1 + r/(100*k))^(k*n) = 1500 * (1 + 2.75 / 200)^(2 * 5) = 1500 * (1.01375)^10 ≈ 1719.578... € => 1719.58 € (a 2 decimales).  (b) Queremos FV = 1.5 * PV, es decir (1 + r / 400)^(4 * 5) = 1.5 => (1 + r / 400)^20 = 1.5 => 1 + r / 400 = (1.5)^(1/20) ≈ 1.02048... => r / 400 ≈ 0.02048... => r ≈ 8.19% (8.192...%)."
    };
}
