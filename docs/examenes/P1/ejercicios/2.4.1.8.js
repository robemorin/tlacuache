// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 5
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 2.4.1 (Crecimiento y decaimiento exponencial) y 2.4.2 (Asíntotas horizontales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.4. Modelos exponenciales",
    seccion: "2.4.1. Funciones de crecimiento y decaimiento exponencial",
    titulo: "Enfriamiento exponencial de una taza de café",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Celeste calentó una taza de café y luego dejó que se enfriase hasta que alcanzó la temperatura ambiente. Celeste averiguó que la temperatura del café ($T$, medida en $^{\\circ}\\text{C}$) se podía modelizar mediante la siguiente función:</p>
            <p style="text-align: center;">$$T(t) = 71\\,\\text{e}^{-0{,}0514t} + 23 , \\quad t \\ge 0 ,$$</p>
            <p>donde $t$ es el tiempo (en minutos) transcurrido desde que el café empezó a enfriarse.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la temperatura del café transcurridos $16$ minutos desde que empezó a enfriarse.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>El gráfico de $T$ tiene una asíntota horizontal.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Escriba la ecuación de la asíntota horizontal.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Escriba la temperatura ambiente.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Sabiendo que $T^{-1}(50) = k$, halle el valor de $k$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$T(16) = 71\\,\\text{e}^{-0{,}0514(16)} + 23 \\approx 54{,}2^{\\circ}\\text{C}$ ($54{,}1956\\dots^{\\circ}\\text{C}$).</li>
            <li>$T = 23$ (o $y = 23$).</li>
            <li>$23^{\\circ}\\text{C}$.</li>
            <li>$71\\,\\text{e}^{-0{,}0514k} + 23 = 50 \\implies \\text{e}^{-0{,}0514k} = \\dfrac{27}{71} \\implies k = -\\dfrac{\\ln(27/71)}{0{,}0514} \\approx 18{,}8$ minutos ($18{,}8101\\dots$).</li>
        </ol>
    `;

    return { html, respuesta };
}
