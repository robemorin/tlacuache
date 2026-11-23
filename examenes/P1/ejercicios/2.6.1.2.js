// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 11
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 2.6.1 (Logaritmos y ecuaciones exponenciales) y 2.1.2 (Rango/Recorrido de funciones)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "2. Funciones",
    subtema: "2.6. Logaritmos",
    seccion: "2.6.1. Resolución de ecuaciones exponenciales simples",
    titulo: "Ley de Gutenberg-Richter y recurrencia de terremotos",
    tipo: 1,
    puntos: 8
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 8]</p>
            <p>La intensidad de los terremotos se mide en la escala de magnitud de Richter, que suele tomar valores entre $0$ y $8$, donde $8$ representa el más severo.</p>
            <p>La ecuación de Gutenberg–Richter proporciona el número medio de terremotos al año, $N$, que tienen una magnitud de al menos $M$. Para una determinada región, la ecuación viene dada por</p>
            <p style="text-align: center;">$$\\log_{10}(N) = a - M , \\quad \\text{para cierto } a \\in \\mathbb{R} .$$</p>
            <p>En esta región se produce una media de $100$ terremotos al año con una magnitud de al menos $3$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle el valor de $a$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>La ecuación para esta región también se puede escribir en la forma $N = \\dfrac{b}{10^M}$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el valor de $b$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Sabiendo que $0 < M < 8$, halle el recorrido (rango de valores posibles) para $N$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>El intervalo de tiempo medio esperado (en años) entre terremotos sucesivos de magnitud de al menos $M$ es $\\dfrac{1}{N}$.</p>
            <p>En esta región, el terremoto más severo jamás registrado tuvo una magnitud de $7.2$.</p>

            <ol class="ib-lista" type="a" start="4">
                <li>
                    <span class="ib-texto">Halle el tiempo medio esperado entre este terremoto y el siguiente de al menos esa misma magnitud. Dé la respuesta redondeando al número entero de años más próximo.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <tlacuache-renglon n="16" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Sustituyendo $N = 100$ y $M = 3$:
            <br>$\\log_{10}(100) = a - 3 \\implies 2 = a - 3 \\implies a = 5$.</li>
            <li>De $\\log_{10}(N) = 5 - M$, tomando la base 10:
            <br>$N = 10^{5 - M} = \\dfrac{10^5}{10^M} = \\dfrac{100\\,000}{10^M} \\implies b = 100\\,000$ (o $10^5$).</li>
            <li>Para $0 < M < 8$:
            <br>Si $M \\to 0 \\implies N \\to 10^5 = 100\\,000$.
            <br>Si $M \\to 8 \\implies N \\to 10^{5 - 8} = 10^{-3} = 0.001$.
            <br>Por lo tanto, el rango de $N$ es $0.001 < N < 100\\,000$ (o $10^{-3} < N < 10^5$, o $(0.001 , 100\\,000)$).</li>
            <li>Para $M = 7.2$:
            <br>$N = 10^{5 - 7.2} = 10^{-2.2} \\approx 0.00630957\\dots$ terremotos/año.
            <br>Tiempo medio esperado $= \\dfrac{1}{N} = \\dfrac{1}{10^{-2.2}} = 10^{2.2} \\approx 158.49 \\approx 158\\text{ años}$.</li>
        </ol>
    `;

    return { html, respuesta };
}
