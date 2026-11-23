// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 7
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 4.4.3 (Prueba de chi-cuadrado de bondad de ajuste)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Pruebas de hipótesis",
    seccion: "4.4.3. Prueba de chi-cuadrado de bondad de ajuste",
    titulo: "Prueba de bondad de ajuste chi-cuadrado para un dado de seis caras",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Leo está investigando si un dado de seis caras es equilibrado (justo). Lanza el dado $60$ veces y registra las frecuencias observadas en la siguiente tabla:</p>

            <table class="ib-tabla" style="margin: 15px auto; border-collapse: collapse; text-align: center; width: 380px;">
                <tbody>
                    <tr style="border-top: 2px solid #000; border-bottom: 1px solid #000;">
                        <th style="padding: 6px 12px; text-align: left; background-color: #f8fafc;">Número del dado</th>
                        <td style="padding: 6px 10px;">$1$</td>
                        <td style="padding: 6px 10px;">$2$</td>
                        <td style="padding: 6px 10px;">$3$</td>
                        <td style="padding: 6px 10px;">$4$</td>
                        <td style="padding: 6px 10px;">$5$</td>
                        <td style="padding: 6px 10px;">$6$</td>
                    </tr>
                    <tr style="border-bottom: 2px solid #000;">
                        <th style="padding: 6px 12px; text-align: left; background-color: #f8fafc;">Frecuencia observada</th>
                        <td style="padding: 6px 10px;">$8$</td>
                        <td style="padding: 6px 10px;">$7$</td>
                        <td style="padding: 6px 10px;">$6$</td>
                        <td style="padding: 6px 10px;">$15$</td>
                        <td style="padding: 6px 10px;">$12$</td>
                        <td style="padding: 6px 10px;">$12$</td>
                    </tr>
                </tbody>
            </table>

            <p>Leo lleva a cabo una prueba $\\chi^2$ de bondad de ajuste a un nivel de significación del $5\\,\\%$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba la hipótesis nula y la hipótesis alternativa.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba el número de grados de libertad.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la frecuencia esperada de obtener un $1$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor del parámetro $p$ correspondiente a la prueba.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Indique la conclusión a la que se llega con la prueba. Dé una razón que justifique su respuesta.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$H_0$: El dado es equilibrado (o $P(X = k) = \\dfrac{1}{6}$ para todo $k \\in \\{1, 2, 3, 4, 5, 6\\}$).
            <br>$H_1$: El dado no es equilibrado (o las probabilidades no son iguales).</li>
            <li>$\\text{Grados de libertad} = 6 - 1 = 5$.</li>
            <li>$\\text{Frecuencia esperada} = \\dfrac{60}{6} = 10$.</li>
            <li>Con CPG (prueba $\\chi^2$ GOF): $\\chi^2_{\\text{calc}} = 6.2$, $p\\text{-valor} \\approx 0.287$ ($0.287241\\dots$).</li>
            <li>Como $p = 0.287 > 0.05$, no hay indicios suficientes para rechazar la hipótesis nula (no se rechaza $H_0$). Por tanto, no hay evidencia suficiente de que el dado no sea equilibrado.</li>
        </ol>
    `;

    return { html, respuesta };
}
