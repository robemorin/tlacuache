// Convocatoria: November 2022
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 8
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 November Examination Session/Mathematics_applications_and_interpretation_paper_1__SL_Spanish.pdf
// Código curricular: 4.3.5 (Distribución normal y normal inversa)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Distribuciones de probabilidad",
    seccion: "4.3.5. Distribución normal",
    titulo: "Distribución normal en tiempos de vuelta de automovilismo",
    tipo: 1,
    puntos: 5
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 5]</p>
            <p>Roy es miembro de un club de automovilismo y con frecuencia conduce por el circuito de Port Campbell.</p>
            <p>Los tiempos que tarda en completar una vuelta al circuito siguen una distribución normal de media $59$ segundos y desviación típica igual a $3$ segundos.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Halle la probabilidad de que Roy complete una vuelta en menos de $55$ segundos.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>Roy va a participar en una carrera de $20$ vueltas. Se espera que en $8{,}6$ de esas vueltas tarde más de $t$ segundos.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle el valor de $t$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Sea $T \\sim N(59, 3^2)$. Con CPG, $P(T < 55) \\approx 0{,}0912$ ($0{,}0912112\\dots$).</li>
            <li>El valor esperado es $20 \\times p = 8{,}6 \\implies p = P(T > t) = \\dfrac{8{,}6}{20} = 0{,}43$.
            <br>Por tanto, $P(T \\le t) = 1 - 0{,}43 = 0{,}57$.
            <br>Usando la normal inversa en la CPG (área $= 0{,}57$, $\\mu = 59$, $\\sigma = 3$):
            <br>$t \\approx 59{,}5\\text{ segundos}$ ($59{,}5291\\dots$).</li>
        </ol>
    `;

    return { html, respuesta };
}
