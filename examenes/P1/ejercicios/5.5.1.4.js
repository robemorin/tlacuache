// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 12
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 5.1.1 (Crecimiento y decrecimiento con derivadas) y 5.5.1 (Integración indefinida y condiciones iniciales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "5. Cálculo",
    subtema: "5.5. Integración",
    seccion: "5.5.1. Integración indefinida y condiciones iniciales",
    titulo: "Tasa de variación del beneficio empresarial e integración indefinida",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Se determinó que el beneficio anual de una empresa variaba a un ritmo dado por</p>
            <p style="text-align: center;">$$\\frac{\\mathrm{d}P}{\\mathrm{d}t} = 3t^2 - 8t$$</p>
            <p>donde $P$ es el beneficio de la empresa en miles de dólares y $t$ es el tiempo transcurrido desde que se fundó la empresa, medido en años.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Determine si el beneficio está aumentando o disminuyendo cuando $t = 2$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Un año después de que se fundó la empresa, el beneficio fue de $4$ miles de dólares.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle una expresión para $P(t)$, cuando $t \\ge 0$.</span>
                    <span class="ib-mark">[4]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Evaluando la derivada en $t = 2$:
            <br>$$\\left.\\frac{\\mathrm{d}P}{\\mathrm{d}t}\\right|_{t=2} = 3(2)^2 - 8(2) = 12 - 16 = -4$$
            <br>Como $\\dfrac{\\mathrm{d}P}{\\mathrm{d}t} = -4 < 0$, el beneficio está <strong>disminuyendo</strong>.</li>
            <li>Integrando respecto a $t$:
            <br>$$P(t) = \\int (3t^2 - 8t) \\, \\mathrm{d}t = t^3 - 4t^2 + c$$
            <br>Con la condición inicial $P(1) = 4$:
            <br>$$4 = 1^3 - 4(1)^2 + c = 1 - 4 + c = -3 + c \\implies c = 7$$
            <br>Por lo tanto:
            <br>$$P(t) = t^3 - 4t^2 + 7$$</li>
        </ol>
    `;

    return { html, respuesta };
}
