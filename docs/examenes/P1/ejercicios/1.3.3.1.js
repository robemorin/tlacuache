/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 10
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 1.3.3 (Anualidades y amortizaciones de préstamos)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Número y Álgebra",
    subtema: "Matemáticas financieras",
    seccion: "Anualidades y amortizaciones de préstamos",
    titulo: "Amortización de préstamo hipotecario e intereses pagados",
    tipo: 1,
    puntos: 9
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 9]</p>
            <p><em>En esta pregunta, dé todas las respuestas redondeando a 2 lugares decimales.</em></p>
            <p>Raúl y Rosy quieren comprarse una casa nueva y, para ello, necesitan un préstamo del banco por valor de $170\,000$ dólares australianos (AUD). El préstamo es a 30 años y el tipo de interés anual que se aplica al préstamo es del $3{,}8\\%$, compuesto mensualmente. Raúl y Rosy devolverán el préstamo pagando una cuota mensual fija al final de cada mes.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la cantidad que pagarán al banco cada mes.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">Halle la cantidad que Raúl y Rosy deberán todavía al banco al final de los 10 primeros años.</span>
                        </li>
                        <li>
                            <span class="ib-texto">Utilice las respuestas halladas en los apartados (a) y (b)(i) para calcular cuántos intereses habrán pagado en total durante esos 10 primeros años.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[6]</span>
                </li>
            </ol>
            <tlacuache-renglon n="17" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) N = 360, I% = 3.8, PV = 170000, FV = 0, P/Y = 12, C/Y = 12 → Pago mensual (PMT) = 792.13 AUD  (b)(i) Al cabo de 10 años (120 meses transcurridos, quedan 240 pagos): N = 240, I% = 3.8, PMT = -792.13, FV = 0, P/Y = 12, C/Y = 12 → Saldo pendiente (PV) = 133 020.30 AUD  (ii) Total pagado en 10 años = 120 · 792.13 = 95 055.60 AUD (o 95 055.30 AUD usando PMT no redondeado). Principal amortizado = 170 000 - 133 020.30 = 36 979.70 AUD. Intereses pagados = 95 055.60 - 36 979.70 = 58 075.90 AUD (o 58 075.60 AUD)."
    };
}
