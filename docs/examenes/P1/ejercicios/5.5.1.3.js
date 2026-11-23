// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 13
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 5.3.1 (Puntos estacionarios, máximos y mínimos) y 5.5.1 (Integración indefinida y condiciones iniciales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Cálculo",
    subtema: "5.5. Integración",
    seccion: "5.5.1. Integración indefinida y condiciones iniciales",
    titulo: "Optimización de costo e integración indefinida de alquiler de barcos",
    tipo: 1,
    puntos: 8
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>Giles alquila su barco y cobra a los clientes por hora de uso. Se sabe que</p>
            <p style="text-align: center;">$$\\frac{\\mathrm{d}P}{\\mathrm{d}t} = 20 - \\frac{980}{t^2} , \\quad 0 < t \\le 12 ,$$</p>
            <p>donde $P$ es el precio por hora (en coronas noruegas, NOK) que le cobra al cliente y $t$ es el tiempo (en horas) que el cliente utiliza el barco.</p>
            <p>El precio por hora alcanza un mínimo local cuando el barco se alquila durante $h$ horas.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el valor de $h$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Sandra alquiló el barco de Giles durante $5$ horas y le cobraron NOK $328$ por hora. Yvonne alquila el barco de Giles durante $7$ horas.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Muestre que el precio por hora que le cobrarán a Yvonne es de NOK $312$.</span>
                    <span class="ib-mark">[6]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Para un mínimo local, $\\dfrac{\\mathrm{d}P}{\\mathrm{d}t} = 0$:
            <br>$20 - \\dfrac{980}{t^2} = 0 \\implies 20t^2 = 980 \\implies t^2 = 49 \\implies h = 7\\text{ horas}$.</li>
            <li>Integrando respecto a $t$:
            <br>$P(t) = \\int \\left(20 - 980t^{-2}\\right) \\mathrm{d}t = 20t + \\dfrac{980}{t} + c$.
            <br>Con la condición inicial dada por el alquiler de Sandra ($P(5) = 328$):
            <br>$328 = 20(5) + \\dfrac{980}{5} + c = 100 + 196 + c = 296 + c \\implies c = 32$.
            <br>Por lo tanto, la función de precio por hora es $P(t) = 20t + \\dfrac{980}{t} + 32$.
            <br>Para el alquiler de Yvonne ($t = 7$ horas):
            <br>$P(7) = 20(7) + \\dfrac{980}{7} + 32 = 140 + 140 + 32 = 312\\text{ NOK}$.</li>
        </ol>
    `;

    return { html, respuesta };
}
