// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 7
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 1.3.1 (Interés compuesto) y 1.3.3 (Anualidades y planes de ahorro)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.3. Matemáticas financieras",
    seccion: "1.3.1. Interés compuesto",
    titulo: "Plan de ahorro e interés compuesto con aportaciones mensuales",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>El $1$ de diciembre de 2022, Laviola invierte $800$ euros (EUR) en una cuenta de ahorro que ofrece un tipo de interés nominal anual del $7{,}5\\,\\%$ compuesto mensualmente. Al final de cada mes, Laviola ingresa en esa cuenta de ahorro EUR $500$ adicionales.</p>
            <p>Cuando hayan transcurrido $k$ meses completos, Laviola tendrá ahorrado suficiente dinero como para sacar EUR $10\\,000$ de la cuenta.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el valor más pequeño posible de $k$, con $k \\in \\mathbb{Z}^+$.</span>
                    <span class="ib-mark">[4]</span>
                </li>
                <li>
                    <span class="ib-texto">Para este valor de $k$, halle los intereses que habrá percibido Laviola en la cuenta de ahorro. Dé la respuesta redondeando al número entero de EUR más próximo.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Utilizando la aplicación financiera de la CPG con $I\\% = 7{,}5$, $PV = -800$, $PMT = -500$, $FV = 10000$, $P/Y = 12$, $C/Y = 12$:
            <br>$N = 17{,}3070\\dots \\implies k = 18$ meses.</li>
            <li>Para $k = 18$, el valor futuro acumulado es $FV = 10389{,}38\\dots\\text{ EUR}$.
            <br>Total depositado $= 800 + 18 \\times 500 = 9800\\text{ EUR}$.
            <br>Intereses percibidos $= 10389{,}38 - 9800 = 589{,}38\\dots \\approx 589\\text{ EUR}$.</li>
        </ol>
    `;

    return { html, respuesta };
}
