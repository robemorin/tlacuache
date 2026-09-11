/**
 * Convocatoria: May 2021
 * Examen: Mathematics Applications and Interpretation SL - Paper 2 (Español)
 * Pregunta original: 3
 * Archivo fuente: Mathematics_applications_and_interpretation_SL/2021 May Examination Session/Mathematics_applications_and_interpretation_paper_2__SL_Spanish.pdf
 * Código curricular asignado: 1.2.3 (Aplicaciones de crecimiento y decrecimiento / Sucesiones)
 */
import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "Número y Álgebra",
    subtema: "Sucesiones y series",
    seccion: "Aplicaciones de crecimiento y decrecimiento",
    titulo: "Progresiones aritméticas y geométricas aplicadas (Sala de conciertos)",
    tipo: 1,
    puntos: 16
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 16]</p>
            <p>Se ha construido una nueva sala de conciertos que cuenta con $14$ asientos en la primera fila. Cada nueva fila tiene dos asientos más que la fila anterior. La sala tiene en total $20$ filas.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle:</span>
                    <ol class="ib-lista-sub" style="list-style-type: lower-roman;">
                        <li><span class="ib-texto">El número de asientos que hay en la última fila.</span></li>
                        <li><span class="ib-texto">El número total de asientos que hay en esta sala de conciertos.</span></li>
                    </ol>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>

            <p>La sala de conciertos abrió sus puertas en 2019. Durante ese año, el número promedio de asistentes por concierto fue de $584$. En 2020, el número promedio de asistentes por concierto aumentó un $1{,}2\\%$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el número promedio de asistentes por concierto que hubo en 2020.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Los organizadores de los conciertos utilizan estos datos para modelizar el futuro número de asistentes. Se supone que el número promedio de asistentes por concierto seguirá aumentando un $1{,}2\\%$ cada año.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Determine el primer año en el que, según las predicciones de este modelo, el número promedio de asistentes por concierto superará el número total de asientos de la sala de conciertos.</span>
                    <span class="ib-mark">[5]</span>
                </li>
            </ol>

            <p>Se supone que en esta sala de conciertos se van a celebrar $50$ conciertos cada año.</p>

            <ol class="ib-lista" type="a" start="4">
                <li>
                    <span class="ib-texto">Utilice el número promedio de asistentes por concierto que hay cada año para predecir el número total de personas que se espera que acudan a la sala de conciertos desde el día en que abrió sus puertas hasta el final de 2025.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>
        </div>
    `;

    return {
        html: html,
        respuesta: "(a)(i) u_1 = 14, d = 2, n = 20: u_20 = 14 + (20-1)*2 = 14 + 38 = 52 asientos. (a)(ii) Total de asientos: S_20 = (20/2)*(14 + 52) = 10 * 66 = 660 asientos. (b) Asistentes en 2020 = 584 * (1 + 0.012) = 584 * 1.012 = 591.008 ≈ 591 personas. (c) Modelo geométrico: A_t = 584 * (1.012)^t donde t es el número de años después de 2019. Planteamos 584 * (1.012)^t > 660 => (1.012)^t > 660 / 584 ≈ 1.130137 => t * ln(1.012) > ln(1.130137) => t > 10.24 años. Por tanto, trascurridos 11 años desde 2019: 2019 + 11 = año 2030. (d) Total de conciertos por año = 50. Desde 2019 hasta 2025 inclusive son 7 años (2019, 2020, 2021, 2022, 2023, 2024, 2025). Asistentes totales anuales: T_1 = 50 * 584 = 29200 con r = 1.012. Suma geométrica para n = 7: S_7 = 29200 * (1.012^7 - 1) / (1.012 - 1) = 29200 * (1.086985 - 1) / 0.012 ≈ 211698 personas ≈ 212000 personas (a 3 c.s.)."
    };
}
