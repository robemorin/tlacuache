// Convocatoria: May 2022 (TZ1)
// Origen: Mathematics Applications and Interpretation SL Paper 1, Pregunta 13
// Ruta fuente: Group 5 - Mathematics/Mathematics_applications_and_interpretation_SL/2022 May Examination Session/Mathematics_applications_and_interpretation_paper_1__TZ1_SL.pdf
// Código curricular: 1.2.2 (Sucesiones geométricas y sumas parciales)

import * as tlacu from 'https://robemorin.github.io/tlacuache/src/tlacuache-modulo.mjs';
import 'https://robemorin.github.io/tlacuache/src/tlacuache-elements.js';

export const metadata = {
    tema: "1. Número y Álgebra",
    subtema: "1.2. Sucesiones y series",
    seccion: "1.2.2. Sucesiones geométricas y sumas parciales",
    titulo: "Progresión geométrica en los rebotes sucesivos de una pelota",
    tipo: 1,
    puntos: 7
};

export async function generar(i) {
    const html = `
        <div class="problema-ib">
            <p><strong>${i}.</strong> [Puntuación máxima: 7]</p>
            <p>Se deja caer una pelota desde una altura de $1.8\\text{ metros}$ y rebota en el suelo. La altura máxima que alcanza la pelota tras cada rebote es el $85\\,\\%$ de la altura máxima anterior.</p>

            <div style="text-align: center; margin: 15px 0;">
                <p style="font-size: 0.85em; color: #555; margin-bottom: 5px;"><em>la figura no está dibujada a escala</em></p>
                <svg width="460" height="170" viewBox="0 0 460 170" style="max-width: 100%; height: auto; font-family: 'Times New Roman', serif;">
                    <!-- Suelo horizontal -->
                    <line x1="30" y1="140" x2="430" y2="140" stroke="#000" stroke-width="1.8"/>

                    <!-- Caída inicial desde (60, 20) hasta (60, 140) -->
                    <circle cx="60" cy="20" r="4.5" fill="#000"/>
                    <text x="50" y="15" font-size="12" text-anchor="middle">inicio</text>
                    <line x1="60" y1="20" x2="60" y2="140" stroke="#000" stroke-width="1.5" stroke-dasharray="3.3"/>
                    <text x="35" y="80" font-size="12" text-anchor="end">altura original</text>

                    <!-- Rebote 1: parabólica de (60, 140) a (150, 140) con vértice en y=38 -->
                    <path d="M 60 140 Q 105 38 150 140" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="4.3"/>
                    <text x="105" y="155" font-size="11" text-anchor="middle">primer rebote</text>

                    <!-- Rebote 2: parabólica de (150, 140) a (230, 140) con vértice en y=53 -->
                    <path d="M 150 140 Q 190 53 230 140" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="4.3"/>
                    <text x="190" y="155" font-size="11" text-anchor="middle">segundo rebote</text>

                    <!-- Rebote 3: parabólica de (230, 140) a (300, 140) con vértice en y=66 -->
                    <path d="M 230 140 Q 265 66 300 140" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="4.3"/>
                    <text x="265" y="155" font-size="11" text-anchor="middle">tercer rebote</text>

                    <!-- Rebote 4 continuo amortiguado -->
                    <path d="M 300 140 Q 330 77 360 140" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="4.3"/>
                    <path d="M 360 140 Q 385 86 410 140" fill="none" stroke="#000" stroke-width="1.5" stroke-dasharray="4.3"/>
                </svg>
            </div>

            <ol class="ib-lista" type="a">
                <li>
                    <span class="ib-texto">Muestre que la altura máxima alcanzada por la pelota tras rebotar por sexta vez es igual a $68\\text{ cm}$, al centímetro más próximo.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle el número de veces, a partir del primer rebote inclusive, en las que la altura máxima alcanzada es mayor que $10\\text{ cm}$.</span>
                    <span class="ib-mark">[2]</span>
                </li>
                <li>
                    <span class="ib-texto">Halle la distancia vertical total recorrida por la pelota desde el punto en el que se deja caer hasta el cuarto rebote.</span>
                    <span class="ib-mark">[3]</span>
                </li>
            </ol>

            <tlacuache-renglon n="12" color="gray" alto="28"/>
        </div>
    `;

    const respuesta = `
        <ol type="a">
            <li>La altura tras el rebote $n$ es $h_n = 1.8 \\times (0.85)^n\\text{ metros}$ (o $180 \\times (0.85)^n\\text{ cm}$).
            <br>Para $n = 6$:
            <br>$$h_6 = 180 \\times (0.85)^6 = 180 \\times 0.3771495\\dots \\approx 67.8869\\dots\\text{ cm} \\approx 68\\text{ cm}$$</li>
            <li>Buscamos los enteros $n$ tales que $h_n > 10\\text{ cm}$:
            <br>$$180 \\times (0.85)^n > 10 \\implies (0.85)^n > \\frac{1}{18} \\implies n \\ln(0.85) > -\\ln(18) \\implies n < \\frac{-\\ln(18)}{\\ln(0.85)} \\approx 17.797$$
            <br>Por lo tanto, la altura es mayor que $10\\text{ cm}$ en los primeros $17$ rebotes.</li>
            <li>Desde la caída inicial hasta el cuarto rebote, la pelota recorre:
            <br>1 caída inicial: $1.8\\text{ m}$.
            <br>3 subidas y bajadas completas correspondientes a los rebotes 1, 2 y 3:
            <br>$$h_1 = 1.8(0.85) = 1.53\\text{ m}, \\quad h_2 = 1.8(0.85)^2 = 1.3005\\text{ m}, \\quad h_3 = 1.8(0.85)^3 = 1.105425\\text{ m}$$
            <br>$$\\text{Distancia total} = 1.8 + 2(h_1 + h_2 + h_3) = 1.8 + 2(1.53 + 1.3005 + 1.105425)$$
            <br>$$\\text{Distancia total} = 1.8 + 2(3.935925) = 1.8 + 7.87185 = 9.67185\\text{ m} \\approx 9.67\\text{ m} \\quad (967\\text{ cm})$$</li>
        </ol>
    `;

    return { html, respuesta };
}
