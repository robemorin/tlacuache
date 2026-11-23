// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 5
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 1.5.1 (Resolución de sistemas lineales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.5. Sistemas de ecuaciones",
    seccion: "1.5.1. Resolución de sistemas lineales",
    titulo: "Sistema lineal de tres ecuaciones para venta de entradas de concierto",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Los precios de las entradas para un concierto se muestran en la siguiente tabla:</p>

            <table class="ib-tabla" style="margin: 15px auto; border-collapse: collapse; text-align: center; width: 340px;">
                <thead>
                    <tr style="border-top: 2px solid #000; border-bottom: 1px solid #000;">
                        <th style="padding: 6px 12px; text-align: left;">Tipo de entrada</th>
                        <th style="padding: 6px 12px;">Precio (en dólares australianos, $)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 6px 12px; text-align: left;">Adulto</td>
                        <td style="padding: 6px 12px;">$15$</td>
                    </tr>
                    <tr>
                        <td style="padding: 6px 12px; text-align: left;">Niño</td>
                        <td style="padding: 6px 12px;">$10$</td>
                    </tr>
                    <tr style="border-bottom: 2px solid #000;">
                        <td style="padding: 6px 12px; text-align: left;">Estudiante</td>
                        <td style="padding: 6px 12px;">$12$</td>
                    </tr>
                </tbody>
            </table>

            <ul style="list-style-type: disc; margin-left: 25px; margin-bottom: 10px;">
                <li>Se vendieron en total $600$ entradas.</li>
                <li>La recaudación total por la venta de entradas fue de $\\$7816$.</li>
                <li>Se vendió el doble de entradas de adulto que de niño.</li>
            </ul>

            <p>Sea $x$ el número de entradas de adulto vendidas, $y$ el número de entradas de niño vendidas y $z$ el número de entradas de estudiante vendidas.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba tres ecuaciones que expresen la información dada anteriormente.</span>
                    <span class="ib-mark">[3]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el número de entradas vendidas de cada tipo.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>
                $$\\begin{cases}
                x + y + z = 600 \\\\
                15x + 10y + 12z = 7816 \\\\
                x = 2y \\quad (\\text{o } x - 2y = 0)
                \\end{cases}$$
            </li>
            <li>
                Resolviendo el sistema lineal (mediante matrices o CPG):
                <br>Entradas de adulto ($x$): $308$
                <br>Entradas de niño ($y$): $154$
                <br>Entradas de estudiante ($z$): $138$
            </li>
        </ol>
    `;

    return { html, respuesta };
}
