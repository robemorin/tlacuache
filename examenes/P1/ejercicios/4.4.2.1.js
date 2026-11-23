// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 6
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 4.4.2 (Prueba t de dos muestras)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.4. Pruebas de hipótesis",
    seccion: "4.4.2. Prueba t de Student",
    titulo: "Prueba t de Student para comparación de calificaciones de dos clases",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Manny y Annabelle, dos profesores de matemáticas del Instituto Burnham, ponen a sus alumnos el mismo examen. En cada una de sus clases, se obtiene una muestra aleatoria de las notas del examen.</p>

            <table class="ib-tabla" style="margin: 15px auto; border-collapse: collapse; text-align: center; font-size: 0.95em;">
                <tbody>
                    <tr style="border-top: 2px solid #000; border-bottom: 1px solid #000;">
                        <th style="padding: 6px 12px; text-align: left; background-color: #fafafa;">Notas del examen en la clase de Manny</th>
                        <td style="padding: 6px 10px;">$76$</td>
                        <td style="padding: 6px 10px;">$77$</td>
                        <td style="padding: 6px 10px;">$82$</td>
                        <td style="padding: 6px 10px;">$84$</td>
                        <td style="padding: 6px 10px;">$88$</td>
                        <td style="padding: 6px 10px;">$90$</td>
                        <td style="padding: 6px 10px;">$91$</td>
                        <td style="padding: 6px 10px;">$98$</td>
                    </tr>
                    <tr style="border-bottom: 2px solid #000;">
                        <th style="padding: 6px 12px; text-align: left; background-color: #fafafa;">Notas del examen en la clase de Annabelle</th>
                        <td style="padding: 6px 10px;">$68$</td>
                        <td style="padding: 6px 10px;">$79$</td>
                        <td style="padding: 6px 10px;">$81$</td>
                        <td style="padding: 6px 10px;">$89$</td>
                        <td style="padding: 6px 10px;">$91$</td>
                        <td style="padding: 6px 10px;">$92$</td>
                        <td style="padding: 6px 10px;">$92$</td>
                        <td style="padding: 6px 10px;">$95$</td>
                    </tr>
                </tbody>
            </table>

            <p>Annabelle utiliza estas notas para llevar a cabo una prueba $t$ de Student de dos colas con la que comparar las medias de las dos clases, a un nivel de significación del $5\\,\\%$. Se supone que, en las dos clases, las notas de los exámenes siguen una distribución normal y tienen la misma varianza.</p>
            <p>La hipótesis nula es $\\mu_1 = \\mu_2$, donde $\\mu_1$ es la nota media del examen en la clase de Manny y $\\mu_2$ es la nota media del examen en la clase de Annabelle.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba la hipótesis alternativa.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor del parámetro $p$ correspondiente a esta prueba. Dé la respuesta redondeando a cinco cifras decimales.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Annabelle concluye que no hay indicios suficientes para rechazar la hipótesis nula.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Indique si la conclusión de Annabelle es correcta. Dé una razón que justifique su respuesta.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$H_1: \\mu_1 \\ne \\mu_2$.</li>
            <li>$p = 0{,}97652$ ($0{,}976516\\dots$).</li>
            <li>Sí, la conclusión de Annabelle es correcta porque $p = 0{,}97652 > 0{,}05$ (el valor $p$ es mayor que el nivel de significación, por lo que no se rechaza $H_0$).</li>
        </ol>
    `;

    return { html, respuesta };
}
