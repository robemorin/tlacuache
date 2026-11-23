// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 3
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 2.3.1 (Ecuaciones y modelos cuadráticos) y 2.1.2 (Dominio de funciones)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.3. Modelos cuadráticos",
    seccion: "2.3.1. Ecuaciones cuadráticas",
    titulo: "Trayectoria parabólica de una pelota de béisbol y su dominio",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>La altura de una pelota de béisbol después de ser golpeada por un bate se modeliza mediante la función</p>
            <p style="text-align: center;">$$h(t) = -4.8t^2 + 21t + 1.2$$</p>
            <p>donde $h(t)$ es la altura en metros sobre el suelo y $t$ es el tiempo en segundos transcurrido desde que la pelota fue golpeada.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba la altura de la pelota sobre el suelo en el instante en que es golpeada por el bate.</span>
                    <span class="ib-mark">[1]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el valor de $t$ cuando la pelota toca el suelo.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Indique un dominio adecuado para $t$ en este modelo.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$h(0) = 1.2\\text{ metros}$.</li>
            <li>Resolviendo $-4.8t^2 + 21t + 1.2 = 0$ con $t > 0$:
            <br>$t = \\dfrac{-21 - \\sqrt{21^2 - 4(-4.8)(1.2)}}{2(-4.8)} = \\dfrac{-21 - \\sqrt{441 + 23.04}}{-9.6} = \\dfrac{-21 - \\sqrt{464.04}}{-9.6} \\approx 4.43\\text{ s}$ ($4.431415\\dots\\text{ s}$).</li>
            <li>Como el movimiento transcurre desde el instante del bateo ($t=0$) hasta que toca el suelo ($t \\approx 4.43\\text{ s}$):
            <br>$0 \\le t \\le 4.43$ (o $[0 , 4.43]$).</li>
        </ol>
    `;

    return { html, respuesta };
}
