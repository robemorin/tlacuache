// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 10
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 2.6.1 (Logaritmos y ecuaciones exponenciales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Escala logarítmica de magnitud y brillo estelar",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Las estrellas se clasifican según su brillo. Las estrellas más brillantes del cielo tienen una magnitud de $1$ o menos. La magnitud ($m$) de otra estrella se puede modelizar en función de su brillo ($b$) relativo al de una estrella de magnitud $1$, como muestra la siguiente ecuación:</p>
            <p style="text-align: center;">$$m = 1 - 2{,}5 \\log_{10}(b)$$</p>
            <p>Hay una estrella llamada Acubens que tiene un brillo de $0{,}0525$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la magnitud de Acubens.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Ceres tiene una magnitud de $7$ y es la estrella menos brillante que es visible sin telescopio.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el brillo de Ceres.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle cuántas veces más brillante que Ceres es Acubens.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>$m = 1 - 2{,}5 \\log_{10}(0{,}0525) \\approx 4{,}20$ ($4{,}19960\\dots$).</li>
            <li>$7 = 1 - 2{,}5 \\log_{10}(b) \\implies -2{,}5 \\log_{10}(b) = 6 \\implies \\log_{10}(b) = -2{,}4 \\implies b = 10^{-2{,}4} \\approx 0{,}00398$ ($0{,}00398107\\dots$).</li>
            <li>$\\text{Razón} = \\dfrac{b_{\\text{Acubens}}}{b_{\\text{Ceres}}} = \\dfrac{0{,}0525}{0{,}00398107\\dots} \\approx 13{,}2$ veces ($13{,}1874\\dots$).</li>
        </ol>
    `;

    return { html, respuesta };
}
