// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 2
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 1.2.1 (Sucesiones aritméticas y sumas parciales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.1. Sucesiones aritméticas y sumas parciales",
    titulo: "Reforestación urbana con progresión aritmética",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Durante el primer mes de un programa de reforestación, la ciudad de Neerim planta $85$ árboles. A partir de ahí, cada mes se plantarán $30$ árboles más que el mes anterior.</p>
            <p>En la siguiente tabla se muestra el número de árboles que se plantarán en cada uno de los tres primeros meses.</p>

            <table class="ib-tabla" style="margin: 15px auto; border-collapse: collapse; text-align: center; width: 260px;">
                <thead>
                    <tr style="border-bottom: 2px solid #000; border-top: 2px solid #000;">
                        <th style="padding: 6px 12px;">Mes</th>
                        <th style="padding: 6px 12px;">Árboles plantados</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 5px 12px;">$1$</td>
                        <td style="padding: 5px 12px;">$85$</td>
                    </tr>
                    <tr>
                        <td style="padding: 5px 12px;">$2$</td>
                        <td style="padding: 5px 12px;">$115$</td>
                    </tr>
                    <tr style="border-bottom: 2px solid #000;">
                        <td style="padding: 5px 12px;">$3$</td>
                        <td style="padding: 5px 12px;">$145$</td>
                    </tr>
                </tbody>
            </table>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el número de árboles que se plantarán el $15.^{\\circ}$ mes.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el número total de árboles que se plantarán durante los $15$ primeros meses.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el número medio de árboles que se plantarán al mes durante los $15$ primeros meses.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$u_1 = 85$, $d = 30$. $u_{15} = 85 + (15 - 1) \\times 30 = 85 + 420 = 505$ árboles.</li>
            <li>$S_{15} = \\dfrac{15}{2}(85 + 505) = \\dfrac{15}{2}(590) = 4425$ árboles (o $4430$ con 3 c.s.).</li>
            <li>$\\text{Media} = \\dfrac{4425}{15} = 295$ árboles al mes (o $u_8 = 85 + 7(30) = 295$).</li>
        </ol>
    `;

    return { html, respuesta };
}
