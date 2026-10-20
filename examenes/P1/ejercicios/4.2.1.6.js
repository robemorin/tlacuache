/**
 * Convocatoria: November 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 1 (Español)
 * Pregunta original: 9
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish_2021N.pdf
 * Código curricular asignado: 4.2.1 (Frecuencias simples y acumuladas)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Estadística y Probabilidad",
    subtema: "Estadística descriptiva",
    seccion: "Frecuencias simples y acumuladas",
    titulo: "Examen de Historia: gráfico de frecuencia acumulada y calificaciones",
    tipo: 1,
    puntos: 8
};

export async function generar(i) {
    const xPoints = [18, 30, 40, 50, 60, 70, 75, 80, 84, 90, 100];
    const yPoints = [0, 5, 10, 18, 30, 48, 60, 80, 92, 108, 120];

    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>Un grupo de 120 alumnos se ha presentado a un examen de Historia. El siguiente gráfico de frecuencia acumulada muestra las puntuaciones que han obtenido los alumnos.</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <tlacuache-ejes size="320,440" 
                    xlabel="Puntuación obtenida en el examen" 
                    ylabel="Frecuencia acumulada" 
                    xlim="0,100" dx="10" 
                    ylim="0,120" dy="20">
                    <tlacuache-poli_fa x="${xPoints.join(',')}" y="${yPoints.join(',')}"></tlacuache-poli_fa>
                </tlacuache-ejes>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la mediana de las puntuaciones obtenidas.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <p>A los alumnos se les concedió una calificación de entre 1 y 5, dependiendo de la puntuación que hubieran obtenido en el examen. En la siguiente tabla se muestra el número de alumnos que recibieron cada calificación.</p>

            <div style="display: flex; justify-content: center; margin: 15px 0;">
                <table style="border-collapse: collapse; text-align: center; font-size: 0.95em;">
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">Calificación</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">1</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">2</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">3</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">4</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">5</td>
                    </tr>
                    <tr>
                        <td style="border: 1px solid black; padding: 6px 14px; font-weight: bold;">Número de alumnos</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">6</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">13</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">26</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">$a$</td>
                        <td style="border: 1px solid black; padding: 6px 14px;">$b$</td>
                    </tr>
                </table>
            </div>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle una expresión que dé $a$ en función de $b$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <div>Continua a la siguiente hoja...</div>
        </div>

        <div class="problema-ib" style="page-break-before: always;">
            <p><strong>... Continua ${i}.</strong></p>
            <p>La calificación media de estos alumnos es de $3{,}65$.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li>
                            <span class="ib-texto">Halle el número de alumnos que obtuvieron una calificación de 5.</span>
                        </li>
                        <li>
                            <span class="ib-texto">Halle la puntuación mínima que se necesita para obtener una calificación de 5.</span>
                        </li>
                    </ol>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>

            <tlacuache-renglon n="24" color="gray" alto="30"/>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a) Mediana en frecuencia acumulada 60: puntuación ≈ 75 (o 74 - 76)  (b) 6 + 13 + 26 + a + b = 120 → 45 + a + b = 120 → a = 75 - b  (c)(i) Media = (1·6 + 2·13 + 3·26 + 4a + 5b) / 120 = 3.65 → 110 + 4(75 - b) + 5b = 438 → 110 + 300 + b = 438 → b = 28 alumnos obtuvieron calificación de 5  (ii) Los mejores 28 alumnos obtienen calificación de 5, por lo que el percentil de corte corresponde a frecuencia acumulada 120 - 28 = 92. En el gráfico, a frecuencia acumulada 92 corresponde una puntuación de aproximadamente 84 (o 83 - 85)."
    };
}
