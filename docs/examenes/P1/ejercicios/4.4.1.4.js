// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 4
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 4.4.1 (Prueba de chi-cuadrado para la independencia)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Pruebas de hipótesis",
    seccion: "4.4.1. Prueba de chi-cuadrado para la independencia",
    titulo: "Prueba de chi-cuadrado de independencia para preferencia de frutas e ingresos",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Sergio quiere averiguar si la fruta del bosque que un adulto prefiere tomar en el desayuno depende de su nivel de ingresos. Para ello obtiene los siguientes datos, correspondientes a $341$ adultos, y decide realizar una prueba $\\chi^2$ a un nivel de significación del $10\\,\\%$ para determinar si hay independencia.</p>

            <table class="ib-tabla" style="margin: 15px auto; border-collapse: collapse; text-align: center; font-size: 0.95em;">
                <thead>
                    <tr style="border-top: 2px solid #000; border-bottom: 1px solid #000;">
                        <th rowspan="2" style="padding: 6px 14px; border-right: 1px solid #000; vertical-align: middle;">Fruta del bosque preferida</th>
                        <th colspan="3" style="padding: 6px 14px; border-bottom: 1px solid #000;">Nivel de ingresos</th>
                    </tr>
                    <tr style="border-bottom: 2px solid #000;">
                        <th style="padding: 6px 14px;">Bajo</th>
                        <th style="padding: 6px 14px;">Medio</th>
                        <th style="padding: 6px 14px;">Alto</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding: 6px 14px; text-align: left; border-right: 1px solid #000;">Fresa</td>
                        <td style="padding: 6px 14px;">$21$</td>
                        <td style="padding: 6px 14px;">$39$</td>
                        <td style="padding: 6px 14px;">$30$</td>
                    </tr>
                    <tr>
                        <td style="padding: 6px 14px; text-align: left; border-right: 1px solid #000;">Arándano</td>
                        <td style="padding: 6px 14px;">$39$</td>
                        <td style="padding: 6px 14px;">$67$</td>
                        <td style="padding: 6px 14px;">$42$</td>
                    </tr>
                    <tr style="border-bottom: 2px solid #000;">
                        <td style="padding: 6px 14px; text-align: left; border-right: 1px solid #000;">Otra fruta del bosque</td>
                        <td style="padding: 6px 14px;">$32$</td>
                        <td style="padding: 6px 14px;">$45$</td>
                        <td style="padding: 6px 14px;">$26$</td>
                    </tr>
                </tbody>
            </table>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba la hipótesis nula.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor del estadístico $\\chi^2$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Para esta prueba $\\chi^2$, el valor crítico es $7{,}78$.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Escriba la conclusión a la que llega Sergio con esta prueba, en el contexto de la pregunta. Justifique su respuesta.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$H_0$: La fruta del bosque preferida para el desayuno es independiente del nivel de ingresos (o no depende del nivel de ingresos).</li>
            <li>$\\chi^2_{\\text{calc}} \\approx 2{,}27$ ($2{,}26821\\dots$). (Grados de libertad: $(3-1)(3-1) = 4$, $p\\text{-valor} \\approx 0{,}687$).</li>
            <li>Como $\\chi^2_{\\text{calc}} = 2{,}27 < 7{,}78$ (o valor $p = 0{,}687 > 0{,}10$), no se rechaza $H_0$. Por tanto, no hay evidencia suficiente (al nivel de significación del $10\\,\\%$) de que la fruta del bosque preferida dependa del nivel de ingresos.</li>
        </ol>
    `;

    return { html, respuesta };
}
