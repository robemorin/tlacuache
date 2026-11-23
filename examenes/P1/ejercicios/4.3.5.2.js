// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 8
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 4.3.5 (Distribución normal y normal inversa)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "4. Estadística y Probabilidad",
    subtema: "4.3. Distribuciones de probabilidad",
    seccion: "4.3.5. Distribución normal",
    titulo: "Control de calidad de peso de bolsas de azúcar con distribución normal",
    tipo: 1,
    puntos: 6
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 6]</p>
            <p>Una fábrica produce paquetes de azúcar con un peso nominal en la etiqueta de $500\\text{ g}$. Los pesos de los paquetes siguen una distribución normal con una media de $500\\text{ g}$ y una desviación típica de $3\\text{ g}$.</p>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Escriba el porcentaje de paquetes que pesan más de $500\\text{ g}$.</span>
                    <span class="ib-mark">[1]</span>
                </li>
            </ol>

            <p>La fábrica rechaza por falta de peso cualquier paquete que pese menos de $495\\text{ g}$.</p>

            <ol class="ib-lista" type="a" start="2">
                <li>
                    <span class="ib-texto">Halle la probabilidad de que un paquete elegido al azar sea rechazado por falta de peso.</span>
                    <span class="ib-mark">[2]</span>
                </li>
            </ol>

            <p>La fábrica rechaza por exceso de peso cualquier paquete que pese más de $k$ gramos. La fábrica rechaza el $2\\,\\%$ de los paquetes por exceso de peso.</p>

            <ol class="ib-lista" type="a" start="3">
                <li>
                    <span class="ib-texto">Halle el valor de $k$.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>Como la media es $500\\text{ g}$ y la distribución es simétrica: $50\\,\\%$.</li>
            <li>Sea $X \\sim N(500, 3^2)$. Con CPG:
            <br>$P(X < 495) \\approx 0.0478$ ($0.0477903\\dots$ o $4.78\\,\\%$).</li>
            <li>Dado que se rechaza el $2\\,\\%$ superior por exceso de peso:
            <br>$P(X > k) = 0.02 \\implies P(X \\le k) = 0.98$.
            <br>Utilizando la normal inversa en la CPG (área a la izquierda $= 0.98$, $\\mu = 500$, $\\sigma = 3$):
            <br>$k \\approx 506\\text{ g}$ ($506.161\\dots\\text{ g}$).</li>
        </ol>
    `;

    return { html, respuesta };
}
